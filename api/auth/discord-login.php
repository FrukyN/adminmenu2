<?php
require_once __DIR__ . '/config.php';

$returnCandidate = $_GET['return_to'] ?? ($_SERVER['HTTP_REFERER'] ?? null);
$_SESSION['auth_return_to'] = resolveSafeReturnUrl(is_string($returnCandidate) ? $returnCandidate : null, '/');

$state = bin2hex(random_bytes(16));
$_SESSION['oauth_state'] = $state;

$params = [
    'client_id'     => DISCORD_CLIENT_ID,
    'redirect_uri'  => DISCORD_REDIRECT_URI,
    'response_type' => 'code',
    'scope'         => 'identify',
    'state'         => $state,
];

header('Location: https://discord.com/oauth2/authorize?' . http_build_query($params));
exit;
