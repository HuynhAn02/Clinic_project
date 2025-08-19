const express=require("express");
const cors=require("cors");
const ApiError=require("./app/api-error");

const authRoutes = require('./app/routes/auth');
const expertiseRoutes = require('./app/routes/expertiseRoute'); 
const doctorRoutes = require('./app/routes/doctorRoute');
const appointmentRoutes = require('./app/routes/appointmentRoute');
const serviceRoutes = require('./app/routes/servicesRoute');

const app = express();

app.use(cors());
app.use(express.json());

// Sử dụng route
app.use('/api/auth', authRoutes);
app.use('/api/expertise', expertiseRoutes);
app.use('/api/doctors', doctorRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/services', serviceRoutes);

app.get("/",(req,res)=>{
    res.json({message:"Hello"});
});

app.use((req,res,next)=>{
    return next(new ApiError(404,"Not found"));
});

app.use((req,res,next)=>{
    return res.status(error.statusCode || 500).json({
        message: error.message || "Internal Server Error",
    });
});

// app.get('/api/customers/:user_id', (req, res) => {
//     const { user_id } = req.params;
//     // Lấy thông tin customer_id từ cơ sở dữ liệu
//     const query = 'SELECT customer_id FROM Customer WHERE user_id = ?';
//     db.query(query, [user_id], (err, results) => {
//       if (err) {
//         return res.status(500).json({ message: 'Lỗi khi truy vấn cơ sở dữ liệu' });
//       }
//       if (results.length === 0) {
//         return res.status(404).json({ message: 'Không tìm thấy khách hàng' });
//       }
//       return res.json(results[0]);
//     });
//   });

module.exports=app;