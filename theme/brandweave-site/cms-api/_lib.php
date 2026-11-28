<?php
// Shared helpers for the Brandweave website CMS. Data lives outside public_html so deploys never overwrite it.
const SB_URL = 'https://rlcijvatywomigbxizop.supabase.co';
const SB_KEY = 'sb_publishable_UvpwRB4PB2lKuNRnAN3Wkw_lN9VZKIh';
const ADMINS = ['admin@brandweave.digital'];
function store_dir() { $d = dirname(__DIR__, 2) . '/bw-cms'; if (!is_dir($d)) @mkdir($d, 0750, true); if (!is_dir($d) || !is_writable($d)) { $d = __DIR__ . '/../../bw-cms-fallback'; @mkdir($d, 0750, true); } return $d; }
function json_out($data, $code = 200) { http_response_code($code); header('Content-Type: application/json; charset=utf-8'); header('X-Robots-Tag: noindex'); echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES); exit; }
function require_admin() {
  $h = $_SERVER['HTTP_AUTHORIZATION'] ?? ($_SERVER['REDIRECT_HTTP_AUTHORIZATION'] ?? '');
  if (!$h && function_exists('getallheaders')) { foreach (getallheaders() as $k => $v) if (strtolower($k) === 'authorization') $h = $v; }
  if (!preg_match('/Bearer\s+(\S+)/', $h, $m)) json_out(['ok' => false, 'error' => 'Not signed in.'], 401);
  $ch = curl_init(SB_URL . '/auth/v1/user');
  curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 10, CURLOPT_HTTPHEADER => ['apikey: ' . SB_KEY, 'Authorization: Bearer ' . $m[1]]]);
  $res = curl_exec($ch); $code = curl_getinfo($ch, CURLINFO_HTTP_CODE); curl_close($ch);
  $u = json_decode($res ?: '{}', true);
  if ($code !== 200 || empty($u['email']) || !in_array(strtolower($u['email']), ADMINS, true)) json_out(['ok' => false, 'error' => 'Admin access only.'], 403);
  return $u['email'];
}
