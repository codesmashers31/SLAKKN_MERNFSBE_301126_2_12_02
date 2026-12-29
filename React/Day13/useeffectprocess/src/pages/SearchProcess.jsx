import { useEffect, useState } from "react";

const SearchProcess = () => {
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [search,setSerch] = useState("")
    useEffect(() => {
        const loadProducts = async () => {
            try {
                const res = await fetch("https://dummyjson.com/products");
                // console.log(res);
    
                const data = await res.json();

                //console.log(data);
                
                setProducts(data.products);

            } catch {
                setError("Could not load products.");
            }
        };
        loadProducts();
    }, []);


    const handleChange = (e) => {

        setSerch(e.target.value)
      
    };


    let copy = [...products]


    if(search){

        copy = copy.filter((e,i)=>e.title.toLowerCase().includes(search.toLowerCase()))      
    }

    return (
        <>

        <input type="text" placeholder="Enter the Title" onChange={handleChange} />


            {error && <p>{error}</p>}
            {copy.length==0?<p>Data Is Empty</p>:copy.map((e,i) => (
                <div key={e.id}>
                    <h2>{e.title}</h2>
                    <p>{e.category}</p>
                    <p>{e.price}</p>
                </div>

            ))}
        </>
    );
};

export default SearchProcess;





// const SearchProcess = () => {


//     const arr = [1,2,3,4,5,6]

//     const arrchange = ["React","Node","HTML"]


//     const isprocess = arr.includes(2)

//     console.log(isprocess);

//     const change = arrchange[1].toLowerCase()

//     console.log(change);


//     const datas = arr.filter((e,i)=>e>2)

//     console.log(datas);
    
    
    



//   return (
//     <>
       
//     </>
//   );
// };

// export default SearchProcess;