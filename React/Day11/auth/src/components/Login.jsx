import { useState } from "react";

import {  useNavigate } from "react-router-dom";

const Login = () => {

const navigate = useNavigate()



const [userdatas,setUserDatas] = useState({useremail:"", userpassword:""})



 const handelChange = (e) => {
    
    const copy = {...userdatas,[e.target.name]:e.target.value}

    setUserDatas(copy)
   
 };


 


 
 

 const handleSubmit = (e) => {

    e.preventDefault()

    
  const getDatas = JSON.parse(localStorage.getItem("newdb"))
    
    
   
   const finding = getDatas.find((e,i)=>e.email==userdatas.useremail && e.password == userdatas.userpassword)

   if(!finding){

      alert("Login Invalid Please Provide the COrrect Datas")
      return

   }

   
//    console.log(finding);
   
   localStorage.setItem("isActive",JSON.stringify(finding))
    

    setUserDatas({username:"",useremail:"", userpassword:""})

    navigate("/dashboard")
    
   
 };


  return (
    <>
      <form onSubmit={handleSubmit}>
        

        <input type="text" name="useremail" onChange={handelChange} value={userdatas.useremail} placeholder="Enter the User Email" />

        <input type="text" name="userpassword" onChange={handelChange} value={userdatas.userpassword} placeholder="Enter the User Pasword" />

        <input type="submit" value={"Login"} />
      </form>
    </>
  );
};

export default Login;