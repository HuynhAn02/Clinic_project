import React from 'react';
import '../assets/Footer.css';

function Footer() {
  return (
    <footer className="bg-light text-center text-lg-start bottom:0">
      <div className="container p-4">
        <p className="text-center">&copy; {new Date().getFullYear()} My Website. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
