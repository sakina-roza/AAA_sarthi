import Prenavbar from './Prenavbar';
import Postnavbar from './Postnavbar';
import React from 'react'
import AboutUs from './AboutUs';
import Footer from './Footer';
import './About.css'
import imga from '../component/assets/Aaa-juice.jpg'
function About() {
  return (
    <div>
      <Prenavbar/>
      <Postnavbar/>
      <AboutUs name="ABOUT US" subname="About Us"/>
      <div className='ab-body'>
        <div className='ab-1'>
        <h1 className='ab-h'>ABOUT</h1>
        <p className='ab-p'>
        Sarthi India, India's first market place with specialty in Indian Ayurveda.
         A venture of Fatho technologies, that aims to get best of ayurveda that humanity is yet to experienc
        </p>
        </div>
        <div className='ab-1'>
          <img src={imga} alt="error" width="150" height="250" />
        </div>
      </div>
      <Footer/>
    </div>
  )
}

export default About;
