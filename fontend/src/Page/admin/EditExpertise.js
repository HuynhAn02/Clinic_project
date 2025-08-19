import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditExpertise = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();
  const { expertise_id } = useParams();

  const token = localStorage.getItem('token');

  // Lấy dữ liệu chuyên ngành cần sửa
  useEffect(() => {
    const fetchExpertise = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/api/expertise/${expertise_id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setName(response.data.name);
        setDescription(response.data.description);
      } catch (error) {
        //setError('Failed to fetch expertise details');
      }
    };

    if (token) {
      fetchExpertise();
    } else {
      setError('User is not authenticated');
    }
  }, [expertise_id, token]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description) {
      setError('Name and description are required');
      return;
    }

    try {
      const response = await axios.put(
        `http://localhost:4000/api/expertise/${expertise_id}`,
        { name, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccessMessage('Expertise updated successfully');
      setError(null);
      setTimeout(() => navigate('/admin-expertises'), 2000);
    } catch (error) {
      setError('Failed to update expertise');
      setSuccessMessage(null);
    }
  };

  return (
    <div className="edit-expertise m-5">
      <h2>Sửa chuyên ngành</h2>

      {error && <p style={{ color: 'red' }}>{error}</p>}
      {successMessage && <p style={{ color: 'green' }}>{successMessage}</p>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Tên chuyên ngành:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="form-control"
            placeholder="Tên chuyên ngành"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="description">Mô tả:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-control"
            placeholder="Mô tả chuyên ngành"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary mt-3">
          Cập nhật chuyên ngành
        </button>
      </form>
    </div>
  );
};

export default EditExpertise;
