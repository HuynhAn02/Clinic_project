const jwt = require('jsonwebtoken');

// Middleware để kiểm tra xem người dùng đã đăng nhập chưa
const authenticateToken = (req, res, next) => {
    const token = req.headers['authorization']?.split(' ')[1]; // Lấy token từ header

    if (!token) {
        return res.status(401).json({ message: 'You must log in to access this resource' });
    }

    jwt.verify(token, 'your_jwt_secret', (err, user) => {
        if (err) {
            return res.status(403).json({ message: 'Invalid or expired token' });
        }

        req.user = user; // Thêm thông tin người dùng vào req để sử dụng sau này
        next(); // Tiếp tục xử lý yêu cầu
    });
};

module.exports = authenticateToken;
