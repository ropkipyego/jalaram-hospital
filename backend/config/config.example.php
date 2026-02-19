<?php
// Jalaram Hospital Backend Configuration
// Copy this file to config.php and update with your actual settings

return [
    // Database Configuration
    'database' => [
        'host' => 'localhost',
        'username' => 'your_db_username',    // Your cPanel MySQL username
        'password' => 'your_db_password',    // Your cPanel MySQL password
        'database' => 'your_db_name',        // Your database name
        'charset' => 'utf8mb4'
    ],

    // Email Configuration
    'email' => [
        'admin_email' => 'appointments@jalaramhospital.co.ke',  // Where appointments are sent
        'from_email' => 'noreply@jalaramhospital.co.ke',       // From address for emails
        'hospital_name' => 'Jalaram Hospital',
        'hospital_phone' => '0726100462',
        'hospital_address' => 'Your Hospital Address Here'
    ],

    // Admin Configuration
    'admin' => [
        'password' => 'jalaram2024',  // Change this password!
        'session_timeout' => 3600    // 1 hour in seconds
    ],

    // Application Settings
    'app' => [
        'timezone' => 'Africa/Nairobi',
        'date_format' => 'Y-m-d',
        'time_format' => 'H:i:s',
        'max_appointments_per_day' => 50,
        'booking_advance_days' => 30  // How many days in advance can appointments be booked
    ],

    // Security Settings
    'security' => [
        'allowed_origins' => [
            'https://jalaramhospital.co.ke',
            'https://www.jalaramhospital.co.ke',
            'http://localhost:5173',  // For development
            'http://localhost:3000'   // For development
        ],
        'rate_limit' => [
            'max_requests' => 10,     // Max requests per IP
            'time_window' => 300      // Time window in seconds (5 minutes)
        ]
    ],

    // Notification Settings
    'notifications' => [
        'send_admin_email' => true,
        'send_patient_email' => true,
        'send_sms' => false,  // Set to true if you have SMS service
        'sms_api_key' => '',  // Your SMS API key
        'emergency_phone' => '0726100462'  // Phone number for emergency notifications
    ]
];
?>
