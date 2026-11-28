<?php
require __DIR__ . '/_blog.php';
header('Content-Type: application/xml; charset=utf-8');
$d = cms_data(); $u = ['', '/work', '/services', '/blogs', '/contact', '/legal'];
foreach ($d['services'] ?? [] as $s) $u[] = '/services/' . $s['slug'];
foreach ($d['work'] ?? [] as $w) $u[] = '/work/' . $w['slug'];
foreach (posts_sorted($d) as $p) $u[] = '/blogs/' . $p['slug'];
echo '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">';
foreach (array_unique($u) as $x) echo '<url><loc>https://brandweave.digital' . h($x) . '</loc></url>';
echo '</urlset>';
