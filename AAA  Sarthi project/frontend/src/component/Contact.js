import React from 'react'
import Prenavbar from './Prenavbar'
import Postnavbar from './Postnavbar'
import AboutUs from './AboutUs'
import Footer from './Footer'
import Map from './Map'
import Contacform from './Contacform'
function Contact() {
  return (
    <div>
      <Prenavbar/>
      <Postnavbar/>
      <AboutUs name= "Contact Us" subname="Contact Us"/>
      <Contacform/>
      <Map/>
      <Footer/>
    </div>
  )
}

export default Contact
