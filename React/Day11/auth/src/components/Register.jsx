import { useState } from "react";

import { useNavigate } from "react-router-dom";
import Login from "./Login";

const Register = () => {

const navigate = useNavigate()

const [userdatas,setUserDatas] = useState({username:"",useremail:"", userpassword:""})

const [datas,setDatas] = useState([])



 const handelChange = (e) => {
    
    const copy = {...userdatas,[e.target.name]:e.target.value}
    setUserDatas(copy)
   
 };

 const handleSubmit = (e) => {

    e.preventDefault()

    const getLocal = JSON.parse(localStorage.getItem("newdb")) || []

    const obj = {id:Date.now(),name:userdatas.username,email:userdatas.useremail,password:userdatas.userpassword}

    getLocal.push(obj)
 
    localStorage.setItem("newdb",JSON.stringify(getLocal))

    alert("Successfully Register")

    setUserDatas({username:"",useremail:"", userpassword:""})

    

    navigate("/login")
    
   
 };


  return (
    <>
      <form onSubmit={handleSubmit}>
        <input type="text" name="username" onChange={handelChange} value={userdatas.username} placeholder="Enter the User Name" />

        <input type="text" name="useremail" onChange={handelChange} value={userdatas.useremail} placeholder="Enter the User Email" />

        <input type="text" name="userpassword" onChange={handelChange} value={userdatas.userpassword} placeholder="Enter the User Pasword" />

        <input type="submit" value={"Register"} />
      </form>



      <div>

       
      </div>
    </>
  );
};

export default Register;