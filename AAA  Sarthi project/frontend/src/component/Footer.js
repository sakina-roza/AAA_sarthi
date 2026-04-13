import React from 'react'
import './Footer.css'
function Footer() {
  return (
    <div className='Footer-body'>
        <div className='footer-div1'>
          <div className='Footer-txt-box' id='footer-txt-1'>
            <h5 className='footer-h5'>About</h5>
            <p id='p-footer'>Sarthi India, India's first market place with specialty in Indian Ayurveda. A venture of Fatho technologies, that aims to get best of ayurveda that humanity is yet to experience.</p>
          </div>
          <div className='Footer-txt-box' id='footer-txt-2'>
            <h5  className='footer-h5' id='support'>Support</h5>
            <ul className='xyz'>
                <li className='footer-li'>Home</li>
                <li className='footer-li'>About Us</li>
                <li className='footer-li'>Product</li>
                <li className='footer-li'>Contact Us</li>
                <li className='footer-li'>Legal</li>
                
                
            </ul>
          </div>
          <div className='Footer-txt-box' id='footer-txt-3'>
            <h5  className='footer-h5'id='support'>Features</h5>
            <ul>
              <li className='footer-li'>Terms & Condition</li>
              <li className='footer-li'>Privacy Policy</li>
              <li className='footer-li'>Shipping and Delivery Policy</li>
              
            </ul>
          </div>
          <div className='Footer-txt-box' id='footer-txt-4'>
            <h5  className='footer-h5' id='support'>Contact us</h5>
            <ul>
              <p className='li-ad'>
              <i class="fas fa-home me-3"></i>
                C 6/21, 201 2nd floor, Mahakal Trezer near, 2 talab:Ujjain-456010(MP)</p>
              <p className='li-ad'> 
              <i class="fas fa-envelope me-3"></i>
                info@aaasarthi.in</p>
              <p className='li-ad'>
              <i class="fas fa-phone me-3"></i>
                +91-9752121012</p>
              </ul>
          </div>

        </div>
        <div className='footer-div2'>
        Designed and Developed By <span id='span-footer'>SAKINA ROZA</span>
        </div>
    
    </div>
  )
}

export default Footer

