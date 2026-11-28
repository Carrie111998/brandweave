<?php
require __DIR__ . '/_blog.php';
$d = cms_data(); $tpl = file_get_contents(__DIR__ . '/tpl_card.html'); $cards = '';
foreach (posts_sorted($d) as $p) $cards .= strtr($tpl, ['{{URL}}' => '/blogs/' . h($p['slug']), '{{IMG}}' => h(absu($p['cover'] ?? '')), '{{TITLE}}' => h($p['title'] ?? ''), '{{CATEGORY}}' => h($p['category'] ?? ''), '{{DATE}}' => h(fdate($p['date'] ?? '')), '{{READ}}' => h($p['read'] ?? '')]);
$head = '<title>Blog — Brandweave</title><meta name="description" content="Practical guides on websites, branding, search visibility and content for growing businesses."><link rel="canonical" href="https://brandweave.digital/blogs"><meta property="og:title" content="Blog — Brandweave">';
header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-cache');
echo strtr(file_get_contents(__DIR__ . '/tpl_blogs.html'), ['<!--HEAD-->' => $head, '{{CARDS}}' => $cards]);
