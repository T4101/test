<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Admin Dashboard | M&amp;N Forensics</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Source+Serif+4:opsz,wght@8..60,400;8..60,600;8..60,700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');

  :root {
    --navy:#06142e; --navy-2:#0c2249; --gold:#c9a13b; --gold-soft:#e3c878;
    --paper:#f4f1e9; --ink:#1b1d22; --ink-soft:#5a5e6b; --line:#d9d2c1;
    --green:#1a7a4a; --red:#9c2b2b;
    --serif:'Source Serif 4',Georgia,serif;
    --sans:'Inter',Arial,sans-serif;
    --mono:'JetBrains Mono',monospace;
  }
  *{margin:0;padding:0;box-sizing:border-box;}
  body{font-family:var(--sans);background:var(--navy);color:#eef1f8;min-height:100vh;}

  /* LOGIN */
  #login-screen{display:flex;align-items:center;justify-content:center;min-height:100vh;padding:24px;}
  .login-box{background:var(--navy-2);border:1px solid rgba(201,161,59,.25);border-radius:4px;padding:48px 40px;width:100%;max-width:400px;text-align:center;}
  .login-box img{width:72px;height:72px;border-radius:50%;border:2px solid var(--gold);margin:0 auto 20px;display:block;object-fit:cover;}
  .login-box h1{font-family:var(--serif);font-size:22px;color:#fff;margin-bottom:4px;}
  .login-box .sub{font-family:var(--mono);font-size:10px;letter-spacing:.18em;color:var(--gold);text-transform:uppercase;margin-bottom:32px;}
  .login-box label{display:block;text-align:left;font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#aab6cf;margin-bottom:6px;}
  .login-box input{width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.15);border-radius:2px;padding:12px 14px;color:#fff;font-family:var(--sans);font-size:15px;margin-bottom:18px;outline:none;transition:.2s;}
  .login-box input:focus{border-color:var(--gold);background:rgba(255,255,255,.09);}
  .login-box button{width:100%;background:var(--gold);color:var(--navy);border:none;border-radius:2px;padding:13px;font-family:var(--sans);font-weight:700;font-size:13px;letter-spacing:.1em;text-transform:uppercase;cursor:pointer;transition:.2s;margin-top:4px;}
  .login-box button:hover{background:var(--gold-soft);}
  .login-error{background:rgba(156,43,43,.2);border:1px solid rgba(156,43,43,.5);color:#f1a1a1;padding:10px 14px;border-radius:2px;font-size:13px;margin-bottom:16px;display:none;}

  /* SPINNER */
  .spinner{display:inline-block;width:16px;height:16px;border:2px solid rgba(255,255,255,.3);border-top-color:#fff;border-radius:50%;animation:spin .7s linear infinite;vertical-align:middle;margin-right:6px;}
  @keyframes spin{to{transform:rotate(360deg)}}

  /* DASHBOARD */
  #dashboard{display:none;}
  .dash-header{background:var(--navy-2);border-bottom:1px solid rgba(201,161,59,.2);padding:16px 32px;display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap;position:sticky;top:0;z-index:100;}
  .dash-brand{display:flex;align-items:center;gap:14px;}
  .dash-brand img{width:44px;height:44px;border-radius:50%;border:1.5px solid var(--gold);object-fit:cover;}
  .dash-brand-text h2{font-family:var(--serif);font-size:18px;color:#fff;line-height:1.1;}
  .dash-brand-text p{font-family:var(--mono);font-size:9.5px;letter-spacing:.16em;color:var(--gold);text-transform:uppercase;margin-top:2px;}
  .dash-header-right{display:flex;align-items:center;gap:14px;}
  .badge-unread{background:var(--gold);color:var(--navy);font-family:var(--mono);font-size:12px;font-weight:700;padding:3px 10px;border-radius:30px;}
  .btn-logout{background:none;border:1px solid rgba(255,255,255,.2);color:#aab6cf;padding:8px 16px;border-radius:2px;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:.2s;}
  .btn-logout:hover{border-color:var(--gold);color:var(--gold);}
  .dash-body{padding:32px;max-width:1100px;margin:0 auto;}

  /* STATS */
  .stats-row{display:grid;grid-template-columns:repeat(4,1fr);gap:16px;margin-bottom:36px;}
  .stat-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);border-radius:4px;padding:22px 20px;text-align:center;}
  .stat-card .val{font-family:var(--serif);font-size:36px;font-weight:700;color:var(--gold);line-height:1;margin-bottom:6px;}
  .stat-card .lbl{font-family:var(--mono);font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#7c8aab;}

  /* TOOLBAR */
  .toolbar{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:20px;}
  .toolbar-title{font-family:var(--serif);font-size:20px;color:#fff;}
  .toolbar-actions{display:flex;gap:10px;flex-wrap:wrap;}
  .tb-btn{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);color:#c4cee5;padding:8px 16px;border-radius:2px;font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:.2s;display:flex;align-items:center;gap:7px;}
  .tb-btn:hover{background:rgba(201,161,59,.15);border-color:var(--gold);color:var(--gold);}
  .tb-btn.danger:hover{background:rgba(156,43,43,.2);border-color:rgba(156,43,43,.6);color:#f1a1a1;}

  /* FILTER */
  .filter-row{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:20px;}
  .filter-row input,.filter-row select{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);border-radius:2px;padding:9px 14px;color:#eef1f8;font-family:var(--sans);font-size:13.5px;outline:none;transition:.2s;}
  .filter-row input{flex:1;min-width:200px;}
  .filter-row input:focus,.filter-row select:focus{border-color:var(--gold);}
  .filter-row select option{background:var(--navy-2);}

  /* MESSAGES */
  .msg-list{display:flex;flex-direction:column;gap:14px;}
  .msg-card{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.09);border-radius:4px;overflow:hidden;transition:border-color .2s;}
  .msg-card:hover{border-color:rgba(201,161,59,.35);}
  .msg-card.unread{border-left:3px solid var(--gold);}
  .msg-head{display:flex;align-items:center;gap:16px;padding:16px 20px;cursor:pointer;flex-wrap:wrap;}
  .msg-avatar{width:42px;height:42px;border-radius:50%;background:var(--navy-2);border:1.5px solid rgba(201,161,59,.4);display:flex;align-items:center;justify-content:center;font-family:var(--serif);font-weight:700;font-size:17px;color:var(--gold);flex-shrink:0;}
  .msg-meta{flex:1;min-width:0;}
  .msg-name{font-weight:700;font-size:15px;color:#fff;margin-bottom:2px;}
  .msg-subject{font-size:13px;color:#aab6cf;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
  .msg-tags{display:flex;align-items:center;gap:8px;flex-shrink:0;}
  .tag{font-family:var(--mono);font-size:10px;letter-spacing:.1em;text-transform:uppercase;padding:3px 9px;border-radius:2px;font-weight:600;}
  .tag-service{background:rgba(201,161,59,.15);color:var(--gold-soft);border:1px solid rgba(201,161,59,.3);}
  .tag-new{background:rgba(26,122,74,.2);color:#5de8a0;border:1px solid rgba(26,122,74,.4);}
  .tag-read{background:rgba(255,255,255,.06);color:#7c8aab;border:1px solid rgba(255,255,255,.1);}
  .msg-date{font-family:var(--mono);font-size:10px;color:#7c8aab;white-space:nowrap;flex-shrink:0;}
  .msg-body{max-height:0;overflow:hidden;transition:max-height .35s ease;border-top:0 solid rgba(255,255,255,.07);}
  .msg-body.open{max-height:600px;border-top-width:1px;}
  .msg-body-inner{padding:20px 22px 22px;display:grid;grid-template-columns:1fr 1fr;gap:16px 30px;}
  .msg-field label{font-family:var(--mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--gold);display:block;margin-bottom:4px;}
  .msg-field p{font-size:14px;color:#c4cee5;line-height:1.55;}
  .msg-field.full{grid-column:1 / -1;}
  .msg-actions{display:flex;gap:10px;grid-column:1 / -1;padding-top:10px;border-top:1px solid rgba(255,255,255,.07);}
  .msg-btn{background:none;border:1px solid rgba(255,255,255,.14);color:#aab6cf;padding:7px 14px;border-radius:2px;font-size:11.5px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:.2s;display:flex;align-items:center;gap:6px;}
  .msg-btn.mark-read:hover{border-color:var(--gold);color:var(--gold);}
  .msg-btn.del:hover{border-color:rgba(156,43,43,.6);color:#f1a1a1;background:rgba(156,43,43,.1);}
  .msg-btn.reply-btn{background:var(--gold);border-color:var(--gold);color:var(--navy);}
  .msg-btn.reply-btn:hover{background:var(--gold-soft);}

  /* PAGINATION */
  .pagination{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:24px;}
  .pag-btn{background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.14);color:#c4cee5;padding:8px 16px;border-radius:2px;font-size:12px;font-weight:600;cursor:pointer;transition:.2s;}
  .pag-btn:hover{border-color:var(--gold);color:var(--gold);}
  .pag-btn:disabled{opacity:.35;cursor:not-allowed;}
  .pag-info{font-family:var(--mono);font-size:11px;color:#7c8aab;}

  /* EMPTY */
  .empty-state{text-align:center;padding:80px 20px;color:#7c8aab;display:none;}
  .empty-state i{font-size:48px;color:rgba(201,161,59,.3);margin-bottom:18px;display:block;}
  .empty-state h3{font-family:var(--serif);font-size:20px;color:#aab6cf;margin-bottom:8px;}

  /* CONFIRM */
  .confirm-overlay{position:fixed;inset:0;background:rgba(6,20,46,.85);display:none;align-items:center;justify-content:center;z-index:999;padding:20px;}
  .confirm-overlay.active{display:flex;}
  .confirm-box{background:#0c2249;border:1px solid rgba(201,161,59,.3);border-radius:4px;padding:36px 32px;max-width:420px;width:100%;text-align:center;}
  .confirm-box i{font-size:36px;color:#f1a1a1;margin-bottom:16px;}
  .confirm-box h3{font-family:var(--serif);font-size:20px;color:#fff;margin-bottom:10px;}
  .confirm-box p{color:#7c8aab;font-size:14px;margin-bottom:26px;}
  .confirm-btns{display:flex;gap:12px;justify-content:center;}
  .confirm-btns button{padding:10px 24px;border-radius:2px;font-weight:700;font-size:13px;letter-spacing:.08em;text-transform:uppercase;cursor:pointer;transition:.2s;border:1px solid transparent;}
  .btn-cancel{background:none;border-color:rgba(255,255,255,.2)!important;color:#aab6cf;}
  .btn-cancel:hover{border-color:rgba(255,255,255,.4)!important;color:#fff;}
  .btn-confirm-del{background:#9c2b2b;color:#fff;}
  .btn-confirm-del:hover{background:#b23232;}

  /* TOAST */
  .toast{position:fixed;bottom:24px;right:24px;background:#1a7a4a;color:#fff;padding:12px 20px;border-radius:4px;font-size:13px;font-weight:600;z-index:9999;opacity:0;transform:translateY(10px);transition:.3s;pointer-events:none;}
  .toast.show{opacity:1;transform:translateY(0);}
  .toast.err{background:#9c2b2b;}

  @media(max-width:700px){
    .stats-row{grid-template-columns:repeat(2,1fr);}
    .dash-body{padding:20px 16px;}
    .dash-header{padding:14px 16px;}
    .msg-body-inner{grid-template-columns:1fr;}
  }
</style>
</head>
<body>

<!-- ═══ LOGIN ═══ -->
<div id="login-screen">
  <div class="login-box">
    <img src="logo1.jpeg" alt="M&N Forensics">
    <h1>M&amp;N Forensics</h1>
    <p class="sub">Admin Dashboard</p>
    <div class="login-error" id="login-error">
      <i class="fa-solid fa-triangle-exclamation"></i> Incorrect password. Please try again.
    </div>
    <label for="pwd">Password</label>
    <input type="password" id="pwd" placeholder="Enter admin password" autocomplete="current-password">
    <button id="loginBtn" onclick="doLogin()">
      <i class="fa-solid fa-lock-open"></i> Access Dashboard
    </button>
  </div>
</div>

<!-- ═══ DASHBOARD ═══ -->
<div id="dashboard">
  <div class="dash-header">
    <div class="dash-brand">
      <img src="logo1.jpeg" alt="M&N Forensics">
      <div class="dash-brand-text">
        <h2>M&amp;N Forensics</h2>
        <p>Admin — Message Dashboard</p>
      </div>
    </div>
    <div class="dash-header-right">
      <span class="badge-unread" id="unreadBadge">0 unread</span>
      <button class="btn-logout" onclick="doLogout()">
        <i class="fa-solid fa-right-from-bracket"></i> Logout
      </button>
    </div>
  </div>

  <div class="dash-body">
    <!-- STATS -->
    <div class="stats-row">
      <div class="stat-card"><div class="val" id="statTotal">—</div><div class="lbl">Total Messages</div></div>
      <div class="stat-card"><div class="val" id="statUnread">—</div><div class="lbl">Unread</div></div>
      <div class="stat-card"><div class="val" id="statToday">—</div><div class="lbl">Received Today</div></div>
      <div class="stat-card"><div class="val" id="statServices">—</div><div class="lbl">Top Service Enquiry</div></div>
    </div>

    <!-- TOOLBAR -->
    <div class="toolbar">
      <h2 class="toolbar-title">Inbox</h2>
      <div class="toolbar-actions">
        <button class="tb-btn" onclick="markAllRead()">
          <i class="fa-solid fa-check-double"></i> Mark All Read
        </button>
        <button class="tb-btn danger" onclick="confirmClearAll()">
          <i class="fa-solid fa-trash-can"></i> Clear All
        </button>
      </div>
    </div>

    <!-- FILTERS -->
    <div class="filter-row">
      <input type="text" id="searchInput" placeholder="Search by name, email or subject…">
      <select id="filterStatus">
        <option value="all">All Messages</option>
        <option value="unread">Unread Only</option>
        <option value="read">Read Only</option>
      </select>
      <select id="filterService">
        <option value="all">All Services</option>
        <option>Death Investigations</option>
        <option>Human Identification</option>
        <option>Forensic Pathology Consultation</option>
        <option>Forensic Anthropology</option>
        <option>Crime Scene Investigation</option>
        <option>DNA Forensics</option>
        <option>Forensic Toxicology</option>
        <option>Corporate &amp; Insurance Investigations</option>
        <option>Laboratory Quality Assurance</option>
        <option>Expert Witness &amp; Court Testimony</option>
        <option>Not sure / Other</option>
      </select>
    </div>

    <!-- MESSAGES -->
    <div class="msg-list" id="msgList"></div>
    <div class="empty-state" id="emptyState">
      <i class="fa-solid fa-folder-open"></i>
      <h3>No messages found</h3>
      <p>New messages submitted through the Contact page will appear here.</p>
    </div>

    <!-- PAGINATION -->
    <div class="pagination" id="pagination" style="display:none;">
      <button class="pag-btn" id="pagPrev" onclick="changePage(-1)">
        <i class="fa-solid fa-chevron-left"></i> Prev
      </button>
      <span class="pag-info" id="pagInfo"></span>
      <button class="pag-btn" id="pagNext" onclick="changePage(1)">
        Next <i class="fa-solid fa-chevron-right"></i>
      </button>
    </div>
  </div>
</div>

<!-- CONFIRM OVERLAY -->
<div class="confirm-overlay" id="confirmOverlay">
  <div class="confirm-box">
    <i class="fa-solid fa-triangle-exclamation"></i>
    <h3 id="confirmTitle">Are you sure?</h3>
    <p id="confirmText">This action cannot be undone.</p>
    <div class="confirm-btns">
      <button class="btn-cancel" onclick="closeConfirm()">Cancel</button>
      <button class="btn-confirm-del" id="confirmAction">Delete</button>
    </div>
  </div>
</div>

<!-- TOAST -->
<div class="toast" id="toast"></div>

<script>
const API = 'admin_api.php';
let currentPage = 1;
let searchTimer = null;

/* ── HELPERS ─────────────────────────────────────────────── */
function escHtml(s) {
  return String(s || '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;')
    .replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function showToast(msg, isErr = false) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast' + (isErr ? ' err' : '');
  void t.offsetWidth;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

async function api(params, method = 'POST') {
  const body = new URLSearchParams(params);
  const url  = method === 'GET'
    ? API + '?' + body.toString()
    : API;
  const opts = method === 'GET'
    ? { method: 'GET' }
    : { method: 'POST', body };
  const res  = await fetch(url, opts);
  return res.json();
}

/* ── AUTH ────────────────────────────────────────────────── */
async function doLogin() {
  const pwd = document.getElementById('pwd').value;
  const btn = document.getElementById('loginBtn');
  btn.innerHTML = '<span class="spinner"></span> Verifying…';
  btn.disabled  = true;

  try {
    const data = await api({ action: 'login', password: pwd });
    if (data.success) {
      document.getElementById('login-screen').style.display = 'none';
      document.getElementById('dashboard').style.display    = 'block';
      loadMessages();
    } else {
      document.getElementById('login-error').style.display = 'block';
    }
  } catch(e) {
    showToast('Connection error. Check server.', true);
  }
  btn.innerHTML = '<i class="fa-solid fa-lock-open"></i> Access Dashboard';
  btn.disabled  = false;
}

document.getElementById('pwd').addEventListener('keydown', e => {
  if (e.key === 'Enter') doLogin();
});

async function doLogout() {
  await api({ action: 'logout' });
  document.getElementById('login-screen').style.display = 'flex';
  document.getElementById('dashboard').style.display    = 'none';
  document.getElementById('pwd').value = '';
  document.getElementById('login-error').style.display = 'none';
}

/* ── LOAD MESSAGES ───────────────────────────────────────── */
async function loadMessages(page = 1) {
  currentPage = page;
  const search  = document.getElementById('searchInput').value;
  const status  = document.getElementById('filterStatus').value;
  const service = document.getElementById('filterService').value;

  const data = await api({
    action: 'messages', search, status, service, page
  }, 'GET');

  if (!data.success) { showToast('Failed to load messages.', true); return; }

  updateStats(data.stats);
  renderMessages(data.messages);
  updatePagination(data.total_filtered, data.page, data.limit);
}

/* ── STATS ───────────────────────────────────────────────── */
function updateStats(s) {
  document.getElementById('statTotal').textContent    = s.total  ?? '0';
  document.getElementById('statUnread').textContent   = s.unread ?? '0';
  document.getElementById('statToday').textContent    = s.today  ?? '0';
  document.getElementById('unreadBadge').textContent  = (s.unread ?? 0) + ' unread';

  const topSvc = s.top_service;
  document.getElementById('statServices').textContent = topSvc
    ? topSvc.split(' ').slice(0,2).join(' ')
    : '—';
}

/* ── RENDER ──────────────────────────────────────────────── */
function renderMessages(msgs) {
  const list  = document.getElementById('msgList');
  const empty = document.getElementById('emptyState');

  if (!msgs || msgs.length === 0) {
    list.innerHTML = '';
    empty.style.display = 'block';
    return;
  }
  empty.style.display = 'none';

  list.innerHTML = msgs.map(m => {
    const initials = m.full_name.split(' ').map(w => w[0]).slice(0,2).join('').toUpperCase();
    const dt      = new Date(m.date_submitted);
    const dateStr = dt.toLocaleDateString('en-GB', {day:'2-digit',month:'short',year:'numeric'});
    const timeStr = dt.toLocaleTimeString('en-GB', {hour:'2-digit',minute:'2-digit'});
    const isRead  = m.read_status == 1;

    return `
      <div class="msg-card ${isRead ? '' : 'unread'}" id="msg-${m.id}">
        <div class="msg-head" onclick="toggleMsg(${m.id}, ${isRead ? 1 : 0})">
          <div class="msg-avatar">${initials}</div>
          <div class="msg-meta">
            <div class="msg-name">${escHtml(m.full_name)}</div>
            <div class="msg-subject">${escHtml(m.subject)}</div>
          </div>
          <div class="msg-tags">
            ${m.service ? `<span class="tag tag-service">${escHtml(m.service.split(' ').slice(0,2).join(' '))}</span>` : ''}
            <span class="tag ${isRead ? 'tag-read' : 'tag-new'}">${isRead ? 'Read' : 'New'}</span>
          </div>
          <div class="msg-date">${dateStr}<br>${timeStr}</div>
        </div>
        <div class="msg-body" id="body-${m.id}">
          <div class="msg-body-inner">
            <div class="msg-field">
              <label>Full Name</label>
              <p>${escHtml(m.full_name)}</p>
            </div>
            <div class="msg-field">
              <label>Email</label>
              <p><a href="mailto:${escHtml(m.email)}" style="color:var(--gold-soft);">${escHtml(m.email)}</a></p>
            </div>
            <div class="msg-field">
              <label>Phone</label>
              <p>${m.phone ? `<a href="tel:${escHtml(m.phone)}" style="color:var(--gold-soft);">${escHtml(m.phone)}</a>` : '—'}</p>
            </div>
            <div class="msg-field">
              <label>Service Requested</label>
              <p>${escHtml(m.service || 'Not specified')}</p>
            </div>
            <div class="msg-field full">
              <label>Subject</label>
              <p>${escHtml(m.subject)}</p>
            </div>
            <div class="msg-field full">
              <label>Message</label>
              <p>${escHtml(m.message).replace(/\n/g,'<br>')}</p>
            </div>
            <div class="msg-actions">
              <button class="msg-btn reply-btn" onclick="replyTo('${escHtml(m.email)}','${escHtml(m.subject)}')">
                <i class="fa-solid fa-reply"></i> Reply
              </button>
              <button class="msg-btn mark-read" id="readBtn-${m.id}" onclick="toggleRead(${m.id}, ${isRead ? 1 : 0})">
                <i class="fa-solid fa-${isRead ? 'envelope' : 'envelope-open'}"></i>
                ${isRead ? 'Mark Unread' : 'Mark Read'}
              </button>
              <button class="msg-btn del" onclick="confirmDelete(${m.id}, '${escHtml(m.full_name)}')">
                <i class="fa-solid fa-trash"></i> Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

/* ── PAGINATION ──────────────────────────────────────────── */
function updatePagination(total, page, limit) {
  const pag   = document.getElementById('pagination');
  const pages = Math.ceil(total / limit);
  if (pages <= 1) { pag.style.display = 'none'; return; }
  pag.style.display = 'flex';
  document.getElementById('pagInfo').textContent = `Page ${page} of ${pages}`;
  document.getElementById('pagPrev').disabled = page <= 1;
  document.getElementById('pagNext').disabled = page >= pages;
}

function changePage(dir) {
  loadMessages(currentPage + dir);
}

/* ── TOGGLE OPEN ─────────────────────────────────────────── */
function toggleMsg(id, isRead) {
  const body   = document.getElementById(`body-${id}`);
  const isOpen = body.classList.contains('open');
  document.querySelectorAll('.msg-body.open').forEach(b => b.classList.remove('open'));
  if (!isOpen) {
    body.classList.add('open');
    if (!isRead) autoMarkRead(id);
  }
}

async function autoMarkRead(id) {
  await api({ action: 'auto_read', id });
  const card = document.getElementById(`msg-${id}`);
  if (card) card.classList.remove('unread');
  const btn = document.getElementById(`readBtn-${id}`);
  if (btn) btn.innerHTML = '<i class="fa-solid fa-envelope"></i> Mark Unread';
  // refresh stats quietly
  const data = await api({ action: 'messages', search:'', status:'all', service:'all', page:currentPage }, 'GET');
  if (data.success) updateStats(data.stats);
}

/* ── TOGGLE READ ─────────────────────────────────────────── */
async function toggleRead(id, currentRead) {
  const newStatus = currentRead ? 0 : 1;
  await api({ action: 'mark_read', id, read_status: newStatus });
  showToast(newStatus ? 'Marked as read.' : 'Marked as unread.');
  loadMessages(currentPage);
}

async function markAllRead() {
  await api({ action: 'mark_all_read' });
  showToast('All messages marked as read.');
  loadMessages(currentPage);
}

/* ── REPLY ───────────────────────────────────────────────── */
function replyTo(email, subject) {
  window.location.href = `mailto:${email}?subject=Re: ${encodeURIComponent(subject)}`;
}

/* ── CONFIRM / DELETE ────────────────────────────────────── */
function confirmDelete(id, name) {
  document.getElementById('confirmTitle').textContent = `Delete message from ${name}?`;
  document.getElementById('confirmText').textContent  = 'This message will be permanently removed from the database.';
  document.getElementById('confirmAction').onclick    = () => { deleteMsg(id); closeConfirm(); };
  document.getElementById('confirmOverlay').classList.add('active');
}

function confirmClearAll() {
  document.getElementById('confirmTitle').textContent = 'Delete ALL messages?';
  document.getElementById('confirmText').textContent  = 'Every message will be permanently removed. This cannot be undone.';
  document.getElementById('confirmAction').onclick    = () => { clearAll(); closeConfirm(); };
  document.getElementById('confirmOverlay').classList.add('active');
}

function closeConfirm() {
  document.getElementById('confirmOverlay').classList.remove('active');
}

async function deleteMsg(id) {
  await api({ action: 'delete', id });
  showToast('Message deleted.');
  loadMessages(currentPage);
}

async function clearAll() {
  await api({ action: 'delete_all' });
  showToast('All messages deleted.');
  loadMessages(1);
}

/* ── FILTER EVENTS ───────────────────────────────────────── */
document.getElementById('searchInput').addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => loadMessages(1), 350);
});
document.getElementById('filterStatus').addEventListener('change',  () => loadMessages(1));
document.getElementById('filterService').addEventListener('change', () => loadMessages(1));

/* ── AUTO-CHECK SESSION ON LOAD ──────────────────────────── */
(async function init() {
  const data = await api({ action: 'check' }, 'GET');
  if (data.authenticated) {
    document.getElementById('login-screen').style.display = 'none';
    document.getElementById('dashboard').style.display    = 'block';
    loadMessages();
  }
})();
</script>
</body>
</html>
