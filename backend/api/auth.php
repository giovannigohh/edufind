<?php
require_once __DIR__ . '/../includes/bootstrap.php';
start_admin_session();

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    json_out(['logged_in' => !empty($_SESSION['admin_id']), 'username' => $_SESSION['admin_user'] ?? null]);
}
if ($method !== 'POST') {
    fail('Metode tidak diizinkan.', 405);
}

$action = $_GET['action'] ?? '';

if ($action === 'logout') {
    $_SESSION = [];
    session_destroy();
    json_out(['ok' => true]);
}

if ($action === 'login') {
    $body = read_json_body();
    $username = trim((string) ($body['username'] ?? ''));
    $password = (string) ($body['password'] ?? '');

    $stmt = db()->prepare('SELECT id, username, password_hash FROM admins WHERE username = ?');
    $stmt->execute([$username]);
    $admin = $stmt->fetch();

    if (!$admin || !password_verify($password, $admin['password_hash'])) {
        usleep(400000); 
        fail('Username atau password salah.', 401);
    }
    session_regenerate_id(true);
    $_SESSION['admin_id'] = (int) $admin['id'];
    $_SESSION['admin_user'] = $admin['username'];
    json_out(['ok' => true, 'username' => $admin['username']]);
}

fail('Aksi tidak dikenal.', 400);
