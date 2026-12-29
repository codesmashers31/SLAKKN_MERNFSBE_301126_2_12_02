import { useEffect, useState } from "react";

const Timer = () => {
  
  const[count,setCount] = useState(0)
  
  const [isrunning,setIsRunning] = useState(false)


  useEffect(()=>{

    if(isrunning) return
    
    const timer = setInterval(()=>{
        setCount((p)=>p+1)
    },1000)


    return ()=>clearInterval(timer)

  },[isrunning])


  const handleClick = () => {

    setIsRunning(!isrunning)
    
  };

  const handleReset = () => {

    setCount(0)
    setIsRunning(false)
    
  };


  return (
    <>
      <h1>{count} Seconds</h1>
      <button onClick={handleClick}>Stop Count</button>
      <button onClick={handleReset}>ReSet</button>
    </>
  );
};

export default Timer;