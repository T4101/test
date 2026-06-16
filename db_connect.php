<?php
// ============================================================
// M&N FORENSICS — DATABASE CONNECTION
// db_connect.php
// ============================================================
// ⚠ EDIT THESE FOUR LINES with your cPanel credentials
define('DB_HOST', 'localhost');
define('DB_NAME', 'mnforensics_db');   // e.g. cpanelusername_mnforensics
define('DB_USER', 'db_username');      // e.g. cpanelusername_dbuser
define('DB_PASS', 'your_db_password');
// ============================================================

function getDB(): PDO {
    static $pdo = null;
    if ($pdo === null) {
        try {
            $dsn = 'mysql:host=' . DB_HOST . ';dbname=' . DB_NAME . ';charset=utf8mb4';
            $options = [
                PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES   => false,
            ];
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            http_response_code(500);
            header('Content-Type: application/json');
            echo json_encode(['success' => false, 'error' => 'Database connection failed.']);
            exit;
        }
    }
    return $pdo;
}
