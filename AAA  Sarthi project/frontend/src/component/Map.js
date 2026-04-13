import React from 'react'
import './Map.css'
function Map() {
  return (
    <div className='map-container'>
      <div className='map-div1'>
      <iframe className="iframe-map" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.1168706233943!2d75.78598727543624!3d23.165934229073493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39637466ad7195e5%3A0x6b036dcc2d575c02!2sSubhash%20Nagar%20Pond!5e0!3m2!1sen!2sin!4v1721996264855!5m2!1sen!2sin" title='map'></iframe>

      </div>

      <div className='map-div2'>
        <h3 id='map-h3'>CONTACT US</h3>
        <span>Address:</span>
        <ul id='ul-map'>
            <li className='li-map'>
                <i class="fas fa-phone"></i>
                <span>+91-9752121012</span>
            </li>
            <li  className='li-map'>
                <i class="fas fa-envelope"></i>
                <span>info@aaasarthi.in</span>
            </li>
            <li  className='li-map'>
                <i class="fas fa-map-marker-alt"></i>
                <span>C 6/21, 201 2nd floor, Mahakal Trezer near, 2 talab:Ujjain-456010(MP) </span>
                </li>   
        </ul>
      </div>
    </div>
  )
}

export default Map
