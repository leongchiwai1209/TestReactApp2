import ReactDOM from "react-dom/client";
import React, { StrictMode } from "react";
import App from "./App";


const rootEl = document.getElementById("root");
if (!rootEl) throw new Error("#root not found");
ReactDOM.createRoot(rootEl).render(
    <StrictMode>
        <App />
    </StrictMode>
);



/*
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
*/
