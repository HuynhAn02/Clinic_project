import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { jwtDecode } from 'jwt-decode';  // Sử dụng named import

function Profile() {
  const [customer, setCustomer] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const fetchCustomerProfile = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setErrorMessage('Bạn cần đăng nhập để xem trang cá nhân.');
        return;
      }

      try {
        // Giải mã token để lấy thông tin người dùng
        const decodedToken = jwtDecode(token);
        const userId = decodedToken.id;  // Lấy user_id từ token

        if (!userId) {
          setErrorMessage('Không tìm thấy ID người dùng trong token.');
          return;
        }

        // Gọi API để lấy thông tin khách hàng theo user_id
        const response = await axios.get(`http://localhost:4000/api/auth/customer/${userId}`, {
          headers: {
            Authorization: `Bearer ${token}`,  // Thêm token vào header
          }
        });

        setCustomer(response.data);  // Lưu thông tin khách hàng vào state
      } catch (error) {
        console.error('Error fetching customer profile:', error);
        setErrorMessage('Không thể tải thông tin người dùng.');
      }
    };

    fetchCustomerProfile();
  }, []);  // Chạy một lần khi component mount

  return (
    <div className="container">
      <h2>Thông tin cá nhân</h2>

      {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}

      {customer ? (
        <div>
          <h3>{customer.name}</h3>
          <p><strong>Email:</strong> {customer.email}</p>
          <p><strong>Số điện thoại:</strong> {customer.phone}</p>
          <p><strong>Địa chỉ:</strong> {customer.address}</p>
          <p><strong>Ngày sinh:</strong> {customer.birth}</p>
          <p><strong>Mã căn cước:</strong> {customer.ccid}</p>
        </div>
      ) : (
        <p>Đang tải thông tin...</p>
      )}
    </div>
  );
}

export default Profile;
