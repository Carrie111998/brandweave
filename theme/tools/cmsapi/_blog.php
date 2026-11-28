<?php
// Shared blog helpers: load CMS posts, format, render the light markdown used in the editor.
require_once __DIR__ . '/_lib.php';
function cms_data() { return load_content(); }
function posts_sorted($d) { $p = array_values(array_filter($d['blog'] ?? [], fn($x) => !empty($x['slug']) && empty($x['draft']))); usort($p, fn($a, $b) => strcmp($b['date'] ?? '', $a['date'] ?? '')); return $p; }
function h($s) { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function absu($u) { return !$u ? '' : (preg_match('#^https?://#', $u) ? $u : 'https://brandweave.digital' . $u); }
function fdate($d) { $t = strtotime($d ?: 'now'); return date('M Y', $t); }
function inline_md($s) {
  $s = h($s);
  $s = preg_replace('/\*\*(.+?)\*\*/', '<strong>$1</strong>', $s);
  $s = preg_replace_callback('/\[([^\]]+)\]\(([^)\s]+)\)/', function ($m) { $u = html_entity_decode($m[2]); if (!preg_match('#^(https?://|/|mailto:)#', $u)) return $m[1]; $ext = preg_match('#^https?://#', $u) && strpos($u, 'brandweave.digital') === false; return '<a href="' . h($u) . '"' . ($ext ? ' target="_blank" rel="noopener"' : '') . '>' . $m[1] . '</a>'; }, $s);
  return $s;
}
function md($text, $cls) {
  $out = ''; $list = [];
  $flush = function () use (&$list, &$out, $cls) { if ($list) { $out .= '<ul class="' . h($cls['p']) . '" style="padding-left:1.2em">' . implode('', array_map(fn($i) => '<li>' . inline_md($i) . '</li>', $list)) . '</ul>'; $list = []; } };
  foreach (preg_split('/\n\s*\n|\n(?=## |### |- )/', str_replace("\r", '', (string)$text)) as $b) {
    $b = trim($b); if ($b === '') continue;
    if (preg_match('/^- /', $b)) { foreach (explode("\n", $b) as $l) { $l = trim($l); if (preg_match('/^- (.*)/', $l, $m)) $list[] = $m[1]; } continue; }
    $flush();
    if (preg_match('/^### (.*)/s', $b, $m)) $out .= '<h3 class="' . h($cls['h3']) . '" dir="auto">' . inline_md($m[1]) . '</h3>';
    elseif (preg_match('/^## (.*)/s', $b, $m)) $out .= '<h2 class="' . h($cls['h2']) . '" dir="auto">' . inline_md($m[1]) . '</h2>';
    else $out .= '<p class="' . h($cls['p']) . '" dir="auto">' . nl2br(inline_md($b)) . '</p>';
  }
  $flush(); return $out;
}
function not_found() { http_response_code(404); $f = dirname(__DIR__) . '/404.html'; if (is_file($f)) readfile($f); exit; }
