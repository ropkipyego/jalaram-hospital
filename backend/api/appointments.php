<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit();
}

// Configuration
$config = [
    'admin_email' => 'appointments@jalaramhospital.co.ke', // Change this to your email
    'hospital_name' => 'Jalaram Hospital',
    'hospital_phone' => '0726100462',
    'database' => [
        'host' => 'localhost',
        'username' => 'your_db_user',     // Update with your DB credentials
        'password' => 'your_db_password', // Update with your DB credentials
        'database' => 'your_db_name'      // Update with your DB name
    ]
];

try {
    // Get JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!$input) {
        throw new Exception('Invalid JSON input');
    }
    
    // Validate required fields (email is optional per hospital booking specs)
    $required_fields = ['firstName', 'lastName', 'phone', 'department', 'preferredDate'];
    foreach ($required_fields as $field) {
        if (empty($input[$field])) {
            throw new Exception("Missing required field: $field");
        }
    }
    
    // Sanitize input
    $appointment = [
        'firstName' => htmlspecialchars($input['firstName'], ENT_QUOTES, 'UTF-8'),
        'lastName' => htmlspecialchars($input['lastName'], ENT_QUOTES, 'UTF-8'),
        'email' => !empty($input['email']) ? filter_var($input['email'], FILTER_VALIDATE_EMAIL) : '',
        'phone' => htmlspecialchars($input['phone'], ENT_QUOTES, 'UTF-8'),
        'department' => htmlspecialchars($input['department'], ENT_QUOTES, 'UTF-8'),
        'doctor' => htmlspecialchars($input['doctor'] ?? 'First Available Specialist', ENT_QUOTES, 'UTF-8'),
        'preferredDate' => htmlspecialchars($input['preferredDate'], ENT_QUOTES, 'UTF-8'),
        'preferredTime' => htmlspecialchars($input['preferredTime'] ?? '09:00 AM', ENT_QUOTES, 'UTF-8'),
        'reason' => htmlspecialchars($input['reason'] ?? '', ENT_QUOTES, 'UTF-8'),
        'isEmergency' => filter_var($input['isEmergency'] ?? false, FILTER_VALIDATE_BOOLEAN),
        'created_at' => date('Y-m-d H:i:s')
    ];
    
    // Validate phone number (Kenyan format)
    if (!preg_match('/^(\+254|0)[17]\d{8}$/', str_replace(' ', '', $appointment['phone']))) {
        throw new Exception('Invalid Kenyan phone number format');
    }
    
    // Validate date is in the future
    if (strtotime($appointment['preferredDate']) < strtotime('today')) {
        throw new Exception('Appointment date must be in the future');
    }
    
    // Save to database (optional - comment out if no database)
    try {
        $pdo = new PDO(
            "mysql:host={$config['database']['host']};dbname={$config['database']['database']}",
            $config['database']['username'],
            $config['database']['password'],
            [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
        );
        
        $stmt = $pdo->prepare("
            INSERT INTO appointments (
                first_name, last_name, email, phone, department, 
                preferred_date, preferred_time, reason, is_emergency, created_at
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ");
        
        $stmt->execute([
            $appointment['firstName'],
            $appointment['lastName'],
            $appointment['email'],
            $appointment['phone'],
            $appointment['department'],
            $appointment['preferredDate'],
            $appointment['preferredTime'],
            $appointment['reason'],
            $appointment['isEmergency'] ? 1 : 0,
            $appointment['created_at']
        ]);
        
        $appointment_id = $pdo->lastInsertId();
    } catch (PDOException $e) {
        // Log database error but continue with email
        error_log("Database error: " . $e->getMessage());
        $appointment_id = 'N/A';
    }
    
    // Send email notification to hospital
    $admin_subject = "New Appointment Request" . ($appointment['isEmergency'] ? " - EMERGENCY" : "");
    $admin_message = "
    <html>
    <head><title>New Appointment Request</title></head>
    <body>
        <h2>New Appointment Request</h2>
        " . ($appointment['isEmergency'] ? "<p style='color: red; font-weight: bold;'>🚨 EMERGENCY APPOINTMENT</p>" : "") . "
        
        <h3>Patient Information:</h3>
        <p><strong>Name:</strong> {$appointment['firstName']} {$appointment['lastName']}</p>
        <p><strong>Email:</strong> {$appointment['email']}</p>
        <p><strong>Phone:</strong> {$appointment['phone']}</p>
        
        <h3>Appointment Details:</h3>
        <p><strong>Department:</strong> {$appointment['department']}</p>
        <p><strong>Preferred Date:</strong> {$appointment['preferredDate']}</p>
        <p><strong>Preferred Time:</strong> " . ($appointment['preferredTime'] ?: 'No preference') . "</p>
        <p><strong>Reason:</strong> " . ($appointment['reason'] ?: 'Not specified') . "</p>
        
        <p><strong>Submitted:</strong> {$appointment['created_at']}</p>
        <p><strong>Appointment ID:</strong> $appointment_id</p>
        
        <hr>
        <p>Please contact the patient to confirm the appointment.</p>
    </body>
    </html>
    ";
    
    $admin_headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: noreply@jalaramhospital.co.ke',
        'Reply-To: ' . $config['admin_email']
    ];
    
    mail($config['admin_email'], $admin_subject, $admin_message, implode("\r\n", $admin_headers));
    
    // Send confirmation email to patient
    $patient_subject = "Appointment Request Received - {$config['hospital_name']}";
    $patient_message = "
    <html>
    <head><title>Appointment Confirmation</title></head>
    <body>
        <h2>Thank you for your appointment request!</h2>
        
        <p>Dear {$appointment['firstName']} {$appointment['lastName']},</p>
        
        <p>We have received your appointment request for <strong>{$appointment['department']}</strong> on <strong>{$appointment['preferredDate']}</strong>.</p>
        
        " . ($appointment['isEmergency'] ? "<p style='color: red; font-weight: bold;'>We have noted this as an emergency request and will prioritize it accordingly.</p>" : "") . "
        
        <h3>Next Steps:</h3>
        <ul>
            <li>Our staff will contact you within 24 hours to confirm your appointment</li>
            <li>Please keep your phone available at {$appointment['phone']}</li>
            <li>If you need to make changes, please call us at {$config['hospital_phone']}</li>
        </ul>
        
        <h3>Your Request Details:</h3>
        <p><strong>Department:</strong> {$appointment['department']}</p>
        <p><strong>Preferred Date:</strong> {$appointment['preferredDate']}</p>
        <p><strong>Preferred Time:</strong> " . ($appointment['preferredTime'] ?: 'No preference') . "</p>
        <p><strong>Reference ID:</strong> $appointment_id</p>
        
        <hr>
        <p>Best regards,<br>
        {$config['hospital_name']}<br>
        Phone: {$config['hospital_phone']}<br>
        Email: {$config['admin_email']}</p>
    </body>
    </html>
    ";
    
    $patient_headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: ' . $config['admin_email'],
        'Reply-To: ' . $config['admin_email']
    ];
    
    mail($appointment['email'], $patient_subject, $patient_message, implode("\r\n", $patient_headers));
    
    // Return success response
    echo json_encode([
        'success' => true,
        'message' => 'Appointment request submitted successfully',
        'appointment_id' => $appointment_id
    ]);
    
} catch (Exception $e) {
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'error' => $e->getMessage()
    ]);
}
?>
