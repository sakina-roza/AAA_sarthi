import React from 'react'
import './Sidebar.css'
import img01 from '../component/assets/img01.jpg'
import img02 from '../component/assets/img02.jpg'
import img03 from '../component/assets/img03.jpg'
import img04 from '../component/assets/img04.jpg'
import img05 from '../component/assets/img05.jpg'
import img06 from '../component/assets/img06.jpg'
import img07 from '../component/assets/immg07.jpg'
import img08 from '../component/assets/img08.jpg'
import img09 from '../component/assets/img09.jpg'
import img10 from '../component/assets/img10.jpg'
import img11 from '../component/assets/img11.jpg'
import img12 from '../component/assets/img12.jpg'
import img13 from '../component/assets/img13.jpg'

function Props02(props){
    return(
        <div className='props02-container'>
            <img  src= {props.imgproduct}  alt='product img' id='props02-img'/>
            <h3 id='prop02-h3'>{props.tilte1}</h3>
        </div>
    )
}

function Sidebar() {
  return (
    <div className='sidebar-main-body'>
    <div className='sidebar-body' >
        <div className='sidebar-container' id='sidebar-body-id'>
            <h1 id='sidebar-h1'>LATEST PRODUCTS</h1>
            <hr className='sider-hr'/>
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Vehicle 360 PLUS Tyre Sealant"
                    imgproduct={img01} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Mix Berry Prime Juice"
                    imgproduct={img02} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Sea Buckthron Juice"
                    imgproduct={img03} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Power Prime Juice"
                    imgproduct={img04} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Ortho Prime With Noni Juice"
                    imgproduct={img05} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Gyno Prime Care Juice"
                    imgproduct={img06} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Detoxi Prime Juice"
                    imgproduct={img07} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="Dentsarthi Toothpaste"
                    imgproduct={img08} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="PUNCH TULSI DROP"
                    imgproduct={img09} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="NABHI OIL"
                    imgproduct={img10} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="ANTI ADDICTION DROP"
                    imgproduct={img11} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="HAIR OIL"
                    imgproduct={img12} />
        </div>
        <div className='sidebar-container'>
            <Props02 tilte1="AGRO SARTHI"
                    imgproduct={img13} />
        </div>            
    </div>

    <div className='sidebar-body'>
        <div  id='sidebar-body-id1'>
        <h1 id='sidebar-h1'>Product tags</h1>
        <hr className='sider-hr'/>
        </div>
        <h4 className='h4-side'>Vehicle 360 PLUS Tyre Sealant</h4>
        <h4 className='h4-side'>Mix Berry Prime Juice</h4>
        <h4 className='h4-side'>Sea Buckthron Juice</h4>
        <h4  className='h4-side'>Sea Buckthron Juice</h4>
        <h4 className='h4-side'>Power Prime Juice</h4>
        <h4 className='h4-side'>Ortho Prime With Noni Juice</h4>
        <h4 className='h4-side'>Gyno Prime Care Juice</h4>
        <h4 className='h4-side'>Detoxi Prime Juice</h4>
        <h4 className='h4-side'>Dentsarthi Toothpaste</h4>
        <h4 className='h4-side'>PUNCH TULSI DRO</h4>
        <h4 className='h4-side'>NABHI OIL</h4>
        <h4 className='h4-side'>ANTI ADDICTION DROP</h4>
        <h4 className='h4-side'>HAIR OIL</h4>
        <h4 className='h4-side'>AGRO SARTHI</h4>
       
     

    </div>

    </div>
  )
}

export default Sidebar
