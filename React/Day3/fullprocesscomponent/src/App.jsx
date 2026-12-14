import NavBar from "./components/NavBar";
import ProductsDatas from "./components/ProductsDatas";
import Box from "./pages/Box";
import Home from "./pages/Home";

const App = () => {
  return (
    <>
      <NavBar/>
      <ProductsDatas/>
      <Home>
        <Box title={"Products"} />
      </Home>
    </>
  );
};

export default App;