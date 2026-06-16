<?php
// ============================================================
// M&N FORENSICS — ADMIN API
// admin_api.php
// Handles all dashboard data requests (JSON API).
// ============================================================

session_start();
header('Content-Type: application/json');

require_once __DIR__ . '/db_connect.php';

// ── Config ───────────────────────────────────────────────────
// ⚠ Change this password before going live
define('ADMIN_PASSWORD', 'mnforensics2026');

// ── Auth helper ──────────────────────────────────────────────
function requireAuth(): void {
    if (empty($_SESSION['mnf_admin'])) {
        http_response_code(401);
        echo json_encode(['success'=>false,'error'=>'Unauthorised']);
        exit;
    }
}

function jsonOk(mixed $data = []): void {
    echo json_encode(array_merge(['success'=>true], is_array($data) ? $data : ['data'=>$data]));
    exit;
}

function jsonErr(string $msg, int $code = 400): void {
    http_response_code($code);
    echo json_encode(['success'=>false,'error'=>$msg]);
    exit;
}

// ── Route ────────────────────────────────────────────────────
$action = $_GET['action'] ?? $_POST['action'] ?? '';

switch ($action) {

    // ── LOGIN ──────────────────────────────────────────────
    case 'login':
        $pwd = $_POST['password'] ?? '';
        if ($pwd === ADMIN_PASSWORD) {
            $_SESSION['mnf_admin'] = true;
            jsonOk(['message'=>'Logged in']);
        } else {
            jsonErr('Incorrect password.', 401);
        }

    // ── LOGOUT ─────────────────────────────────────────────
    case 'logout':
        session_destroy();
        jsonOk(['message'=>'Logged out']);

    // ── CHECK SESSION ──────────────────────────────────────
    case 'check':
        jsonOk(['authenticated' => !empty($_SESSION['mnf_admin'])]);

    // ── MESSAGES LIST ──────────────────────────────────────
    case 'messages':
        requireAuth();
        $db = getDB();

        $search = trim($_GET['search'] ?? '');
        $status = $_GET['status']  ?? 'all';
        $svc    = $_GET['service'] ?? 'all';
        $page   = max(1, (int)($_GET['page'] ?? 1));
        $limit  = 30;
        $offset = ($page - 1) * $limit;

        $where  = ['1=1'];
        $params = [];

        if ($search !== '') {
            $where[]  = '(full_name LIKE :s1 OR email LIKE :s2 OR subject LIKE :s3 OR message LIKE :s4)';
            $like = '%' . $search . '%';
            $params[':s1'] = $like; $params[':s2'] = $like;
            $params[':s3'] = $like; $params[':s4'] = $like;
        }
        if ($status === 'unread') { $where[] = 'read_status = 0'; }
        if ($status === 'read')   { $where[] = 'read_status = 1'; }
        if ($svc !== 'all' && $svc !== '') {
            $where[]      = 'service = :svc';
            $params[':svc'] = $svc;
        }

        $whereSQL = implode(' AND ', $where);

        // Stats
        $stats = $db->query('SELECT
            COUNT(*) AS total,
            SUM(read_status=0) AS unread,
            SUM(DATE(date_submitted)=CURDATE()) AS today
          FROM contact_messages')->fetch();

        // Top service
        $topRow = $db->query('SELECT service, COUNT(*) AS cnt FROM contact_messages
            WHERE service IS NOT NULL AND service <> ""
            GROUP BY service ORDER BY cnt DESC LIMIT 1')->fetch();
        $stats['top_service'] = $topRow ? $topRow['service'] : null;

        // Count filtered
        $stmtCount = $db->prepare("SELECT COUNT(*) FROM contact_messages WHERE $whereSQL");
        $stmtCount->execute($params);
        $total_filtered = (int)$stmtCount->fetchColumn();

        // Data
        $stmtData = $db->prepare("SELECT * FROM contact_messages WHERE $whereSQL
            ORDER BY date_submitted DESC LIMIT :lim OFFSET :off");
        foreach ($params as $k => $v) $stmtData->bindValue($k, $v);
        $stmtData->bindValue(':lim', $limit, PDO::PARAM_INT);
        $stmtData->bindValue(':off', $offset, PDO::PARAM_INT);
        $stmtData->execute();
        $messages = $stmtData->fetchAll();

        jsonOk([
            'messages'       => $messages,
            'total_filtered' => $total_filtered,
            'page'           => $page,
            'limit'          => $limit,
            'stats'          => $stats,
        ]);

    // ── MARK READ / UNREAD ─────────────────────────────────
    case 'mark_read':
        requireAuth();
        $id     = (int)($_POST['id'] ?? 0);
        $status = (int)(bool)($_POST['read_status'] ?? 0);
        if (!$id) jsonErr('Invalid ID.');
        $db = getDB();
        $stmt = $db->prepare('UPDATE contact_messages SET read_status=:s WHERE id=:id');
        $stmt->execute([':s'=>$status, ':id'=>$id]);
        jsonOk();

    // ── MARK ALL READ ──────────────────────────────────────
    case 'mark_all_read':
        requireAuth();
        getDB()->exec('UPDATE contact_messages SET read_status=1');
        jsonOk();

    // ── DELETE ONE ─────────────────────────────────────────
    case 'delete':
        requireAuth();
        $id = (int)($_POST['id'] ?? 0);
        if (!$id) jsonErr('Invalid ID.');
        $db = getDB();
        $stmt = $db->prepare('DELETE FROM contact_messages WHERE id=:id');
        $stmt->execute([':id'=>$id]);
        jsonOk();

    // ── DELETE ALL ─────────────────────────────────────────
    case 'delete_all':
        requireAuth();
        getDB()->exec('DELETE FROM contact_messages');
        getDB()->exec('ALTER TABLE contact_messages AUTO_INCREMENT = 1');
        jsonOk();

    // ── AUTO-MARK READ ON OPEN ─────────────────────────────
    case 'auto_read':
        requireAuth();
        $id = (int)($_POST['id'] ?? 0);
        if (!$id) jsonErr('Invalid ID.');
        $db = getDB();
        $stmt = $db->prepare('UPDATE contact_messages SET read_status=1 WHERE id=:id AND read_status=0');
        $stmt->execute([':id'=>$id]);
        jsonOk();

    default:
        jsonErr('Unknown action.', 404);
}
