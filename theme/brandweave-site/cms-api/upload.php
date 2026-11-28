<?php
require __DIR__ . '/_lib.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['ok' => false, 'error' => 'POST only'], 405);
require_admin();
if (empty($_FILES['file']) || $_FILES['file']['error'] !== UPLOAD_ERR_OK) json_out(['ok' => false, 'error' => 'No file received.'], 422);
if ($_FILES['file']['size'] > 8 * 1024 * 1024) json_out(['ok' => false, 'error' => 'Images must be under 8 MB.'], 422);
$ext = strtolower(pathinfo($_FILES['file']['name'], PATHINFO_EXTENSION));
if (!in_array($ext, ['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif', 'avif'], true)) json_out(['ok' => false, 'error' => 'Use JPG, PNG, WebP, SVG, GIF or AVIF.'], 422);
$info = $ext === 'svg' ? null : @getimagesize($_FILES['file']['tmp_name']);
if ($ext !== 'svg' && !$info) json_out(['ok' => false, 'error' => 'That file is not an image.'], 422);
$dir = store_dir() . '/uploads'; @mkdir($dir, 0750, true);
$name = date('Ymd-His') . '-' . substr(bin2hex(random_bytes(4)), 0, 8) . '.' . $ext;
if (!move_uploaded_file($_FILES['file']['tmp_name'], "$dir/$name")) json_out(['ok' => false, 'error' => 'Could not save the file.'], 500);
json_out(['ok' => true, 'url' => '/cms-api/file.php?f=' . $name, 'w' => $info[0] ?? null, 'h' => $info[1] ?? null]);
