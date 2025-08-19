import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';  // Dùng để chuyển trang
import axios from 'axios';
import '../assets/Category.css'

function Category() {
  const [expertises, setExpertises] = useState([]);  // State để lưu danh sách chuyên ngành
  const [errorMessage, setErrorMessage] = useState('');
  const navigate = useNavigate();  // Hook để chuyển trang

  // Hàm gọi API để lấy danh sách chuyên ngành
  const fetchExpertises = async () => {
    try {
      const response = await axios.get('http://localhost:4000/api/expertise');
      setExpertises(response.data);  // Lưu kết quả vào state
    } catch (error) {
      console.error('Error fetching expertise:', error);
      setErrorMessage('Failed to load expertise data.');
    }
  };

  // Gọi API khi component được mount
  useEffect(() => {
    fetchExpertises();
  }, []);

  // Hàm xử lý khi nhấn vào một chuyên ngành
  const handleExpertiseClick = (expertise_id) => {
    navigate(`/category/${expertise_id}`);  // Chuyển hướng đến trang chi tiết chuyên ngành
  };

  return (
    <div className="container">
      <h2 className="text-center my-4">Chuyên Khoa</h2>
      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
      <div className="row">
        {expertises.length > 0 ? (
          expertises.map((expertise) => (
            <div className="col-md-4 mb-4" key={expertise.expertise_id}>
              <div className="card" onClick={() => handleExpertiseClick(expertise.expertise_id)} style={{ cursor: 'pointer' }}>
                {/* <img src={expertise.image || 'https://via.placeholder.com/300'} alt={expertise.name} className="card-img-top" /> */}
                <div className="card-body">
                  <h5 className="card-title">{expertise.name}</h5>
                  <p className="card-text">{expertise.description}</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No expertise available.</p>
        )}
      </div>
    </div>
  );
}

export default Category;
