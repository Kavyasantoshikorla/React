import React from "react";
import { useState} from "react";
function Image_Upload(){
    const [ImagePath,setImagePath] = useState(null)
    const Getdata=(event)=>{
       const file = event.target.files[0]
       const path = URL.createObjectURL(file)
       setImagePath(path)
    }
    return(
        <>
       <input type="file" onChange={(event)=>Getdata(event)}/>
       {
         ImagePath?<img src={ImagePath}/>:<></>
       }
       </>
    );
}
export default Image_Upload