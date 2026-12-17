import { useNavigate, useParams } from "react-router-dom";
import data from "../productsData/productDatas";

const Products = () => {

  const datas = data

  const navigate = useNavigate()
  
  const {userid} = useParams()

  // console.log(userid);
  
  const findProduct = datas.find((e)=>e.id==userid)


  return (
    <>
      Products
      <button onClick={()=>navigate(-1)}>Back</button>
      <div>
        <h2>{findProduct.productname}</h2>
        <p>{findProduct.price}</p>
        <p>{findProduct.category}</p>
      </div>
    </>
  );
};

export default Products;