<?php
// Serves byte slices of a CMS data file: /cms/bw/<file>.framercms?range=<from>-<last>[,<from>-<last>...]  (inclusive ends, concatenated)
$f = isset($_GET['f']) ? basename($_GET['f']) : '';
$path = __DIR__ . '/bw/' . $f;
if (!preg_match('/^[A-Za-z0-9._-]+\.framercms$/', $f) || !is_file($path)) { http_response_code(404); exit; }
$data = file_get_contents($path);
header('Content-Type: application/octet-stream');
header('Access-Control-Allow-Origin: *');
header('Cache-Control: public, max-age=300');
if (isset($_GET['range']) && preg_match('/^\d+-\d+(,\d+-\d+)*$/', $_GET['range'])) {
  $out = '';
  foreach (explode(',', $_GET['range']) as $r) {
    list($a, $b) = array_map('intval', explode('-', $r));
    $out .= substr($data, $a, max(0, $b - $a + 1));
  }
  $data = $out;
}
header('Content-Length: ' . strlen($data));
echo $data;
