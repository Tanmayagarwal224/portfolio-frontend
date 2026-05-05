import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../store/auth";
import './Register.css'


export const Register = () => {
    const [user,setUser]=useState({
        username:"",   //this property we can pass individually in 4 different useState by skip object 
        email:"",
        phone:"",
        password:""
    })

    
    const navigate=useNavigate()
    const {storeTokenInLS}=useAuth()  // at there we used {} because in the context api in provider function we dont used the default 

    //handle input value

const handleInput=(e)=>{
  console.log(e)
  let name=e.target.name 
  let value=e.target.value
  setUser({
    ...user,  // spread operator through it we can take the value which is already are in input
    [name]:value  //in the bracket we used the dynamic value because in the names we have username ,email,phone... so we have different value so it is a dynamic value
  })
}
//handling the form submission
const handleSubmit= async(e)=>{
    e.preventDefault()//preventDefault prevent the page from the refresh
    console.log(user);
    try{
    const response= await fetch(`http://localhost:5000/api/auth/register`,{ // this fetch return the promise so we make handleSUbmit function as async 
        method: "POST",
        headers:{
            "Content-Type": "application/json",
        },

        body:JSON.stringify(user),// at here we used stringify method for converting the data from object form to into the json format
    })
    if(response.ok){ // meaning status is true 
        const res_data=await response.json() // through this line we get the data from beckend to frontend in json format ,at the beckend we pass 3 key (msg,token,user_id ) so we get at here all 3 keys
        
        //through this line after the respone is come now from auth-controller file because at there we pass the token and now at here we get the information for the user authentication from beckend so we used response.json
        //becuase beckend data is in the json format and we get those information which we stored in the beckend that is (message,token,and userid) through this we do user aunthetication that really user is exist or not
        console.log('res from server',res_data)
        storeTokenInLS(res_data.token) // function calling using context api
        //localStorage.setItem('token', res_data.token);  // this method is not good because we used this method in all the pages for generate token so 
        //using this localstorage.setItem is not convinent so we used  Context API instead of localSTorage.Item ,at there we make a function for storing a token and pass it at everywhere
        setUser({username:" ",   //this property we can pass individually in 4 different useState by skip object 
            email:"",
            phone:"",
            password:" "})

            navigate("/login")
    }
    console.log(response)
}
  catch(error){
    console.log("register",error)
  }
}
// we add the image in public folder because access of image is very easy because there is no requirement of import to this folder
    return (
        <>
            <section>
                <main>
                    <div>
                        <div className="container grid grid-two-cols">
                        <div>
                            <img 
                                src="/images/regimage.png" 
                                alt="Someone is trying to do registration" 
                                width="500" 
                                height="500" 
                            />
                        </div>
                          
                          {/*lets takle registration form */}
                            <div className="registration-form">
                                <h1 className="main heading mb-3">registration form</h1>
                             <br />

                              <form onSubmit={handleSubmit}>
                                <div>
                                    <label htmlFor="username">username</label>
                                    <input 
                                    type="text" 
                                    name="username" 
                                    placeholder="username" 
                                    id="username" 
                                    required
                                    autoComplete="off"
                                    value={user.username}
                                    onChange={handleInput}

                                    
                                    />
                                </div>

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
                                    <label htmlFor="phone">phone</label>
                                    <input 
                                    type="number" 
                                    name="phone" 
                                    placeholder="phone" 
                                    id="phone" 
                                    required
                                    autoComplete="off"
                                    value={user.phone}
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
    );
};

/*
practice ===> connecting frontend with beckend and databases

// we write the connecting code of frontend to beckend in handleSubmit function because when we click on submit button then handleSubmit function will run and the data is submit so we write the connecting code at here
const {useNavigate} from react-router-dom

const Navigate=useNavigate();
const handleSubmit= async (e)=>{
    e.preventDefault();
    console.log(user);
 
    //this is the connecting code

//first we get the url from  the beckend that where we connect the frontend
// for connecting the frontend to beckend we need one middleware which is cors 
// after connecting the frontend to beckend if the error of cors policy is come then it the frontend is connected to beckend but due to not install the cors middleware this error is come.
// we use cors poicy becsue just for make sure that your beckend is run on 5000 port and your frontend is run on 5173 so we make sure that both frontend and beckend is run on same port so we use the cors policy middleware
// cors poicy make by all the browser for blcoking unwanted url
// this cors policy error is not come in producting because the both fronend and beckend is run on the same vps
// when we dont use the cors the the frontend url is blcoked by cors policy so we used it and give indication to server that if the request is come from these port then please allowed to it
//Make sure that you are in the server folder to install Cors

// we used this cors in server.js file at just above the all the URL
try{
const response=await fetch(`http://localhost:5000/auth/api/register`,{
 method:"POST",
 headers:{
  Content-Type:"application/json"
 },
 body:JSON.stringify(user)
})

if(response.ok){
 const res_data=await respone.json();  // through this line we get the data from beckend in the json format
 console.log(res_data)   
 storeTokenInLs(res_data.token) // this is a function through which we store data in local storage and pass the argument that what we store

 setUser({username:"",email:"",phone:"",password:""})
 navigate('/login')
}

console.log(resone)
}
catch(error){
  console.log("register",error)
}
    }


// code of server.js file

//first we install cors 
const cors=require('cors')
const corsOption={
 origin:"http://localhost:5173",
 methods:"GET,PUT,DELETE,POST,HEAD,PATCH"
 credentials:true,
}

app.use(cors(corsoption))
*/