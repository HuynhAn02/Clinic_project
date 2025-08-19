const db = require('../config/index');  // Kết nối MySQL

// Hàm lấy tất cả dịch vụ
exports.getAllServices = (req, res) => {
    const query = 'SELECT * FROM Service';
    db.query(query, (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(200).json(results);
    });
};

// Hàm thêm dịch vụ
exports.addService = (req, res) => {
    const { service_name, price, description } = req.body;

    if (!service_name || !price) {
        return res.status(400).json({ message: "Service name and price are required" });
    }

    const queryInsertService = `
        INSERT INTO Service (service_name, price, description)
        VALUES (?, ?, ?)
    `;
    db.query(queryInsertService, [service_name, price, description], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(201).json({ message: 'Service added successfully' });
    });
};

// Hàm sửa dịch vụ
exports.updateService = (req, res) => {
    const { service_id } = req.params;
    const { service_name, price, description } = req.body;

    if (!service_name || !price) {
        return res.status(400).json({ message: "Service name and price are required" });
    }

    const queryCheckService = `SELECT * FROM Service WHERE service_id = ?`;
    db.query(queryCheckService, [service_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) return res.status(404).json({ message: 'Service not found' });

        const queryUpdateService = `
            UPDATE Service 
            SET service_name = ?, price = ?, description = ?
            WHERE service_id = ?
        `;
        db.query(queryUpdateService, [service_name, price, description, service_id], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });
            res.status(200).json({ message: 'Service updated successfully' });
        });
    });
};

// Hàm xóa dịch vụ
exports.deleteService = (req, res) => {
    const { service_id } = req.params;

    const queryCheckService = `SELECT * FROM Service WHERE service_id = ?`;
    db.query(queryCheckService, [service_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) return res.status(404).json({ message: 'Service not found' });

        const queryDeleteService = `DELETE FROM Service WHERE service_id = ?`;
        db.query(queryDeleteService, [service_id], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });
            res.status(200).json({ message: 'Service deleted successfully' });
        });
    });
};
