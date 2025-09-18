import { useEffect, useState } from "react";
import LoginDB from "../../UserLoginDB/LoginDB";
import { useNavigate } from "react-router-dom";



function LoginFunc(){

const navigate=useNavigate()


const [credentialData,setcredentialData]=useState({
    email:"",
    password:"",
});


useEffect(()=>{

    let storedmail=localStorage.getItem("login-user")
    if(storedmail){
        navigate("/Products")
    }

},[])
 

const handleLogin=()=>{
    let DB=LoginDB();

    if(credentialData.email===DB.email && credentialData.password===DB.password){
        localStorage.setItem("login-user",credentialData.email)
        alert("login Successfully ")
        navigate("/Products")

    }
    else{
        alert("Invalid email or password")
    }

};

 




    return(
        <div>
            <h1>Welcome to login Page</h1>
            <input type="text" placeholder="Enter email" value={credentialData.email} onChange={(event)=>setcredentialData({...credentialData,email:event.target.value})}/>
            <br/>
            <input type="text" placeholder="Password" value={credentialData.password} onChange={(event)=>setcredentialData({...credentialData,password:event.target.value})}/>
            <br/>
            <button onClick={handleLogin}>Login</button>
            
        </div>
    );

}

export default LoginFunc