import { useEffect, useState } from "react";

const TimerProcess = () => {
 
    const [timerCount,setTimerCount] = useState(0)


    const timer = ()=>{
        return setInterval(()=>{
            setTimerCount((p)=>p+1)
        },1000)
    }


//    useEffect(()=>{
//      timer()

//      return ()=>{
//         clearInterval(timer)
//      }
//    },[])

  return (
    <>
      <p>{timerCount}</p>
      <button onClick={timer}>Timer ON</button>
    </>
  );
};

export default TimerProcess;