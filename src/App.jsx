import {BrowserRouter,Route,Routes} from "react-router-dom"
//BrowserRouter stored the addreess or access of Route in the address bar of browser
import {Home} from './pages/Home'
import { About } from "./pages/About"
import { Contact } from "./pages/Contact"

import { Login } from "./pages/Login"
import { Register } from "./pages/Register"
import { Navbar } from "./components/Navbar"
import { Error } from "./pages/Error"
import { Footer } from "./components/Footer"
import { Logout } from "./pages/Logout"
import { Skills } from "./pages/Skills"
import Resume from "./pages/Resume"
import  Projects  from "./pages/Projects";


const App=()=>{
  return(
    <>
      <BrowserRouter>
       <Navbar/>
        <Routes>
           <Route path="/" element={<Home/>}/>
           <Route path="/about" element={<About/>}/>
           <Route path="/skills" element={<Skills/>} />
           <Route path="/register" element={<Register/>}/>
           <Route path="/resume" element={<Resume/>} />
           <Route path="/project" element={<Projects/>}/>
           <Route path="/contact" element={<Contact/>}/>
           {/*<Route path="/login" element={<Login/>}/>*/}
           {/*<Route path="/logout" element={<Logout/>}/>*/}
           {/*<Route path="*" element={<Error/>} />{/* (*) is a wildcard it means it used when  we select select any other page except which are mentioned in the route */}
        </Routes>
        <Footer/>
      </BrowserRouter>
    </>
  )
}
export default App