import React from 'react'
import Props01 from './Props01'
import './Card02.css';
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

function Card02() {
    return (
    <div className='card02-body'>
        <div className='card02-container'>
        <Props01 productimg={img01}
                title= "Vehicle 360 PLUS Tyre Sealant"
                MRP = "MRP: ₹ 1271.00"
                DP = "DP: ₹999.00"
                SBV = "SBV: 70.00" />
        </div>
        <div className='card02-container'>
        <Props01 productimg={img02}
                title= "Mix Berry Prime Juice"
                MRP = "MRP: ₹ 2190.00"
                DP = "DP: ₹1710.00"
                SBV = "SBV: 140.00" />  
        </div> 
        <div className='card02-container'> 
        <Props01 productimg={img03}
                title= "Sea Buckthron Juice"
                MRP = "MRP: ₹ 2390.00"
                DP = "DP: ₹1890.00"
                SBV = "SBV: 140.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img04}
                title= "Power Prime Juice"
                MRP = "MRP: ₹ 2475.00"
                DP = "DP: ₹1960.00"
                SBV = "SBV: 150.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img05}
                title= "Ortho Prime with Noni Juice"
                MRP = "MRP: ₹ 1340.00"
                DP = "DP: ₹1110.00"
                SBV = "SBV: 80.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img06}
                title= "Gyno Prime Care Juice"
                MRP = "MRP: ₹ 1280.00"
                DP = "DP: ₹1090.00"
                SBV = "SBV: 80.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img07}
                title= "Detoxi Prime Juice"
                MRP = "MRP: ₹ 1699.00"
                DP = "DP: ₹1408.00"
                SBV = "SBV: 100.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img08}
                title= "Dentsarthi Toothpaste"
                MRP = "MRP: ₹ 240.00"
                DP = "DP: ₹189.00"
                SBV = "SBV: 10" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img09}
                title= "PUNCH TULSI DROP"
                MRP = "MRP: ₹ 390.00"
                DP = "DP: ₹300.00"
                SBV = "SBV: 20.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img10}
                title= "NABHI OIL"
                MRP = "MRP: ₹ 530.00"
                DP = "DP: ₹406.00"
                SBV = "SBV: 25.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img11}
                title= "ANTI ADDICTION DROP"
                MRP = "MRP: ₹ 590.00"
                DP = "DP: ₹415.00"
                SBV = "SBV: 20.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img12}
                title= "HAIR OIL"
                MRP = "MRP: ₹ 550.00"
                DP = "DP: ₹440.00"
                SBV = "SBV: 20.00" />  
        </div>
        <div className='card02-container'>
        <Props01 productimg={img13}
                title= "AGRO SARTHI"
                MRP = "MRP: ₹ 1099.00"
                DP = "DP: ₹750.00"
                SBV = "SBV: 50.00" />  
        </div>            
    </div>
    )
}

export default Card02
