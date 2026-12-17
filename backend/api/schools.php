<?php
require_once __DIR__ . '/../includes/bootstrap.php';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    fail('Metode tidak diizinkan.', 405);
}

$pdo = db();

if (isset($_GET['id'])) {
    $stmt = $pdo->prepare('SELECT * FROM schools WHERE school_id = ?');
    $stmt->execute([(string) $_GET['id']]);
    $row = $stmt->fetch();
    if (!$row) {
        fail('Sekolah tidak ditemukan.', 404);
    }
    json_out(['data' => school_from_row($row)]);
}

$rows = $pdo->query("SELECT * FROM schools ORDER BY FIELD(education_level,'SD','SMP','SMA'), school_id")->fetchAll();
json_out(['data' => array_map('school_from_row', $rows)]);
