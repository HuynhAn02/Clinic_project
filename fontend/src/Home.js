import React from 'react';
import { Link } from 'react-router-dom';
import './assets/Home.css'; // Thêm CSS cho trang chủ

import i1 from './assets/i1.png'
function Home() {
  return (
    <div>
      
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <h1 className="hero-title">Chào Mừng đến với Phòng Khám Trực Tuyến</h1>
          <p className="hero-subtitle">Chăm sóc sức khỏe của bạn</p>
          {/* <Link to="/about" className="btn btn-primary">Tìm hiểu thêm</Link> */}
        </div><div className="hero-image">
          <img src={i1} alt="Hero Image" className="img-fluid" />
        </div>
      </section>

      

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Dịch Vụ Của Chúng Tôi</h2>
          <div className="services">
            <div className="service-item">
              <h3>Khám Bệnh Online</h3>
              <p>Chúng tôi cung cấp dịch vụ khám bệnh trực tuyến với các bác sĩ chuyên môn.</p>
            </div>
            <div className="service-item">
              <h3>Chẩn Đoán và Điều Trị</h3>
              <p>Cung cấp các dịch vụ chẩn đoán và điều trị hiệu quả cho nhiều loại bệnh.</p>
            </div>
            <div className="service-item">
              <h3>Tư Vấn Sức Khỏe</h3>
              <p>Nhận tư vấn về các vấn đề sức khỏe từ các chuyên gia y tế hàng đầu.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="doctors-section">
        <div className="container">
          <h2 className="section-title">Đội Ngũ Bác Sĩ</h2>
          <div className="doctors">
            <div className="doctor-item">
              {/* <img src="doctor1.jpg" alt="Doctor 1" /> */}
              <h3>Dr. Nguyễn Văn A</h3>
              <p>Bác sĩ chuyên khoa nội, hơn 10 năm kinh nghiệm.</p>
            </div>
            <div className="doctor-item">
              {/* <img src="doctor2.jpg" alt="Doctor 2" /> */}
              <h3>Dr. Trần Thị B</h3>
              <p>Bác sĩ chuyên khoa ngoại, chuyên điều trị các bệnh về xương khớp.</p>
            </div>
            <div className="doctor-item">
              {/* <img src="doctor3.jpg" alt="Doctor 3" /> */}
              <h3>Dr. Lê Minh C</h3>
              <p>Bác sĩ chuyên khoa nhi, chăm sóc sức khỏe cho trẻ em.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <h2 className="section-title">Liên Hệ</h2>
          <p>Để đặt lịch khám hoặc tìm hiểu thêm về các dịch vụ, vui lòng liên hệ với chúng tôi qua các kênh sau:</p>
          <ul>
            <li>Email: contact@phongkham.com</li>
            <li>Điện thoại: 0123456789</li>
            <li>Địa chỉ: 123 Đường ABC, Thành phố XYZ</li>
          </ul>
        </div>
      </section>
      
    </div>
  );
}

export default Home;
