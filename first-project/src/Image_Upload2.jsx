import React from "react";
import { useState} from "react";
function Image_Upload2(){
    const [ImagePath,setImagePath] = useState(null)
    const Getdata=(event)=>{
       const file = event.target.files[0]
       const reader = new FileReader()
       reader.readAsDataURL(file)
       reader.onload = ()=>{
         setImagePath(reader.result)
       }
    //    const path = URL.createObjectURL(file)
    //    setImagePath(path)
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
export default Image_Upload2