<?php
include 'config.php';
$data = json_decode(file_get_contents("php://input"), true);

if ($data) {
    $stmt = $conn->prepare("SELECT u.*, wp.npwp_enkripsi, wp.pekerjaan, wp.pendapatan_bulanan, wp.encryption_key, wp.id_wp 
                            FROM users u 
                            LEFT JOIN wajib_pajak wp ON u.id = wp.id_user 
                            WHERE u.username = ?");
    $stmt->bind_param("s", $data['username']);
    $stmt->execute();
    $result = $stmt->get_result()->fetch_assoc();

    if ($result && password_verify($data['password'], $result['password'])) {
        // Dekripsi NPWP sebelum dikirim ke React
        $real_npwp = decrypt_data($result['npwp_enkripsi'], $result['encryption_key']);
        
        echo json_encode([
            "status" => "success",
            "user" => [
                "id" => $result['id'],
                "username" => $result['username'],
                "role" => $result['role'],
                "nama_lengkap" => $result['nama_lengkap']
            ],
            "wpData" => [
                "id_wp" => $result['id_wp'],
                "npwp" => $real_npwp, // NPWP kembali asli di tampilan user
                "pekerjaan" => $result['pekerjaan'],
                "pendapatan_bulanan" => (float)$result['pendapatan_bulanan']
            ]
        ]);
    } else {
        echo json_encode(["status" => "error", "message" => "Login Gagal"]);
    }
}
?>