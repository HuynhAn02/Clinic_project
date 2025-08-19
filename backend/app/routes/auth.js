const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Route lấy tất cả khách hàng
router.get('/', authController.getAllCustomers);

router.get('/:customer_id', authController.getCustomerById);

// Route sửa thông tin khách hàng
router.put('/:customer_id', authController.updateCustomer);

// Route xóa khách hàng
router.delete('/:customer_id', authController.deleteCustomer);

// Route đăng ký
router.post('/register', authController.register);

// Route đăng nhập
router.post('/login', authController.login);

// Route lấy customer_id từ user_id (cần xác thực token)
router.get('/customerId/:user_id', authController.getCustomerIdFromUser);

// Route lấy doctor_id từ user_id
router.get('/doctorid/:user_id', authController.getDoctorIdFromUser);
module.exports = router;
