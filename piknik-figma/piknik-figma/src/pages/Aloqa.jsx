import React from 'react'
import './Aloqa.css'

function Aloqa() {
  return (



        <>
        
        <div className="aloqa-hero">
          <img src="/boglanish.png" alt="Banner" className="hero-img" />
            <div className="hero-text">
              <h1>Biz bilan bog'laning</h1>
            </div>
            
        </div>

        <div className="aloqa-bottom">

          <div className="aloqa-bottom-text">

            <h1>Keling, biz bilan <br /> gaplashaylik</h1>

            <p>Savollar, sharhlar yoki takliflar? <br /> Shaklni to'ldiring va biz tez orada bog'lanamiz.</p>

            <div className="icon-text">

              <i class="fa-solid fa-location-dot"></i>
              <h3>1055 Arthur ave Elk Groot, 67. <br />New Palmas South Carolina.</h3>

            </div>

            <div className="icon-text">

              <i class="fa-solid fa-phone"></i>
              <h3>+1 234 678 9108 99</h3>

            </div>

            <div className="icon-text">

              <i class="fa-solid fa-envelope"></i>
              <h3>Contact@moralizer.com</h3>

            </div>

          </div>

          <div className="aloqa-bottom-inputs">

            <div className="names">

              <input id='nam' placeholder='Name' type="text" />
              <input  placeholder='Last  Name*' type="text" />

            </div>

            <input id='ema' placeholder='Email*' type="email" />
            <input id='num' placeholder='Phone Number*' type="number" />
            <textarea placeholder='Your massange...'  name="" id="textarea"></textarea>

          </div>




        </div>

        </>

        
      


    
  )
}

export default Aloqa