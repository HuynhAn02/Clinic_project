import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminDoctor = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('token');

  // Lấy danh sách bác sĩ từ API
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/doctors', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctors(response.data);
        setLoading(false);
      } catch (error) {
        setError('Failed to fetch doctors');
        setLoading(false);
        console.error(error);
      }
    };

    if (token) {
      fetchDoctors();
    } else {
      setError('User is not authenticated');
      setLoading(false);
    }
  }, [token]);

  // Xử lý xóa bác sĩ
  const handleDeleteDoctor = async (doctorId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this doctor?');
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:4000/api/doctors/${doctorId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctors(doctors.filter(doctor => doctor.doctor_id !== doctorId));
      } catch (error) {
        console.error('Error deleting doctor:', error);
        alert('Failed to delete doctor');
      }
    }
  };

  return (
    <div className="admin-doctor m-5    ">
      <h2>Danh sách bác sĩ</h2>

      {/* Nút Thêm bác sĩ */}
      <Link to="/add-doctor" className="btn btn-primary mb-3">
        Thêm bác sĩ
      </Link>

      {loading ? (
        <p>Loading doctors...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : doctors.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Expertise</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.map((doctor) => (
              <tr key={doctor.doctor_id}>
                <td>{doctor.name}</td>
                <td>{doctor.phone}</td>
                <td>{doctor.email}</td>
                <td>{doctor.expertise_name}</td>
                <td>
                  {/* Nút sửa bác sĩ */}
                  <Link to={`/edit-doctor/${doctor.doctor_id}`} className="btn btn-warning btn-sm">
                    Sửa
                  </Link>
                  {/* Nút xóa bác sĩ */}
                  <button
                    className="btn btn-danger btn-sm ml-2"
                    onClick={() => handleDeleteDoctor(doctor.doctor_id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No doctors found.</p>
      )}
    </div>
  );
};

export default AdminDoctor;
