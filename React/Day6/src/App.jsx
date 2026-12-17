import { useState } from "react";

const App = () => {

  const [count,setCount] = useState(0)
  const [datas,setDatas] = useState(0)
  const [titel,setTitle] = useState("React") 
  const [isActive,setIsActive] = useState(false)
  const [show,setShow] = useState(true)


 const handleClick = ()=>{

     setCount((prev)=>prev+10)
     setTitle((p)=>p=="React"?"Node":p)
     setIsActive((p)=>!p)

     setDatas((p)=>p+1)
     setDatas((p)=>p+1)
     setDatas((p)=>p+1)
     

 }

 

 const handleHide = () => {

setShow((p)=>!p)
   
 };


  return (
    <>
     
      <p>State: {count}</p>
      <p>{titel}</p>
      <p>Datas : {datas}</p>
      <p className={isActive?"text-red-500":"text-blue-600"}>New Datas</p>
      <button className="bg-amber-300 p-1 w-30 rounded " onClick={handleClick}>Change</button>
      
      <button onClick={handleHide}>{show?"Hide":"Show"}</button>

   
{show&&<div>
     <h1>This is process</h1>
      </div>}
      
    
    </>
  );
};

export default App;









