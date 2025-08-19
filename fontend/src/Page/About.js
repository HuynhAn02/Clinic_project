import React from 'react';
import '../assets/About.css'; // Thêm CSS cho trang About

function About() {
  return (
    <div>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1 className="about-title">Về Chúng Tôi</h1>
          <p className="about-subtitle">Nền tảng khám bệnh trực tuyến, chăm sóc sức khỏe mọi lúc mọi nơi</p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro-section">
        <div className="container">
          <h2 className="section-title">Giới Thiệu</h2>
          <p>Chúng tôi là một nền tảng khám bệnh trực tuyến cung cấp dịch vụ y tế từ xa. Với đội ngũ bác sĩ chuyên nghiệp và công nghệ tiên tiến, chúng tôi mang đến cho bạn trải nghiệm khám bệnh trực tuyến an toàn, hiệu quả, tiết kiệm thời gian và công sức.</p>
        </div>
      </section>

      {/* Mission and Values Section */}
      <section className="mission-section">
        <div className="container">
          <h2 className="section-title">Sứ Mệnh và Giá Trị</h2>
          <p>Chúng tôi cam kết cung cấp các dịch vụ y tế chất lượng cao, đồng thời mang lại sự tiện lợi và an tâm cho khách hàng. Sứ mệnh của chúng tôi là giúp bạn tiếp cận dịch vụ chăm sóc sức khỏe một cách nhanh chóng và dễ dàng, mọi lúc, mọi nơi.</p>
          <ul>
            <li><strong>Chất lượng</strong>: Cung cấp dịch vụ y tế từ các bác sĩ chuyên nghiệp và đáng tin cậy.</li>
            <li><strong>Tiện lợi</strong>: Dễ dàng đặt lịch hẹn, tiết kiệm thời gian cho bạn và gia đình.</li>
            <li><strong>An toàn</strong>: Đảm bảo bảo mật thông tin cá nhân và kết quả khám chữa bệnh.</li>
          </ul>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Tính Năng Nổi Bật</h2>
          <div className="features">
            <div className="feature-item">
              <h3>Khám Bệnh Trực Tuyến</h3>
              <p>Đặt lịch khám và trò chuyện trực tiếp với bác sĩ qua video call, chat hoặc điện thoại.</p>
            </div>
            <div className="feature-item">
              <h3>Chẩn Đoán và Điều Trị</h3>
              <p>Nhận kết quả chẩn đoán và kế hoạch điều trị sau khi thăm khám trực tuyến.</p>
            </div>
            <div className="feature-item">
              <h3>Đặt Lịch Linh Hoạt</h3>
              <p>Chọn bác sĩ và đặt lịch khám theo thời gian và địa điểm thuận tiện cho bạn.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section">
        <div className="container">
          <h2 className="section-title">Đội Ngũ Bác Sĩ</h2>
          <div className="team">
            <div className="team-member">
              <img src="doctor1.jpg" alt="Doctor 1" />
              <h3>Dr. Nguyễn Văn A</h3>
              <p>Bác sĩ chuyên khoa nội, hơn 10 năm kinh nghiệm trong việc chẩn đoán và điều trị các bệnh lý nội khoa.</p>
            </div>
            <div className="team-member">
              <img src="doctor2.jpg" alt="Doctor 2" />
              <h3>Dr. Trần Thị B</h3>
              <p>Bác sĩ chuyên khoa ngoại, chuyên điều trị các bệnh về xương khớp và phẫu thuật.</p>
            </div>
            <div className="team-member">
              <img src="doctor3.jpg" alt="Doctor 3" />
              <h3>Dr. Lê Minh C</h3>
              <p>Bác sĩ chuyên khoa nhi, chăm sóc sức khỏe cho trẻ em và điều trị các bệnh lý nhi khoa.</p>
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

export default About;
