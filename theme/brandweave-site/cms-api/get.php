<?php
require __DIR__ . '/_lib.php';
header('Cache-Control: no-cache');
header('Access-Control-Allow-Origin: *');
$f = store_dir() . '/content.json';
$raw = is_file($f) ? file_get_contents($f) : file_get_contents(__DIR__ . '/defaults.json');
header('Content-Type: application/json; charset=utf-8');
echo $raw;
