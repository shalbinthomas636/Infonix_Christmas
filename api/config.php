<?php
/*
 * Database settings for Winter Whispers.
 *
 * db_driver = 'sqlite' (DEFAULT, built in)
 *   The database is a single file inside this project (api/data/). It needs no
 *   database server, username or password, so it works on any PHP host as soon as
 *   the folder is uploaded. The file and its folder are created automatically.
 *
 * db_driver = 'mysql' (optional)
 *   Use a MySQL / MariaDB server instead (WAMP, or your host's MySQL). Fill in the
 *   db_* values below, or use setup.php to test and save them.
 */
return [
    'db_driver'   => 'sqlite',
    'sqlite_file' => 'data/winter_whispers.sqlite', // relative to the api/ folder

    // Used only when db_driver is 'mysql':
    'db_host' => 'localhost',
    'db_port' => 3306,
    'db_name' => 'winter_whispers',
    'db_user' => 'root',
    'db_pass' => '',
];
