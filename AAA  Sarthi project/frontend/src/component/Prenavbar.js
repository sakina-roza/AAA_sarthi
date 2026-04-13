import "./Prenavbar.css";
import { Link } from "react-router-dom";
function Prenavbar()
{
    return (
        <div className="main"> 
        <nav className="prenav">
        <ul className="preul">
            
            
            <li className="preli"><Link to="/franchise">Franchise login</Link></li>
            
            <li className="preli"><Link to="/register">Registeration</Link></li>

            <li className="preli"><Link to="/login"> Login</Link></li>
        </ul>
    </nav>
        
        </div>
    )
}

export default Prenavbar;