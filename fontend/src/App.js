// import React, { useState, useEffect } from 'react';
// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import Header from './components/Header';  // Component Header
// import Footer from './components/Footer';  // Component Footer
// import Home from './Home';      // Trang Home
// import Login from './Page/Login';    // Trang Login
// import Register from './Page/Register'; // Trang Register

// function App() {
//   const [isAuthenticated, setIsAuthenticated] = useState(false);
//   const [userName, setUserName] = useState('');

//   useEffect(() => {
//     // Kiểm tra token và username trong localStorage khi trang được tải lại
//     const token = localStorage.getItem('token');
//     const storedUserName = localStorage.getItem('user_name');
    
//     if (token && storedUserName) {
//       setIsAuthenticated(true);
//       setUserName(storedUserName);
//     }
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem('token');
//     localStorage.removeItem('user_name');
//     setIsAuthenticated(false);
//     setUserName('');
//   };

//   return (
//     <Router> {/* Bọc ứng dụng trong Router */}
//       <div>
//         <Header 
//           isAuthenticated={isAuthenticated} 
//           userName={userName} 
//           handleLogout={handleLogout}
//         />

//         {/* Cấu trúc điều hướng chính */}
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/login" element={<Login setIsAuthenticated={setIsAuthenticated} setUserName={setUserName} />} />
//           <Route path="/register" element={<Register />} />
//         </Routes>

//         <Footer />
//       </div>
//     </Router>
//   );
// }

// export default App;
// src/App.js
import React, { useState } from 'react'; 
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';  // Component Header
import Footer from './components/Footer';  // Component Footer
import Home from './Home';      // Trang Home
import Login from './Page/Login';    // Trang Login
import Register from './Page/Register'; // Trang Register
import Category from './Page/Category'; // Trang Category
import Doctor from './Page/Doctor'; 
import DoctorDetail from './Page/DoctorDetail';
import Profile from './Page/Profile';
import Appointments from './Page/Appointments';
import CategoryDetail from './Page/CategoryDetail';
import AppointmentsDoctor from './Page/Appointments_doctor';
import About from './Page/About';
import Customers from './Page/admin/Customer';
import AdminAppointment from './Page/admin/AdminAppointment';
import AdminDoctor from './Page/admin/AdminDoctor';
import AddDoctor from './Page/admin/AddDoctor';
import AdminExpertise from './Page/admin/AdminExpertise';
import AddExpertise from './Page/admin/AddExpertise';
import EditExpertise from './Page/admin/EditExpertise';
import EditDoctor from './Page/admin/EditDoctor';
function App() {

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userName, setUserName] = useState('');
  
  return (
    <Router> {/* Bọc ứng dụng trong Router */}
      <div>
        <Header />

        {/* Cấu trúc điều hướng chính */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route 
            path="/login" 
            element={<Login 
              setIsAuthenticated={setIsAuthenticated} 
              setUserName={setUserName} 
            />} 
          />
          <Route path="/register" element={<Register />} />
          <Route path="/category" element={<Category />} /> {/* Thêm route cho trang chuyên mục */}
          <Route path="/doctors" element={<Doctor />} />
          <Route path="/doctors/:doctor_id" element={<DoctorDetail />} />
          <Route path="/profile" element={<Profile />} /> 
          <Route path="/appointments" element={<Appointments />} />
          <Route path="/category/:expertise_id" element={<CategoryDetail />} />
          <Route path="/appointments_doctor" element={<AppointmentsDoctor />} />
          <Route path="/customers" element={<Customers />} />
          <Route path="/adminappointments" element={<AdminAppointment />} />
          <Route path="/admindoctor" element={<AdminDoctor />} />
          <Route path="/add-doctor" element={<AddDoctor />} />
          <Route path="/adminexpertise" element={<AdminExpertise />} />
          <Route path="/add-expertise" element={<AddExpertise />} /> {/* Trang thêm chuyên ngành */}
          <Route path="/edit-expertise/:expertise_id" element={<EditExpertise />} />
          <Route path="/edit-doctor/:doctor_id" element={<EditDoctor />} />
        </Routes>

        {/* <Footer /> */}
      </div>
    </Router>
  );
}

export default App;
