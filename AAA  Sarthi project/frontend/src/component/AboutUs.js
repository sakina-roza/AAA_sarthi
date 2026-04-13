import React from 'react'
import './AboutUs.css'
import { Link } from 'react-router-dom';
function AboutUs(props) {
  return (
       <div className="about-us-container">
        <div className='about-us-img-container'></div>

      <div className="about-us-content">
        <h1 className="about-us-title">{props.name}</h1>
        <div className="about-us-nav">
          <Link to='/' className="about-us-nav-link">Home</Link>
          <span className="about-us-nav-separator">|</span>
          <span className="about-us-nav-link1">{props.subname} </span>
        </div>
      </div>

      <div className="about-us-sarthi-container">
        Sarthi
      </div>
    </div>
  )
}

export default AboutUs
