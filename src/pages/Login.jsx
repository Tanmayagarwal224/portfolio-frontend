import { useState } from "react"
import './Login.css'
import { Navigate, useNavigate } from "react-router-dom"
import { useAuth } from "../store/auth"
export const Login=()=>{
    const[user,setUser]=useState(
        {
           email:"",
           password:"" 
        }
    )

    const navigate=useNavigate()
    const {storeTokenInLS}=useAuth();
    
    
    const handleInput =(e)=>{
        let name=e.target.name
      let value=e.target.value

      setUser({
        ...user,
        [name]:value
      })
    }

    const handleSubmit=async(e)=>{
        e.preventDefault()
        
    try{
    const response= await fetch(`http://localhost:5000/api/auth/login`,{
        method:"POST",
        headers:{
           "Content-Type":"application/json", 
        },
        body:JSON.stringify(user),


    })
    console.log("login form",response)
    if(response.ok){
        alert("Login Successful")
        const res_data=await response.json();//through this line we get the information from beckend at localstorage means browser for user aunthetication
        console.log('res from server',res_data)
        storeTokenInLS(res_data.token)
        
       // localStorage.setItem('token', res_data.token); // through  this line we get the token from beckend
        setUser({email:"", password:""})
        navigate('/')
    }
    else{
        alert("invalid credentials")
        console.log("invalid credentials")
    }
    }
    catch(error){
        console.log(error)
    }

    }
    return (
        <>
           <section>
                <main>
                    <div>
                        <div className="container grid grid-two-cols">
                        <div>
                            <img 
                                src="/images/loginimg.png" 
                                alt="fill the login form" 
                                width="500" 
                                height="500" 
                            />
                        </div>
                          
                          {/*lets takle registration form */}
                            <div className="registration-form">
                                <h1 className="main heading mb-3">Login Form</h1>
                             <br />

                              <form onSubmit={handleSubmit}>
                               

                                     <div>
                                    <label htmlFor="email">email</label>
                                    <input 
                                    type="email" 
                                    name="email" 
                                    placeholder="email" 
                                    id="email" 
                                    required
                                    autoComplete="off"
                                    value={user.email}
                                    onChange={handleInput}
                                    />
                                </div>

                                

                                <div>
                                    <label htmlFor="password">password</label>
                                    <input 
                                    type="password" 
                                    name="password" 
                                    placeholder="password" 
                                    id="password" 
                                    required
                                    autoComplete="off"
                                    value={user.password}
                                    onChange={handleInput}
                                    />
                                </div>
                                   <br />
                                   <button type="submit" className="btn btn-submit">Register Now</button>
                              </form>

                            </div>
                             
                          </div>   
                    </div>
                </main>
            </section>
        </>
    )
}

/*

practice= for connecting frontend to beckend

import {useNavigate} from "react-router-dom";
const Navigate=useNavigate();
const handleSubmit=async (e)=>{
    e.preventDefault();

    try{
      const respone=await fetch(`http://localhost:5000/auth/api/login`,{
       method:POST,
       headers:{
        "Content-Type":"application/json",
       },
       body:JSON.stringify(user)
      });
         
       console.log("login form",response)
       if(response.oK){
         alert('Login successful)
         setUser({email:"",password:""})
         navigate('/')
       }
           else{
             alert('icdd);
              console.log
           }
    }
    }
*/