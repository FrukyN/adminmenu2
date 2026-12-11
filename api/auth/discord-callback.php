<?php
require_once __DIR__ . '/config.php';

function redirectWithToast(string $title, string $message, string $type = 'error'): void
{
    $returnTo = resolveSafeReturnUrl($_SESSION['auth_return_to'] ?? null, '/');
    unset($_SESSION['auth_return_to']);
    addToast($title, $message, $type);
    header('Location: ' . siteRedirect($returnTo));
    exit;
}

if (isset($_GET['error']) || !isset($_GET['code'])) {
    redirectWithToast(
        'Přihlášení zrušeno',
        'Autorizace přes Discord byla zrušena nebo se nezdařila.',
        'warning'
    );
}

$expectedState = $_SESSION['oauth_state'] ?? '';
$receivedState = $_GET['state'] ?? '';
unset($_SESSION['oauth_state']);

if (!is_string($expectedState) || $expectedState === '' || !is_string($receivedState) || !hash_equals($expectedState, $receivedState)) {
    redirectWithToast(
        'Neplatný požadavek',
        'Bezpečnostní ověření selhalo. Zkus se prosím přihlásit znovu.',
        'error'
    );
}

$ch = curl_init();
curl_setopt_array($ch, [
    CURLOPT_URL            => 'https://discord.com/api/oauth2/token',
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => http_build_query([
        'client_id'     => DISCORD_CLIENT_ID,
        'client_secret' => DISCORD_CLIENT_SECRET,
        'grant_type'    => 'authorization_code',
        'code'          => $_GET['code'],
        'redirect_uri'  => DISCORD_REDIRECT_URI,
    ]),
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 10,
    CURLOPT_HTTPHEADER     => ['Content-Type: application/x-www-form-urlencoded'],
]);
$tokenRaw = curl_exec($ch);
$tokenHttpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$tokenResponse = is_string($tokenRaw) ? json_decode($tokenRaw, true) : null;
if ($tokenHttpCode !== 200 || empty($tokenResponse['access_token'])) {
    redirectWithToast(
        'Chyba přihlášení',
        'Nepodařilo se získat přístupový token z Discordu.',
        'error'
    );
}

$ch = curl_init();
curl_setopt_array($ch, [
    CURLOPT_URL            => 'https://discord.com/api/users/@me',
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT        => 10,
    CURLOPT_HTTPHEADER     => ['Authorization: Bearer ' . $tokenResponse['access_token']],
]);
$userRaw = curl_exec($ch);
$userHttpCode = curl_getinfo($ch, CURLINFO_HTTP_CODE);
curl_close($ch);

$user = is_string($userRaw) ? json_decode($userRaw, true) : null;
if ($userHttpCode !== 200 || empty($user['id']) || empty($user['username'])) {
    redirectWithToast(
        'Chyba přihlášení',
        'Nepodařilo se načíst profil uživatele z Discordu.',
        'error'
    );
}

$userId = (string) $user['id'];
$username = (string) $user['username'];

$member = fetchDiscordMemberRoles($userId);
$evaluated = evaluateDiscordRoles($member['roles']);

session_regenerate_id(true);
$_SESSION['user'] = [
    'id'               => $userId,
    'username'         => $username,
    'avatar'           => $user['avatar'] ?? null,
    'in_guild'         => $member['in_guild'],
    'roles'            => $evaluated['roles'],
    'is_admin'         => $evaluated['is_admin'],
    'has_whitelist'    => $evaluated['has_whitelist'],
    'is_banned'        => $evaluated['is_banned'],
    'roles_checked_at' => time(),
];

redirectWithToast(
    'Přihlášení úspěšné',
    'Vítej zpět, ' . $username . '!',
    'success'
);
