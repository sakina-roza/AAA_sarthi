
import React from 'react'
import Prenavbar from './Prenavbar'
import Postnavbar from './Postnavbar'
import AboutUs from './AboutUs'
import Card02 from './Card02'
import Sidebar from './Sidebar'
import './Product.css'
import Footer from './Footer'


function Product() {
  return (
    <div>
      <Prenavbar/>
      <Postnavbar/>
      <AboutUs name= "All Products" subname="Our Product's"/>

      <div id='product-body'>
        <div id='left-container-product'>
            <Card02/>
        </div>
        <div id='right-container-product'><Sidebar/></div>
      </div>
      <Footer/>
    </div>
  )
}

export default Product
