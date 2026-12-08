<?php
// Copy this file to config.php on the server and fill in the real cPanel values.
// Never commit config.php or share its passwords.

return [
    'database' => [
        'host' => 'localhost',
        'database' => 'CPANEL_DATABASE_NAME',
        'username' => 'CPANEL_DATABASE_USER',
        'password' => 'CHANGE_THIS_DATABASE_PASSWORD'
    ],
    'email' => [
        'admin_email' => 'bookings@jalaram.co.ke',
        'from_email' => 'bookings@jalaram.co.ke',
        'from_name' => 'Jalaram Hospital Bookings',
        'smtp_host' => 'mail.jalaram.co.ke',
        'smtp_port' => 465,
        'smtp_username' => 'bookings@jalaram.co.ke',
        'smtp_password' => 'SET_THIS_ON_THE_SERVER',
        'hospital_name' => 'Jalaram Hospital (Saint Christopher Specialized Cure Hospital)',
        'hospital_phone' => '+254 726 100 462'
    ],
    'notifications' => [
        'send_patient_email' => true
    ]
];
