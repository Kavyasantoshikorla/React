import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
function ProductInfo(){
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
        const {id} = useParams();
        const [Mycards,setMycards]=useState(null)
        useEffect(()=>{
            const arr = Items.find((ele)=>ele.index === parseInt(id))
            setMycards(arr)
        },[id])
        
    return(
      <div className="parent">
        {Mycards.map((ele) => {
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
    );
    
}
export default ProductInfo