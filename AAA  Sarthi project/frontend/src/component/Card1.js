import React from 'react'
import './Card1.css'

function Card1(props) {
  return (
        
        <div className='card1-container'>
        <div className='card1-txt-container'>
        <h6 className='card1-h6'>| {props.supheading1}</h6>
        <h1 className='card1-h1'>{props.heading1}</h1>
        <h4 className='card1-h4'>{props.subhaeding1}</h4>
        <p className='card1-p'>{props.para1}</p>
        </div>
        <div className='card1-img-container'>
        <img src={props.img1} className='card1-img'/>
        </div>
        
        </div>
  )
}

export default Card1
