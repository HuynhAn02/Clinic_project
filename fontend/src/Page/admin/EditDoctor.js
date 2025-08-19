import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditDoctor = () => {
  const [doctor, setDoctor] = useState({
    expertise_id: '',
    name: '',
    phone: '',
    email: '',
    address: '',
    birthday: ''
  });
  const [expertises, setExpertises] = useState([]);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const { doctor_id } = useParams();
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  // Lấy danh sách chuyên ngành từ API
  useEffect(() => {
    const fetchExpertises = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/expertise', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExpertises(response.data);
      } catch (error) {
        console.error('Error fetching expertises:', error);
        setError('Failed to load expertise list');
      }
    };

    const fetchDoctor = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/api/doctors/${doctor_id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDoctor(response.data);
      } catch (error) {
        setError('Failed to fetch doctor details');
      }
    };

    if (token) {
      fetchExpertises();
      fetchDoctor();
    } else {
      setError('User is not authenticated');
    }
  }, [doctor_id, token]);

  // Xử lý khi form được submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    const { name, phone, email, expertise_id, address, birthday } = doctor;

    if (!name || !phone || !email || !expertise_id || !address || !birthday) {
      setError('All fields are required');
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:4000/api/doctors/${doctor_id}`,
        { name, phone, email, expertise_id, address, birthday },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccessMessage('Doctor information updated successfully');
      setError(null);
      // Redirect to the doctor list page after successful update
      setTimeout(() => navigate('/admin-doctors'), 2000);
    } catch (error) {
      setError('Failed to update doctor');
      setSuccessMessage(null);
    }
  };

  return (
    <div className="edit-doctor m-5">
      <h2>Sửa thông tin bác sĩ</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="expertise_id">Chuyên ngành:</label>
          <select
            id="expertise_id"
            value={doctor.expertise_id}
            onChange={(e) => setDoctor({ ...doctor, expertise_id: e.target.value })}
            className="form-control"
            required
          >
            <option value="">Chọn chuyên ngành</option>
            {expertises.map((expertise) => (
              <option key={expertise.expertise_id} value={expertise.expertise_id}>
                {expertise.name}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="name">Tên bác sĩ:</label>
          <input
            type="text"
            id="name"
            value={doctor.name}
            onChange={(e) => setDoctor({ ...doctor, name: e.target.value })}
            className="form-control"
            placeholder="Tên bác sĩ"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Số điện thoại:</label>
          <input
            type="text"
            id="phone"
            value={doctor.phone}
            onChange={(e) => setDoctor({ ...doctor, phone: e.target.value })}
            className="form-control"
            placeholder="Số điện thoại"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="address">Địa chỉ:</label>
          <input
            type="text"
            id="address"
            value={doctor.address}
            onChange={(e) => setDoctor({ ...doctor, address: e.target.value })}
            className="form-control"
            placeholder="Địa chỉ"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="birthday">Ngày sinh:</label>
          <input
            type="date"
            id="birthday"
            value={doctor.birthday}
            onChange={(e) => setDoctor({ ...doctor, birthday: e.target.value })}
            className="form-control"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={doctor.email}
            onChange={(e) => setDoctor({ ...doctor, email: e.target.value })}
            className="form-control"
            placeholder="Email"
            required
          />
        </div>

        <button type="submit" className="btn btn-primary mt-3">
          Cập nhật thông tin bác sĩ
        </button>
      </form>
    </div>
  );
};

export default EditDoctor;
