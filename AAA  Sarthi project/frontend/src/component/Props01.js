import React from 'react'
import './Props01.css'

function Props01(props) {
  return (
    <div className='props01-container'>
      <div className='props01-img-container'><img src={props.productimg} alt='product-img' id='props01-img'/></div>
      <div className='props01-txt-container'>
        <h1 id='props-h1'>{props.title}</h1>
        <h3 id='props-h3-0'>{props.MRP}</h3>
        <h3 id='props-h3'>{props.DP}</h3>
        <h4 id='props-h4'>{props.SBV}</h4>
      </div>
    </div>
  )
}

export default Props01;
