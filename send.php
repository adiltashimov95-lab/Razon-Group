<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
function finish(int $status): never {
    http_response_code($status);
    echo json_encode(['accepted' => $status === 202]);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') finish(405);
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['https://razongroup.kz','https://www.razongroup.kz'],true)) finish(403);
if (($_SERVER['CONTENT_TYPE'] ?? '') !== 'application/json') finish(415);
if (intval($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) finish(413);
$data = json_decode(file_get_contents('php://input',false,null,0,20001),true,4);
if (!is_array($data) || ($data['consent'] ?? false) !== true || !empty($data['website'])) finish(422);
$rate = isset($data['from']);
$fields = $rate ? ['number'=>'Номер','from'=>'Откуда','to'=>'Куда','cargo'=>'Груз','wagon'=>'Вагон','volume'=>'Объём','name'=>'Имя','company'=>'Компания','phone'=>'Телефон','email'=>'Почта','comment'=>'Комментарий'] : ['name'=>'Имя','contact'=>'Контакт','message'=>'Сообщение'];
$body = [];
foreach ($fields as $key=>$label) {
    $value = $data[$key] ?? '';
    if (!is_string($value) || strlen($value) > ($key === 'message' || $key === 'comment' ? 8500 : 600)) finish(422);
    $value = trim($value);
    if ($value === '' && !in_array($key,['company','comment','phone','email'],true)) finish(422);
    if ($value !== '') $body[] = $label.' — '.$value;
}
$contact = $rate ? (trim($data['email'] ?? '') ?: ($data['phone'] ?? '')) : $data['contact'];
if (!filter_var(trim($contact),FILTER_VALIDATE_EMAIL) && !preg_match('/^\+?[0-9]{9,15}$/',preg_replace('/[\s()-]/','',$contact))) finish(422);
$path = sys_get_temp_dir().'/razon-'.hash('sha256',__DIR__.$_SERVER['REMOTE_ADDR']);
$handle = fopen($path,'c+');
if (!$handle || !flock($handle,LOCK_EX)) finish(503);
$recent = array_filter(explode(',',stream_get_contents($handle)),fn($stamp)=>intval($stamp)>time()-600);
if (count($recent)>=5) finish(429);
$recent[]=time();
ftruncate($handle,0);
rewind($handle);
fwrite($handle,implode(',',$recent));
fclose($handle);
$subject = $rate ? 'Расчёт ставки' : 'Обращение с сайта';
$headers = ['From'=>'Razon Group <info@razongroup.kz>', 'MIME-Version'=>'1.0','Content-Type'=>'text/plain; charset=UTF-8','Content-Transfer-Encoding'=>'base64'];
$body[]='Согласие на обработку обращения подтверждено '.gmdate('c');
$ok = mail('info@razongroup.kz','=?UTF-8?B?'.base64_encode($subject).'?=',chunk_split(base64_encode(implode("\n",$body))),$headers);
finish($ok ? 202 : 503);
