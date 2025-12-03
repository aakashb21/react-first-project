import './App.css'
import Header from './components/Header/Header'
import StockItem from './components/MainContent/StockItem'
import CartCheckout from './components/CartCheckout/CartCheckout'; // Import the CartCheckout component
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import UserRegistration from './components/UserRegistration/UserRegistration';


function App() {

  return (
        <Routes>
            <Route path="/" element={<StockItem />} />
            {/* <Route path="/" element={<UserRegistration />} /> */}
            <Route path="/checkout" element={<CartCheckout />} />
        </Routes>
    );
}

export default App
