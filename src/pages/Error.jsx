import { NavLink } from "react-router-dom"
import "./Error.css"
export const Error=()=>{
    return(
        <>
          <section id="error-page">
            <div className="content">
                <h2 className="header">404</h2>
                <h4>Sorry! Page not found</h4>
                <p>
                    Oops!It seems like the page you're trying to access doesn't exist.
                    If you believe there an issue,feel free to report it,we will look
                    into it.
                </p>
                  <div className="btns">
                    <NavLink to='/'>return home</NavLink>  {/*at here we choose Navlink because we do not want to do refresh the page */}
                    <NavLink to='/contact'>report problem</NavLink>
                  </div>
            </div>
          </section>
        </>
    )
   
}