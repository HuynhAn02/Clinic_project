import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddDoctor = () => {
  const [expertise_id, setExpertiseId] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [birthday, setBirthday] = useState('');
  const [email, setEmail] = useState('');
  const [expertises, setExpertises] = useState([]); 
  const [CCCD, setCCCD] = useState(''); // State để lưu danh sách chuyên ngành
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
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

    if (token) {
      fetchExpertises();
    } else {
      setError('User is not authenticated');
    }
  }, [token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!expertise_id || !name || !phone || !address || !birthday || !email ||!CCCD) {
      setError('All fields are required');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:4000/api/doctors',
        { expertise_id, name, phone, address, birthday, email ,CCCD},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setSuccessMessage(`Thêm thành công bác sĩ. Account: ${response.data.user_name}, Password: ${response.data.password}`);
      setError(null);
      // Redirect to the doctor list page after successful add
      //setTimeout(() => navigate('/admin-doctors'), 5000);  // Delay để xem thông báo
    } catch (error) {
      setError('Failed to add doctor');
      setSuccessMessage(null);
      console.error(error);
    }
  };

  return (
    <div className="add-doctor m-5 ">
      <h2>Thêm Bác Sĩ Mới</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="expertise_id">Chuyên ngành:</label>
          <select
            id="expertise_id"
            value={expertise_id}
            onChange={(e) => setExpertiseId(e.target.value)}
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
            value={name}
            onChange={(e) => setName(e.target.value)}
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
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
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
            value={address}
            onChange={(e) => setAddress(e.target.value)}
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
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            className="form-control"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="form-control"
            placeholder="Email"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="address">CCCD:</label>
          <input
            type="text"
            id="CCCD"
            value={CCCD}
            onChange={(e) => setCCCD(e.target.value)}
            className="form-control"
            placeholder="CCCD"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary mt-3">
          Thêm bác sĩ
        </button>
      </form>
    </div>
  );
};

export default AddDoctor;
