import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../assets/Appointment_doctor.css';

const AppointmentsDoctor = () => {
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true); // Trạng thái loading
  const token = localStorage.getItem('token');
  const userId = localStorage.getItem('user_id'); // Lấy user_id từ localStorage
  const [doctorId, setDoctorId] = useState(localStorage.getItem('doctor_id')); // Tạo state để lưu doctor_id

  // Hàm lấy doctor_id từ user_id
  const fetchDoctorId = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/api/auth/doctorid/${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const doctorId = response.data.doctor_id;
      setDoctorId(doctorId); // Lưu doctor_id vào state
      localStorage.setItem('doctor_id', doctorId); // Cập nhật doctor_id vào localStorage
    } catch (error) {
      setError('Failed to fetch doctor ID');
      console.error(error);
      setLoading(false); // Tắt loading khi có lỗi
    }
  };

  // Lấy danh sách lịch hẹn của bác sĩ
  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        if (!doctorId || doctorId !== localStorage.getItem('doctor_id')) {
          // Nếu chưa có doctor_id hoặc doctor_id không khớp, gọi API để lấy doctor_id mới
          await fetchDoctorId();
        }
        // Khi đã có doctor_id, gọi API để lấy lịch hẹn
        const response = await axios.get(`http://localhost:4000/api/appointments/doctor/${doctorId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setAppointments(response.data);
        setLoading(false); // Tắt loading sau khi nhận dữ liệu
      } catch (error) {
        setError('Failed to fetch appointments');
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
  }, [doctorId, token, userId]);

  // Hàm cập nhật trạng thái của lịch hẹn
  const updateStatus = async (appointment_id, newStatus) => {
    try {
      await axios.put(
        `http://localhost:4000/api/appointments/${appointment_id}/status`,
        { status: newStatus },
        {
          headers: { Authorization: `Bearer ${token}` }
        }
      );
      // Sau khi cập nhật thành công, load lại danh sách lịch hẹn
      setAppointments((prevAppointments) =>
        prevAppointments.map((appointment) =>
          appointment.appointment_id === appointment_id
            ? { ...appointment, status: newStatus }
            : appointment
        )
      );
      alert('Status updated successfully');
    } catch (error) {
      console.error('Failed to update status:', error);
      alert('Failed to update status');
    }
  };

  return (
    <div className="appointments-doctor">
      <h2>Lịch khám của bác sĩ</h2>

      {loading ? ( // Hiển thị thông báo loading khi đang tải dữ liệu
        <p>Loading appointments...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : appointments.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>Bệnh nhân</th>
              <th>Dịch vụ</th>
              <th>Ngày hẹn</th>
              <th>Trạng thái</th>
              <th>Cập nhật trạng thái</th> {/* Cột mới để cập nhật trạng thái */}
            </tr>
          </thead>
          <tbody>
            {appointments.map((appointment) => (
              <tr key={appointment.appointment_id}>
                <td>{appointment.customer_id}</td> {/* Bạn có thể thay đổi thành tên khách hàng nếu cần */}
                <td>{appointment.service_id}</td>
                <td>{new Date(appointment.time).toLocaleString()}</td>
                <td>{appointment.status}</td>
                <td>
                  <select
                    value={appointment.status}
                    onChange={(e) => updateStatus(appointment.appointment_id, e.target.value)}
                  >
                    <option value="Chờ">Chờ</option>
                    <option value="Xác nhận">Xác nhận</option>
                    <option value="Hủy">Hủy</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>Không có lịch hẹn.</p> // Thông báo khi không có lịch hẹn
      )}
    </div>
  );
};

export default AppointmentsDoctor;
