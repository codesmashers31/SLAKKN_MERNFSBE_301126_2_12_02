import { useEffect, useState } from "react";

const FetchDatas = () => {

console.log('Components Runing');

const [count,setCount] = useState(10)

const [theme,setTheme] = useState(false)

const handleQuality = 10

const datas =()=>{


    setCount(count * handleQuality)


}

const handleclick = ()=>{
    setTheme(!theme)
}




    // useEffect(()=>{},[]) - Mounting

    // useEffect(()=>{
    //     console.log('Effect Running');
    //     datas()
        
    // },[])

    // Update

    // useEffect(()=>{
    //     console.log('Effect Running');
    //     datas()
        
    // },[theme])

    //  useEffect(()=>{
    //     console.log('Effect Running');
    //     datas()

        
    // },[])

     


  return (
    <>
      App useEffect {count}
      <button onClick={handleclick}>Theme Change</button>
    </>
  );
};

export default FetchDatas;