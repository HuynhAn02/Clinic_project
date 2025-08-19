import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';  // Import useNavigate từ react-router-dom

function Login({ setIsAuthenticated, setUserName }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();  // Khởi tạo navigate

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:4000/api/auth/login', {
        user_name: email,
        password: password,
      });
  
      if (response.data.token && response.data.user_name) {
        // Xóa dữ liệu cũ của doctor_id trước khi đăng nhập thành công
        localStorage.removeItem('doctor_id');
  
        // Lưu token, user_name, user_id, và role vào localStorage
        localStorage.setItem('token', response.data.token);
        localStorage.setItem('user_name', response.data.user_name);
        localStorage.setItem('user_id', response.data.user_id);
        localStorage.setItem('role', response.data.role);  // Lưu vai trò của user
  
        // Nếu role là "customer", lấy customer_id từ API và lưu vào localStorage
        if (response.data.role === 'customer') {
          const customerResponse = await axios.get(`http://localhost:4000/api/auth/customerid/${response.data.user_id}`, {
            headers: { Authorization: `Bearer ${response.data.token}` }
          });
          localStorage.setItem('customer_id', customerResponse.data.customer_id);
        }
  
        // Cập nhật state
        setIsAuthenticated(true);
        setUserName(response.data.user_name);
  
        alert('Login successful!');
  
        // Điều hướng người dùng đến trang tương ứng dựa trên role
        if (response.data.role === 'admin') {
          navigate('/admin');  // Điều hướng đến trang admin
        } else if (response.data.role === 'doctor') {
          navigate('/doctor');  // Điều hướng đến trang bác sĩ
        } else if (response.data.role === 'customer') {
          navigate('/');  // Điều hướng đến trang khách hàng
        } else {
          navigate('/');  // Mặc định, chuyển về trang chủ
        }
      } else {
        setErrorMessage('Invalid username or password.');
      }
    } catch (error) {
      console.error('Login failed:', error);
      setErrorMessage('Invalid username or password.');
    }
  };
  

  return (
    <div className="container ">
      <h2>Đăng nhập</h2>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <form onSubmit={handleLogin}>
        <div className="form-group m-6">
          <label>Tên đăng nhập</label>
          <input
            type="text"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="form-group">
          <label>Mật khẩu</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary">Đăng nhập</button>
      </form>
    </div>
  );
}

export default Login;
