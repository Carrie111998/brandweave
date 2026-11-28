<?php
require __DIR__ . '/_lib.php';
$n = basename($_GET['f'] ?? '');
$p = store_dir() . '/uploads/' . $n;
if (!$n || !preg_match('/^[\w.-]+$/', $n) || !is_file($p)) { http_response_code(404); exit; }
$types = ['jpg' => 'image/jpeg', 'jpeg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp', 'svg' => 'image/svg+xml', 'gif' => 'image/gif', 'avif' => 'image/avif'];
$ext = strtolower(pathinfo($n, PATHINFO_EXTENSION));
header('Content-Type: ' . ($types[$ext] ?? 'application/octet-stream'));
header('Cache-Control: public, max-age=31536000, immutable');
if ($ext === 'svg') header("Content-Security-Policy: script-src 'none'");
readfile($p);
