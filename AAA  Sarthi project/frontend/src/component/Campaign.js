import React from 'react'
import './Campaign.css';
import GIF from '../component/assets/aaa-sarthi.gif';
function Campaign() {
  return (
 <div className="campaign-container">
    <div className="campaign-sub-container">
      <div className="campaign-text">
        <div className='div-1'>
      <h6 className='campaign-h6'>| Sarthi for sucess life, nothing else</h6>
      </div>
      <div className='div-2'>
      <h2  className='campaign-h2'> Campaign for Financial Freedom Sarthi </h2>
      </div>
      <div className='div-3'>
      <button className='campaign-btn'>learn more
      <i class="fa fa-arrow-circle-right" aria-hidden="true" id='arrow'></i>
      </button>
      </div>
      </div>
      <div className="campaign-gif">
        <img src={GIF} alt="Campaign GIF" />
      </div>
    </div>
</div> 




  );
};

export default Campaign
