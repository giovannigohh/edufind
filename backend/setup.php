<?php
require_once __DIR__ . '/config/config.php';
header('Content-Type: text/plain; charset=utf-8');

$isLocal = in_array(DB_HOST, ['127.0.0.1', 'localhost'], true);
$username = getenv('ADMIN_USERNAME') ?: 'admin';
$password = getenv('ADMIN_PASSWORD') ?: ($isLocal ? 'admin123' : '');
if ($password === '') {
    http_response_code(403);
    exit("Set variabel ADMIN_PASSWORD terlebih dahulu.\n");
}

try {
    $pdo = new PDO('mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';charset=utf8mb4', DB_USER, DB_PASS, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    exit("Gagal terhubung ke database.\n");
}

$hasSchools = $pdo->query("SHOW TABLES LIKE 'schools'")->fetch() !== false
    && (int) $pdo->query('SELECT COUNT(*) FROM schools')->fetchColumn() > 0;
if (!$hasSchools) {
    $sql = file_get_contents(__DIR__ . '/database/edufind.sql');
    $sql = preg_replace('/^\s*(CREATE DATABASE|USE)\b[^;]*;/mi', '', $sql);
    $pdo->exec($sql);
    echo "Skema dan data sekolah diimpor.\n";
}

if ((int) $pdo->query('SELECT COUNT(*) FROM admins')->fetchColumn() > 0) {
    exit("Admin sudah ada. Tidak ada yang diubah.\n");
}

$pdo->prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)')
    ->execute([$username, password_hash($password, PASSWORD_DEFAULT)]);

echo "Admin '$username' dibuat.\n";
