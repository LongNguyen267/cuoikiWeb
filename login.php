<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

// Thông tin kết nối MySQL của bạn
$servername = "localhost";
$db_username = "root"; // Tên người dùng MySQL của bạn
$db_password = ""; // Mật khẩu MySQL của bạn
$dbname = "lms_db_web"; // Tên cơ sở dữ liệu đã cung cấp

// Tạo kết nối
$conn = new mysqli($servername, $db_username, $db_password, $dbname);

// Kiểm tra kết nối
if ($conn->connect_error) {
    echo json_encode(["success" => false, "message" => "Lỗi kết nối cơ sở dữ liệu: " . $conn->connect_error]);
    exit();
}

// Nhận dữ liệu từ JavaScript
$email = $_POST['email'];
$password = $_POST['password'];

// Lấy thông tin người dùng từ DB dựa trên email
$sql = "SELECT id, email, password FROM users WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    $user = $result->fetch_assoc();
    
    // Kiểm tra mật khẩu đã hash
    if (password_verify($password, $user['password'])) {
        echo json_encode(["success" => true, "message" => "Đăng nhập thành công!"]);
    } else {
        echo json_encode(["success" => false, "message" => "Mật khẩu không đúng."]);
    }
} else {
    echo json_encode(["success" => false, "message" => "Email không tồn tại."]);
}

$stmt->close();
$conn->close();
?>