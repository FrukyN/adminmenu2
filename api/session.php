<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
ensureSession();

$user = null;
$rolesRefreshed = null;

if (!empty($_SESSION['user']['id'])) {
    $forceRefresh = isset($_GET['refresh_roles']) && $_GET['refresh_roles'] === '1';
    $rolesRefreshed = refreshCurrentUserRoles($forceRefresh, 60);
    $user = formatSessionUser($_SESSION['user']);
}

$shouldConsumeToasts = !isset($_GET['peek']);
$toasts = $shouldConsumeToasts
    ? consumeToasts()
    : (is_array($_SESSION['toasts'] ?? null) ? array_values($_SESSION['toasts']) : []);

jsonResponse([
    'ok'             => true,
    'authenticated'  => $user !== null,
    'user'           => $user,
    'csrfToken'      => getCsrfToken(),
    'rolesRefreshed' => $rolesRefreshed,
    'toasts'         => $toasts,
    'connect'        => getServerConnectInfo(),
]);
