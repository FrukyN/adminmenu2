<?php
require_once __DIR__ . '/helpers.php';

$pdo = tryGetPdo();
if ($pdo === null) {
    http_response_code(500);
    die('Nepodařilo se připojit k databázi. Zkuste to prosím později.');
}
