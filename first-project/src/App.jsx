import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Shoe1 from './assets/Shoe1.webp';
// import './App.css'
import FunctionComponent from './FunctionComponent'
import Component1 from './Component1';
import Component2 from './Component2';
import Hooks from './Hooks';
import Image_Upload from './Image_upload';
// import FormComponent from './Form'
function App() {
  const [Data, setData] = useState(0)
  const change = () =>{
    setData(Data => Data+1)
    console.log(Data)
  }
  // var x = 20;
  return (
    <>
      {/* <FormComponent /> */}
      <button onClick={change}>Click Here</button>
      <h1>Count : {Data}</h1>
      {/* {Data == true ? <Component1/> : <Component2/>} */}
      <Hooks/>
    </>
  )
}
export default App
