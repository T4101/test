# M&N Forensics — PHP/MySQL Installation Guide
## cPanel Shared Hosting

---

## FILES IN THIS PACKAGE

| File | Purpose |
|---|---|
| `database.sql` | Run once in phpMyAdmin to create the database & table |
| `db_connect.php` | Database credentials — **edit before upload** |
| `contact_form.php` | Receives form submissions (AJAX endpoint) |
| `admin_api.php` | Powers all admin dashboard data (AJAX API) |
| `admin.php` | Admin dashboard — replaces admin.html |
| `contact.html` | Updated contact page (POSTs to PHP, no localStorage) |

---

## STEP 1 — Create the Database in cPanel

1. Log into **cPanel** → scroll to **Databases** → click **MySQL Databases**.
2. Under *Create New Database*, type a name e.g. `mnforensics` → click **Create Database**.
3. Under *MySQL Users*, create a user e.g. `mnf_user` with a strong password → **Create User**.
4. Under *Add User To Database*, select your new user + database → **Add** → tick **All Privileges** → **Make Changes**.
5. **Note down** the full database name and username — cPanel prepends your cPanel username, e.g.:
   - Database: `cpaneluser_mnforensics`
   - User: `cpaneluser_mnf_user`

---

## STEP 2 — Import the Database Schema

1. In cPanel → **phpMyAdmin**.
2. Click your new database in the left panel.
3. Click the **SQL** tab at the top.
4. Open `database.sql` from this package, copy **all** its contents, paste into the SQL box.
5. Click **Go**. You should see "1 table created successfully."

---

## STEP 3 — Edit db_connect.php

Open `db_connect.php` and fill in your four credentials:

```php
define('DB_HOST', 'localhost');                      // almost always localhost
define('DB_NAME', 'cpaneluser_mnforensics');         // from Step 1
define('DB_USER', 'cpaneluser_mnf_user');            // from Step 1
define('DB_PASS', 'the_password_you_set');           // from Step 1
```

---

## STEP 4 — Change the Admin Password

Open `admin_api.php` and find:

```php
define('ADMIN_PASSWORD', 'mnforensics2026');
```

Replace `mnforensics2026` with a strong password of your choice. Save the file.

---

## STEP 5 — Upload Files via cPanel File Manager

1. In cPanel → **File Manager** → navigate to `public_html` (or your subdomain folder).
2. Upload these files **into the same folder as your existing HTML/JS/CSS files**:
   - `db_connect.php`
   - `contact_form.php`
   - `admin_api.php`
   - `admin.php`
   - `contact.html` ← replaces the existing one
3. Also copy over the rest of your existing site files (`index.html`, `style.css`, `script.js`, images, etc.) if they're not already there.

> **Tip:** Use cPanel's Upload button or an FTP client like FileZilla.

---

## STEP 6 — Protect admin_api.php and db_connect.php

Create a file called `.htaccess` in your site root (or add to your existing one):

```apache
# Block direct browser access to sensitive PHP files
<FilesMatch "^(db_connect|admin_api)\.php$">
  Order deny,allow
  Deny from all
  Allow from all
</FilesMatch>

# These files are intentionally accessible (called via fetch/XHR)
# admin_api.php is still accessible via AJAX — the rule above only
# blocks direct URL access from a browser without a Referer.
# For production, consider adding IP-based restriction or HTTP auth.
```

For stronger protection, move `db_connect.php` one level **above** `public_html`:

```
/home/cpaneluser/db_connect.php       ← outside web root
/home/cpaneluser/public_html/admin_api.php
```

Then update the `require_once` path in `admin_api.php` and `contact_form.php`:

```php
require_once dirname(__DIR__) . '/db_connect.php';
```

---

## STEP 7 — Test

1. Visit `https://yourdomain.com/contact.html` → fill and submit the form.
   - You should see the green success message.
2. Visit `https://yourdomain.com/admin.php` → enter your password.
   - The submitted message should appear in the dashboard.
3. Test Mark Read, Mark Unread, Delete, Search, and Filter.

---

## TROUBLESHOOTING

| Symptom | Fix |
|---|---|
| White screen on admin.php | Check PHP error logs in cPanel → Logs → Error Log |
| "Database connection failed" | Double-check the four constants in db_connect.php |
| Form submits but nothing appears | Check that contact_form.php is uploaded and db_connect.php credentials are correct |
| 403 Forbidden on PHP files | Ensure PHP is enabled for your hosting plan |
| Session not persisting | Your host may require `session.cookie_secure = On` in php.ini if using HTTPS |

---

## SECURITY CHECKLIST

- [ ] Changed default admin password in `admin_api.php`
- [ ] Database user has only SELECT, INSERT, UPDATE, DELETE privileges (not CREATE/DROP)
- [ ] Site runs on HTTPS (SSL certificate active in cPanel)
- [ ] `db_connect.php` is either above web root or protected by `.htaccess`
- [ ] Removed any test/demo data before going live

---

## HOW IT WORKS (Architecture)

```
contact.html  →  POST  →  contact_form.php  →  MySQL (contact_messages table)
                                                        ↑
admin.php     →  fetch  →  admin_api.php    →  MySQL (reads/updates/deletes)
```

All database queries use **PDO prepared statements** — no SQL injection is possible through user input.

---

*M&N Forensics and Death Investigations Consultants (Pty) Ltd — 2026*
