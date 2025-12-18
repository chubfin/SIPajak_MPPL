<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "pajak_app_db");

if ($conn->connect_error) {
    die(json_encode(["error" => "Koneksi gagal"]));
}

// Fungsi Enkripsi NPWP (Dua Arah)
function encrypt_data($data, $key) {
    $method = "AES-256-CBC";
    $iv = openssl_random_pseudo_bytes(openssl_cipher_iv_length($method));
    $encrypted = openssl_encrypt($data, $method, $key, 0, $iv);
    return base64_encode($encrypted . '::' . $iv);
}

// Fungsi Dekripsi NPWP
function decrypt_data($data, $key) {
    $method = "AES-256-CBC";
    list($encrypted_data, $iv) = explode('::', base64_decode($data), 2);
    return openssl_decrypt($encrypted_data, $method, $key, 0, $iv);
}
?>