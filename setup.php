<?php
/*
 * Winter Whispers - one-time setup for MySQL / MariaDB (optional).
 * The site already works without this page: it uses the built-in SQLite database in api/data/.
 * Use this page only if you want MySQL instead. It tests the existing database, creates the
 * table, saves api/config.php (db_driver = 'mysql') and then locks itself.
 */
declare(strict_types=1);
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

$root    = __DIR__;
$cfgPath = $root . '/api/config.php';
$lock    = $root . '/api/installed.lock';

const WW_DDL = "CREATE TABLE IF NOT EXISTS ww_docs (
    collection VARCHAR(40)  NOT NULL,
    id         VARCHAR(120) NOT NULL,
    data       LONGTEXT     NOT NULL,
    updated_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (collection, id),
    KEY ww_collection_idx (collection)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci";

function h($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }

function page(string $title, string $body): void {
    echo '<!doctype html><html lang="en"><head><meta charset="utf-8">'
       . '<meta name="viewport" content="width=device-width,initial-scale=1"><title>' . h($title) . '</title>'
       . '<style>body{font:16px/1.5 system-ui,sans-serif;max-width:560px;margin:30px auto;padding:0 16px;color:#1b2a22;background:#f4f8f5}'
       . 'h1{font-size:22px}label{display:block;margin-top:14px;font-weight:600}'
       . 'input{width:100%;box-sizing:border-box;padding:10px;font:inherit;border:1px solid #9bb5a4;border-radius:8px;margin-top:4px;background:#fff}'
       . 'button,.btn{margin-top:20px;padding:12px 20px;font:inherit;border:0;border-radius:8px;background:#14573d;color:#fff;cursor:pointer;text-decoration:none;display:inline-block}'
       . '.err{background:#fff3f2;border:1px solid #b3261e;padding:12px;border-radius:8px;margin:12px 0}'
       . '.ok{background:#eef8f2;border:1px solid #2f9d6b;padding:12px;border-radius:8px;margin:12px 0}'
       . 'small{color:#49604f;display:block;margin-top:4px}</style></head><body>' . $body . '</body></html>';
    exit;
}

// Already set up: do nothing else.
if (is_file($lock)) {
    page('Setup done', '<h1>Setup is already done</h1><p>The site is ready.</p>'
        . '<a class="btn" href="index.html">Open the site</a> &nbsp; <a class="btn" href="status.html">Connection check</a>');
}

$vals = ['host' => 'localhost', 'port' => '3306', 'name' => '', 'user' => ''];
$errors = [];
$saved = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $vals['host'] = trim((string)($_POST['host'] ?? ''));
    $vals['port'] = trim((string)($_POST['port'] ?? ''));
    $vals['name'] = trim((string)($_POST['name'] ?? ''));
    $vals['user'] = trim((string)($_POST['user'] ?? ''));
    $pass = (string)($_POST['pass'] ?? '');

    if ($vals['host'] === '') $errors[] = 'Enter the database host (usually localhost).';
    if (!ctype_digit($vals['port']) || (int)$vals['port'] < 1 || (int)$vals['port'] > 65535) $errors[] = 'The port must be a number, usually 3306.';
    if (!preg_match('/^[A-Za-z0-9_]{1,64}$/', $vals['name'])) $errors[] = 'Enter a database name using only letters, numbers and underscores (up to 64 characters).';
    if ($vals['user'] === '') $errors[] = 'Enter the MySQL database username.';
    if (!is_dir($root . '/api') || !is_writable($root . '/api')) {
        $errors[] = 'The api folder cannot be written to. In File Manager, right-click the api folder, choose Change Permissions and set 755 (or 775).';
    }

    if (!$errors) {
        try {
            $pdo = new PDO(
                'mysql:host=' . $vals['host'] . ';port=' . $vals['port'] . ';dbname=' . $vals['name'] . ';charset=utf8mb4',
                $vals['user'], $pass,
                [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                 PDO::ATTR_EMULATE_PREPARES => false, PDO::ATTR_TIMEOUT => 8]
            );
            $pdo->exec(WW_DDL);
            // Write, read back and delete one test row to prove the account can do everything the site needs.
            $probe = 'setup-' . bin2hex(random_bytes(6));
            $pdo->prepare('INSERT INTO ww_docs (collection, id, data) VALUES (?, ?, ?)')->execute(['_setup', $probe, '{"ok":1}']);
            $st = $pdo->prepare('SELECT data FROM ww_docs WHERE collection = ? AND id = ?');
            $st->execute(['_setup', $probe]);
            if (!$st->fetch()) throw new RuntimeException('test row could not be read back');
            $pdo->prepare('DELETE FROM ww_docs WHERE collection = ? AND id = ?')->execute(['_setup', $probe]);
        } catch (Throwable $e) {
            $errors[] = 'Could not connect to or use the database. Check that the MySQL service is running, the database already exists, '
                      . 'and the configured user has permissions to create tables and read/write rows. (' . h($e->getMessage()) . ')';
        }
    }

    if (!$errors) {
        $cfg = "<?php\n/* Database settings for Winter Whispers. Written by setup.php (MySQL). */\nreturn [\n"
             . "    'db_driver' => 'mysql',\n"
             . "    'db_host' => " . var_export($vals['host'], true) . ",\n"
             . "    'db_port' => " . (int)$vals['port'] . ",\n"
             . "    'db_name' => " . var_export($vals['name'], true) . ",\n"
             . "    'db_user' => " . var_export($vals['user'], true) . ",\n"
             . "    'db_pass' => " . var_export($pass, true) . ",\n];\n";
        $tmp = $cfgPath . '.tmp';
        if (file_put_contents($tmp, $cfg) === false || !rename($tmp, $cfgPath)) {
            $errors[] = 'The settings could not be saved to api/config.php. Check the folder permissions and try again.';
        } else {
            file_put_contents($lock, date('c'));
            $saved = true;
        }
    }
}

if ($saved) {
    page('Setup complete', '<h1>Setup complete</h1>'
        . '<div class="ok">The database is connected and the table is ready. Shared uploads now work for everyone.</div>'
        . '<p>This setup page is now locked and will not open again.</p>'
        . '<a class="btn" href="index.html">Open the site</a> &nbsp; <a class="btn" href="status.html">Connection check</a>');
}

$errHtml = '';
foreach ($errors as $e) $errHtml .= '<div class="err">' . $e . '</div>';

page('Winter Whispers setup', '<h1>Winter Whispers: one-time setup</h1>'
    . '<p>Optional: use this only if you want MySQL instead of the built-in database. Enter your MySQL connection details. The database must already exist.</p>'
    . $errHtml
    . '<form method="post" action="setup.php" autocomplete="off">'
    . '<label>Database host<input name="host" value="' . h($vals['host']) . '" required><small>Usually <b>localhost</b>.</small></label>'
    . '<label>Port<input name="port" value="' . h($vals['port']) . '" required><small>Usually 3306.</small></label>'
    . '<label>Database name<input name="name" value="' . h($vals['name']) . '" required></label>'
    . '<label>Database username<input name="user" value="' . h($vals['user']) . '" required></label>'
    . '<label>Database password<input name="pass" type="password" required></label>'
    . '<button type="submit">Test and save</button>'
    . '</form>');
