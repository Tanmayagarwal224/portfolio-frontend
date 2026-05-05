import "./Skills.css";

const skillsData = [
    {
        name: "C",
        image: "./images/c.png", // Replace with actual image path
        description: "A powerful general-purpose programming language."
    },
    {
        name: "C++",
        image: "./images/c++.png",
        description: "An extension of C with object-oriented programming."
    },
    {
        name: "Python",
        image: "./images/python.png",
        description: "A versatile language used in web development, AI, and more."
    },
    {
        name: "DSA",
        image: "./images/DSA.png",
        description: "Data structures and algorithms (DSA) are used to store, organize, and manipulate data to solve problems"
    },
    {
        name: "HTML",
        image: "./images/HTML.png",
        description: "HTML (Hypertext Markup Language) is used to create and structure web pages. "
    },
    {
        name: "CSS",
        image: "./images/CSS.png",
        description: "CSS is used to define styles for your web pages"
    },
    {
        name: "Bootstrap",
        image: "./images/Bootstrap.png",
        description: "Bootstrap is a free, open-source framework that helps web developers build responsive websites and apps."
    },

    {
        name: "JavaScript",
        image: "./images/js.png",
        description: "JavaScript is a scripting language used to create interactive and dynamic web pages."
    },
    {
        name: "React",
        image: "./images/React.png",
        description: "React is a JavaScript library used to create user interfaces (UIs) for websites, mobile apps, and desktop apps."
    },

    {
        name: "Express.js",
        image: "./images/Express.png",
        description: "Express.js, or simply Express, is a back end web application framework for building RESTful APIs with Node.js"
    },
    {
        name: "Node.js",
        image: "./images/Node.png",
        description: "Node.js is an open source server environment. Node.js allows you to run JavaScript on the server. Start learning Node.js now."
    },
    {
        name: "MongoDB",
        image: "./images/MongoDB.png",
        description: "MongoDB is a document-oriented database used to store and process large amounts of data. It's commonly used to build web and mobile applications. "
    },
    


];

export const Skills = () => {
    return (
        <div className="skills-container">
            <h2>My Skills</h2>
            <div className="skills-grid">
                {skillsData.map((skill, index) => (
                    <div className="skill-card" key={index}>
                        <img src={skill.image} alt={skill.name} className="skill-image" />
                        <h3>{skill.name}</h3>
                        <p>{skill.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};


/*  practice code
const {Schema,model}=require('mongoose')

const serviceSchema=new Schema({
  
   service:{
      type:string,
      required:true
   },

   description:{
     type:string,
     required:true,
   },

   price:{
     type:string,
     required:true,
   }

   provider:{
      type:string,
      required:true,
   }

})

const Service=new model('Service',serviceSchema)  // at here service is the model or colection and serviceSchema its schema that which contents we take during construct and schema
module.exports=Service

now we see the router part
//first we create a router file i=for service page whih is service-router in router folder 
const serviceController=require('../controller/service-controller)
const express=require('express')
const router=express.Router();
router.route('/service').get(serviceController);
module.exports=router


//code of controller file
const Service=require("../models/service-model")
const services=async(req,res){
   try{
     const response=await Service.find();    //service.find is a monggose method that fetches all documents from the services collection
     res.status(200).json({msg:response})
   }
   catch(error){
     console.log(error)
   }
}
module.exports=services


//code of server.js file
const app=express();
const serviceRoute=require(../router/service-router)

app.use("/api/data",serviceRoute)

//frontend part 
import {useAuth} from "../store/auth"

const {services}=useAuth();
export const services=()=>{
    return (
    
    <>
      <section> 
        <div>
           <h1>Services</h1>   
        </div>
         
    <div>
      {
          services.map((curElement,index)=>{

            const{price,description,provider,service}=curElem;
             return(<>
            <div key={index}>
                <img src="/images/design.png" alt="our servicies info" width="500" height="500"/> 
    </div>

        <div classname="card-details">
           <div classname="grid grid-two-cols">
             <p>{provider}</>
             <p>{price}  </>
             </div>

             <h2>{service} </>
             <p>{description} </>
        </div>
            })
      }
              </section>
    </>
    )
    }



// code of services page through get data in frontend 

//write this code in auth.jsx file

const [services,setServices]=useState("")
const getServices=async ()=>{
      try{
        const response=await fetch("http://localhost:5000/api/data/services",{method:"GET"})
    
        if(response.ok){
          const data=await response.json();
          console.log(data.msg)
          setServices(data.msg)
        }


      }
      catch(error){
        console.log(error);
      }
    }    

useEffect(()=>{
    getServices();
    },[])
  return(
     <AuthContext.Provider value={{services}}>
        
     </AuthContext.Provider>
  )

  
*/