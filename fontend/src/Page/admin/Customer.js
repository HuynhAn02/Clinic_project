import React, { useEffect, useState } from 'react';
import axios from 'axios';
import '../admin/assets/Customer.css'

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // Lấy tất cả khách hàng từ API
  useEffect(() => {
    const fetchCustomers = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/auth');  // Địa chỉ API backend
        setCustomers(response.data);  // Lưu dữ liệu khách hàng vào state
        setLoading(false);
      } catch (error) {
        setError('Failed to fetch customers');
        setLoading(false);
      }
    };

    fetchCustomers();
  }, []);

  return (
    <div className="customers">
      <h2>Danh sách khách hàng</h2>

      {loading ? (
        <p>Loading customers...</p>
      ) : error ? (
        <p style={{ color: 'red' }}>{error}</p>
      ) : customers.length > 0 ? (
        <table className="table">
          <thead>
            <tr>
      
              <th>Tên</th>
              <th>Email</th>
              <th>Số điện thoại</th>
              <th>Địa chỉ</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
         
                <td>{customer.name}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>{customer.address}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p>No customers found.</p>
      )}
    </div>
  );
};

export default Customers;
