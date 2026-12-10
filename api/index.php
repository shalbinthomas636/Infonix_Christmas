<?php
/*
 * Winter Whispers - shared storage API (PHP).
 * Default database: a built-in SQLite file in api/data/ (no server or password needed).
 * Optional: MySQL / MariaDB, selected with db_driver = 'mysql' in api/config.php.
 * Used by assets/js/storage-adapter.js. No login: everyone who opens the site can add, view,
 * edit and delete uploads, as the event requires. The table is created automatically on first use.
 */
declare(strict_types=1);

// Keep the reply pure JSON: PHP warnings go to the server log, never into the response.
ini_set('display_errors', '0');
ini_set('log_errors', '1');
error_reporting(E_ALL);
ob_start();

header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond($data, int $code = 200): void {
    while (ob_get_level() > 0) { ob_end_clean(); }
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function fail(string $msg, int $code = 400): void {
    respond(['message' => $msg], $code);
}

$cfgFile = __DIR__ . '/config.php';
if (!is_file($cfgFile)) {
    fail('api/config.php is missing. Restore the default settings from the project files.', 500);
}
$cfg = require $cfgFile;
if (!is_array($cfg)) {
    fail('api/config.php must return its settings array.', 500);
}

const WW_MAX_BYTES = 52428800; // 50 MB per file
const WW_MAX_JSON  = 1048576;  // 1 MB per text request
const WW_MIME = [
    'image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp', 'image/gif' => 'gif',
    'video/mp4' => 'mp4', 'video/webm' => 'webm', 'video/quicktime' => 'mov',
];
const WW_DDL_MYSQL = "CREATE TABLE IF NOT EXISTS ww_docs (
    collection VARCHAR(40)  NOT NULL,
    id         VARCHAR(120) NOT NULL,
    data       LONGTEXT     NOT NULL,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (collection, id),
    KEY ww_collection_idx (collection)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";
const WW_DDL_SQLITE = "CREATE TABLE IF NOT EXISTS ww_docs (
    collection TEXT NOT NULL,
    id         TEXT NOT NULL,
    data       TEXT NOT NULL,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (collection, id)
)";
const WW_DATA_HTACCESS = "Options -Indexes\n<IfModule mod_authz_core.c>\n  Require all denied\n</IfModule>\n<IfModule !mod_authz_core.c>\n  Deny from all\n</IfModule>\n";

$uploadDir = dirname(__DIR__) . '/uploads';

function valid_collection(string $c): bool { return (bool)preg_match('/^[a-z_]{1,40}$/', $c); }
function valid_id(string $i): bool { return (bool)preg_match('/^[A-Za-z0-9_-]{1,120}$/', $i); }
function decode_data($raw) {
    $d = json_decode((string)$raw, true);
    return (is_array($d) && $d) ? $d : new stdClass();
}

/* Resolve the SQLite file path. Relative paths are taken from the api/ folder. */
function ww_sqlite_path(array $cfg): string {
    $rel = trim((string)($cfg['sqlite_file'] ?? ''));
    if ($rel === '') $rel = 'data/winter_whispers.sqlite';
    if (preg_match('#^([A-Za-z]:|/)#', $rel)) return $rel;
    return __DIR__ . '/' . $rel;
}

/* Open (and create on first use) the built-in SQLite database file. */
function ww_open_sqlite(array $cfg, array $opts): PDO {
    $file = ww_sqlite_path($cfg);
    $dir = dirname($file);
    if (!is_dir($dir) && !@mkdir($dir, 0755, true) && !is_dir($dir)) {
        throw new RuntimeException('Cannot create the data folder: ' . $dir);
    }
    $guard = $dir . '/.htaccess';
    if (!is_file($guard)) {
        @file_put_contents($guard, WW_DATA_HTACCESS);
    }
    $pdo = new PDO('sqlite:' . $file, null, null, $opts);
    $pdo->exec('PRAGMA busy_timeout = 5000'); // wait if another visitor is saving at the same moment
    try { $pdo->exec('PRAGMA journal_mode = WAL'); } catch (Throwable $e) { /* default journal is fine */ }
    return $pdo;
}

/* Connect to MySQL / MariaDB; create the database on first use when the account allows it. */
function ww_open_mysql(array $cfg, array $opts): PDO {
    $dbName = (string)($cfg['db_name'] ?? '');
    $dsn = 'mysql:host=' . ($cfg['db_host'] ?? 'localhost')
         . ';port=' . (int)($cfg['db_port'] ?? 3306) . ';charset=utf8mb4';
    $user = (string)($cfg['db_user'] ?? '');
    $pass = (string)($cfg['db_pass'] ?? '');
    try {
        return new PDO($dsn . ';dbname=' . $dbName, $user, $pass, $opts);
    } catch (Throwable $databaseError) {
        // The account may be allowed to create the database (for example WAMP's root account).
        $server = new PDO($dsn, $user, $pass, $opts);
        $server->exec('CREATE DATABASE IF NOT EXISTS `' . $dbName . '` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
        return new PDO($dsn . ';dbname=' . $dbName, $user, $pass, $opts);
    }
}

$driver = strtolower(trim((string)($cfg['db_driver'] ?? 'sqlite')));
if (!in_array($driver, ['sqlite', 'mysql'], true)) {
    fail("api/config.php: db_driver must be 'sqlite' or 'mysql'.", 500);
}
if ($driver === 'mysql' && !preg_match('/^[A-Za-z0-9_]{1,64}$/', (string)($cfg['db_name'] ?? ''))) {
    fail('The database name in api/config.php must contain only letters, numbers and underscores.', 500);
}

$pdoOptions = [
    PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES => false,
];

try {
    $pdo = ($driver === 'sqlite') ? ww_open_sqlite($cfg, $pdoOptions) : ww_open_mysql($cfg, $pdoOptions);
} catch (Throwable $e) {
    fail($driver === 'sqlite'
        ? 'Cannot open the built-in database file. Make sure the api/data folder exists and is writable (permission 755 or 775), then reload.'
        : 'Cannot connect to MySQL. Check api/config.php (host, port, username, password) and that the MySQL server is running. The MySQL user must be allowed to create the database on first use.', 500);
}

try {
    $pdo->exec($driver === 'sqlite' ? WW_DDL_SQLITE : WW_DDL_MYSQL);
} catch (Throwable $e) {
    fail('Cannot create the shared-storage table. Check that the database account can create tables.', 500);
}

$upsertSql = ($driver === 'sqlite')
    ? 'INSERT INTO ww_docs (collection, id, data) VALUES (?, ?, ?)
       ON CONFLICT(collection, id) DO UPDATE SET data = excluded.data, updated_at = CURRENT_TIMESTAMP'
    : 'INSERT INTO ww_docs (collection, id, data) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE data = VALUES(data)';

$action = $_GET['action'] ?? '';
$body = [];
if (in_array($action, ['set', 'delete', 'deleteFile'], true)) {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Use POST for this action.', 405);
    $raw = file_get_contents('php://input', false, null, 0, WW_MAX_JSON + 1);
    if (strlen((string)$raw) > WW_MAX_JSON) fail('Request is too large.', 413);
    $body = json_decode((string)$raw, true);
    if (!is_array($body)) fail('Request body must be JSON.');
}

try {
    switch ($action) {

    case 'ping': {
        $n = (int)$pdo->query("SELECT COUNT(*) FROM ww_docs WHERE collection = 'media'")->fetchColumn();
        respond([
            'ok' => true, 'media' => $n, 'storage' => $driver,
            'upload_max_filesize' => ini_get('upload_max_filesize'),
            'post_max_size' => ini_get('post_max_size'),
        ]);
    }

    case 'list': {
        $c = (string)($_GET['collection'] ?? '');
        if (!valid_collection($c)) fail('Bad collection name.');
        $st = $pdo->prepare('SELECT id, data FROM ww_docs WHERE collection = ?');
        $st->execute([$c]);
        $docs = [];
        foreach ($st->fetchAll() as $row) {
            $docs[] = ['id' => $row['id'], 'data' => decode_data($row['data'])];
        }
        respond(['docs' => $docs]);
    }

    case 'get': {
        $c = (string)($_GET['collection'] ?? ''); $i = (string)($_GET['id'] ?? '');
        if (!valid_collection($c) || !valid_id($i)) fail('Bad collection or id.');
        $st = $pdo->prepare('SELECT data FROM ww_docs WHERE collection = ? AND id = ?');
        $st->execute([$c, $i]);
        $row = $st->fetch();
        respond($row ? ['exists' => true, 'data' => decode_data($row['data'])] : ['exists' => false]);
    }

    case 'set': {
        $c = (string)($body['collection'] ?? ''); $i = (string)($body['id'] ?? '');
        if (!valid_collection($c) || !valid_id($i)) fail('Bad collection or id.');
        $data = $body['data'] ?? [];
        if (!is_array($data)) fail('data must be an object.');
        $json = json_encode($data, JSON_UNESCAPED_UNICODE);
        $st = $pdo->prepare($upsertSql);
        $st->execute([$c, $i, $json]);
        respond(['ok' => true]);
    }

    case 'delete': {
        $c = (string)($body['collection'] ?? ''); $i = (string)($body['id'] ?? '');
        if (!valid_collection($c) || !valid_id($i)) fail('Bad collection or id.');
        $st = $pdo->prepare('DELETE FROM ww_docs WHERE collection = ? AND id = ?');
        $st->execute([$c, $i]);
        respond(['ok' => true]);
    }

    case 'upload': {
        if ($_SERVER['REQUEST_METHOD'] !== 'POST') fail('Use POST for this action.', 405);
        if (empty($_FILES['file'])) {
            $len = (int)($_SERVER['CONTENT_LENGTH'] ?? 0);
            fail($len > 0 ? 'File is larger than the server upload limit. Ask the host to raise upload_max_filesize and post_max_size to 64M.' : 'No file received.', 413);
        }
        $f = $_FILES['file'];
        if ($f['error'] !== UPLOAD_ERR_OK) {
            fail($f['error'] === UPLOAD_ERR_INI_SIZE || $f['error'] === UPLOAD_ERR_FORM_SIZE
                ? 'File is larger than the server upload limit. Ask the host to raise upload_max_filesize to 64M.'
                : 'Upload failed (error ' . $f['error'] . ').', 413);
        }
        if ($f['size'] > WW_MAX_BYTES) fail('File is too large (50 MB limit).', 413);
        $mime = (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
        if (!isset(WW_MIME[$mime])) fail('This file type is not allowed. Use JPG, PNG, WEBP, GIF, MP4, MOV or WEBM.', 415);
        if (!is_dir($uploadDir) && !@mkdir($uploadDir, 0755, true) && !is_dir($uploadDir)) {
            fail('Cannot create the uploads folder on the server. Create an "uploads" folder beside index.html and make it writable.', 500);
        }
        $name = bin2hex(random_bytes(16)) . '.' . WW_MIME[$mime];
        if (!move_uploaded_file($f['tmp_name'], $uploadDir . '/' . $name)) {
            fail('Cannot save the file on the server. Check that the uploads folder is writable (permission 755 or 775).', 500);
        }
        respond(['id' => $name]);
    }

    case 'deleteFile': {
        $id = (string)($body['id'] ?? '');
        if (!preg_match('/^[a-f0-9]{32}\.(jpg|png|webp|gif|mp4|webm|mov)$/', $id)) fail('Bad file id.');
        $path = $uploadDir . '/' . $id;
        if (is_file($path)) unlink($path);
        respond(['ok' => true]);
    }

    default:
        fail('Unknown action.', 400);
    }
} catch (Throwable $e) {
    fail('Database error. Check api/config.php and the storage folder permissions.', 500);
}
