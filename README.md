# Winter Whispers 2026 - Infonix Solutions

A live, shared Christmas countdown site. Everyone who opens the link can view the day's events, add photos, videos, wishes and quiz answers, edit captions and delete uploads. Uploads are stored in a MySQL database and in an `uploads/` folder, so every visitor sees the same content from any device. **No sign-in is needed.**

## Folder structure

```text
index.html, status.html         the pages
setup.php                       optional database connection setup
assets/                         styles, scripts, images
api/index.php                   shared storage API (PHP + MySQL)
api/config.php                  WAMP-default database settings (editable)
api/installed.lock              created by setup.php; locks the setup page
api/schema.sql                  table definition (optional, phpMyAdmin)
uploads/                        photos and videos added by visitors
.user.ini                       allows uploads up to 64 MB per file
```

## Requirements

- WAMP with Apache, PHP 7.4+ and the PDO MySQL extension enabled.
- MySQL 5.7+ or MariaDB 10.3+. The API uses `utf8mb4`.

## Run on WAMP (automatic local setup)

1. Start **Apache** and **MySQL** in the WAMP tray menu.
2. Copy the project folder into WAMP's `www` directory, keeping `api/`, `assets/` and `uploads/` together.
3. Open `http://localhost/Winter_Whispers_PHP_MySQL/` (use the actual folder name if different).

The default connection in `api/config.php` uses `localhost:3306`, MySQL user `root` and an empty password, as in a standard WAMP installation. On the first visit, the PHP API creates the `winter_whispers` database and its shared-storage table automatically. **No phpMyAdmin or setup page is needed.** Open `status.html` through the same WAMP URL to verify the API, database and upload links.

### Let other users on your network see uploads

Uploads and content are stored on the WAMP server and shared by every visitor using that same server URL. For users on the same local network, share the host computer's LAN address, for example `http://192.168.1.20/Winter_Whispers_PHP_MySQL/`—not `localhost`, since that refers to each visitor's own computer. Allow Apache through Windows Firewall and make sure WAMP is configured to accept LAN connections. Users outside your network need a publicly reachable PHP/MySQL host; a local WAMP address is not available on the public internet.

Do not open `index.html` directly from File Explorer (`file://`) or use VS Code Live Server. Those do not execute PHP, so the shared API cannot be reached. Netlify and Vercel static hosting also do not run this PHP API.

## Different WAMP credentials or PHP hosting

If MySQL uses a password, a different port, or a non-default username, edit the values in `api/config.php` or open `setup.php` through WAMP and enter the connection details. The configured MySQL account needs permission to create the database the first time (or create `winter_whispers` in phpMyAdmin first), and to create tables and read/write rows. For a PHP web host, use its database host, name, username and password; `setup.php` remains available to test and save those values.

## Upload size

Photos and videos can be up to 50 MB each. `.user.ini` asks PHP for a 64 MB limit. If `status.html` shows a lower limit, raise `upload_max_filesize` and `post_max_size` to 64M in WAMP's PHP settings (or ask your PHP host), then restart Apache.

## Keeping it working

- **Backups.** Back up the `winter_whispers` database (phpMyAdmin > *Export*) and the `uploads/` folder.
- **Storage.** The server needs enough disk space for uploaded photos and videos. Compress large videos before uploading.
- **Privacy.** Anyone with the link can add, edit and delete uploads. Share the link only with your team.
- **Quiz answers** are stored in the database and shown on the page only after "Publish the answer" is ticked. They are not encrypted.

## Other servers (Nginx, VPS)

`.htaccess` files only work on Apache. On Nginx, add these rules so that `api/config.php` cannot be downloaded and PHP files in `uploads/` cannot run:

```nginx
location ~ ^/api/config\.php$ { deny all; }
location ~ ^/uploads/.*\.(php|phtml|phar)$ { deny all; }
```

## Changing the database back to Supabase (optional)

In `assets/js/config.js`, leave `PHP_API` empty and fill in `SUPABASE_URL` and `SUPABASE_ANON_KEY`. Run `supabase-setup.sql` in the Supabase SQL Editor as before.

## Local test without WAMP

With PHP, the PDO MySQL extension and MySQL running, run `php -S localhost:8000` in this folder and open http://localhost:8000. The API uses the same WAMP-default credentials and creates the database automatically. The built-in server ignores `.htaccess` and `.user.ini`, so the upload limit will show as the PHP default there.

## External resources

The page loads Google Fonts and GSAP from public CDNs, so it needs an internet connection for those.
