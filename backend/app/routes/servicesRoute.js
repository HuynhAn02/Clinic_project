const express = require('express');
const router = express.Router();
const serviceController = require('../controllers/servicesController');

// Route lấy tất cả dịch vụ
router.get('/', serviceController.getAllServices);

// Route thêm dịch vụ
router.post('/', serviceController.addService);

// Route sửa dịch vụ
router.put('/:service_id', serviceController.updateService);

// Route xóa dịch vụ
router.delete('/:service_id', serviceController.deleteService);

module.exports = router;
