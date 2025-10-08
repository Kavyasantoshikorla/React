import React from "react";
import { BrowserRouter,Routes,Route } from "react-router-dom";
import ProductCards from "./ProductsCards";
import ProductInfo from "./ProductInfo";
function Routingcards(){

    return(
       <>
        <BrowserRouter>
          <Routes>
             <Route path="/" element={<ProductCards/>} />
             <Route path="/card/:id" element={<ProductInfo/>}/>
             {/* <Route path="*" element={<PageNotFound />}/> */}
          </Routes>
        </BrowserRouter>
       </>
    );
}
export default Routingcards