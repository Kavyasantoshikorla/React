import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import './FunctionComponent.css'
import App from './App.jsx'
import './CardsFilter.css'
import './Product.css'
import CardsFilter from './CardsFilter.jsx'
import RoutingPaths from './RoutingPaths.jsx'
import ProductCards from './ProductsCards.jsx'
import { BrowserRouter,Routes,Route } from "react-router-dom";
import Image_Upload from './Image_upload.jsx'
import Image_Upload2 from './Image_Upload2.jsx'
import Routingcards from './Routingcards.jsx'
// import FunctionComponent from './FunctionComponent.jsx'
// import FormComponent from './Form.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <FunctionComponent /> */}
    {/* <FormComponent /> */}
    {/* <CardsFilter /> */}
    {/* <RoutingPaths/> */}
    {/* <ProductCards/> */}
    {/* <Image_Upload/> */}
    {/* <Image_Upload2/> */}
    <Routingcards/>
  </StrictMode>,
)
