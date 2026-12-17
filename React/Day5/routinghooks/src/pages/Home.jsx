import { useNavigate } from "react-router-dom";

const Home = () => {

  const navigate = useNavigate()

  const handleClick = () => {

    navigate("/productlist")
    
  };

  const alertProcess = (b) => {

    alert(b)
    
  };

  const handleChange = (user) => {

    alert(user.target.value)
    
  };
  return (
    <>
      <div className="bg-amber-300 p-10 flex justify-center items-center">
        <button onClick={handleClick} className="bg-black p-2 w-50 text-center text-white rounded shadow-2xl">Move to Product List</button>
      </div>


      <div>
        <button onClick={()=>alertProcess("React")}>Click</button>
      </div>

     <input onChange={handleChange} type="text" className="border" />

    </>
  );
};

export default Home;