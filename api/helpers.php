<?php

declare(strict_types=1);

function loadEnv(?string $path = null): array
{
    static $loaded = null;
    if ($loaded !== null) {
        return $loaded;
    }

    $loaded = [];
    $envPath = $path ?? dirname(__DIR__) . '/.env';
    if (!is_file($envPath)) {
        return $loaded;
    }

    $lines = @file($envPath, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if ($lines === false) {
        return $loaded;
    }

    foreach ($lines as $line) {
        $trimmed = trim($line);
        if ($trimmed === '' || str_starts_with($trimmed, '#')) {
            continue;
        }

        $eqPos = strpos($trimmed, '=');
        if ($eqPos === false) {
            continue;
        }

        $key = trim(substr($trimmed, 0, $eqPos));
        $val = trim(substr($trimmed, $eqPos + 1));

        if (
            strlen($val) >= 2
            && (
                ($val[0] === '"' && $val[strlen($val) - 1] === '"')
                || ($val[0] === "'" && $val[strlen($val) - 1] === "'")
            )
        ) {
            $val = substr($val, 1, -1);
        }

        $loaded[$key] = $val;
    }

    return $loaded;
}

function env(string $key, ?string $default = null): ?string
{
    $sys = getenv($key);
    if ($sys !== false) {
        return $sys;
    }

    if (array_key_exists($key, $_ENV)) {
        return (string) $_ENV[$key];
    }

    $fileEnv = loadEnv();
    if (array_key_exists($key, $fileEnv)) {
        return $fileEnv[$key];
    }

    return $default;
}


function ensureSession(): void
{
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
}

function addToast(string $title, string $message = '', string $type = 'info', int $duration = 4000): void
{
    ensureSession();

    if (!isset($_SESSION['toasts']) || !is_array($_SESSION['toasts'])) {
        $_SESSION['toasts'] = [];
    }

    $_SESSION['toasts'][] = [
        'title' => $title,
        'message' => $message,
        'type' => $type,
        'duration' => $duration,
    ];
}

function consumeToasts(): array
{
    ensureSession();

    $toasts = $_SESSION['toasts'] ?? [];
    unset($_SESSION['toasts']);

    return is_array($toasts) ? array_values($toasts) : [];
}

function getCsrfToken(): string
{
    ensureSession();

    if (empty($_SESSION['csrf_token']) || !is_string($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }

    return $_SESSION['csrf_token'];
}

function verifyCsrfToken(?string $token): bool
{
    ensureSession();

    if (empty($_SESSION['csrf_token']) || !is_string($token)) {
        return false;
    }

    return hash_equals($_SESSION['csrf_token'], $token);
}

function getBannedRoleIds(): array
{
    $raw = (string) env('BANNED_ROLE_IDS', '');
    if ($raw === '') {
        return [];
    }

    return array_values(array_filter(array_map('trim', explode(',', $raw)), static fn(string $v): bool => $v !== ''));
}

function evaluateDiscordRoles(array $roles): array
{
    $adminRoleId = trim((string) env('ADMIN_ROLE_ID', ''));
    $whitelistRoleId = trim((string) env('WHITELIST_ROLE_ID', ''));
    $bannedRoleIds = getBannedRoleIds();

    $isAdmin = $adminRoleId !== '' && in_array($adminRoleId, $roles, true);
    $hasWhitelist = $whitelistRoleId !== '' && in_array($whitelistRoleId, $roles, true);
    $isBanned = !empty($bannedRoleIds) && !empty(array_intersect($roles, $bannedRoleIds));

    return [
        'roles' => array_values($roles),
        'is_admin' => $isAdmin,
        'has_whitelist' => $hasWhitelist,
        'is_banned' => $isBanned,
    ];
}

function fetchDiscordMemberRoles(string $userId): array
{
    $guildId = trim((string) env('DISCORD_GUILD_ID', ''));
    $botToken = trim((string) env('DISCORD_BOT_TOKEN', ''));

    if ($guildId === '' || $botToken === '' || $userId === '') {
        return ['ok' => false, 'in_guild' => false, 'roles' => []];
    }

    $ch = curl_init();
    curl_setopt_array($ch, [
        CURLOPT_URL => 'https://discord.com/api/v10/guilds/' . rawurlencode($guildId) . '/members/' . rawurlencode($userId),
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 8,
        CURLOPT_HTTPHEADER => [
            'Authorization: Bot ' . $botToken,
            'Content-Type: application/json',
        ],
    ]);

    $response = curl_exec($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    if ($httpCode === 404) {
        return ['ok' => true, 'in_guild' => false, 'roles' => []];
    }

    if ($httpCode !== 200 || !is_string($response)) {
        return ['ok' => false, 'in_guild' => false, 'roles' => []];
    }

    $data = json_decode($response, true);
    $roles = is_array($data['roles'] ?? null) ? $data['roles'] : [];

    return [
        'ok' => true,
        'in_guild' => true,
        'roles' => array_values(array_map('strval', $roles)),
    ];
}

function refreshCurrentUserRoles(bool $force = false, int $ttlSeconds = 60): bool
{
    ensureSession();

    if (empty($_SESSION['user']['id'])) {
        return false;
    }

    $lastChecked = (int) ($_SESSION['user']['roles_checked_at'] ?? 0);
    if (!$force && $lastChecked > 0 && (time() - $lastChecked) < $ttlSeconds) {
        return true;
    }

    $member = fetchDiscordMemberRoles((string) $_SESSION['user']['id']);
    if (!$member['ok']) {
        return false;
    }

    $evaluated = evaluateDiscordRoles($member['roles']);
    $_SESSION['user']['in_guild'] = $member['in_guild'];
    $_SESSION['user']['roles'] = $evaluated['roles'];
    $_SESSION['user']['is_admin'] = $evaluated['is_admin'];
    $_SESSION['user']['has_whitelist'] = $evaluated['has_whitelist'];
    $_SESSION['user']['is_banned'] = $evaluated['is_banned'];
    $_SESSION['user']['roles_checked_at'] = time();

    return true;
}

function tryGetPdo(): ?PDO
{
    $host = (string) env('DB_HOST', 'localhost');
    $db   = (string) env('DB_NAME', 'legacy_rp');
    $user = (string) env('DB_USER', 'root');
    $pass = (string) env('DB_PASS', '');
    $dsn  = "mysql:host={$host};dbname={$db};charset=utf8mb4";

    try {
        return new PDO($dsn, $user, $pass, [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
            PDO::ATTR_TIMEOUT            => 1,
        ]);
    } catch (PDOException $e) {
        error_log('Database connection error: ' . $e->getMessage());
        return null;
    }
}

function sendDiscordWebhook(string $webhookUrl, array $payload): bool
{
    $webhookUrl = trim($webhookUrl);
    if ($webhookUrl === '' || !str_starts_with($webhookUrl, 'https://')) {
        return false;
    }

    $json = json_encode($payload, JSON_UNESCAPED_UNICODE);
    if (!is_string($json)) {
        return false;
    }

    $ch = curl_init();
    curl_setopt_array($ch, [
        CURLOPT_URL            => $webhookUrl,
        CURLOPT_POST           => true,
        CURLOPT_POSTFIELDS     => $json,
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT        => 8,
        CURLOPT_HTTPHEADER     => ['Content-Type: application/json'],
    ]);
    curl_exec($ch);
    $httpCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);

    return $httpCode >= 200 && $httpCode < 300;
}

function getArticleWebhookChannels(): array
{
    $labels = [
        'DEVLOG'   => ['label' => 'Devlog (Novinky)', 'color' => 6259967],
        'OZNAMENI' => ['label' => 'Oznámení',         'color' => 16761095],
        'EVENTY'   => ['label' => 'Eventy',           'color' => 2664261],
        'UPDATES'  => ['label' => 'Update log',       'color' => 6259967],
        'KOMUNITA' => ['label' => 'Komunita',         'color' => 5793266],
    ];

    $allVars = array_merge([
        'ARTICLE_WEBHOOK_DEVLOG'   => '',
        'ARTICLE_WEBHOOK_OZNAMENI' => '',
        'ARTICLE_WEBHOOK_EVENTY'   => '',
    ], loadEnv(), $_ENV);
    $channels = [];

    foreach ($allVars as $key => $val) {
        if (!is_string($key) || !str_starts_with($key, 'ARTICLE_WEBHOOK_')) {
            continue;
        }
        $suffix = substr($key, strlen('ARTICLE_WEBHOOK_'));
        if ($suffix === '') {
            continue;
        }

        $slug = strtolower($suffix);
        $url = trim((string) $val);
        $meta = $labels[$suffix] ?? [
            'label' => ucfirst(strtolower(str_replace('_', ' ', $suffix))),
            'color' => 6259967,
        ];

        $channels[$slug] = [
            'slug'       => $slug,
            'key'        => $key,
            'label'      => $meta['label'],
            'color'      => $meta['color'],
            'url'        => $url,
            'configured' => $url !== '' && str_starts_with($url, 'https://'),
        ];
    }

    return $channels;
}

function getDefaultRecruitmentPositions(): array
{
    return [
        [
            'id'          => 1,
            'name'        => 'Admin Tým',
            'description' => 'Řešení tiketů, asistence nováčkům a dohled nad férovým dodržováním pravidel ve hře i na Discordu.',
            'open_slots'  => 0,
            'sort_order'  => 1,
        ],
        [
            'id'          => 2,
            'name'        => 'Developer',
            'description' => 'Vývoj a úprava FiveM skriptů (Lua, JS, HTML/CSS), optimalizace UI a práce s databázemi.',
            'open_slots'  => 1,
            'sort_order'  => 2,
        ],
        [
            'id'          => 3,
            'name'        => 'Support / Trial Admin',
            'description' => 'První kontakt pro nové hráče. Zodpovídání dotazů a základní pomoc při řešení herních potíží.',
            'open_slots'  => 2,
            'sort_order'  => 3,
        ],
    ];
}

function ensureRecruitmentPositionsTable(PDO $pdo): void
{
    $pdo->exec('
        CREATE TABLE IF NOT EXISTS recruitment_positions (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            description TEXT NOT NULL,
            open_slots INT UNSIGNED NOT NULL DEFAULT 0,
            sort_order INT NOT NULL DEFAULT 0,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ');

    $count = (int) $pdo->query('SELECT COUNT(*) FROM recruitment_positions')->fetchColumn();
    if ($count === 0) {
        $stmt = $pdo->prepare('
            INSERT INTO recruitment_positions (name, description, open_slots, sort_order)
            VALUES (:name, :description, :open_slots, :sort_order)
        ');
        foreach (getDefaultRecruitmentPositions() as $pos) {
            $stmt->execute([
                ':name'        => $pos['name'],
                ':description' => $pos['description'],
                ':open_slots'  => $pos['open_slots'],
                ':sort_order'  => $pos['sort_order'],
            ]);
        }
    }
}

function getRecruitmentPositions(): array
{
    $pdo = tryGetPdo();
    if ($pdo === null) {
        return getDefaultRecruitmentPositions();
    }

    try {
        ensureRecruitmentPositionsTable($pdo);
        $rows = $pdo->query('SELECT id, name, description, open_slots, sort_order FROM recruitment_positions ORDER BY sort_order ASC, id ASC')->fetchAll();
        return !empty($rows) ? $rows : getDefaultRecruitmentPositions();
    } catch (Throwable $e) {
        error_log('Failed to load recruitment positions: ' . $e->getMessage());
        return getDefaultRecruitmentPositions();
    }
}

function formatOpenSlotsLabel(int $slots): array
{
    if ($slots <= 0) {
        return ['label' => 'OBSAZENO', 'is_open' => false];
    }
    if ($slots === 1) {
        return ['label' => '1 VOLNÉ MÍSTO', 'is_open' => true];
    }
    if ($slots >= 2 && $slots <= 4) {
        return ['label' => $slots . ' VOLNÁ MÍSTA', 'is_open' => true];
    }

    return ['label' => $slots . ' VOLNÝCH MÍST', 'is_open' => true];
}

function resolveSafeReturnUrl(?string $candidate, string $fallback = '/'): string
{
    $raw = trim((string) $candidate);
    if ($raw === '') {
        return $fallback;
    }

    if (str_starts_with($raw, '/') && !str_starts_with($raw, '//')) {
        return $raw;
    }

    $parts = parse_url($raw);
    if (!is_array($parts)) {
        return $fallback;
    }

    $scheme = strtolower((string) ($parts['scheme'] ?? ''));
    $host = strtolower((string) ($parts['host'] ?? ''));
    if (!in_array($scheme, ['http', 'https'], true) || $host === '') {
        return $fallback;
    }

    $serverHostHeader = strtolower((string) ($_SERVER['HTTP_HOST'] ?? 'localhost'));
    $serverHostname = explode(':', $serverHostHeader)[0];
    $localHosts = ['localhost', '127.0.0.1'];

    $isSameHost = ($host === $serverHostname)
        || (in_array($host, $localHosts, true) && in_array($serverHostname, $localHosts, true));

    if (!$isSameHost) {
        return $fallback;
    }

    return $raw;
}


function getServerConnectInfo(): array
{
    $cfxCode = trim((string) env('FIVEM_CFX_CODE', ''));
    $serverAddr = trim((string) env('FIVEM_SERVER_ADDRESS', '127.0.0.1:30120'));

    if ($cfxCode !== '') {
        $cleanCode = (string) preg_replace('~^https?://cfx\.re/join/~i', '', $cfxCode);
        return [
            'connectLink'  => 'https://cfx.re/join/' . $cleanCode,
            'f8Command'    => 'connect cfx.re/join/' . $cleanCode,
            'addressLabel' => 'cfx.re/join/' . $cleanCode,
        ];
    }

    return [
        'connectLink'  => 'fivem://connect/' . $serverAddr,
        'f8Command'    => 'connect ' . $serverAddr,
        'addressLabel' => $serverAddr,
    ];
}


function jsonResponse(array $payload, int $status = 200): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store, max-age=0');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE);
    exit;
}

function readRequestInput(): array
{
    $contentType = strtolower((string) ($_SERVER['CONTENT_TYPE'] ?? ''));
    if (str_contains($contentType, 'application/json')) {
        $raw = file_get_contents('php://input');
        if (is_string($raw) && $raw !== '') {
            $decoded = json_decode($raw, true);
            if (is_array($decoded)) {
                return $decoded;
            }
        }
        return [];
    }

    return $_POST;
}

function requireCsrfFromInput(array $input): void
{
    $token = $_SERVER['HTTP_X_CSRF_TOKEN'] ?? ($input['csrf_token'] ?? null);
    if (!verifyCsrfToken(is_string($token) ? $token : null)) {
        jsonResponse([
            'ok'    => false,
            'error' => 'Bezpečnostní token vypršel. Obnov prosím stránku a zkus to znovu.',
        ], 403);
    }
}

function formatSessionUser(?array $u): ?array
{
    if (empty($u['id'])) {
        return null;
    }

    $id = (string) $u['id'];
    $avatar = isset($u['avatar']) && is_string($u['avatar']) && $u['avatar'] !== '' ? $u['avatar'] : null;

    return [
        'id'            => $id,
        'username'      => (string) ($u['username'] ?? ''),
        'avatar'        => $avatar,
        'avatarUrl'     => $avatar !== null
            ? 'https://cdn.discordapp.com/avatars/' . rawurlencode($id) . '/' . rawurlencode($avatar) . '.png?size=64'
            : null,
        'in_guild'      => !empty($u['in_guild']),
        'is_admin'      => !empty($u['is_admin']),
        'has_whitelist' => !empty($u['has_whitelist']),
        'is_banned'     => !empty($u['is_banned']),
    ];
}
