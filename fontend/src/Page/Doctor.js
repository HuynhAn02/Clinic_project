import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';  // Dùng Link để điều hướng
import '../assets/Doctor.css';  // Thêm CSS cho trang Doctor

function Doctor() {
  const [doctors, setDoctors] = useState([]);  // State để lưu danh sách bác sĩ
  const [errorMessage, setErrorMessage] = useState('');

  // Hàm gọi API để lấy danh sách bác sĩ
  const fetchDoctors = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/doctors');  // API để lấy bác sĩ
      setDoctors(response.data);  // Lưu kết quả vào state
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setErrorMessage('Failed to load doctors data.');
    }
  };

  // Gọi API khi component được mount
  useEffect(() => {
    fetchDoctors();
  }, []);

  return (
    <div className="container">
      <h2 className="text-center my-4">Đội Ngũ Bác Sĩ</h2>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>} {/* Hiển thị thông báo lỗi nếu có */}
      <div className="row">
        {doctors.length > 0 ? (
          doctors.map((doctor) => (
            <div className="col-md-4 mb-4" key={doctor.doctor_id}>
              <div className="card">
                {/* <img src={doctor.image || 'https://via.placeholder.com/300'} alt={doctor.name} className="card-img-top" /> */}
                <div className="card-body">
                  <h5 className="card-title">{doctor.name}</h5>
                  <p className="card-text"><strong>Chuyên Khoa:</strong> {doctor.expertise_name}</p>
                  <p className="card-text"><strong>Điện Thoại:</strong> {doctor.phone}</p>
                  <p className="card-text"><strong>Email:</strong> {doctor.email}</p>
                  {/* <p className="card-text"><strong>Ngày Sinh:</strong> {doctor.birthday}</p> */}
                  <Link to={`/doctors/${doctor.doctor_id}`}>
                    <button className="btn btn-primary">Xem Chi Tiết</button>
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No doctors available.</p>
        )}
      </div>
    </div>
  );
}

export default Doctor;
