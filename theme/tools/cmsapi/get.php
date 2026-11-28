<?php
require __DIR__ . '/_lib.php';
header('Cache-Control: no-cache');
header('Access-Control-Allow-Origin: *');
header('Content-Type: application/json; charset=utf-8');
echo json_encode(load_content(), JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
