import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../assets/Appointments.css';  // Thêm file CSS đã tạo

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);  // Thêm trạng thái loading

  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('user_id');  // Lấy user_id từ localStorage
  const [customerId, setCustomerId] = useState(localStorage.getItem('customer_id'));  // Tạo state để lưu customer_id

  // Hàm lấy customer_id từ user_id
  const fetchCustomerId = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/api/auth/customerid/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const customerId = response.data.customer_id;
      setCustomerId(customerId);  // Lưu customer_id vào state
      localStorage.setItem('customer_id', customerId);  // Lưu customer_id vào localStorage
    } catch (error) {
      setError('Failed to fetch customer ID');
      console.error(error);
      setLoading(false);  // Tắt loading khi có lỗi
    }
  };

  // Lấy danh sách lịch hẹn của customer
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        if (!customerId) {
          // Nếu chưa có customer_id, gọi API để lấy
          await fetchCustomerId();
        }
        // Khi đã có customer_id, gọi API để lấy lịch hẹn
        const response = await axios.get(`http://localhost:4000/api/appointments/customer/${customerId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(response.data);
        setLoading(false);  // Tắt loading sau khi nhận dữ liệu
      } catch (error) {
        console.error(error);
        setLoading(false);
      }
    };

    if (userId && token) {
      fetchAppointments();
    } else {
      setError('User ID or token is missing');
      setLoading(false);
    }
  }, [customerId, token, userId]);

  // Hàm xóa lịch hẹn
  const deleteAppointment = async (appointment_id) => {
    try {
      await axios.delete(`http://localhost:4000/api/appointments/${appointment_id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Sau khi xóa thành công, load lại danh sách lịch hẹn
      setAppointments((prevAppointments) =>
        prevAppointments.filter((appointment) => appointment.appointment_id !== appointment_id)
      );
      alert('Appointment deleted successfully');
    } catch (error) {
      console.error('Failed to delete appointment:', error);
      alert('Failed to delete appointment');
    }
  };

  return (
    <div className="appointments">
      <h2>Lịch hẹn của bạn</h2>

      {loading ? (  // Hiển thị thông báo loading khi đang tải dữ liệu
        <p className="loading">Loading appointments...</p>
      ) : error ? (
        <p className="error">{error}</p>
      ) : appointments.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Service</th>
              <th>Date & Time</th>
              <th>Status</th>
              <th>Action</th>  {/* Thêm cột "Action" để chứa nút xóa */}
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.appointment_id}>
                <td>{appointment.doctor_id}</td>
                <td>{appointment.service_id}</td>
                <td>{new Date(appointment.time).toLocaleString()}</td>
                <td>
                  <span className={`status ${appointment.status.toLowerCase()}`}>
                    {appointment.status}
                  </span>
                </td>
                <td>
                  <button
                    onClick={() => deleteAppointment(appointment.appointment_id)}  // Gọi hàm xóa khi nhấn nút
                    className="btn btn-danger"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Không có lịch hẹn.</p>  // Thông báo khi không có lịch hẹn
      )}
    </div>
  );
};

export default Appointments;
