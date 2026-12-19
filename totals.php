<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Cache-Control: no-store');
function done(int $code): never {
    http_response_code($code);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') done(405);
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['https://razongroup.kz','https://www.razongroup.kz'],true)) done(403);
$body = file_get_contents('php://input',false,null,0,100);
if (!$body || !preg_match('~^(view|whatsapp|phone|email|instagram|request|message) (/(?:privacy\.html|contacts/|documents/|karta-zheleznyh-dorog-kazahstana/|news/|vacancies/|services/grain-kazakhstan/|services/grain-export/|services/oilseeds/|services/grain-wagon-rental/|services/boxcar-rental/|services/gondola-rental/|services/flour/|services/fertilizers/|services/china/|services/uzbekistan/|services/russia/|services/afghanistan/|services/iran/|services/azerbaijan/|tools/grain/|tools/wagons/|news/export-documents/|services/(?:containers-multimodal/|freight-forwarding/|railway-freight/|rolling-stock/|tariff-payment/|transit/)?)?)$~D',$body,$matches)) done(400);
[, $event, $page] = $matches;
$day = (new DateTimeImmutable('now', new DateTimeZone('Asia/Almaty')))->format('Y-m-d');
$dir = dirname(__DIR__).'/razon-reports';
if (!is_dir($dir) && !@mkdir($dir,0700) && !is_dir($dir)) done(503);
$file = $dir.'/'.$day.'.csv';
$lock = fopen($dir.'/.report.lock','c');
if (!$lock || !flock($lock,LOCK_EX)) done(503);
$rows = [];
if (is_file($file)) {
    $lines = file($file,FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    if (!$lines) done(503);
    foreach (array_slice($lines,1) as $line) {
        [$route,$action,$n] = explode(';',$line);
        $rows[$route.';'.$action] = (int)$n;
    }
}
$key = $page.';'.$event;
$rows[$key] = ($rows[$key] ?? 0) + 1;
ksort($rows);
$out = "page;event;total\r\n";
foreach ($rows as $key=>$count) $out .= "$key;$count\r\n";
if (file_put_contents($file.'.tmp',$out)!==strlen($out) || !rename($file.'.tmp',$file)) done(503);
fclose($lock);
done(204);
