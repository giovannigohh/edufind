<?php
require_once __DIR__ . '/../includes/bootstrap.php';
require_admin();

const LEVELS = ['SD', 'SMP', 'SMA'];
const STATUSES = ['Negeri', 'Swasta'];

function text_field(array $in, string $key, int $max, bool $required = true): string
{
    $value = trim((string) ($in[$key] ?? ''));
    if ($required && $value === '') {
        fail("Kolom '$key' wajib diisi.");
    }
    if (mb_strlen($value) > $max) {
        fail("Kolom '$key' maksimal $max karakter.");
    }
    return $value;
}

function list_field(array $in, string $key): string
{
    $raw = $in[$key] ?? [];
    if (is_string($raw)) {
        $raw = preg_split('/\r?\n/', $raw);
    }
    if (!is_array($raw)) {
        fail("Kolom '$key' harus berupa daftar.");
    }
    $items = [];
    foreach ($raw as $item) {
        $item = trim((string) $item);
        if ($item !== '') {
            $items[] = mb_substr($item, 0, 300);
        }
    }
    return json_encode($items, JSON_UNESCAPED_UNICODE);
}

function school_values(array $in): array
{
    $level = (string) ($in['education_level'] ?? '');
    $status = (string) ($in['school_status'] ?? '');
    if (!in_array($level, LEVELS, true)) {
        fail('Jenjang harus SD, SMP, atau SMA.');
    }
    if (!in_array($status, STATUSES, true)) {
        fail('Status harus Negeri atau Swasta.');
    }
    $na = 'Informasi belum tersedia';
    return [
        'npsn' => text_field($in, 'npsn', 50, false) ?: $na,
        'school_name' => text_field($in, 'school_name', 200),
        'education_level' => $level,
        'school_status' => $status,
        'curriculum' => text_field($in, 'curriculum', 50),
        'accreditation' => text_field($in, 'accreditation', 40),
        'address' => text_field($in, 'address', 400),
        'district' => text_field($in, 'district', 100),
        'tuition_fee' => text_field($in, 'tuition_fee', 255, false) ?: $na,
        'fee_category' => text_field($in, 'fee_category', 60, false) ?: $na,
        'description' => text_field($in, 'description', 5000),
        'facilities' => list_field($in, 'facilities'),
        'featured_programs' => list_field($in, 'featured_programs'),
        'achievements' => list_field($in, 'achievements'),
        'registration_info' => text_field($in, 'registration_info', 5000, false) ?: $na,
        'website' => text_field($in, 'website', 255, false) ?: $na,
        'source_url' => text_field($in, 'source_url', 255, false) ?: $na,
        'image' => text_field($in, 'image', 500, false),
        'is_illustration' => !empty($in['is_illustration']) ? 1 : 0,
    ];
}

$pdo = db();
$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'POST') {
    $in = read_json_body();
    $id = text_field($in, 'school_id', 20);
    if (!preg_match('/^[A-Za-z0-9_-]+$/', $id)) {
        fail('ID sekolah hanya boleh huruf, angka, minus, dan underscore.');
    }
    $vals = school_values($in);
    $vals = ['school_id' => $id] + $vals;
    try {
        $cols = implode(',', array_keys($vals));
        $marks = implode(',', array_fill(0, count($vals), '?'));
        $pdo->prepare("INSERT INTO schools ($cols) VALUES ($marks)")->execute(array_values($vals));
    } catch (PDOException $e) {
        if ($e->getCode() === '23000') {
            fail('ID sekolah sudah dipakai.', 409);
        }
        throw $e;
    }
    json_out(['ok' => true, 'school_id' => $id], 201);
}

$id = (string) ($_GET['id'] ?? '');
if ($id === '') {
    fail('Parameter id wajib diisi.');
}

if ($method === 'PUT') {
    $vals = school_values(read_json_body());
    $set = implode(', ', array_map(fn($c) => "$c = ?", array_keys($vals)));
    $stmt = $pdo->prepare("UPDATE schools SET $set WHERE school_id = ?");
    $stmt->execute([...array_values($vals), $id]);
    $exists = $pdo->prepare('SELECT 1 FROM schools WHERE school_id = ?');
    $exists->execute([$id]);
    if (!$exists->fetch()) {
        fail('Sekolah tidak ditemukan.', 404);
    }
    json_out(['ok' => true]);
}

if ($method === 'DELETE') {
    $stmt = $pdo->prepare('DELETE FROM schools WHERE school_id = ?');
    $stmt->execute([$id]);
    if ($stmt->rowCount() === 0) {
        fail('Sekolah tidak ditemukan.', 404);
    }
    json_out(['ok' => true]);
}

fail('Metode tidak diizinkan.', 405);
