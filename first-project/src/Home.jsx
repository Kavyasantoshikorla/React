import React from "react";
import { Link } from "react-router-dom";
const Home = () => {
   return(
      <>
      <h1>HomeComponent</h1>
      <Link to = "/contact">Go to Contact</Link>
      </>
   );
}
export default Home