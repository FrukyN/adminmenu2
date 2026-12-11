<?php
require_once __DIR__ . '/../api/helpers.php';
ensureSession();

define('SITE_URL', rtrim((string) env('SITE_URL', 'http://localhost:3000'), '/'));

function siteRedirect(string $target): string
{
    if (preg_match('#^https?://#i', $target)) {
        return $target;
    }
    return SITE_URL . '/' . ltrim($target, '/');
}

define('DISCORD_CLIENT_ID', (string) env('DISCORD_CLIENT_ID', ''));
define('DISCORD_CLIENT_SECRET', (string) env('DISCORD_CLIENT_SECRET', ''));
define('DISCORD_REDIRECT_URI', (string) env('DISCORD_REDIRECT_URI', ''));
define('DISCORD_BOT_TOKEN', (string) env('DISCORD_BOT_TOKEN', ''));

define('DISCORD_GUILD_ID', (string) env('DISCORD_GUILD_ID', ''));
define('ADMIN_ROLE_ID', (string) env('ADMIN_ROLE_ID', ''));
define('WHITELIST_ROLE_ID', (string) env('WHITELIST_ROLE_ID', ''));
define('BANNED_ROLE_IDS', (string) env('BANNED_ROLE_IDS', ''));
