<?php
declare(strict_types=1);
ini_set('display_errors','0');
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function finish(int $status, ?string $number = null): never {
    http_response_code($status);
    $response = ['accepted' => $status === 202];
    if ($number !== null) $response['number'] = $number;
    echo json_encode($response);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST');
    finish(405);
}
if (!in_array($_SERVER['HTTP_ORIGIN'] ?? '', ['https://razongroup.kz','https://www.razongroup.kz'], true)) finish(403);
if (strtolower(trim(explode(';', $_SERVER['CONTENT_TYPE'] ?? '')[0])) !== 'application/json') finish(415);
if ((int)($_SERVER['CONTENT_LENGTH'] ?? 0) > 20000) finish(413);
$raw = file_get_contents('php://input', false, null, 0, 20001);
if ($raw === false || strlen($raw) > 20000) finish(413);
$data = json_decode($raw, true, 4);
if (!is_array($data) || ($data['consent'] ?? false) !== true || ($data['website'] ?? '') !== '') finish(422);

$rate = array_key_exists('from', $data) || isset($data['cargo']) || isset($data['to']);
$fields = $rate
    ? ['from'=>'Откуда', 'to'=>'Куда', 'cargo'=>'Груз', 'phone'=>'Телефон', 'email'=>'Почта',
       'volume'=>'Объём', 'wagon'=>'Вагон', 'service'=>'Услуга', 'name'=>'Имя', 'company'=>'Компания', 'comment'=>'Комментарий']
    : ['name'=>'Имя', 'contact'=>'Контакт', 'message'=>'Сообщение'];
$required = $rate ? ['from','to','cargo'] : ['contact','message'];
$values = [];
foreach ($fields as $key => $label) {
    $value = $data[$key] ?? '';
    $long = in_array($key, ['message','comment'], true);
    if (!is_string($value) || strlen($value) > ($long ? 8500 : 600) || str_contains($value, "\0")) finish(422);
    if (!$long && preg_match('/[\r\n]/', $value)) finish(422);
    $value = preg_replace('/^\s+|\s+$/u', '', $value);
    if (in_array($key, $required, true) && $value === '') finish(422);
    $values[$key] = $value;
}
function validPhone(string $contact): bool {
    return (bool)preg_match('/^\+?[0-9]{9,15}$/D', preg_replace('/[\s()-]/u','',$contact));
}
if ($rate) {
    foreach (['from','to'] as $field) if (!preg_match('/^.{2,}$/uD', $values[$field])) finish(422);
    if (preg_match('/^'.preg_quote($values['from'],'/').'$/iuD', $values['to'])) finish(422);
    if (!$values['phone'] && !$values['email']) finish(422);
    if ($values['phone'] !== '' && !validPhone($values['phone'])) finish(422);
    if ($values['email'] !== '' && !filter_var($values['email'], FILTER_VALIDATE_EMAIL)) finish(422);
    if ($values['volume'] !== '' && (!preg_match('/[1-9]/',$values['volume']) || preg_match('/^[-−]/u',$values['volume']))) finish(422);
} else {
    if (!validPhone($values['contact']) && !filter_var($values['contact'], FILTER_VALIDATE_EMAIL)) finish(422);
    if (!preg_match('/.{2}/us',$values['message'])) finish(422);
}

// Keep old, already opened forms working. Only server-validated IDs go in mail headers.
$id = $data['submissionId'] ?? bin2hex(random_bytes(16));
if (!is_string($id) || !preg_match('/^[a-f0-9]{32}$/D', $id)) finish(422);
$number = 'RG-'.strtoupper(substr($id,0,10));
if (!isset($data['submissionId']) && is_string($data['number'] ?? null)
    && preg_match('/^RG-\d{4}-\d{4}$/D', $data['number'])) $number = $data['number'];

// Short lived rate limit and retry receipts. Never write form contents to the web root.
$path = sys_get_temp_dir().'/razon-'.hash('sha256',__DIR__.$_SERVER['REMOTE_ADDR']);
$handle = fopen($path,'c+');
if (!$handle || !flock($handle,LOCK_EX)) finish(503);
$recent = [];
$token = hash('sha256', $id);
foreach (explode(',',stream_get_contents($handle)) as $item) {
    [$time, $receipt] = array_pad(explode(':',$item,2),2,'');
    if ((int)$time <= time()-600) continue;
    if ($receipt === $token) finish(202, $number);
    $recent[] = $item;
}
if (count($recent)>=5) {
    header('Retry-After: 600');
    finish(429);
}
$body = ['Номер — '.$number];
foreach ($fields as $key=>$label) if ($values[$key] !== '') $body[]=$label.' — '.$values[$key];
$body[]='Согласие на обработку обращения подтверждено '.gmdate('c');
$subject = ($rate ? 'Расчёт ставки ' : 'Обращение с сайта ').$number;
$headers = ['From'=>'Razon Group <info@razongroup.kz>', 'MIME-Version'=>'1.0',
            'Content-Type'=>'text/plain; charset=UTF-8','Content-Transfer-Encoding'=>'base64'];
$ok = mail('info@razongroup.kz','=?UTF-8?B?'.base64_encode($subject).'?=',
    chunk_split(base64_encode(implode("\n",$body))),$headers);
$recent[] = time().($ok ? ':'.$token : '');
rewind($handle);
if (!ftruncate($handle,0) || fwrite($handle,implode(',',$recent)) === false) error_log('Razon receipt write failed '.$number);
fclose($handle);
error_log('Razon '.$number.($ok ? ' mail queued' : ' mail handoff failed'));
finish($ok ? 202 : 503, $ok ? $number : null);
