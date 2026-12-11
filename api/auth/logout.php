<?php
require_once __DIR__ . '/config.php';
ensureSession();

unset($_SESSION['user'], $_SESSION['oauth_state'], $_SESSION['csrf_token'], $_SESSION['auth_return_to']);
session_regenerate_id(true);

$returnCandidate = $_GET['return_to'] ?? ($_SERVER['HTTP_REFERER'] ?? null);
$returnTo = resolveSafeReturnUrl(is_string($returnCandidate) ? $returnCandidate : null, '/');
if (str_contains($returnTo, 'admin_')) {
    $returnTo = '/';
}

addToast('Odhlášení úspěšné', 'Byl jsi bezpečně odhlášen ze svého účtu.', 'info');
header('Location: ' . siteRedirect($returnTo));
exit;
