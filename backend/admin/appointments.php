<?php
// Simple admin dashboard for viewing appointments
// Password protect this file in production!

session_start();

// Simple authentication (replace with proper auth in production)
$admin_password = 'jalaram2024'; // Change this password!

if (!isset($_SESSION['admin_logged_in'])) {
    if (isset($_POST['password']) && $_POST['password'] === $admin_password) {
        $_SESSION['admin_logged_in'] = true;
    } else {
        // Show login form
        ?>
        <!DOCTYPE html>
        <html>
        <head>
            <title>Jalaram Hospital - Admin Login</title>
            <style>
                body { font-family: Arial, sans-serif; max-width: 400px; margin: 100px auto; padding: 20px; }
                input { width: 100%; padding: 10px; margin: 10px 0; }
                button { background: #2563eb; color: white; padding: 10px 20px; border: none; cursor: pointer; }
            </style>
        </head>
        <body>
            <h2>Admin Login</h2>
            <form method="POST">
                <input type="password" name="password" placeholder="Enter admin password" required>
                <button type="submit">Login</button>
            </form>
        </body>
        </html>
        <?php
        exit();
    }
}

// Logout functionality
if (isset($_GET['logout'])) {
    session_destroy();
    header('Location: appointments.php');
    exit();
}

// Database configuration
$config = [
    'host' => 'localhost',
    'username' => 'your_db_user',     // Update with your DB credentials
    'password' => 'your_db_password', // Update with your DB credentials
    'database' => 'your_db_name'      // Update with your DB name
];

try {
    $pdo = new PDO(
        "mysql:host={$config['host']};dbname={$config['database']}",
        $config['username'],
        $config['password'],
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
} catch (PDOException $e) {
    die("Database connection failed: " . $e->getMessage());
}

// Handle status updates
if (isset($_POST['update_status'])) {
    $appointment_id = $_POST['appointment_id'];
    $new_status = $_POST['status'];
    $notes = $_POST['notes'] ?? '';
    
    $stmt = $pdo->prepare("UPDATE appointments SET status = ?, notes = ?, updated_at = NOW() WHERE id = ?");
    $stmt->execute([$new_status, $notes, $appointment_id]);
    
    echo "<script>alert('Appointment status updated successfully!');</script>";
}

// Get filter parameters
$status_filter = $_GET['status'] ?? 'all';
$date_filter = $_GET['date'] ?? 'all';
$department_filter = $_GET['department'] ?? 'all';

// Build query
$where_conditions = [];
$params = [];

if ($status_filter !== 'all') {
    $where_conditions[] = "status = ?";
    $params[] = $status_filter;
}

if ($date_filter !== 'all') {
    if ($date_filter === 'today') {
        $where_conditions[] = "preferred_date = CURDATE()";
    } elseif ($date_filter === 'tomorrow') {
        $where_conditions[] = "preferred_date = DATE_ADD(CURDATE(), INTERVAL 1 DAY)";
    } elseif ($date_filter === 'week') {
        $where_conditions[] = "preferred_date BETWEEN CURDATE() AND DATE_ADD(CURDATE(), INTERVAL 7 DAY)";
    }
}

if ($department_filter !== 'all') {
    $where_conditions[] = "department = ?";
    $params[] = $department_filter;
}

$where_clause = empty($where_conditions) ? '' : 'WHERE ' . implode(' AND ', $where_conditions);

$query = "
    SELECT *, 
           CASE 
               WHEN is_emergency THEN 'URGENT'
               WHEN preferred_date = CURDATE() THEN 'TODAY'
               WHEN preferred_date = DATE_ADD(CURDATE(), INTERVAL 1 DAY) THEN 'TOMORROW'
               ELSE 'SCHEDULED'
           END as priority
    FROM appointments 
    $where_clause
    ORDER BY is_emergency DESC, preferred_date ASC, created_at ASC
";

$stmt = $pdo->prepare($query);
$stmt->execute($params);
$appointments = $stmt->fetchAll(PDO::FETCH_ASSOC);

// Get departments for filter
$dept_stmt = $pdo->query("SELECT DISTINCT department FROM appointments ORDER BY department");
$departments = $dept_stmt->fetchAll(PDO::FETCH_COLUMN);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Jalaram Hospital - Appointments Dashboard</title>
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <style>
        body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f5f5f5; }
        .header { background: #2563eb; color: white; padding: 20px; margin: -20px -20px 20px -20px; }
        .header h1 { margin: 0; }
        .logout { float: right; color: white; text-decoration: none; }
        .filters { background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .filters select, .filters input { margin: 0 10px 10px 0; padding: 8px; }
        .stats { display: flex; gap: 20px; margin-bottom: 20px; flex-wrap: wrap; }
        .stat-card { background: white; padding: 20px; border-radius: 8px; flex: 1; min-width: 200px; }
        .stat-number { font-size: 2em; font-weight: bold; color: #2563eb; }
        .appointments-table { background: white; border-radius: 8px; overflow: hidden; }
        table { width: 100%; border-collapse: collapse; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #eee; }
        th { background: #f8f9fa; font-weight: bold; }
        .priority-urgent { background: #fee2e2; color: #dc2626; }
        .priority-today { background: #fef3c7; color: #d97706; }
        .status-pending { color: #d97706; }
        .status-confirmed { color: #059669; }
        .status-cancelled { color: #dc2626; }
        .status-completed { color: #6b7280; }
        .update-form { display: none; }
        .btn { padding: 6px 12px; border: none; border-radius: 4px; cursor: pointer; margin: 2px; }
        .btn-primary { background: #2563eb; color: white; }
        .btn-success { background: #059669; color: white; }
        .btn-danger { background: #dc2626; color: white; }
        .btn-secondary { background: #6b7280; color: white; }
        @media (max-width: 768px) {
            .stats { flex-direction: column; }
            table { font-size: 14px; }
            th, td { padding: 8px; }
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>Jalaram Hospital - Appointments Dashboard</h1>
        <a href="?logout=1" class="logout">Logout</a>
    </div>

    <!-- Statistics -->
    <div class="stats">
        <?php
        $total_stmt = $pdo->query("SELECT COUNT(*) FROM appointments");
        $pending_stmt = $pdo->query("SELECT COUNT(*) FROM appointments WHERE status = 'pending'");
        $today_stmt = $pdo->query("SELECT COUNT(*) FROM appointments WHERE preferred_date = CURDATE()");
        $emergency_stmt = $pdo->query("SELECT COUNT(*) FROM appointments WHERE is_emergency = 1 AND status = 'pending'");
        ?>
        <div class="stat-card">
            <div class="stat-number"><?= $total_stmt->fetchColumn() ?></div>
            <div>Total Appointments</div>
        </div>
        <div class="stat-card">
            <div class="stat-number"><?= $pending_stmt->fetchColumn() ?></div>
            <div>Pending</div>
        </div>
        <div class="stat-card">
            <div class="stat-number"><?= $today_stmt->fetchColumn() ?></div>
            <div>Today</div>
        </div>
        <div class="stat-card">
            <div class="stat-number"><?= $emergency_stmt->fetchColumn() ?></div>
            <div>Emergency</div>
        </div>
    </div>

    <!-- Filters -->
    <div class="filters">
        <form method="GET">
            <select name="status" onchange="this.form.submit()">
                <option value="all" <?= $status_filter === 'all' ? 'selected' : '' ?>>All Status</option>
                <option value="pending" <?= $status_filter === 'pending' ? 'selected' : '' ?>>Pending</option>
                <option value="confirmed" <?= $status_filter === 'confirmed' ? 'selected' : '' ?>>Confirmed</option>
                <option value="cancelled" <?= $status_filter === 'cancelled' ? 'selected' : '' ?>>Cancelled</option>
                <option value="completed" <?= $status_filter === 'completed' ? 'selected' : '' ?>>Completed</option>
            </select>

            <select name="date" onchange="this.form.submit()">
                <option value="all" <?= $date_filter === 'all' ? 'selected' : '' ?>>All Dates</option>
                <option value="today" <?= $date_filter === 'today' ? 'selected' : '' ?>>Today</option>
                <option value="tomorrow" <?= $date_filter === 'tomorrow' ? 'selected' : '' ?>>Tomorrow</option>
                <option value="week" <?= $date_filter === 'week' ? 'selected' : '' ?>>This Week</option>
            </select>

            <select name="department" onchange="this.form.submit()">
                <option value="all" <?= $department_filter === 'all' ? 'selected' : '' ?>>All Departments</option>
                <?php foreach ($departments as $dept): ?>
                    <option value="<?= htmlspecialchars($dept) ?>" <?= $department_filter === $dept ? 'selected' : '' ?>>
                        <?= htmlspecialchars($dept) ?>
                    </option>
                <?php endforeach; ?>
            </select>
        </form>
    </div>

    <!-- Appointments Table -->
    <div class="appointments-table">
        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Patient</th>
                    <th>Contact</th>
                    <th>Department</th>
                    <th>Date/Time</th>
                    <th>Status</th>
                    <th>Priority</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                <?php foreach ($appointments as $apt): ?>
                    <tr class="<?= $apt['is_emergency'] ? 'priority-urgent' : ($apt['priority'] === 'TODAY' ? 'priority-today' : '') ?>">
                        <td><?= $apt['id'] ?></td>
                        <td>
                            <strong><?= htmlspecialchars($apt['first_name'] . ' ' . $apt['last_name']) ?></strong>
                            <?php if ($apt['is_emergency']): ?>
                                <span style="color: red;">🚨 EMERGENCY</span>
                            <?php endif; ?>
                        </td>
                        <td>
                            <div><?= htmlspecialchars($apt['email']) ?></div>
                            <div><?= htmlspecialchars($apt['phone']) ?></div>
                        </td>
                        <td><?= htmlspecialchars($apt['department']) ?></td>
                        <td>
                            <div><?= date('M j, Y', strtotime($apt['preferred_date'])) ?></div>
                            <div><?= $apt['preferred_time'] ?: 'Any time' ?></div>
                        </td>
                        <td class="status-<?= $apt['status'] ?>">
                            <?= ucfirst($apt['status']) ?>
                        </td>
                        <td><?= $apt['priority'] ?></td>
                        <td>
                            <button class="btn btn-primary" onclick="toggleUpdate(<?= $apt['id'] ?>)">Update</button>
                            <a href="tel:<?= $apt['phone'] ?>" class="btn btn-success">Call</a>
                            <a href="mailto:<?= $apt['email'] ?>" class="btn btn-secondary">Email</a>
                        </td>
                    </tr>
                    <tr id="update-<?= $apt['id'] ?>" class="update-form">
                        <td colspan="8">
                            <form method="POST" style="padding: 10px;">
                                <input type="hidden" name="appointment_id" value="<?= $apt['id'] ?>">
                                <select name="status" required>
                                    <option value="pending" <?= $apt['status'] === 'pending' ? 'selected' : '' ?>>Pending</option>
                                    <option value="confirmed" <?= $apt['status'] === 'confirmed' ? 'selected' : '' ?>>Confirmed</option>
                                    <option value="cancelled" <?= $apt['status'] === 'cancelled' ? 'selected' : '' ?>>Cancelled</option>
                                    <option value="completed" <?= $apt['status'] === 'completed' ? 'selected' : '' ?>>Completed</option>
                                </select>
                                <input type="text" name="notes" placeholder="Add notes..." value="<?= htmlspecialchars($apt['notes'] ?? '') ?>">
                                <button type="submit" name="update_status" class="btn btn-primary">Update</button>
                                <button type="button" class="btn btn-secondary" onclick="toggleUpdate(<?= $apt['id'] ?>)">Cancel</button>
                            </form>
                        </td>
                    </tr>
                <?php endforeach; ?>
            </tbody>
        </table>
    </div>

    <script>
        function toggleUpdate(id) {
            const row = document.getElementById('update-' + id);
            row.style.display = row.style.display === 'none' ? 'table-row' : 'none';
        }
    </script>
</body>
</html>
