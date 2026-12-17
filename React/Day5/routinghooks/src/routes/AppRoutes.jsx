import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import ProductsList from "../pages/ProductsList";
import Products from "../pages/Products";

const AppRoutes = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/productlist" element={<ProductsList/>}  />
        <Route path="/productone/:userid" element={<Products/>} />
      </Routes>
    </>
  );
};

export default AppRoutes;