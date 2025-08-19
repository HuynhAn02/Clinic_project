const db = require('../config/index');  // Kết nối MySQL
const bcrypt = require('bcrypt');
const crypto = require('crypto');  // Dùng để tạo mật khẩu ngẫu nhiên

// Hàm lấy tất cả bác sĩ
exports.getAllDoctors = (req, res) => {
    // const query = `SELECT * FROM Doctor`;
    const query = `
        SELECT Doctor.doctor_id, Doctor.name, Doctor.phone, Doctor.email, Doctor.address, Doctor.birthday, Expertise.name AS expertise_name
        FROM Doctor
        LEFT JOIN Expertise ON Doctor.expertise_id = Expertise.expertise_id
    `;

    db.query(query, (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        res.status(200).json(results);
    });
};

// Hàm lấy bác sĩ theo doctor_id
exports.getDoctorById = (req, res) => {
    const { doctor_id } = req.params;  // Lấy doctor_id từ params

    // Truy vấn lấy thông tin bác sĩ kèm thông tin chuyên ngành
    const query = `
        SELECT Doctor.doctor_id, Doctor.name, Doctor.phone, Doctor.email, Doctor.address, Doctor.birthday, Expertise.name AS expertise_name
        FROM Doctor
        LEFT JOIN Expertise ON Doctor.expertise_id = Expertise.expertise_id
        WHERE Doctor.doctor_id = ?
    `;

    db.query(query, [doctor_id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        res.status(200).json(results[0]);  // Trả về bác sĩ theo doctor_id
    });
};


// Hàm thêm bác sĩ
exports.addDoctor = async (req, res) => {
    const { expertise_id, name, phone, address, birthday, email,CCCD } = req.body;

    if (!expertise_id || !name || !phone || !address || !birthday || !email ||!CCCD) {
        return res.status(400).json({ message: "All fields are required" });
    }

    // Tạo mật khẩu ngẫu nhiên
    const password = crypto.randomBytes(4).toString('hex');  // Tạo mật khẩu 8 ký tự

    // Thêm bác sĩ vào bảng Doctor
    const queryInsertDoctor = `
        INSERT INTO Doctor (expertise_id, name, phone, address, birthday, email,CCCD)
        VALUES (?, ?, ?, ?, ?, ?,?)
    `;
    db.query(queryInsertDoctor, [expertise_id, name, phone, address, birthday, email,CCCD], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });

        const doctor_id = results.insertId;  // Lấy doctor_id vừa tạo

        // Thêm user vào bảng User với tên đăng nhập là doctor_name + doctor_id
        const user_name = `${name.replace(/\s+/g, '').toLowerCase()}${doctor_id}`;
        const role = 'doctor';

        // Mã hóa mật khẩu
        const hashedPassword = bcrypt.hashSync(password, 10);

        const queryInsertUser = `
            INSERT INTO User (user_name, password, role)
            VALUES (?, ?, ?)
        `;
        db.query(queryInsertUser, [user_name, hashedPassword, role], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });

            const user_id = results.insertId;  // Lấy user_id vừa tạo

            // Cập nhật bảng Doctor với user_id
            const queryUpdateDoctor = `
                UPDATE Doctor SET user_id = ? WHERE doctor_id = ?
            `;
            db.query(queryUpdateDoctor, [user_id, doctor_id], (error, results) => {
                if (error) return res.status(500).json({ error: error.message });
                res.status(201).json({
                    message: 'Doctor added successfully',
                    user_name: user_name,
                    password: password  // Hiển thị username và password
                });
            });
        });
    });
};

// Hàm sửa thông tin bác sĩ
exports.updateDoctor = (req, res) => {
    const { doctor_id } = req.params;
    const { expertise_id, name, phone, address, birthday, email } = req.body;

    if (!expertise_id || !name || !phone || !address || !birthday || !email) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const queryCheckDoctor = `SELECT * FROM Doctor WHERE doctor_id = ?`;
    db.query(queryCheckDoctor, [doctor_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        const queryUpdateDoctor = `
            UPDATE Doctor 
            SET expertise_id = ?, name = ?, phone = ?, address = ?, birthday = ?, email = ?
            WHERE doctor_id = ?
        `;
        db.query(queryUpdateDoctor, [expertise_id, name, phone, address, birthday, email, doctor_id], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });
            res.status(200).json({ message: 'Doctor updated successfully' });
        });
    });
};

// Hàm xóa bác sĩ
exports.deleteDoctor = (req, res) => {
    const { doctor_id } = req.params;

    const queryCheckDoctor = `SELECT * FROM Doctor WHERE doctor_id = ?`;
    db.query(queryCheckDoctor, [doctor_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) {
            return res.status(404).json({ message: 'Doctor not found' });
        }

        const user_id = results[0].user_id;  // Lấy user_id của bác sĩ để xóa

        // Xóa bác sĩ
        const queryDeleteDoctor = `DELETE FROM Doctor WHERE doctor_id = ?`;
        db.query(queryDeleteDoctor, [doctor_id], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });

            // Xóa user liên quan trong bảng User
            const queryDeleteUser = `DELETE FROM User WHERE user_id = ?`;
            db.query(queryDeleteUser, [user_id], (error, results) => {
                if (error) return res.status(500).json({ error: error.message });
                res.status(200).json({ message: 'Doctor and associated user deleted successfully' });
            });
        });
    });
};

// Hàm hiển thị bác sĩ theo expertise_id
exports.getDoctorsByExpertise = (req, res) => {
    const { expertise_id } = req.params;  // Lấy expertise_id từ URL params

    if (!expertise_id) {
        return res.status(400).json({ message: "expertise_id is required" });
    }

    // Truy vấn lấy bác sĩ theo expertise_id
    const query = `
        SELECT Doctor.doctor_id, Doctor.name, Doctor.phone, Doctor.email, Doctor.address, Doctor.birthday, Expertise.name AS expertise_name
        FROM Doctor
        LEFT JOIN Expertise ON Doctor.expertise_id = Expertise.expertise_id
        WHERE Doctor.expertise_id = ?
    `;

    db.query(query, [expertise_id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: 'No doctors found for the given expertise_id' });
        }

        res.status(200).json({ doctors: results });
    });
};
