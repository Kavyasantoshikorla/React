import React from "react";
import Shoe1 from "./assets/react.svg"
import './Product.css'
import ProductInfo from "./ProductInfo";
function ProductCards()
{
    const Items = [
        {
            ID :1,
            Name : "Kurti",
            Brand : "PETER ENGLAND",
            Price : 15000,
            Type : "Cotton",
            Image : Shoe1
        },
        {
            ID:2,
            Name : "Jeans",
            Brand : "PETER ENGLAND",
            Price : 15000,
            Type : "Jean",
            Image : Shoe1
        },
        {
            ID:3,
            Name : "Shoes",
            Brand : "PETER ENGLAND",
            Price : 15000,
            Type : "Leather",
            Image : Shoe1
        },
        {
            ID:4,
            Name : "Frock",
            Brand : "PETER ENGLAND",
            Price : 15000,
            Type : "silk",
            Image : Shoe1
        },
    ]
    return(
        <Link to="/cards/Items.id">
        <div className="parent">
        {Items.map((ele) => {
            return(
            <div className="cards">
            <div className="cards_image">
                <img src= {ele.Image}/>
            </div>
            <div className="cards_info">
                <div> Name: {ele.Name}</div>
                <div> Price: {ele.Price}</div>
            </div>
            </div>
            );
        })}
      </div>
      </Link>
    );
}
export default ProductCards