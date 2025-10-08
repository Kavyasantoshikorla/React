import Contact from "./Contact";
import Home from "./Home";
import PageNotFound from "./PageNotFound";
import { BrowserRouter,Routes,Route } from "react-router-dom";
const RoutingPaths = ()=>
{
    return(
       <>
        <BrowserRouter>
          <Routes>
             <Route path="/" element={<Home />} />
             <Route path="/contact" element={<Contact/>}/>
             <Route path="*" element={<PageNotFound />}/>
          </Routes>
        </BrowserRouter>
       </>
    );
}
export default RoutingPaths