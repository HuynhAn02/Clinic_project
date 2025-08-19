import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);  // Trạng thái loading

  const token = localStorage.getItem('token'); // Lấy token từ localStorage

  // Lấy danh sách tất cả lịch hẹn
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/appointments', {
          headers: { Authorization: `Bearer ${token}` } // Gửi token trong header
        });
        setAppointments(response.data);
        setLoading(false);
      } catch (error) {
        setError('Failed to fetch appointments');
        setLoading(false);
        console.error(error);
      }
    };

    if (token) {
      fetchAppointments();
    } else {
      setError('User is not authenticated');
      setLoading(false);
    }
  }, [token]);

  return (
    <div className="appointments">
      <h2>Tất cả các lịch hẹn</h2>

      {loading ? (
        <p>Loading appointments...</p>  // Hiển thị thông báo loading khi đang tải dữ liệu
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>  // Hiển thị lỗi nếu có
      ) : appointments.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
            <th>Customer</th>
              <th>Doctor</th>
              <th>Service</th>
              <th>Date & Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.appointment_id}>
                <td>{appointment.customer_id}</td> 
                <td>{appointment.doctor_id}</td>
                <td>{appointment.service_id}</td>
                <td>{new Date(appointment.time).toLocaleString()}</td>
                <td>{appointment.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No appointments found.</p>  // Thông báo khi không có lịch hẹn
      )}
    </div>
  );
};

export default AdminAppointments;
