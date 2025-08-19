import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddExpertise = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem('token');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !description) {
      setError('Name and description are required');
      return;
    }

    try {
      const response = await axios.post(
        'http://localhost:4000/api/expertise',
        { name, description },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccessMessage('Expertise added successfully');
      setError(null);
      //setTimeout(() => navigate('/adminexpertises'), 2000);
    } catch (error) {
      setError('Failed to add expertise');
      setSuccessMessage(null);
      console.error(error);
    }
  };

  return (
    <div className="add-expertise m-5">
      <h2>Thêm chuyên ngành mới</h2>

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
          Thêm chuyên ngành
        </button>
      </form>
    </div>
  );
};

export default AddExpertise;
