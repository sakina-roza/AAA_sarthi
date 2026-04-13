import React from 'react'
import Prenavbar from './Prenavbar'
import Postnavbar from './Postnavbar'
import AboutUs from './AboutUs'
import Footer from './Footer'
import md1 from '../component/assets/media1.jpeg';
import md2 from '../component/assets/media2.jpg';
import md3 from '../component/assets/media3.jpg';
import md4 from '../component/assets/media4.jpg';
import md5 from '../component/assets/media5.jpg';
import md6 from '../component/assets/media6.jpg';
import md7 from '../component/assets/media7.jpg';
import './Media.css'
function Media() {
  return (
    <div>
      <Prenavbar/>
      <Postnavbar/>
      <AboutUs name= "Media" subname="Media"/>

      <div className='media-body'>
          <div className='media-container'id='itme-1'>
            <img src={md1} alt='media-img'  width="380" height="550" className='md-img'/>
            <p className='media-p' >
            Ajad Yadav, MD & CEO of AAA Sarthi Pvt Ltd, was Honored with the Award by Chief Minister Mr. Mohan Yadav.</p>
          </div>
          <div className='media-container' id='itme-2'>
            <img src={md2} alt='media-img' width="380" height="220" className='md-img'/>
            <p className='media-p'>AAA SARTHI's First Program Concluded</p>
          </div>
          <div className='media-container'id='itme-3'>
            <img src={md3} alt='media-img'  width="350" height="250" className='md-img'/>
            <p className='media-p'>AAA SARTHI's First Program Concluded</p>
          </div>
          <div className='media-container' id='itme-4'>
            <img src={md4} alt='media-img' width="380" height="330" className='md-img'/>
            <p className='media-p'>AAA SARTHI's First Program Concluded</p>
          </div>
          <div className='media-container' id='itme-5'>
            <img src={md5} alt='media-img' width="350" height="250" className='md-img'/>
            <p className='media-p'>AAA SARTHI's First Program Concluded</p>
          </div>
          <div className='media-container' id='itme-6'>
            <img src={md6} alt='media-img' width="380" height="300" className='md-img'/>
            <p className='media-p'>AAA SARTHI 2nd MANALI TOUR</p>
          </div>
          <div className='media-container' id='itme-7'>
            <img src={md7} alt='media-img' width="350" height="300" className='md-img'/>
            <p className='media-p'>AAA SARTHI 2nd GOA TOUR</p>
          </div>
      </div>
      <Footer/>
    </div>
  )
}

export default Media
