<?php
require __DIR__ . '/_lib.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['ok' => false, 'error' => 'POST only'], 405);
$who = require_admin();
$body = file_get_contents('php://input');
if (strlen($body) > 3000000) json_out(['ok' => false, 'error' => 'Content too large.'], 413);
$data = json_decode($body, true);
if (!is_array($data) || !isset($data['services'])) json_out(['ok' => false, 'error' => 'Invalid content.'], 422);
$data['updated_at'] = date('c'); $data['updated_by'] = $who;
$dir = store_dir(); $f = "$dir/content.json";
if (is_file($f)) { @mkdir("$dir/history", 0750, true); @copy($f, "$dir/history/" . date('Ymd-His') . '.json'); }
$tmp = "$f.tmp"; file_put_contents($tmp, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRETTY_PRINT)); rename($tmp, $f);
json_out(['ok' => true, 'updated_at' => $data['updated_at']]);
