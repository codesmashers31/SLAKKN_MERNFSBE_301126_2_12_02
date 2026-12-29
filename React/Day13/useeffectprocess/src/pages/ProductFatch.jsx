import { useEffect, useState } from "react";

const ProductFatch = () => {

    const [usersDatas,setUsersDatas] = useState([])


  const fetchDatas = async()=>{

    try {
        const getTheDatas = await fetch("https://dummyjson.com/users")
       
        const change = await getTheDatas.json()


        console.log(change.users);
        
        setUsersDatas(change.users)


    } catch (error) {
        
    }

  }


 useEffect(()=>{
     fetchDatas()
 },[])


  return (
    <>
      {usersDatas.length==0?<p>No Datas</p>:usersDatas.map((e)=>(
        <div key={e.id}>
            <h2>{e.firstName}</h2>
        </div>
      ))}
    </>
  );
};

export default ProductFatch;