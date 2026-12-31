<?php
// MCL 홈페이지 익명 좋아요·댓글. cafe24의 www 폴더에 올립니다. DB 없이 www 밖의 mcl-data 폴더에 저장합니다.
// 댓글 삭제: https://ohsehoon.mycafe24.com/mcl-api.php?admin  (비밀번호는 mcl-data/admin.key 파일 내용)
$allowed = array('https://mcl-dgist.github.io');
$dir = dirname(__DIR__) . '/mcl-data';
if (!is_dir($dir)) @mkdir($dir, 0700);
function out($a, $code = 200) { http_response_code($code); header('Content-Type: application/json; charset=utf-8'); echo json_encode($a); exit; }
function str($src, $k) { return isset($src[$k]) && is_string($src[$k]) ? trim($src[$k]) : ''; }
function len($s) { return preg_match_all('/./us', $s); }
if (!is_dir($dir) || !is_writable($dir)) out(array('ok' => false, 'error' => 'storage'), 500);
$saltFile = "$dir/salt";
if (!is_file($saltFile)) @file_put_contents($saltFile, md5(uniqid(mt_rand(), true)) . md5(uniqid(mt_rand(), true)));
$ip = hash('sha256', file_get_contents($saltFile) . $_SERVER['REMOTE_ADDR']);

$fp = fopen("$dir/data.json", 'c+');
if (!$fp || !flock($fp, LOCK_EX)) out(array('ok' => false, 'error' => 'storage'), 500);
$raw = stream_get_contents($fp);
$db = $raw === '' ? array('likes' => array(), 'comments' => array(), 'recent' => array()) : json_decode($raw, true);
if (!is_array($db)) out(array('ok' => false, 'error' => 'storage'), 500);
function save() { global $fp, $db; $j = json_encode($db); if ($j === false) return; ftruncate($fp, 0); rewind($fp); fwrite($fp, $j); fflush($fp); }
// 같은 인터넷 주소에서 $sec초 동안 $max번까지만 허용
function limit($name, $max, $sec) {
  global $db, $ip; $now = time(); $k = "$name:$ip";
  foreach ($db['recent'] as $key => $list) if (!$list || end($list) < $now - 86400) unset($db['recent'][$key]);
  $list = array();
  if (isset($db['recent'][$k])) foreach ($db['recent'][$k] as $t) if ($t > $now - $sec) $list[] = $t;
  if (count($list) >= $max) { save(); out(array('ok' => false, 'error' => 'slow'), 429); }
  $list[] = $now; $db['recent'][$k] = $list;
}

// ---- 관리 화면 ----
if (isset($_GET['admin'])) {
  header('Content-Type: text/html; charset=utf-8'); header('X-Frame-Options: DENY'); header('Cache-Control: no-store');
  $key = is_file("$dir/admin.key") ? trim(file_get_contents("$dir/admin.key")) : '';
  $key = preg_replace('/^\xEF\xBB\xBF/', '', $key);
  echo '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>댓글 관리</title><h2>댓글 관리</h2>';
  if (strlen($key) < 8) { echo '<p>mcl-data/admin.key 파일에 8자 이상의 비밀번호를 넣어 주세요.</p>'; exit; }
  $pw = str($_POST, 'pw'); $ok = false;
  if ($pw !== '') {
    $now = time(); $k = "admin:$ip"; $fails = array();
    if (isset($db['recent'][$k])) foreach ($db['recent'][$k] as $t) if ($t > $now - 600) $fails[] = $t;
    if (count($fails) >= 5) { echo '<p>여러 번 틀렸습니다. 10분 뒤에 다시 시도하세요.</p>'; exit; }
    $ok = hash_equals($key, $pw);
    if (!$ok) { $fails[] = $now; $db['recent'][$k] = $fails; save(); echo '<p>비밀번호가 다릅니다.</p>'; }
  }
  if ($ok && str($_POST, 'del') !== '') {
    $keep = array();
    foreach ($db['comments'] as $c) if ($c['id'] !== str($_POST, 'del')) $keep[] = $c;
    $db['comments'] = $keep; save();
  }
  $h = htmlspecialchars($pw, ENT_QUOTES, 'UTF-8');
  if (!$ok) { echo '<form method="post"><input type="password" name="pw" placeholder="관리 비밀번호"> <button>확인</button></form>'; exit; }
  foreach (array_reverse($db['comments']) as $c) {
    echo '<form method="post" style="border-bottom:1px solid #ddd;padding:8px 0"><small>', date('Y-m-d H:i', $c['t']), ' · ', htmlspecialchars($c['key'], ENT_QUOTES, 'UTF-8'), '</small><br><b>', htmlspecialchars($c['name'], ENT_QUOTES, 'UTF-8'), '</b> ', htmlspecialchars($c['text'], ENT_QUOTES, 'UTF-8'),
      ' <input type="hidden" name="pw" value="', $h, '"><button name="del" value="', $c['id'], '">삭제</button></form>';
  }
  if (!$db['comments']) echo '<p>댓글이 없습니다.</p>';
  exit;
}

// ---- 사이트에서 부르는 API ----
$origin = isset($_SERVER['HTTP_ORIGIN']) ? $_SERVER['HTTP_ORIGIN'] : '';
if (in_array($origin, $allowed, true)) header("Access-Control-Allow-Origin: $origin");
header('Vary: Origin'); header('Cache-Control: no-store');
$post = $_SERVER['REQUEST_METHOD'] === 'POST';
if ($post && !in_array($origin, $allowed, true)) out(array('ok' => false, 'error' => 'origin'), 403);
$in = $post ? $_POST : $_GET;
$key = str($in, 'key'); $cid = str($in, 'cid');
if ($key !== '' && !preg_match('/^[A-Za-z0-9._-]{1,60}$/', $key)) out(array('ok' => false, 'error' => 'key'), 400);
if (!preg_match('/^[a-z0-9]{8,40}$/', $cid)) $cid = '';
function thread($key) { global $db; $a = array(); foreach ($db['comments'] as $c) if ($c['key'] === $key) $a[] = array('name' => $c['name'], 'text' => $c['text'], 't' => $c['t']); return $a; }

if (!$post) {
  if ($key !== '') out(array('ok' => true, 'comments' => thread($key)));
  $likes = array(); $count = array(); $mine = array();
  foreach ($db['likes'] as $k => $who) { $likes[$k] = count($who); if ($cid !== '' && isset($who[$cid])) $mine[] = $k; }
  foreach ($db['comments'] as $c) $count[$c['key']] = isset($count[$c['key']]) ? $count[$c['key']] + 1 : 1;
  out(array('ok' => true, 'likes' => (object) $likes, 'comments' => (object) $count, 'mine' => $mine));
}
if ($key === '') out(array('ok' => false, 'error' => 'key'), 400);
if (strlen($raw) > 3000000) out(array('ok' => false, 'error' => 'full'), 507);
$action = str($in, 'action');
if ($action === 'like') {
  if ($cid === '') out(array('ok' => false, 'error' => 'cid'), 400);
  limit('like', 60, 600);
  $who = isset($db['likes'][$key]) ? $db['likes'][$key] : array();
  if (isset($who[$cid])) { unset($who[$cid]); $liked = false; }
  else {
    $same = 0; foreach ($who as $v) if ($v === $ip) $same++;
    if ($same >= 50) out(array('ok' => false, 'error' => 'slow'), 429);
    $who[$cid] = $ip; $liked = true;
  }
  $db['likes'][$key] = $who; save();
  out(array('ok' => true, 'liked' => $liked, 'count' => count($who)));
}
if ($action === 'comment') {
  if (str($in, 'website') !== '') out(array('ok' => false, 'error' => 'spam'), 400); // 사람에게는 안 보이는 칸
  $name = str($in, 'name'); $text = str($in, 'text');
  if ($name === '') $name = '익명';
  if (!len($text) || len($text) > 300 || !len($name) || len($name) > 20) out(array('ok' => false, 'error' => 'length'), 400);
  if (preg_match('~https?://|www\.~i', $name . ' ' . $text)) out(array('ok' => false, 'error' => 'link'), 400);
  limit('fast', 1, 15); limit('day', 30, 86400);
  $db['comments'][] = array('id' => md5(uniqid(mt_rand(), true)), 'key' => $key, 'name' => $name, 'text' => $text, 't' => time());
  save(); out(array('ok' => true, 'comments' => thread($key)));
}
out(array('ok' => false, 'error' => 'action'), 400);
