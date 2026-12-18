<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
function respond(int $code, array $payload): never { http_response_code($code); echo json_encode($payload); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') respond(405, ['ok'=>false,'message'=>'Method not allowed.']);
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin && $host && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\\d+$/', '', $host)) respond(403, ['ok'=>false,'message'=>'Request origin could not be verified.']);
$contentType = $_SERVER['CONTENT_TYPE'] ?? '';
if (stripos($contentType, 'application/json') === false) respond(415, ['ok'=>false,'message'=>'Unsupported request format.']);
$raw = file_get_contents('php://input');
$data = json_decode($raw ?: '', true);
if (!is_array($data)) respond(400, ['ok'=>false,'message'=>'Invalid form data.']);
// Honeypot: silently accept bot submissions without storing them.
if (!empty($data['website'])) respond(200, ['ok'=>true,'message'=>'Thank you. Your enquiry has been received.']);
$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$phone = trim((string)($data['phone'] ?? ''));
$company = trim((string)($data['company'] ?? ''));
$product = trim((string)($data['product'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
$type = (($data['type'] ?? '') === 'quick-quote') ? 'Quick quote' : 'Website enquiry';
if (strlen($name) < 2 || strlen($name) > 120) respond(422, ['ok'=>false,'message'=>'Please enter a valid name.']);
if (!filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($email) > 190) respond(422, ['ok'=>false,'message'=>'Please enter a valid email address.']);
if ($type === 'Website enquiry' && (strlen($phone) < 7 || strlen($phone) > 30 || !preg_match('/^[+0-9() .-]+$/', $phone))) respond(422, ['ok'=>false,'message'=>'Please enter a valid phone number.']);
foreach ([$company,$product,$message] as $value) if (strlen($value) > 3000) respond(422, ['ok'=>false,'message'=>'One of the fields is too long.']);
$storage = dirname(__DIR__) . '/storage';
if (!is_dir($storage) && !mkdir($storage, 0750, true) && !is_dir($storage)) respond(500, ['ok'=>false,'message'=>'We could not save your enquiry. Please call us directly.']);
$file = $storage . '/enquiries.csv';
$fp = fopen($file, 'ab');
if (!$fp) respond(500, ['ok'=>false,'message'=>'We could not save your enquiry. Please call us directly.']);
if (!flock($fp, LOCK_EX)) { fclose($fp); respond(500, ['ok'=>false,'message'=>'Please try again in a moment.']); }
if (filesize($file) === 0) fputcsv($fp, ['Submitted at','Type','Name','Company','Email','Phone','Product','Message']);
fputcsv($fp, [date(DATE_ATOM), $type, $name, $company, $email, $phone, $product, $message]);
fflush($fp); flock($fp, LOCK_UN); fclose($fp);
// Notification destination is configurable in this file. PHP mail() must be enabled by the host.
$recipient = 'Juspackagingofficial@gmail.com';
$subject = 'New ' . $type . ' — JUS Packaging Website';
$body = "A new website enquiry was received.\n\nType: {$type}\nName: {$name}\nCompany: {$company}\nEmail: {$email}\nPhone: {$phone}\nProduct: {$product}\nMessage: {$message}\n";
$headers = "From: website@" . (preg_replace('/[^a-z0-9.-]/i', '', $_SERVER['HTTP_HOST'] ?? 'localhost')) . "\r\n";
$headers .= "Reply-To: {$email}\r\nContent-Type: text/plain; charset=UTF-8";
$mailSent = function_exists('mail') ? @mail($recipient, $subject, $body, $headers) : false;
respond(200, ['ok'=>true,'saved'=>true,'notificationSent'=>(bool)$mailSent,'message'=>'Thank you! Your enquiry has been received. Our team will contact you shortly.']);
