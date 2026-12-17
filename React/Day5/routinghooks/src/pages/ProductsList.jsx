import { useNavigate } from "react-router-dom";
import data from "../productsData/productDatas";

const ProductsList = () => {

const navigate = useNavigate()

 const datas = data

const handleClick = (userid)=>{

  navigate(`/productone/${userid}`)

}
 


  return (
    <>
      <div className="bg-amber-200 flex p-10 h-100 gap-20">
        {datas.map((e)=>(
           <div key={e.id} className="bg-white flex flex-col gap-4 p-5 h-60 rounded w-100">
               <h2>{e.productname}</h2> 
               <p>{e.category}</p> 
               <p>{e.price}</p>
               <button className="bg-black p-1 text-white my-6 rounded-2xl w-30" onClick={()=>handleClick(e.id)}>See the Details</button>
           </div>   
        ))}
      </div>
    </>
  );
};

export default ProductsList;