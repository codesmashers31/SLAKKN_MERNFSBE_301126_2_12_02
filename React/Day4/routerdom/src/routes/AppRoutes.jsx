import { Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import Aboout from "../pages/Aboout";
import Contact from "../pages/Contact";
import Login from "../pages/Login";
import MainLayout from "../layout/MainLayout";

const AppRoutes = () => {
  return (
    <>
    
      <Routes>
        <Route element={<MainLayout/>}>

        <Route path="" element={<Home/>}  />
        <Route path="/about" element={<Aboout/>}  />
        <Route path="/contact" element={<Contact/>}  />

        </Route>
        
        <Route path="/login" element={<Login/>}  />
      </Routes>
    </>
  );
};

export default AppRoutes;