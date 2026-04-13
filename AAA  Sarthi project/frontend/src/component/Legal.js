import React from 'react'
import Prenavbar from './Prenavbar'
import Postnavbar from './Postnavbar'
import AboutUs from './AboutUs'
import Footer from './Footer'
import lg1 from '../component/assets/legal01.jpg';
import lg2 from '../component/assets/legal-2.jpg';
import lg3 from '../component/assets/legal-3.jpg';
import lg4 from '../component/assets/legal-4.jpg';
import lg5 from '../component/assets/legal-5.jpg';
import lg6 from '../component/assets/legal-6.jpg';
import lg7 from '../component/assets/legal-7.jpg';
import lg8 from '../component/assets/legal-8.jpg';
import lg9 from '../component/assets/legal-9.jpg';
import './Legal.css';
function Legal() {
  return (
    <div>
      <Prenavbar/>
      <Postnavbar/>
      <AboutUs name= "LEGAL" subname="legal"/>
      <div className='legal-body'>
        <div className='legal-containers'>
          <div className='legal-img-box'>
          <img src={lg1} className='img-legal' alt='legal-image'/>
          </div>
          <div className='legal-txt'>Certificate of incorporation</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg2} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>PAN</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg3} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>GST</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg4} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>GST</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg5} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>Income Tax</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg6} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>MSME(UDYAM Aadhar)</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg7} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>Ministry of Corporate Affairas</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg8} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>ISO Certificate</div>
        </div>

        <div className='legal-containers'>
        <div className='legal-img-box'>
        <img src={lg9} className='img-legal' alt='legal-image'/>
        </div>
          <div className='legal-txt'>Start-up India</div>
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default Legal
