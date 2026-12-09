// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './App.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./App.css";

import { LampProvider } from "./context/LampContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <LampProvider>
    <App />
  </LampProvider>
);