<?php
require_once __DIR__ . '/../config/config.php';

mb_internal_encoding('UTF-8');
header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function json_out($data, int $status = 200): void
{
    http_response_code($status);
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function fail(string $message, int $status = 400): void
{
    json_out(['error' => $message], $status);
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        try {
            $dsn = 'mysql:host=' . DB_HOST . ';port=' . DB_PORT . ';dbname=' . DB_NAME . ';charset=utf8mb4';
            $pdo = new PDO($dsn, DB_USER, DB_PASS, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);
        } catch (PDOException $e) {
            fail('Tidak dapat terhubung ke database. Pastikan MySQL XAMPP aktif dan edufind.sql sudah diimpor.', 500);
        }
    }
    return $pdo;
}

function start_admin_session(): void
{
    if (session_status() === PHP_SESSION_NONE) {
        session_set_cookie_params(['httponly' => true, 'samesite' => 'Lax', 'path' => '/']);
        session_name('edufind_admin');
        session_start();
    }
}

function require_admin(): void
{
    start_admin_session();
    if (empty($_SESSION['admin_id'])) {
        fail('Silakan login sebagai admin.', 401);
    }
}

function read_json_body(): array
{
    $type = $_SERVER['CONTENT_TYPE'] ?? '';
    if (stripos($type, 'application/json') !== 0) {
        fail('Content-Type harus application/json.', 415);
    }
    $data = json_decode(file_get_contents('php://input'), true);
    if (!is_array($data)) {
        fail('Body JSON tidak valid.');
    }
    return $data;
}

function school_from_row(array $row): array
{
    foreach (['facilities', 'featured_programs', 'achievements'] as $key) {
        $decoded = json_decode($row[$key] ?? '[]', true);
        $row[$key] = is_array($decoded) ? $decoded : [];
    }
    $row['is_illustration'] = (bool) $row['is_illustration'];
    unset($row['created_at'], $row['updated_at']);
    return $row;
}
