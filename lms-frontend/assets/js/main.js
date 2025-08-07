// main.js - scripts for LMS frontend
document.addEventListener('DOMContentLoaded', function() {
    console.log('LMS frontend script loaded.');
    // Add your custom JS here
});
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const user = e.target.username.value;
  const pass = e.target.password.value;
  // TODO: gọi API login ở đây (fetch/...),
  // lưu token và redirect khi thành công
  console.log('Đăng nhập với', user, pass);
});
// Register
document.getElementById('registerForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const data = {
    fullName: e.target.fullName.value,
    email: e.target.email.value,
    password: e.target.password.value,
    role: e.target.role.value
  };
  console.log('Register data:', data);
  // TODO: gọi API /register, sau đó:
  // alert('Đăng ký thành công'); window.location.href = 'login.html';
});
// Forgot Password
document.getElementById('forgotForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target.email.value;
  console.log('Yêu cầu reset mật khẩu cho:', email);
  // TODO: future: gọi API gửi email reset, hiện thông báo thành công
  alert('Chúng tôi đã gửi email hướng dẫn đặt lại mật khẩu đến ' + email);
  window.location.href = 'login.html';
});
import { setSession, requireAuth } from './auth.js';

// Xử lý Login
document.getElementById('loginForm')?.addEventListener('submit', e => {
  e.preventDefault();
  // ví dụ giả lập kết quả từ back-end:
  const username = e.target.username.value;
  const password = e.target.password.value;
  // TODO: ở đây sẽ fetch('/api/login', {…})
  // Giả lập user:
  const fakeResponse = {
    fullName: username,
    role: username.startsWith('GV') ? 'teacher' : 'student',
    token: 'fake-jwt-token'
  };
  setSession(fakeResponse);

  // redirect theo role
  if (fakeResponse.role === 'teacher') {
    window.location.href = '/pages/course-manage.html';
  } else {
    window.location.href = '/pages/courses.html';
  }
});
import { setSession } from './auth.js';

document.getElementById('loginForm')?.addEventListener('submit', e => {
  e.preventDefault();

  const username = e.target.username.value;
  const password = e.target.password.value;
  const role     = e.target.role.value;    // Lấy role từ dropdown

  // TODO: thay bằng gọi API thực
  const user = {
    fullName: username,
    role,
    token: 'fake-jwt-token'
  };
  setSession(user);

  // Redirect theo role
  if (role === 'teacher') {
    window.location.href = '/pages/course-manage.html';
  } else {
    window.location.href = '/pages/courses.html';
  }
});
import { setSession } from './auth.js';

document.getElementById('loginForm')?.addEventListener('submit', e => {
  e.preventDefault();

  const username = e.target.username.value;
  const password = e.target.password.value;
  const role     = e.target.role.value;    // Lấy role từ dropdown

  // TODO: thay bằng gọi API thực
  const user = {
    fullName: username,
    role,
    token: 'fake-jwt-token'
  };
  setSession(user);

  // Redirect theo role
  if (role === 'teacher') {
    window.location.href = '/pages/course-manage.html';
  } else {
    window.location.href = '/pages/courses.html';
  }
});
