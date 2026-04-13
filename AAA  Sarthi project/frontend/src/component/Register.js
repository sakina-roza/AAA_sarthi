import React from 'react'
import './Register.css';
function Register() {
  return (
    <div className='body-reg'>
    <div className='container-reg'>
    <div className='heading-reg'>
        <i class="fas fa-user-plus auth-icon" id='person'></i>
        <h3 className='h3-reg'>New Registration</h3>
    </div>
    <div className='main-reg'>
        <div className='lft'>
        <h5 className='h5-reg'>Structure Detail</h5>
        <hr/>
        </div>
        <div className='ryt'></div>
    </div>
    </div>
    </div>
  )
}

export default Register;
