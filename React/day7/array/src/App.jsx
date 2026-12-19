// import { useState } from "react";

import { useState } from "react";

// const App = () => {

//  const [arr,setArr] = useState([1,2,3,4,56,7,8])

//  const [total,setTotal] = useState(0)
 
 

// const handleClick = () => {

//   // const copy = [...arr,1,2,34]

 

//   // setArr(copy)

//   // setArr((p)=>[...p,1,2,3,45])

//   // const copy = [...arr]

//   // const updateDatas = copy.map((e,i)=>i==0?"react":e)
  
//   // setArr(updateDatas)


//   setArr((p)=>[...p].map((e,i)=>i==2?"react":e))


//   const copy = [...arr]

//   const delectelement = copy.filter((e,i)=>i!==4)

//   setArr(delectelement)



  
// };


// const handletotal = () => {

//   const copy = [...arr]


//   const datas = copy.length

//   setTotal(datas)
  
// };
//   return (
//     <>
//           <div>
//             {arr.map((e,i)=>(
//               <div key={i}>
//                 <p>{e}</p>
//               </div>
//             ))}
//           </div>
//           <div>
//             <button onClick={handleClick}>Change The array</button>
//             <button onClick={handletotal}>Total</button>
//           </div>

//           <h1>{total}</h1>
//     </>
//   );
// };

// export default App;




// const App = () => {
 
//   const [obj,setObj] = useState({name:"React",age:20,price:3000})


//   const adding = () => {

//     const copy = {...obj,subject:"Node"}

//     // setObj(copy)

//     setObj((p)=>({...p,subject:"Node"}))

    
//   };

//   const update = () => {


//     const copy = {...obj,name:"Js"}

//     // setObj(copy)

//     setObj((p)=>({...p,name:"Js"}))

    
    
//   };

//   const deleteData = () => {


  


//     setObj((p)=>{
//       const {age,...e} = p 
//       return e
//     })
    

//   };


//   return (
//     <>
//       <button onClick={adding}>Adding</button>
//       <button onClick={update}>Update</button>
//       <button onClick={deleteData}>Delete</button>

//       <div>
//         <h2>{obj.name}</h2>
//         <p>{obj.age}</p>
//         <p>{obj.price}</p>
//         <p>{obj.subject}</p>
//       </div>
//     </>
//   );
// };

// export default App;


const App = () => {
 
  const [arrobj,setArrObj] = useState([{name:"react",age:20,subjcet:"Node"},{name:"React New",age:70,subjcet:"Java"},{name:"React New 1",age:22,subjcet:"Node 2" },{name:"react one",age:22,subjcet:"HTML"}])


  const handleClick = () => {

  //   const copy = [...arrobj,{name:"JS",age:12,subjcet:"CSS" }]

  // setArrObj(copy)

  setArrObj((p)=>[...p,{name:"JS",age:12,subjcet:"CSS" }])
    
  };

  const handleUpdate = (userid) => {

      const copy = [...arrobj]

      
      const updatedata = copy.map((e,i)=>i==userid?{...e,name:"React updated"}:e)

      setArrObj(updatedata)

    
  };


  const handleDelete = (userid)=>{

    setArrObj((p)=>[...p].filter((e,i)=>i!==userid))

  }

  return (
    <>
      
      <button onClick={handleClick}>Adding</button>
      

      <div>
        {arrobj.map((e,i)=>(
          <div key={i}>
            <h2>{e.name}</h2>
            <p>{e.age}</p>
            <p>{e.subjcet}</p>
            <button onClick={()=>handleUpdate(i)}>Update</button>
            <button onClick={()=>handleDelete(i)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;