<?php
// Brandweave website forms: "Ask a question" and "Request a quotation".
// Emails each submission (with attachments) and keeps a private copy on the server.
header('Content-Type: application/json; charset=utf-8');
header('X-Robots-Tag: noindex');
const TO = 'hello@brandweave.agency';
const FROM = 'no-reply@brandweave.digital';
const MAX_FILES = 5;
const MAX_BYTES = 10485760; // 10 MB total
$ALLOWED = ['pdf','doc','docx','xls','xlsx','ppt','pptx','txt','png','jpg','jpeg','webp','zip'];

function out($ok, $err = '', $code = 200) { http_response_code($code); echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $err]); exit; }
function v($k, $max = 5000) { $s = isset($_POST[$k]) ? trim((string)$_POST[$k]) : ''; $s = str_replace("\0", '', $s); return mb_substr($s, 0, $max); }
function oneline($s) { return trim(preg_replace('/[\r\n]+/', ' ', $s)); }

if ($_SERVER['REQUEST_METHOD'] !== 'POST') out(false, 'Method not allowed.', 405);
if (v('website') !== '') out(true); // honeypot: pretend success

$form = v('form', 20);
if (!in_array($form, ['question', 'quote'], true)) out(false, 'Unknown form.', 400);
$name = oneline(v('name', 120)); $email = oneline(v('email', 160)); $msg = v('message', 8000);
if ($name === '' || $msg === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) out(false, 'Please add your name, a valid email and your message.', 422);

// simple rate limit: 1 submission per 20 s and 20 per day per IP
// stored outside public_html so it survives site deploys and is never web-accessible
$dataDir = dirname(__DIR__, 2) . '/bw-forms-data';
if (!is_dir($dataDir)) { @mkdir($dataDir, 0750, true); }
if (!is_dir($dataDir) || !is_writable($dataDir)) { $dataDir = __DIR__ . '/data'; if (!is_dir($dataDir)) @mkdir($dataDir, 0750, true); }
if (!file_exists("$dataDir/.htaccess")) @file_put_contents("$dataDir/.htaccess", "Require all denied\nDeny from all\n");
$ip = $_SERVER['REMOTE_ADDR'] ?? '0';
$rlf = "$dataDir/rl_" . substr(hash('sha256', $ip . date('Ymd')), 0, 24);
$rl = @json_decode(@file_get_contents($rlf), true) ?: ['n' => 0, 't' => 0];
if (time() - $rl['t'] < 20 || $rl['n'] >= 20) out(false, 'Too many messages in a short time. Please wait a moment.', 429);
@file_put_contents($rlf, json_encode(['n' => $rl['n'] + 1, 't' => time()]));

$rows = [['Name', $name], ['Email', $email]];
if ($form === 'question') {
  $topic = oneline(v('topic_name', 80)) ?: 'General question';
  $rows[] = ['Topic', $topic];
  $subject = "Question — $topic — $name";
} else {
  $company = oneline(v('company', 160)); $country = oneline(v('country', 80));
  $service = oneline(v('service_name', 80)); $package = oneline(v('package', 120));
  if ($country === '' || $service === '' || $package === '') out(false, 'Please choose your country, service and package.', 422);
  array_push($rows, ['Company', $company ?: '—'], ['Country', $country], ['Service', $service], ['Package', $package]);
  $subject = "Quotation request — $service ($package) — $name";
}

// attachments
$files = [];
if ($form === 'quote' && !empty($_FILES['files']) && is_array($_FILES['files']['name'])) {
  $total = 0; $n = count($_FILES['files']['name']);
  if ($n > MAX_FILES) out(false, 'Please attach up to ' . MAX_FILES . ' files.', 422);
  for ($i = 0; $i < $n; $i++) {
    if ($_FILES['files']['error'][$i] === UPLOAD_ERR_NO_FILE) continue;
    if ($_FILES['files']['error'][$i] !== UPLOAD_ERR_OK) out(false, 'A file could not be uploaded.', 422);
    $orig = basename($_FILES['files']['name'][$i]);
    $ext = strtolower(pathinfo($orig, PATHINFO_EXTENSION));
    if (!in_array($ext, $ALLOWED, true)) out(false, "File type .$ext is not allowed.", 422);
    $size = (int)$_FILES['files']['size'][$i]; $total += $size;
    if ($total > MAX_BYTES) out(false, 'Attachments are over 10 MB in total.', 422);
    $safe = preg_replace('/[^A-Za-z0-9._-]+/', '_', $orig);
    $files[] = ['tmp' => $_FILES['files']['tmp_name'][$i], 'name' => $safe, 'size' => $size];
  }
}

// keep a private copy
$id = date('Ymd-His') . '-' . substr(bin2hex(random_bytes(4)), 0, 8);
$dir = "$dataDir/" . date('Y-m') . "/$id";
@mkdir($dir, 0750, true);
$saved = [];
foreach ($files as $f) { $dest = "$dir/" . $f['name']; if (@move_uploaded_file($f['tmp'], $dest)) $saved[] = ['path' => $dest, 'name' => $f['name'], 'size' => $f['size']]; }
@file_put_contents("$dir/submission.json", json_encode(['id' => $id, 'form' => $form, 'at' => date('c'), 'ip' => $ip, 'fields' => $rows, 'message' => $msg, 'extra' => v('extra', 3000), 'files' => array_column($saved, 'name')], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));

// email
$text = '';
foreach ($rows as $r) $text .= $r[0] . ': ' . $r[1] . "\n";
$extra = v('extra', 3000); if ($extra !== '') $text .= "\n" . $extra . "\n";
$text .= "\n" . ($form === 'quote' ? 'Project details' : 'Question') . ":\n" . $msg . "\n";
if ($saved) $text .= "\nAttachments: " . implode(', ', array_column($saved, 'name')) . "\n";
$text .= "\nReference: $id\nSent from the contact page on brandweave.digital\n";

$boundary = 'bw_' . bin2hex(random_bytes(12));
$headers = [
  'From: Brandweave Website <' . FROM . '>',
  'Reply-To: ' . mb_encode_mimeheader($name, 'UTF-8') . ' <' . $email . '>',
  'MIME-Version: 1.0',
  'Content-Type: multipart/mixed; boundary="' . $boundary . '"',
];
$body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($text)) . "\r\n";
foreach ($saved as $f) {
  $mime = function_exists('mime_content_type') ? (mime_content_type($f['path']) ?: 'application/octet-stream') : 'application/octet-stream';
  $body .= "--$boundary\r\nContent-Type: $mime; name=\"{$f['name']}\"\r\nContent-Disposition: attachment; filename=\"{$f['name']}\"\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode(file_get_contents($f['path']))) . "\r\n";
}
$body .= "--$boundary--\r\n";
$sent = @mail(TO, mb_encode_mimeheader($subject, 'UTF-8'), $body, implode("\r\n", $headers), '-f' . FROM);
@file_put_contents("$dir/mail.txt", $sent ? 'sent' : 'mail() failed');
out(true); // the copy is stored even if mail delivery fails
