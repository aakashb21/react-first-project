import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';

// Get the root element from the DOM
const rootElement = document.getElementById('root');

// Create a root using React 18's createRoot API
const root = createRoot(rootElement);

// Render the application
root.render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);