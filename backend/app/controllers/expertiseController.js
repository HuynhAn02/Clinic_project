const db = require('../config/index'); // Kết nối MySQL

// Hàm lấy tất cả chuyên ngành
exports.getAllExpertise = (req, res) => {
    const query = 'SELECT * FROM Expertise';  // Truy vấn lấy tất cả chuyên ngành

    db.query(query, (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        // Trả về danh sách chuyên ngành
        res.status(200).json(results);
    });
};

// Hàm thêm chuyên ngành
exports.addExpertise = (req, res) => {
    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({ message: "Name and description are required" });
    }

    const queryInsertExpertise = `INSERT INTO Expertise (name, description) VALUES (?, ?)`;
    db.query(queryInsertExpertise, [name, description], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(201).json({ message: 'Expertise added successfully' });
    });
};

// Hàm sửa chuyên ngành
exports.updateExpertise = (req, res) => {
    const { expertise_id } = req.params;
    const { name, description } = req.body;

    if (!name || !description) {
        return res.status(400).json({ message: "Name and description are required" });
    }

    const queryUpdateExpertise = `UPDATE Expertise SET name = ?, description = ? WHERE expertise_id = ?`;
    db.query(queryUpdateExpertise, [name, description, expertise_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Expertise not found' });
        }
        res.status(200).json({ message: 'Expertise updated successfully' });
    });
};

// Hàm xóa chuyên ngành
exports.deleteExpertise = (req, res) => {
    const { expertise_id } = req.params;

    const queryDeleteExpertise = `DELETE FROM Expertise WHERE expertise_id = ?`;
    db.query(queryDeleteExpertise, [expertise_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Expertise not found' });
        }
        res.status(200).json({ message: 'Expertise deleted successfully' });
    });
};
