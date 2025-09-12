import React from 'react';
// import Myimage from './assets/react.svg';
import './FunctionComponent.css'
const FunctionComponent = (Items) =>
{
return(
    <div className={Items.Data.Price <= 800 ? "child bg-pink" : "child bg-aqua"} >
                    <div className="logo">
                        <img src={Items.Data.Image}/>
                    </div>
                    <div className="info">
                        <div>Price : {Items.Data.Price}</div>
                        <div>Brand : {Items.Data.Brand}</div>
                    </div>
                </div>
);
}
export default FunctionComponent