<?php
// ============================================================
// M&N FORENSICS — CONTACT FORM ENDPOINT
// contact_form.php
// Receives POST from contact.html and saves to MySQL.
// ============================================================

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');          // tighten to your domain in production
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST')    { http_response_code(405); echo json_encode(['success'=>false,'error'=>'Method not allowed']); exit; }

require_once __DIR__ . '/db_connect.php';

// ── Sanitise & validate ──────────────────────────────────────
function clean(string $v): string { return trim(strip_tags($v)); }

$name    = clean($_POST['fname']    ?? '');
$email   = clean($_POST['femail']   ?? '');
$phone   = clean($_POST['fphone']   ?? '');
$service = clean($_POST['fservice'] ?? '');
$subject = clean($_POST['fsubject'] ?? '');
$message = clean($_POST['fmessage'] ?? '');

$errors = [];
if ($name    === '')                        $errors[] = 'Full name is required.';
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'A valid email address is required.';
if ($subject === '')                        $errors[] = 'Subject is required.';
if ($message === '')                        $errors[] = 'Message is required.';
if (strlen($message) > 5000)               $errors[] = 'Message must be under 5000 characters.';

if (!empty($errors)) {
    http_response_code(422);
    echo json_encode(['success'=>false,'errors'=>$errors]);
    exit;
}

// ── Insert ───────────────────────────────────────────────────
try {
    $db  = getDB();
    $sql = 'INSERT INTO contact_messages
              (full_name, email, phone, service, subject, message, date_submitted, read_status)
            VALUES
              (:full_name, :email, :phone, :service, :subject, :message, NOW(), 0)';
    $stmt = $db->prepare($sql);
    $stmt->execute([
        ':full_name' => $name,
        ':email'     => $email,
        ':phone'     => $phone ?: null,
        ':service'   => $service ?: null,
        ':subject'   => $subject,
        ':message'   => $message,
    ]);
    echo json_encode(['success'=>true,'id'=>$db->lastInsertId()]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode(['success'=>false,'error'=>'Could not save message. Please try again.']);
}
