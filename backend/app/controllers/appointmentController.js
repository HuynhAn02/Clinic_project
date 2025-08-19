const db = require('../config/index');  // Kết nối MySQL
const jwt = require('jsonwebtoken');
const authenticateToken = require('../middleware');

// Fetch all appointments
exports.getAllAppointments = (req, res) => {
    const query = `SELECT * FROM Appointment`;
    db.query(query, (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(200).json(results);
    });
};

// Add an appointment
exports.addAppointment = (req, res) => {
    const { customer_id, doctor_id, service_id, status, duration, time, description } = req.body;

    if (!customer_id || !doctor_id || !service_id || !status || !duration || !time) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const queryInsertAppointment = `
        INSERT INTO Appointment (customer_id, doctor_id, service_id, status, duration, time, description)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.query(queryInsertAppointment, [customer_id, doctor_id, service_id, status, duration, time, description], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(201).json({ message: 'Đặt lịch hẹn thành công' });
    });
};

// Update an appointment
exports.updateAppointment = (req, res) => {
    const { appointment_id } = req.params;
    const { customer_id, doctor_id, service_id, status, duration, time, description } = req.body;

    if (!customer_id || !doctor_id || !service_id || !status || !duration || !time) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const queryUpdateAppointment = `
        UPDATE Appointment 
        SET customer_id = ?, doctor_id = ?, service_id = ?, status = ?, duration = ?, time = ?, description = ?
        WHERE appointment_id = ?
    `;
    db.query(queryUpdateAppointment, [customer_id, doctor_id, service_id, status, duration, time, description, appointment_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(200).json({ message: 'Appointment updated successfully' });
    });
};

// Delete an appointment
exports.deleteAppointment = (req, res) => {
    const { appointment_id } = req.params;

    const queryDeleteAppointment = `DELETE FROM Appointment WHERE appointment_id = ?`;
    db.query(queryDeleteAppointment, [appointment_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        res.status(200).json({ message: 'Appointment deleted successfully' });
    });
};

// Get appointments by customer_id
exports.getAppointmentsByCustomer = (req, res) => {
    const { customer_id } = req.params;

    const query = `SELECT * FROM Appointment WHERE customer_id = ?`;
    db.query(query, [customer_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) return res.status(404).json({ message: 'No appointments found for this customer' });
        res.status(200).json(results);
    });
};

// Get appointments by doctor_id
exports.getAppointmentsByDoctor = (req, res) => {
    const { doctor_id } = req.params;

    const query = `SELECT * FROM Appointment WHERE doctor_id = ?`;
    db.query(query, [doctor_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) return res.status(404).json({ message: 'No appointments found for this doctor' });
        res.status(200).json(results);
    });
};

// Get appointments by time
exports.getAppointmentsByTime = (req, res) => {
    const { time } = req.params;

    const query = `SELECT * FROM Appointment WHERE time = ?`;
    db.query(query, [time], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) return res.status(404).json({ message: 'No appointments found for this time' });
        res.status(200).json(results);
    });
};

// Check appointment availability (trùng lịch)
exports.checkAppointmentAvailability = (req, res) => {
    const { doctor_id, date, time } = req.body;

    // Truy vấn kiểm tra lịch hẹn trùng với cùng doctor_id và time
    const query = `SELECT * FROM Appointment WHERE doctor_id = ? AND DATE(time) = ? AND TIME(time) = ?`;
    
    db.query(query, [doctor_id, date, time], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });

        if (results.length > 0) {
            // Nếu đã có lịch hẹn trong thời gian này
            return res.status(409).json({ message: 'Lịch hẹn bị trùng. Vui lòng chọn giờ khác.' });
        } else {
            // Nếu chưa có lịch hẹn
            return res.status(200).json({ message: 'Lịch hẹn có thể đặt.' });
        }
    });
};

// Update appointment status
exports.updateAppointmentStatus = (req, res) => {
    const { appointment_id } = req.params; // Lấy appointment_id từ URL
    const { status } = req.body; // Lấy status mới từ body request

    if (!status) {
        return res.status(400).json({ message: "Status is required" });
    }

    const queryUpdateStatus = `
        UPDATE Appointment 
        SET status = ?
        WHERE appointment_id = ?
    `;

    db.query(queryUpdateStatus, [status, appointment_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });

        if (results.affectedRows === 0) {
            return res.status(404).json({ message: 'Appointment not found' });
        }

        res.status(200).json({ message: 'Appointment status updated successfully' });
    });
};

// API cập nhật trạng thái lịch hẹn
// exports.updateAppointmentStatus = (req, res) => {
//   const { appointment_id } = req.params;
//   const { status } = req.body;

//   if (!appointment_id || !status) {
//     return res.status(400).json({ message: "Appointment ID and status are required" });
//   }

//   const queryUpdate = `UPDATE Appointment SET status = ? WHERE appointment_id = ?`;

//   db.query(queryUpdate, [status, appointment_id], (error, results) => {
//     if (error) return res.status(500).json({ error: error.message });

//     if (results.affectedRows === 0) {
//       return res.status(404).json({ message: "Appointment not found" });
//     }

//     res.status(200).json({ message: "Appointment status updated successfully" });
//   });
// };


