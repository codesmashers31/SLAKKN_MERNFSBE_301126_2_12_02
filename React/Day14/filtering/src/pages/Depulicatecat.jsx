import { useEffect, useState } from "react";


export const Depulicatecat = () => {

    const [products, setProducts] = useState([])
    const [cat,setCat] = useState("")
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
    

  


    let productsCopy = [...products]


    const catData = products.map((e) => e.category)
    
    const duplicate = [...new Set(catData)]

    // console.log(duplicate);
    
    const handleCat = (e) => {

        setCat(e.target.value)
        
    }

     const handleChange = (e) => {
        
         setSearch(e.target.value)

    }

    if (cat) {
        productsCopy = productsCopy.filter((e,i)=>e.category==cat)
    }


    if (search) {
        productsCopy = productsCopy.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))
    }

  return (
      <>
           
          <input type="text" placeholder="Enter the Titel" onChange={handleChange} />
          <select onChange={handleCat}>
              <option value="">All</option>
              {duplicate.map((e,i) => (
                  <option value={e} key={i}>{e}</option>
              ))}
          </select>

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
