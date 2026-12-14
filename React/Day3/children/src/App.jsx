import Box from "./components/Box";
import Cards from "./components/Cards";
import Inputs from "./components/Inputs";
import Products from "./components/Products";

const App = () => {
  return (
    <>
      <Box>
        <Products title={"My Products"}  />
        <Inputs/>
      </Box>
      <Cards/>
    </>
  );
};

export default App;