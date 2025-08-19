import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';  // Sử dụng Link để điều hướng
import axios from 'axios';
import '../assets/CategoryDetail.css';  // Thêm CSS cho trang CategoryDetail

function CategoryDetail() {
  const { expertise_id } = useParams();  // Lấy expertise_id từ URL
  const [doctors, setDoctors] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  // Hàm gọi API để lấy danh sách bác sĩ theo expertise_id
  const fetchDoctorsByExpertise = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/api/doctors/expertise/${expertise_id}`);
      setDoctors(response.data.doctors);  // Lưu danh sách bác sĩ vào state
    } catch (error) {
      console.error('Error fetching doctors:', error);
      setErrorMessage('Failed to load doctors.');
    }
  };

  // Gọi API khi component được mount và khi expertise_id thay đổi
  useEffect(() => {
    fetchDoctorsByExpertise();
  }, [expertise_id]);

  return (
    <div className="container">
      <h2 className="text-center my-4">Danh Sách Bác Sĩ Theo Chuyên Khoa</h2>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <div className="row">
        {doctors.length > 0 ? (
          doctors.map((doctor) => (
            <div className="col-md-4 mb-4" key={doctor.doctor_id}>
              <div className="card">
                {/* <img src={doctor.image || 'https://via.placeholder.com/300'} alt={doctor.name} className="card-img-top" /> */}
                <div className="card-body">
                  <h5 className="card-title">{doctor.name}</h5>
                  <p className="card-text"><strong>Email:</strong> {doctor.email}</p>
                  <p className="card-text"><strong>Điện Thoại:</strong> {doctor.phone}</p>
                  <p className="card-text"><strong>Địa Chỉ:</strong> {doctor.address}</p>
                  {/* <p className="card-text"><strong>Ngày Sinh:</strong> {doctor.birthday}</p> */}
                  <Link to={`/doctors/${doctor.doctor_id}`}>
                    <button className="btn btn-primary">Xem Chi Tiết</button>
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No doctors found for this expertise.</p>
        )}
      </div>
    </div>
  );
}

export default CategoryDetail;
