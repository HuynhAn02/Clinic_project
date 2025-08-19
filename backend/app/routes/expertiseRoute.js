const express = require('express');
const router = express.Router();
const expertiseController = require('../controllers/expertiseController');

// Route lấy tất cả chuyên ngành
router.get('/', expertiseController.getAllExpertise);

// Route thêm chuyên ngành
router.post('/', expertiseController.addExpertise);

// Route sửa chuyên ngành
router.put('/:expertise_id', expertiseController.updateExpertise);

// Route xóa chuyên ngành
router.delete('/:expertise_id', expertiseController.deleteExpertise);

module.exports = router;
