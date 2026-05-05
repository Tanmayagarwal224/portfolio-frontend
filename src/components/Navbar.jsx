import { NavLink} from "react-router-dom"
import './Navbar.css'
import { useAuth } from "../store/auth"
export const Navbar=()=>{
  const {isLoggedIn}=useAuth();
    return(
        <>
          <header>
            <div className="container">
                <div className="logo-brand">
                    <a href="/">Tanmay Portfolio</a>
                </div>

            </div>
              
              <nav>
                <ul>
                    <li> <NavLink to="/">Home</NavLink></li>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/skills">Skills</NavLink></li>
                    <li><NavLink to="/resume">Resume</NavLink></li>
                    <li><NavLink to="/project">Projects</NavLink></li>
                    <li><NavLink to="/contact">Contact</NavLink></li>

                   {/*} {isLoggedIn ?( <li><NavLink to="/logout">Logout</NavLink></li>
                   ) :(<>
                     <li><NavLink to="/register">Register</NavLink></li>
                     <li><NavLink to="/login">Login</NavLink></li>
                    </>)} */}
                    
                    
                    
                </ul>
              </nav>

          </header>
        </>
    )
}