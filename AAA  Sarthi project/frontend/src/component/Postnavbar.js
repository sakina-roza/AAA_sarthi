
import React from 'react'
import { Link } from 'react-router-dom';
import logo from './assets/special_logo.png';
import "./Postnavbar.css";
function postnavbar() {
  return (
    <div className='body'>
    
      <nav className='post-nav'>
          
        <span className='img-logo'>  <img src={logo} alt='error' className='post-logo'/></span>
        
        <ul className='post-ul' id='nav-br'>
            
      
            <li className='post-li'><Link to="/">Home</Link></li>
            
            <li  className='post-li'><Link to="/about">About Us</Link></li>

            <li  className='post-li'><Link to="/product"> Product</Link></li>

            <li  className='post-li'><Link to="/contact"> Contact Us</Link></li>

            <li  className='post-li'><Link to="/legal"> Legal</Link></li>

            <li className='post-li'><Link to="/media"> Media</Link></li>

            <li className='post-li'><Link to="/register"> Registration</Link></li>

            <li className='post-li'><Link to="/login"> User Login</Link></li>
        </ul>
    </nav>

    <hr />

    
    </div>
  )
}

export default postnavbar