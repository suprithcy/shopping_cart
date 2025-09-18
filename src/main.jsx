import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";   
import './index.css';
import LoginFunc from "./pages/loginPage/loginPage";
import Products from "./pages/ProductPage/ProductPage";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginFunc />} />
      <Route path="/Products" element={<Products/>}/>
       
    </Routes>
  </BrowserRouter>
);
