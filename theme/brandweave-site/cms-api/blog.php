<?php
require __DIR__ . '/_blog.php';
$slug = preg_replace('/[^a-z0-9-]/', '', strtolower($_GET['slug'] ?? ''));
$d = cms_data(); $posts = posts_sorted($d); $i = null;
foreach ($posts as $k => $p) if ($p['slug'] === $slug) $i = $k;
if ($i === null) not_found();
$p = $posts[$i]; $n = $posts[($i + 1) % count($posts)];
$cls = json_decode(file_get_contents(__DIR__ . '/tpl_classes.json'), true);
$url = 'https://brandweave.digital/blogs/' . $p['slug'];
$title = $p['title'] ?? ''; $desc = $p['desc'] ?: ($p['excerpt'] ?? '');
$ld = ['@context' => 'https://schema.org', '@type' => 'BlogPosting', 'headline' => $title, 'description' => $desc, 'image' => absu($p['cover'] ?? ''), 'datePublished' => $p['date'] ?? '', 'author' => ['@type' => 'Organization', 'name' => 'Brandweave'], 'publisher' => ['@type' => 'Organization', 'name' => 'Brandweave', 'url' => 'https://brandweave.digital'], 'mainEntityOfPage' => $url];
$head = '<title>' . h($title) . ' — Brandweave Blog</title><meta name="description" content="' . h($desc) . '"><link rel="canonical" href="' . h($url) . '">'
 . '<meta property="og:title" content="' . h($title) . '"><meta property="og:description" content="' . h($desc) . '"><meta property="og:url" content="' . h($url) . '"><meta property="og:image" content="' . h(absu($p['cover'] ?? '')) . '"><meta name="twitter:card" content="summary_large_image">'
 . '<script type="application/ld+json">' . json_encode($ld, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE) . '</script>';
$rep = ['<!--HEAD-->' => $head, '{{LABEL}}' => '[ Blog — ' . h($p['category'] ?? '') . ' ]', '{{TITLE}}' => h($title), '{{CATEGORY}}' => h($p['category'] ?? ''), '{{DATE}}' => h(fdate($p['date'] ?? '')), '{{READ}}' => h($p['read'] ?? ''),
 '{{COVER}}' => h(absu($p['cover'] ?? '')), '{{COVER_ALT}}' => h($p['cover_alt'] ?? $title), '{{SUMMARY}}' => h($p['excerpt'] ?? ''), '{{BODY}}' => md($p['body'] ?? '', $cls),
 '{{NEXT_URL}}' => '/blogs/' . h($n['slug']), '{{NEXT_TITLE}}' => h($n['title'] ?? ''), '{{NEXT_IMG}}' => h(absu($n['cover'] ?? ''))];
header('Content-Type: text/html; charset=utf-8'); header('Cache-Control: no-cache');
echo strtr(file_get_contents(__DIR__ . '/tpl_post.html'), $rep);
