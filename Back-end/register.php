<?php
include 'config.php';
$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    // 1. Hash Password (Satu Arah)
    $hashed_pass = password_hash($data['password'], PASSWORD_BCRYPT);
    
    // 2. Enkripsi NPWP
    $user_key = bin2hex(random_bytes(16)); // Kunci unik tiap user
    $enc_npwp = encrypt_data($data['npwp'], $user_key);

    // Simpan ke tabel users
    $stmt = $conn->prepare("INSERT INTO users (username, password, role, nama_lengkap) VALUES (?, ?, 'wajib_pajak', ?)");
    $stmt->bind_param("sss", $data['username'], $hashed_pass, $data['nama_lengkap']);
    
    if ($stmt->execute()) {
        $user_id = $conn->insert_id;
        // Simpan ke tabel wajib_pajak
        $stmt_wp = $conn->prepare("INSERT INTO wajib_pajak (id_user, npwp_enkripsi, pekerjaan, pendapatan_bulanan, encryption_key) VALUES (?, ?, ?, ?, ?)");
        $stmt_wp->bind_param("issds", $user_id, $enc_npwp, $data['pekerjaan'], $data['pendapatan_bulanan'], $user_key);
        $stmt_wp->execute();
        
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Username sudah ada"]);
    }
}
?>