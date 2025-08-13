import React from 'react';   //RLibrary; make Compo& JSX work
import ReactDOM from 'react-dom/client';    //Bridge between R&HTML, R18
import './index.css';   
import App from './App'; //main app component

const root = ReactDOM.createRoot(document.getElementById('root'));// find div root in HTML
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
