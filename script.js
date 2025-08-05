document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');

    loginForm.addEventListener('submit', function(event) {
        event.preventDefault(); 

        const email = emailInput.value;
        const password = passwordInput.value;

        const formData = new FormData();
        formData.append('email', email);
        formData.append('password', password);

        // Gửi yêu cầu AJAX đến file login.php
        fetch('login.php', {
            method: 'POST',
            body: formData
        })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                alert(data.message + ' Đang chuyển hướng...');
                window.location.href = 'index2.html'; 
            } else {
                alert(data.message);
            }
        })
        .catch(error => {
            console.error('Lỗi khi kết nối đến server:', error);
            alert('Đã xảy ra lỗi. Vui lòng thử lại sau.');
        });
    });
});