# Winter Whispers 2026 - Infonix Solutions

A live, shared Christmas countdown site. Everyone who opens the link can view the day's events, add photos, videos, wishes and quiz answers, edit captions and delete uploads. Uploads are stored in a built-in database and in an `uploads/` folder, so every visitor sees the same content from any device. **No sign-in is needed.**

## Folder structure

```text
index.html, status.html         the pages
setup.php                       optional: switch to MySQL (not needed for the built-in database)
assets/                         styles, scripts, images
api/index.php                   shared storage API (PHP)
api/config.php                  database settings (built-in SQLite by default)
api/schema.sql                  table definition (optional, MySQL only)
api/data/                       built-in database file (created automatically, kept private)
uploads/                        photos and videos added by visitors
.user.ini                       allows uploads up to 64 MB per file
```

## Requirements

- Any PHP host or local server with **PHP 7.4+** and the **PDO SQLite** extension (enabled on almost every host). No database server, username or password is needed.
- Apache is recommended, because the `.htaccess` files keep the database and settings private. For Nginx, see "Other servers" below.

## Put it online (live host)

1. Upload the whole project folder to your host (for example the `public_html` folder, or a subfolder of it). Keep `api/`, `assets/` and `uploads/` together, and keep `index.html` beside `api/index.php`.
2. Make sure `api/` and `uploads/` are writable (permission 755, or 775 if the host requires it).
3. Open `https://your-domain.example/your-folder/status.html`. Every check should show **PASS**. The first visit creates `api/data/winter_whispers.sqlite` and the table automatically.
4. Share the address of `index.html`. Everyone who opens it sees the same content.

Netlify and Vercel are static hosts and do not run PHP, so this site cannot run on them. Use a PHP host.

## Run locally on WAMP or XAMPP

1. Copy the project folder into WAMP's `www` directory (or XAMPP's `htdocs`).
2. Open `http://localhost/Winter_Whispers_PHP_MySQL/` (use the actual folder name if different). MySQL does not need to be running.
3. Open `status.html` through the same URL to verify the API, database and upload links.

To let other devices on your network see the uploads, use the host computer's LAN address, for example `http://192.168.1.20/Winter_Whispers_PHP_MySQL/`, not `localhost`. Allow Apache through the firewall. Users outside your network need a publicly reachable host.

Do not open `index.html` directly from File Explorer (`file://`) or use VS Code Live Server. Those do not run PHP, so the shared API cannot be reached.

## Database

- **Built-in (default).** `api/config.php` has `db_driver = 'sqlite'`. The database is the single file `api/data/winter_whispers.sqlite`. It is created automatically, and `api/data/.htaccess` blocks downloads of it.
- **MySQL / MariaDB (optional).** Set `db_driver` to `'mysql'` in `api/config.php` and fill in `db_host`, `db_port`, `db_name`, `db_user` and `db_pass`, or open `setup.php` through the site to test and save those values. The database account needs permission to create tables and read and write rows (and to create the database, if it does not exist yet).

To check which database is in use, open `api/index.php?action=ping`. The `storage` value shows `sqlite` or `mysql`.

## Upload size

Photos and videos can be up to 50 MB each. `.user.ini` asks PHP for a 64 MB limit. If `status.html` shows a lower limit, raise `upload_max_filesize` and `post_max_size` to 64M in your host's PHP settings (or ask the host), then reload.

## Keeping it working

- **Backups.** Copy the whole `api/data/` folder (it holds the database) and the `uploads/` folder. For MySQL, export the database instead (phpMyAdmin > *Export*).
- **Storage.** The server needs enough disk space for uploaded photos and videos. Compress large videos before uploading.
- **Privacy.** Anyone with the link can add, edit and delete uploads. Share the link only with your team.
- **Quiz answers** are stored in the database and shown on the page only after "Publish the answer" is ticked. They are not encrypted.

## Other servers (Nginx, VPS)

`.htaccess` files only work on Apache. On Nginx, add these rules so that the settings and database cannot be downloaded and PHP files in `uploads/` cannot run:

```nginx
location ~ ^/api/config\.php$ { deny all; }
location ^~ /api/data/ { deny all; }
location ~ ^/uploads/.*\.(php|phtml|phar)$ { deny all; }
```

## Changing the database back to Supabase (optional)

In `assets/js/config.js`, leave `PHP_API` empty and fill in `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Run `supabase-setup.sql` in the Supabase SQL Editor as before.

## Local test without WAMP

With PHP and the PDO SQLite extension installed, run `php -S localhost:8000` in this folder and open http://localhost:8000. The built-in server ignores `.htaccess` and `.user.ini`, so the upload limit will show as the PHP default there.

## External resources

The page loads Google Fonts and GSAP from public CDNs, so it needs an internet connection for those.
