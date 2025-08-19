const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const authenticateToken = require('../middleware');

// Route lấy tất cả lịch hẹn
router.get('/', appointmentController.getAllAppointments);

// Route thêm lịch hẹn
router.post('/',authenticateToken, appointmentController.addAppointment);

// Route sửa lịch hẹn
router.put('/:appointment_id',authenticateToken, appointmentController.updateAppointment);

// Route xóa lịch hẹn
router.delete('/:appointment_id',authenticateToken, appointmentController.deleteAppointment);

// Route lấy lịch hẹn theo customer_id
router.get('/customer/:customer_id', appointmentController.getAppointmentsByCustomer);

// Route lấy lịch hẹn theo doctor_id
router.get('/doctor/:doctor_id', appointmentController.getAppointmentsByDoctor);

// Route lấy lịch hẹn theo thời gian
router.get('/time/:time', appointmentController.getAppointmentsByTime);

router.post('/check',  appointmentController.checkAppointmentAvailability);

// Route cập nhật trạng thái lịch hẹn
router.put('/:appointment_id/status', appointmentController.updateAppointmentStatus);

// Route cập nhật trạng thái lịch hẹn
// router.patch('/:appointment_id', appointmentController.updateAppointmentStatus);

module.exports = router;
