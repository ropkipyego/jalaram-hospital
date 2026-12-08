<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');

function respond(int $status, array $payload): void {
    http_response_code($status);
    echo json_encode($payload, JSON_UNESCAPED_SLASHES);
    exit;
}

function smtp_read($socket): string {
    $response = '';
    while (($line = fgets($socket, 515)) !== false) {
        $response .= $line;
        if (strlen($line) < 4 || $line[3] === ' ') break;
    }
    return $response;
}

function smtp_expect($socket, array $codes): string {
    $response = smtp_read($socket);
    $code = (int)substr($response, 0, 3);
    if (!in_array($code, $codes, true)) {
        throw new RuntimeException('SMTP server rejected a command: ' . trim($response));
    }
    return $response;
}

function smtp_command($socket, string $command, array $codes): string {
    fwrite($socket, $command . "\r\n");
    return smtp_expect($socket, $codes);
}

function send_smtp(array $config, string $to, string $subject, string $html, string $replyTo): void {
    $mail = $config['email'];
    $host = (string)$mail['smtp_host'];
    $port = (int)$mail['smtp_port'];
    $username = (string)$mail['smtp_username'];
    $password = (string)$mail['smtp_password'];
    $from = (string)$mail['from_email'];

    if (!$host || !$username || !$password || !$from) {
        throw new RuntimeException('Email service is not configured. Please contact the hospital by phone.');
    }

    $socket = @stream_socket_client(
        'ssl://' . $host . ':' . $port,
        $errno,
        $errstr,
        20,
        STREAM_CLIENT_CONNECT
    );
    if (!$socket) throw new RuntimeException('Could not connect to the hospital email service.');
    stream_set_timeout($socket, 20);

    try {
        smtp_expect($socket, [220]);
        smtp_command($socket, 'EHLO ' . ($_SERVER['HTTP_HOST'] ?? 'jalaram.co.ke'), [250]);
        smtp_command($socket, 'AUTH LOGIN', [334]);
        smtp_command($socket, base64_encode($username), [334]);
        smtp_command($socket, base64_encode($password), [235]);
        smtp_command($socket, 'MAIL FROM:<' . $from . '>', [250]);
        smtp_command($socket, 'RCPT TO:<' . $to . '>', [250, 251]);
        smtp_command($socket, 'DATA', [354]);

        $encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
        $headers = [
            'From: ' . $mail['from_name'] . ' <' . $from . '>',
            'To: <' . $to . '>',
            'Reply-To: ' . $replyTo,
            'Subject: ' . $encodedSubject,
            'MIME-Version: 1.0',
            'Content-Type: text/html; charset=UTF-8'
        ];
        $body = implode("\r\n", $headers) . "\r\n\r\n" . $html;
        $body = preg_replace('/(?m)^\./', '..', $body);
        fwrite($socket, $body . "\r\n.\r\n");
        smtp_expect($socket, [250]);
        smtp_command($socket, 'QUIT', [221]);
    } finally {
        fclose($socket);
    }
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$allowedOrigins = ['https://jalaram.co.ke', 'https://www.jalaram.co.ke'];
if ($origin && in_array($origin, $allowedOrigins, true)) {
    header('Access-Control-Allow-Origin: ' . $origin);
    header('Vary: Origin');
}
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    header('Allow: POST, OPTIONS');
    respond(405, ['success' => false, 'message' => 'Method not allowed.']);
}

try {
    $configPath = dirname(__DIR__) . '/config/config.php';
    if (!is_file($configPath)) {
        throw new RuntimeException('Booking service is not configured yet.');
    }
    $config = require $configPath;

    $input = json_decode(file_get_contents('php://input') ?: '', true);
    if (!is_array($input)) respond(400, ['success' => false, 'message' => 'Invalid request.']);

    $first = trim((string)($input['firstName'] ?? ''));
    $last = trim((string)($input['lastName'] ?? ''));
    $phone = preg_replace('/[\s-]+/', '', trim((string)($input['phone'] ?? '')));
    $email = trim((string)($input['email'] ?? ''));
    $department = trim((string)($input['department'] ?? ''));
    $doctor = trim((string)($input['doctor'] ?? 'First Available Specialist'));
    $date = trim((string)($input['preferredDate'] ?? ''));
    $time = trim((string)($input['preferredTime'] ?? ''));
    $reason = trim((string)($input['reason'] ?? ''));

    if ($first === '' || $last === '' || $department === '' || $date === '' || $time === '') {
        respond(422, ['success' => false, 'message' => 'Please complete all required fields.']);
    }
    if (!preg_match('/^(\+254|0)[17]\d{8}$/', $phone)) {
        respond(422, ['success' => false, 'message' => 'Enter a valid Kenyan phone number.']);
    }
    if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
        respond(422, ['success' => false, 'message' => 'Enter a valid email address.']);
    }
    $dateObject = DateTimeImmutable::createFromFormat('!Y-m-d', $date, new DateTimeZone('Africa/Nairobi'));
    if (!$dateObject || $dateObject->format('Y-m-d') !== $date || $date < (new DateTimeImmutable('today', new DateTimeZone('Africa/Nairobi')))->format('Y-m-d')) {
        respond(422, ['success' => false, 'message' => 'Choose a valid date that is not in the past.']);
    }
    if (strlen($first) > 100 || mb_strlen($last) > 100 || mb_strlen($department) > 120 || mb_strlen($doctor) > 120 || mb_strlen($reason) > 2000) {
        respond(422, ['success' => false, 'message' => 'One or more fields are too long.']);
    }

    $db = $config['database'];
    $pdo = new PDO(
        'mysql:host=' . $db['host'] . ';dbname=' . $db['database'] . ';charset=utf8mb4',
        $db['username'],
        $db['password'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]
    );

    $stmt = $pdo->prepare('INSERT INTO appointments (first_name, last_name, email, phone, department, doctor, preferred_date, preferred_time, reason, is_emergency, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 0, "pending")');
    $stmt->execute([$first, $last, $email ?: null, $phone, $department, $doctor, $date, $time, $reason]);
    $id = 'JAL-' . date('Y') . '-' . str_pad((string)$pdo->lastInsertId(), 6, '0', STR_PAD_LEFT);

    $safe = static fn(string $value): string => htmlspecialchars($value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
    $hospital = $safe((string)$config['email']['hospital_name']);
    $details = '<p><b>Reference:</b> ' . $safe($id) . '</p>'
        . '<p><b>Patient:</b> ' . $safe($first . ' ' . $last) . '</p>'
        . '<p><b>Phone:</b> ' . $safe($phone) . '</p>'
        . '<p><b>Email:</b> ' . $safe($email ?: 'Not provided') . '</p>'
        . '<p><b>Department:</b> ' . $safe($department) . '</p>'
        . '<p><b>Preferred specialist:</b> ' . $safe($doctor) . '</p>'
        . '<p><b>Preferred date:</b> ' . $safe($date) . '</p>'
        . '<p><b>Preferred time:</b> ' . $safe($time) . '</p>'
        . '<p><b>Reason:</b> ' . nl2br($safe($reason ?: 'Not provided')) . '</p>';

    $adminHtml = '<h2>New appointment request</h2>' . $details
        . '<p>Please contact the patient to confirm availability. This is a request, not a confirmed appointment.</p>';
    send_smtp($config, (string)$config['email']['admin_email'], 'New appointment request ' . $id, $adminHtml, $email ?: (string)$config['email']['admin_email']);

    if ($email !== '' && !empty($config['notifications']['send_patient_email'])) {
        $patientHtml = '<h2>We have received your appointment request</h2>'
            . '<p>Dear ' . $safe($first) . ',</p>'
            . '<p>Thank you for contacting ' . $hospital . '. Your request has been received and our team will contact you to confirm availability.</p>'
            . $details
            . '<p><b>Please note:</b> Your appointment is not confirmed until our hospital team contacts you.</p>'
            . '<p>For urgent assistance, call ' . $safe((string)$config['email']['hospital_phone']) . '.</p>';
        send_smtp($config, $email, 'Appointment request received - ' . $hospital, $patientHtml, (string)$config['email']['admin_email']);
    }

    respond(200, [
        'success' => true,
        'message' => 'Your appointment request has been received. The hospital team will contact you to confirm.',
        'appointment' => [
            'id' => $id,
            'firstName' => $first,
            'lastName' => $last,
            'phone' => $phone,
            'email' => $email,
            'department' => $department,
            'doctor' => $doctor,
            'preferredDate' => $date,
            'preferredTime' => $time,
            'status' => 'pending'
        ]
    ]);
} catch (Throwable $error) {
    error_log('[Jalaram booking] ' . $error->getMessage());
    respond(500, [
        'success' => false,
        'message' => 'We could not submit your request right now. Please call +254 726 100 462.'
    ]);
}
