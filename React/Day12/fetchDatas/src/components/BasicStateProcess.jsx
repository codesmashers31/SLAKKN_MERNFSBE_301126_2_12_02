import { useEffect, useState } from "react";

const BasicStateProcess = () => {

    console.log('Running Rendering');
    
  
    const [count,setCount] = useState(0)

 const handleClick = () => {

    setCount(count+1)
   
 };

 useEffect(()=>{
    console.log('Running');
    
    handleClick()
 },[])


  return (
    <>
      <h1>{count}</h1>
      {/* <button onClick={handleClick}>Click to Count</button> */}
    </>
  );
};

export default BasicStateProcess;