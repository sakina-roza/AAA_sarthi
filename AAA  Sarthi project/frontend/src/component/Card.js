import React from 'react'
import './Card.css'

function Card(props) {
  return (
    <div className='card-container'>
    <div className='card-img-container'>
     <img src={props.img} className='card-img'/>
    </div>
    <div className='card-txt-container'>
    <h6 className='card-h6'>| {props.supheading}</h6>
    <h1 className='card-h1'>{props.heading}</h1>
    <h4 className='card-h4'>{props.subhaeding}</h4>
    <p className='card-p'>{props.para}</p>
    </div>
      
    </div>
  )
}

export default Card
