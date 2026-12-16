<?php
// Stream the original PDF in order, without holding the whole file in memory.
$parts = glob(__DIR__.'/assets/rail/pdf-[0-9][0-9]');
if (!$parts || count($parts) !== 12 || array_sum(array_map('filesize', $parts)) !== 15465693) {
    http_response_code(503);
    exit;
}
header('Content-Type: application/pdf');
header('Content-Disposition: attachment; filename="karta-zheleznyh-dorog-kazahstana-2024.pdf"');
header('Content-Length: 15465693');
header('X-Robots-Tag: noindex');
foreach ($parts as $part) readfile($part);
