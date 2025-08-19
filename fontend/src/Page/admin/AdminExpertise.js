import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminExpertise = () => {
  const [expertises, setExpertises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const token = localStorage.getItem('token');

  // Lấy danh sách chuyên ngành từ API
  useEffect(() => {
    const fetchExpertises = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/expertise', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExpertises(response.data);
        setLoading(false);
      } catch (error) {
        setError('Failed to fetch expertises');
        setLoading(false);
        console.error(error);
      }
    };

    if (token) {
      fetchExpertises();
    } else {
      setError('User is not authenticated');
      setLoading(false);
    }
  }, [token]);

  // Xử lý xóa chuyên ngành
  const handleDeleteExpertise = async (expertiseId) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this expertise?');
    if (confirmDelete) {
      try {
        await axios.delete(`http://localhost:4000/api/expertises/${expertiseId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setExpertises(expertises.filter(expertise => expertise.expertise_id !== expertiseId));
      } catch (error) {
        console.error('Error deleting expertise:', error);
        alert('Failed to delete expertise');
      }
    }
  };

  return (
    <div className="admin-expertise m-5">
      <h2>Danh sách chuyên ngành</h2>

      {/* Nút Thêm chuyên ngành */}
      <Link to="/add-expertise" className="btn btn-primary mb-3">
        Thêm chuyên ngành
      </Link>

      {loading ? (
        <p>Loading expertises...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : expertises.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {expertises.map((expertise) => (
              <tr key={expertise.expertise_id}>
                <td>{expertise.name}</td>
                <td>{expertise.description}</td>
                <td>
                  {/* Nút sửa chuyên ngành */}
                  <Link to={`/edit-expertise/${expertise.expertise_id}`} className="btn btn-warning btn-sm">
                    Sửa
                  </Link>
                  {/* Nút xóa chuyên ngành */}
                  <button
                    className="btn btn-danger btn-sm ml-2"
                    onClick={() => handleDeleteExpertise(expertise.expertise_id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No expertises found.</p>
      )}
    </div>
  );
};

export default AdminExpertise;
