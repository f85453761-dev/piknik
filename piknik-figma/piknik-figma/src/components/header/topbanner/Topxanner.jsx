import React from 'react';
import './Topxanner.css';


function TopBanner() {
  return (
    <div className="topbanner">
      <div className="container-topbanner-content">
        <p>
          Sign up and get 20% off your first order. <a href="#">Sign Up Now</a>
        </p>
        
      </div>

      <i className="fa-solid fa-xmark topbanner-close"></i>
    </div>
  );
}

export default TopBanner;