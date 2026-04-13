import { Link } from 'react-router-dom';
import './Login.css';

function Login( ) {
  return (
    <div className="login-form-container">
      <form className="login-form" >
      <span className='icon'>
        <i class="fa-solid fa-unlock"></i>
        <h2 id='lg-1'>Login</h2>
      </span>
        <div className="form-group">
          {/* <label htmlFor="username">Username:</label> */}
          <input
          placeholder="User ID"
            type="text"
            id="username"
            // value={username}
           
          />
        </div>
        <div className="form-group">
          {/* <label htmlFor="password">Password:</label> */}
          <input
          placeholder="Password"
            type="password"
            id="password"
            // value={password}
          />

      


          <button type="submit"> Submit </button>
          <div className='reset'>
          <p className='p-l'> Forget your password ? <Link to='/login'className='link-l'> Reset</Link> </p>
          <p className='p-l'> Don't have an Account ? <Link to="/register" className='link-l'> Signup</Link> </p>
          </div>
        </div>
        
        </form>
        </div>

  )
}

export default Login
