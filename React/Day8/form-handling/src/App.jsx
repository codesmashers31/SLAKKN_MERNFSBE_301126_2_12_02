import { useState } from "react";

const App = () => {

  const [mydata,setMyData] = useState("")
  const [store,setStore] = useState([])
  const [editID,setEditID] = useState(null)

  const handleChange = (e) => {

     setMyData(e.target.value)
    
  };

  const handleClick = () => {

    // const copy = [...store,mydata]

    // setStore(copy)

    setStore((p)=>[...p,mydata])

    setMyData("")

    
    
  };


  const handleEdit = (datas,items) => {



    setMyData(datas)
    setEditID(items)

     

  };

  const handleUpdate = () => {

    setStore((p)=>[...p].map((e,i)=>i==editID?mydata:e))

    setMyData("")
    setEditID(null)
    
  };


  return (
    <>
      <input type="text" value={mydata} onChange={handleChange} />
      {editID==null?<button onClick={handleClick}>Add Array Datas</button>:<button onClick={handleUpdate}>Update Array Datas</button>}
     

      <div>
        <ul>
          {store.map((e,i)=>(
            <>
            <li key={i}>{e}</li>
            <button onClick={()=>handleEdit(e,i)}>Edit</button>
            <button onClick={()=>handleDelete(i)}>Delete</button>
            </>
          ))}
        </ul>
      </div>
    </>
  );
};

export default App;