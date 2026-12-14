const ProductListing = ({title,brandname,productlist}) => {

    
    
    
  return (
    <> 
    
      <div className="bg-gray-200 p-10 flex items-center justify-center gap-15 flex-wrap">
         {productlist.map((e)=>(
            <div className="bg-white w-80 flex flex-col gap-2 items-center rounded h-130 p-5" key={e.id}>
                <img src={e.image} className="w-50 rounded-2xl" alt="{e.image}" />
                <h2>{e.name}</h2>
                <h4>{e.category}</h4>
                <p>{e.price}</p>
                <p>{e.inStock?"Active":"Ou Of Stack"}</p>
                <p className="mb-5">{e.rating}</p>
                <button className="bg-orange-600 text-white w-30 rounded p-1">Buy Now</button>
            </div>
         ))}
      </div>

      
    </>
  );
};

export default ProductListing;