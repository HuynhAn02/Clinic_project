import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import '../assets/DoctorDetail.css'; // Thêm CSS cho trang DoctorDetail

function DoctorDetail() {
  const { doctor_id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [service_id, setServiceId] = useState(1);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('8:00');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDoctorDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/api/doctors/${doctor_id}`);
        setDoctor(response.data);
      } catch (error) {
        console.error('Lỗi khi lấy thông tin bác sĩ:', error);
        setErrorMessage('Không thể tải thông tin bác sĩ.');
      }
    };
    fetchDoctorDetail();
  }, [doctor_id]);

  const checkAppointmentConflict = async () => {
    try {
      const response = await axios.post('http://localhost:4000/api/appointments/check', {
        doctor_id,
        date,
        time
      });

      if (response.status === 409) {
        setErrorMessage('Lịch hẹn trùng với một lịch đã đặt.');
        return false;
      } else {
        setErrorMessage('');
        return true;
      }
    } catch (error) {
      console.error('Lỗi khi kiểm tra lịch hẹn:', error);
      if (error.response) {
        setErrorMessage(` ${error.response.data.message || 'Không thể kiểm tra lịch hẹn.'}`);
      } else {
        setErrorMessage('Lỗi khi kiểm tra lịch hẹn.');
      }
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem('token');
    if (!token) {
      setErrorMessage('Bạn cần đăng nhập để tạo lịch hẹn.');
      return;
    }

    const user_id = localStorage.getItem('user_id');
    if (!user_id) {
      setErrorMessage('Không tìm thấy thông tin người dùng.');
      return;
    }

    let customer_id = null;
    try {
      const response = await axios.get(`http://localhost:4000/api/auth/customerid/${user_id}`);
      customer_id = response.data.customer_id;
    } catch (error) {
      setErrorMessage('Không thể lấy thông tin khách hàng.');
      return;
    }

    if (!date) {
      setErrorMessage('Bạn cần chọn ngày.');
      return;
    }

    const isAvailable = await checkAppointmentConflict();
    if (!isAvailable) {
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:4000/api/appointments',
        {
          customer_id,
          doctor_id,
          service_id,
          status: 'Chờ',
          duration: 30,
          time: `${date} ${time}`,
          description: 'Lịch hẹn qua web'
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setSuccessMessage(response.data.message);
    } catch (error) {
      setErrorMessage('Không thể tạo lịch hẹn.');
      console.error(error);
    }
  };

  const timeSlots = [
    '8:00', '8:30', '9:00', '9:30', '10:00',
    '10:30', '11:00', '11:30', '13:00', '13:30',
    '14:00', '14:30', '15:00', '15:30', '16:00'
  ];

  return (
    <div className="container doctor-detail-container">
      <h2>Chi tiết bác sĩ</h2>

      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

      {doctor ? (
        <div className="doctor-detail">
          {/* Phần thông tin bác sĩ */}
          <div className="doctor-info">
            <h3>{doctor.name}</h3>
            <p><strong>Chuyên môn:</strong> {doctor.expertise_name}</p>
            <p><strong>Điện thoại:</strong> {doctor.phone}</p>
            <p><strong>Email:</strong> {doctor.email}</p>
            {/* <p><strong>Ngày sinh:</strong> {doctor.birthday}</p> */}
          </div>
          
          {/* Phần form đặt lịch hẹn */}
          <div className="appointment-form">
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Chọn dịch vụ:</label>
                <select value={service_id} onChange={(e) => setServiceId(e.target.value)} className="form-control">
                  <option value="1">Tư vấn trực tiếp</option>
                  <option value="2">Khám bệnh</option>
                </select>
              </div>

              <div className="form-group">
                <label>Chọn ngày:</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="form-control"
                />
              </div>

              <div className="form-group">
                <label>Chọn giờ:</label>
                <select value={time} onChange={(e) => setTime(e.target.value)} className="form-control">
                  {timeSlots.map((slot, index) => (
                    <option key={index} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn btn-primary">Đặt lịch hẹn</button>
            </form>
          </div>
        </div>
      ) : (
        <p>Đang tải thông tin bác sĩ...</p>
      )}
    </div>
  );
}

export default DoctorDetail;
