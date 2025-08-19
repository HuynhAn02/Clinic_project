import React from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.jpg';

function Header() {
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('user_name');  // Lấy tên người dùng từ localStorage
  const role = localStorage.getItem('role');  // Lấy vai trò (role) từ localStorage

  const handleLogout = () => {
    localStorage.removeItem('token');  // Xóa token khỏi localStorage
    localStorage.removeItem('user_name');  // Xóa tên người dùng khỏi localStorage
    localStorage.removeItem('role');  // Xóa role khỏi localStorage
    localStorage.removeItem('doctor_id');  // Xóa doctor_id khi đăng xuất
  localStorage.removeItem('customer_id');  // Xóa customer_id nếu cần
    window.location.href = '/';  // Chuyển hướng về trang chủ
  };

  return (
    <header>
      <nav className="navbar navbar-expand-lg navbar-light bg-light">
        <div className="container">
          {/* Logo */}
          <Link className="navbar-brand" to="/">
            <img src={logo} alt="Logo" style={{ height: '40px' }} /> {/* Điều chỉnh kích thước logo */}
            E-Clinic
          </Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav mr-auto">
              {/* Các liên kết chỉ hiển thị khi không phải admin */}
              {role !== 'admin' && (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/category">Chuyên Khoa</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/doctors">Bác sĩ</Link>
                  </li>
                </>
              )}
              {token && (
                <>
                  {role === 'customer' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/appointments">Lịch hẹn với bác sĩ</Link> {/* Link đến trang lịch hẹn của khách hàng */}
                    </li>
                  )}
                  {role === 'doctor' && (
                    <li className="nav-item">
                      <Link className="nav-link" to="/appointments_doctor">Lịch hẹn với bệnh nhân</Link> {/* Link đến trang lịch hẹn của bác sĩ */}
                    </li>
                  )}
                  {role === 'admin' && (
                    <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/customers">Khách hàng</Link> {/* Link đến trang khách hàng cho admin */}
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/adminappointments">Lịch hẹn</Link> {/* Link đến trang khách hàng cho admin */}
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/admindoctor">Bác sĩ</Link> {/* Link đến trang khách hàng cho admin */}
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link" to="/adminexpertise">Chuyên ngành</Link> {/* Link đến trang khách hàng cho admin */}
                    </li>
                    </>
                  )}
                </>
              )}
            </ul>
            <ul className="navbar-nav ml-auto">
              {/* Nếu đã đăng nhập, hiển thị tên người dùng và nút đăng xuất */}
              {token ? (
                <>
                  <li className="nav-item">
                    <span className="nav-link">Xin chào, {userName || 'User'}</span> {/* Hiển thị tên người dùng hoặc "User" nếu không có tên */}
                  </li>
                  <li className="nav-item">
                    <button className="btn btn-danger" onClick={handleLogout}>Đăng xuất</button>
                  </li>
                </>
              ) : (
                <>
                  {/* Nếu chưa đăng nhập, hiển thị liên kết Login và Register */}
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Đăng nhập</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">Đăng ký</Link>
                  </li>
                </>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
