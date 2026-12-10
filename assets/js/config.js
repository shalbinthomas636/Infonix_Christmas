/*
 * Winter Whispers - shared storage settings
 *
 * DEFAULT (PHP + MySQL on your web host): leave PHP_API as it is.
 *   The database settings go in api/config.php (see README.md). Nothing else to change here.
 *
 * Alternative (Supabase): leave PHP_API empty and fill in SUPABASE_URL and SUPABASE_ANON_KEY.
 * If both are empty, the site stores uploads on each device only (a warning bar is shown).
 */
window.WW_CONFIG = {
  PHP_API: 'api/index.php',   // PHP + MySQL shared storage (leave as is)
  UPLOADS_DIR: 'uploads/',    // where uploaded photos and videos are served from
  SUPABASE_URL: '',           // optional: only if you use Supabase instead
  SUPABASE_ANON_KEY: ''       // optional: only if you use Supabase instead
};
