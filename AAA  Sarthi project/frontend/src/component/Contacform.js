import React from 'react'
import './Contacform.css'
function Contacform() {
  return (
    <div className='contactus-body'>
      <div  className='contactus-container'>
        <div className='contactus-div1'>
           <div className='contactus-grp'>
           <input type="text" className="txt-contactus" id='dropdown-2' placeholder="Enter full name" required="required" data-error="Name is required."/>
           <i class="fas fa-user" id='fas-contactus'></i>
           </div>

           <div className='contactus-grp'>
           <input type="email" className="txt-contactus"  name="email" placeholder="Enter your email" required="required" data-error="Email is required."/>
           <i class="fas fa-envelope" id='fas-contactus'></i>
           </div>

           <div className='contactus-grp'>
           <input type="text" className="txt-contactus" id='dropdown-2' name="phone" placeholder="Phone Number" required="required" data-error="Phone is required."/>
           <i class="fas fa-phone" id='fas-contactus'></i>
           </div>

           <div className='contactus-grp'>
           <select name="subject" class="form-select custom-select" id='dropdown-1' >
                                                    <option selected="" disabled="" className='txt-56'>Select Subject</option>
                                                    <option>Delivery &amp; Orders</option>
                                                    <option>Diet &amp; Exercise</option>
                                                    <option>Marketing &amp; Press</option>
                                                    <option>Share Your Success</option>
                                                    <option>Wholesale And Returns</option>
                                                </select>
                                                <i class="fas fa-arrow-down" id='fas-contactus'></i>
           </div>
        </div>

        <div className='contactus-div2'>
        <textarea placeholder='Enter messages' id='select-cus'/>
        </div>
        <div className='contactus-div3'>
        <button className='btn-con1'>Submit Your Quote</button>
        </div>
      </div>
    </div>
  )
}

export default Contacform;
