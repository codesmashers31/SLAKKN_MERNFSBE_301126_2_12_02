import { useEffect, useState } from "react";


export const SearchProcess = () => {

    const [products, setProducts] = useState([])
    const [search,setSearch] = useState("")

  
    const fetchDatas = async () => {
        
      try {
          
          const res = await fetch("https://dummyjson.com/products")
      
          const change = await res.json()

          console.log(change.products);

          setProducts(change.products)
          
          
      } catch (error) {
          
          console.log(error);
          
        
      }

    }

    useEffect(() => {
        fetchDatas()
    }, [])
    

    const handleChange = (e) => {
        
         setSearch(e.target.value)

    }


    let productsCopy = [...products]

    if (search) {
        productsCopy = productsCopy.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))
    }


  return (
      <>
           
          <input type="text" placeholder="Enter the Titel" onChange={handleChange} />

          <div>
              {productsCopy.length == 0 ? <p>No Datas found</p> : productsCopy.map((e) => (
                  <div key={e.id}>
                      <h3>{e.title}</h3>
                      <p>{e.category}</p>
                      <p>{e.price }</p>
                  </div>
              ))}
        </div>
      </>
  )
}
