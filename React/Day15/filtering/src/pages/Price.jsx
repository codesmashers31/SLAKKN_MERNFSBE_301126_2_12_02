import React, { useEffect, useState } from 'react'

const Price = () => {

    const [products, setProducts] = useState([])
    
    const [price, setPrice] = useState("")
    
    const [sort, setSort] = useState("")
    
    const [search, setSearch] = useState("")
    
    const [catnew,setCatNew] = useState("")


    const fetchDatas = async () => {
        try {
          
            const res = await fetch("https://dummyjson.com/products")

            const change = await res.json()

            setProducts(change.products)


        
      } catch (error) {
        console.log('error',error.message);
        
      }
    }
    

    useEffect(() => {
        fetchDatas()
    }, [])
    


    let copy = [...products]



    const handleChange = (e) => {

            setPrice(e.target.value)
        
    }


    if (price == "above1000") {
        copy = copy.filter((e)=>e.price>1000)
    }

    if (price == "above2000") {
        copy = copy.filter((e)=>e.price>2000)
    }


    if (price == "below1000") {
        copy = copy.filter((e)=>e.price<1000)
    }

    if (price == "below2000") {
        copy = copy.filter((e)=>e.price<2000)
    }


    const handlesort = (e) => {

        setSort(e.target.value)
        
    }


    //console.log(sort);
    

    if (sort == "high") {


        copy = copy.sort((a, b) => a.price - b.price)
        
        //console.log(copy);
        
        

        
    }

    if (sort == "low") {


        copy = copy.sort((a,b)=>b.price - a.price)
        

        
    }

    const handleSearch = (e) => {
        setSearch(e.target.value)
    }


    if (search) {
        copy = copy.filter((e)=>e.title.toLowerCase().includes(search.toLowerCase()))
    }


    const cat = products.map((e) => e.category)
    
    const dublicate = [... new Set(cat)]


    const handleCat = (e) => {
        setCatNew(e.target.value)
    }


    if (catnew) {
        copy = copy.filter((e)=>e.category == catnew)
    }

  return (
      <>
        <div>
              Price Filter

              <input type="text" onChange={handleSearch} />

              <select onChange={handleChange}>
                  <option value="">All</option>
                  <option value="above1000">Above 1000</option>
                  <option value="above2000">Above 2000</option>
                  <option value="below1000">Below 1000</option>
                  <option value="below2000">Below 2000</option>
              </select>

              <select onChange={handlesort}>
                  <option value="">All</option>
                  <option value="high">Low to High</option>
                  <option value="low">High to Low</option>
                 
              </select>

              <select onChange={handleCat}>
                  <option value="">All</option>
                  {dublicate.map((e,i) => (
                      <option value={e} key={i}>{ e}</option>
                  ))}
              </select>

              <table border={1} cellPadding={5} cellSpacing={5} width={"50%"}>
                  <thead>
                      <tr>
                          <th>Product Name</th>
                          <th>Product Category</th>
                          <th>Product Price</th>

                      </tr>
                  </thead>
                  <tbody>
                      {copy.length == 0 ? "No Datas" : copy.map((e, i) => (
                          
                          <tr key={i}>
                              <td>{e.title}</td>
                              <td>{e.category}</td>
                              <td>Rs / { e.price}</td>
                          </tr>
                          
                      ))}
                  </tbody>
              </table>
        </div>
      </>
  )
}

export default Price