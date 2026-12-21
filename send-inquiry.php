<?php
/**
 * SEMI (Semi s.r.o.) Customer Inquiry Email Handler
 * Ready for standard PHP hosting (semi.sk).
 * Update $RECIPIENT_EMAIL below if inquiries should go to another address.
 */
header('Content-Type: application/json; charset=UTF-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// Honeypot anti-spam check
$honeypot = trim($_POST['website'] ?? '');
if ($honeypot !== '') {
    echo json_encode(['ok' => true]);
    exit;
}

$RECIPIENT_EMAIL = 'semi@semi.sk';
$CC_EMAIL = 'office@semi.sk'; // Optional: e.g. 'office@semi.sk'

$company   = trim($_POST['firma'] ?? '');
$name      = trim($_POST['meno'] ?? '');
$email     = trim($_POST['email'] ?? '');
$phone     = trim($_POST['telefon'] ?? '');
$interests = trim($_POST['zaujmy'] ?? '');
$products  = trim($_POST['produkty'] ?? '');
$message   = trim($_POST['dotaz'] ?? '');
$lang      = trim($_POST['lang'] ?? 'sk');

if ($company === '' || $email === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || $message === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Please complete all required fields with a valid email address.']);
    exit;
}

// Sanitize header-injected newlines
$safeEmail = str_replace(["\r", "\n"], '', $email);
$safeCompany = str_replace(["\r", "\n"], ' ', $company);

$subject = "=?UTF-8?B?" . base64_encode("SEMI dopyt: " . $safeCompany) . "?=";

$bodyLines = [
    "Nový zákaznícky dopyt z webu SEMI",
    "========================================",
    "Firma: " . $company,
    "Kontaktná osoba: " . ($name !== '' ? $name : '-'),
    "E-mail: " . $email,
    "Telefón: " . ($phone !== '' ? $phone : '-'),
    "Jazyk webu: " . strtoupper($lang),
    "",
    "Oblasti záujmu:",
    $interests !== '' ? $interests : '-',
    "",
    "Vybrané produkty / kódy:",
    $products !== '' ? $products : '-',
    "",
    "Správa / technické požiadavky:",
    $message,
    "",
    "----------------------------------------",
    "Odoslané: " . date('Y-m-d H:i:s')
];
$body = implode("\r\n", $bodyLines);

$headers = [
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'From: SEMI Web <noreply@semi.sk>',
    'Reply-To: ' . $safeEmail,
    'X-Mailer: SEMI-Inquiry-Form'
];
if ($CC_EMAIL !== '') {
    $headers[] = 'Cc: ' . $CC_EMAIL;
}

$sent = @mail($RECIPIENT_EMAIL, $subject, $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Server mail delivery unavailable']);
}
