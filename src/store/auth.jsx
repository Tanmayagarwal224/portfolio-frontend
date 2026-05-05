import { createContext, useContext, useState ,useEffect} from "react";   // if we write React.createCOntext() then no need of this line
export const AuthContext=createContext();  // at here we create a context

export const AuthProvider=({children})=>{ //provider
    const[token,setToken]=useState(localStorage.getItem("token"))
    const [user,setUser]=useState('')
    const storeTokenInLS=(serverToken)=>{
       return localStorage.setItem('token',serverToken)
   };
   let isLoggedIn= !!token; //!! its mean if the value of token is nothing so it became false or if the value of token is exist then the value of it became true
   console.log("isLoggedIN",isLoggedIn)
   //tackling the logout functionality

    const LogoutUser=()=>{
        setToken("")
        return localStorage.removeItem('token')
    }

    //JWT AUTHENTICATION=  to get the currently loggedIN user data
    const userAuthentication=async()=>{
      try{
         const response=await fetch("http://localhost:5000/api/auth/user",{
          method:"GET",
          headers:{
            Authorization:`Bearer ${token}`,
          },

         })

          if(response.ok){
            const data=await response.json()
            console.log("user data",data.userData);
            setUser(data.userData)
          }
      }
      catch(error){
        console.log("Error fetching user data")
      }
    }

    

    useEffect(()=>{
       
       userAuthentication()
    },[])
   return (
   <AuthContext.Provider value={{isLoggedIn,storeTokenInLS,LogoutUser,user}}>
        {children}
   </AuthContext.Provider>
);
};

export const useAuth=()=>{   //custom hook
    const authContextValue=useContext(AuthContext)// useCOntext is a custom hook
    if(!authContextValue){
        throw new Error("useAuth used outside of the provider")
    }
   return authContextValue;
}

// practice code  of conetxt api
/*
import {createContext,useContext,useState} from "react"
export const AuthCOntext=createContext();



export const AuthProvider=({children})   //fat arrow function not a callback function because at there we dont passed any function inside other function so it is not a callback function
   const [token,setToken]=useState(localStorage.getItem("token"))    
 
   const storetokenInLs=(serverToken)=>{  // this function get the value from where we used it 
        return localStorage.setItem("token",serverToken)
    }

    const LogoutUser=()=>{
         setToken(""); // at there we do null the value of token if the user get logout
             return localStoreage.removeItem("token")
         };

return <AuthContext.Provider value={{storetokenInLs,LogoutUser}}>

   </AuthContext.Provider/>


export const useAuth=()=>{  //custom hook
 const authCotextValue=useContext(AuthContext)
  if(!authContextValue){
    throw new Error("useAuth is outside of the provider ")
  }



    }
// ----------code of the individual file where we used this code
//register.jsx file code
 import { useAuth } from "../store/auth";

 const {storeTokenInLs}=useAuth();
   if(response.ok){
      const res_data=aeait response.json()
      console.log(res_data)
      storedTokenInLs(res_data.token)
   }
  
*/

/* --------code of main.jsx file-----------
<AuthProvider>
 <React.StrictMode>
   <App/>

 </React.StrictMode>
</AuthContext>
*/

// differnce between the fat arrow function and callback function function
// Arrow function is used in map,filter,quick methods
//while callback function is used in setTimeOut,event handlers ,APi

/*fat arrrow function is a way of defining the function
example:- const greet=()=>{
  console.log("hello")  

  this is just a function which is defined using the arrow function
*/

/*
callback function ==========It can be any function passed into another function
  setTimeOut(()=>{
    console.log("ndjbdjdnf")
    },2000)


   function SHowMessage(){
    console.log(enfjef)
   }
    setTimeout(ShowMessage,1000)

  //code of validate middleware file
  const 
*/

