const express = require('express');
const router = express.Router();
const doctorController = require('../controllers/doctorContronller');

// Route lấy tất cả bác sĩ
router.get('/', doctorController.getAllDoctors);

// Route để lấy bác sĩ theo doctor_id
router.get('/:doctor_id', doctorController.getDoctorById);

// Route thêm bác sĩ
router.post('/', doctorController.addDoctor);

// Route sửa bác sĩ
router.put('/:doctor_id', doctorController.updateDoctor);

// Route xóa bác sĩ
router.delete('/:doctor_id', doctorController.deleteDoctor);

router.get('/expertise/:expertise_id',doctorController.getDoctorsByExpertise);
module.exports = router;
