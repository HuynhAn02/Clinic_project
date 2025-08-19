const db = require('../config/index');  // Kết nối MySQL
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');



// Hàm lấy tất cả khách hàng
exports.getAllCustomers = (req, res) => {
    const query = 'SELECT * FROM Customer';  // Truy vấn lấy tất cả khách hàng

    db.query(query, (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        // Trả về danh sách khách hàng
        res.status(200).json(results);
    });
};

// Hàm lấy customer_id từ user_id
exports.getCustomerIdFromUser = (req, res) => {
    const { user_id } = req.params;

    // Query to get customer_id using user_id
    const query = 'SELECT customer_id FROM Customer WHERE user_id = ?';

    db.query(query, [user_id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Customer not found for this user' });
        }
        res.status(200).json({ customer_id: results[0].customer_id });
    });
};

// Hàm lấy doctor_id từ user_id
exports.getDoctorIdFromUser = (req, res) => {
    const { user_id } = req.params;

    // Truy vấn để lấy doctor_id dựa vào user_id
    const query = 'SELECT doctor_id FROM Doctor WHERE user_id = ?';

    db.query(query, [user_id], (error, results) => {
        if (error) {
            return res.status(500).json({ error: error.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Doctor not found for this user' });
        }
        res.status(200).json({ doctor_id: results[0].doctor_id });
    });
};

// Hàm lấy thông tin khách hàng theo customer_id
// Controller: authController.js
exports.getCustomerById = (req, res) => {
    const { customer_id } = req.params;
    console.log('Requested customer_id:', customer_id);  // Log ID để kiểm tra

    const query = 'SELECT * FROM Customer WHERE customer_id = ?';

    db.query(query, [customer_id], (error, results) => {
        if (error) {
            console.error('Database error:', error);  // Log lỗi nếu có
            return res.status(500).json({ error: error.message });
        }
        if (results.length === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }
        res.status(200).json(results[0]);
    });
};



// Hàm sửa thông tin khách hàng
exports.updateCustomer = (req, res) => {
    const { customer_id } = req.params;
    const { name, ccid, phone, address, email, birth } = req.body;

    if (!name || !ccid || !phone || !address || !email || !birth) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const queryCheckCustomer = `SELECT * FROM Customer WHERE customer_id = ?`;
    db.query(queryCheckCustomer, [customer_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }

        const queryUpdateCustomer = `
            UPDATE Customer 
            SET name = ?, ccid = ?, phone = ?, address = ?, email = ?, birth = ? 
            WHERE customer_id = ?
        `;
        db.query(queryUpdateCustomer, [name, ccid, phone, address, email, birth, customer_id], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });
            res.status(200).json({ message: 'Customer updated successfully' });
        });
    });
};

// Hàm xóa thông tin khách hàng
exports.deleteCustomer = (req, res) => {
    const { customer_id } = req.params;

    const queryCheckCustomer = `SELECT * FROM Customer WHERE customer_id = ?`;
    db.query(queryCheckCustomer, [customer_id], (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) {
            return res.status(404).json({ message: 'Customer not found' });
        }

        // Lấy user_id từ bảng Customer để xóa user trong bảng User
        const user_id = results[0].user_id;

        // Xóa customer
        const queryDeleteCustomer = `DELETE FROM Customer WHERE customer_id = ?`;
        db.query(queryDeleteCustomer, [customer_id], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });

            // Xóa user liên quan trong bảng User
            const queryDeleteUser = `DELETE FROM User WHERE user_id = ?`;
            db.query(queryDeleteUser, [user_id], (error, results) => {
                if (error) return res.status(500).json({ error: error.message });
                res.status(200).json({ message: 'Customer and associated user deleted successfully' });
            });
        });
    });
};


// Hàm đăng ký user
exports.register = async (req, res) => {
    const { user_name, password, name, ccid, phone, address, email, birth } = req.body;

    // Kiểm tra user đã tồn tại hay chưa
    const queryCheckUser = `SELECT * FROM User WHERE user_name = ?`;
    db.query(queryCheckUser, [user_name], async (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length > 0) return res.status(400).json({ message: 'User already exists' });

        // Mã hóa mật khẩu
        const hashedPassword = await bcrypt.hash(password, 10);

        // Thêm user vào DB (role mặc định là 'customer')
        const queryInsertUser = `INSERT INTO User (user_name, password, role) VALUES (?, ?, ?)`;
        db.query(queryInsertUser, [user_name, hashedPassword, 'customer'], (error, results) => {
            if (error) return res.status(500).json({ error: error.message });

            const user_id = results.insertId; // Lấy user_id vừa tạo để thêm vào Customer

            // Thêm thông tin khách hàng vào bảng Customer
            const queryInsertCustomer = `
                INSERT INTO Customer (user_id, name, ccid, phone, address, email, birth)
                VALUES (?, ?, ?, ?, ?, ?, ?)
            `;
            db.query(queryInsertCustomer, [user_id, name, ccid, phone, address, email, birth], (error, results) => {
                if (error) return res.status(500).json({ error: error.message });

                res.status(201).json({ message: 'User registered successfully' });
            });
        });
    });
};

// Hàm đăng nhập user
// exports.login = (req, res) => {
//     const { user_name, password } = req.body;

//     // Tìm user theo tên đăng nhập
//     const queryFindUser = `SELECT * FROM User WHERE user_name = ?`;
//     db.query(queryFindUser, [user_name], async (error, results) => {
//         if (error) return res.status(500).json({ error: error.message });
//         if (results.length === 0) return res.status(400).json({ message: 'User not found' });

//         const user = results[0];

//         // So sánh mật khẩu
//         const isMatch = await bcrypt.compare(password, user.password);
//         if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

//         // Tạo token JWT
//         const token = jwt.sign({ user_id: user.user_id, role: user.role }, 'your_jwt_secret', { expiresIn: '1h' });

//         // Trả về thông tin đăng nhập, bao gồm cả user_id
//         res.json({
//             message: 'Login successful',
//             token,
//             user_name: user.user_name,  // Trả về user_name
//             user_id: user.user_id   ,    // Trả về user_id
//         });
//     });
// };
// Hàm đăng nhập user
exports.login = (req, res) => {
    const { user_name, password } = req.body;

    if (!user_name || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }

    // Tìm user theo tên đăng nhập
    const queryFindUser = `SELECT * FROM User WHERE user_name = ?`;
    db.query(queryFindUser, [user_name], async (error, results) => {
        if (error) return res.status(500).json({ error: error.message });
        if (results.length === 0) return res.status(400).json({ message: 'User not found' });

        const user = results[0];

        // So sánh mật khẩu (dùng bcrypt để so sánh)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

        // Tạo token JWT
        const token = jwt.sign({ user_id: user.user_id, role: user.role }, 'your_jwt_secret', { expiresIn: '1h' });

        // Trả về thông tin đăng nhập, bao gồm user_id, user_name và role
        res.json({
            message: 'Login successful',
            token,
            user_name: user.user_name,  // Trả về user_name
            user_id: user.user_id,      // Trả về user_id
            role: user.role             // Trả về vai trò của user
        });
    });
};
