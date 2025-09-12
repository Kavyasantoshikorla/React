import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import './FunctionComponent.css'
import App from './App.jsx'
// import FunctionComponent from './FunctionComponent.jsx'
// import FormComponent from './Form.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    {/* <FunctionComponent /> */}
    {/* <FormComponent /> */}
  </StrictMode>,
)
