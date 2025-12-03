import React, { useEffect, useState } from 'react';
import './StockItem.css'; // Importing CSS for styling
import Header from '../Header/Header'; // Importing Header component
import { useNavigate } from 'react-router-dom'; // For navigation to the next screen

export default function StockItem() {
    const [stockData, setStockData] = useState([]);
    const [cartCounts, setCartCounts] = useState({}); // To track counts for each item
    const [clickedCards, setClickedCards] = useState({}); // To track which cards are clicked
    const [cartItems, setCartItems] = useState(new Map()); // To store selected items in a Map
    const navigate = useNavigate(); // React Router's navigation hook

    useEffect(() => {
        fetch('http://localhost:8081/getCart') // Replace with your API endpoint
            .then(response => response.json())
            .then(data => {                
                setStockData(data);
                // Initialize cart counts and clicked state for each item
                const initialCounts = {};
                const initialClicked = {};
                data.forEach(item => {
                    initialCounts[item.id] = 0; // Default count is 0
                    initialClicked[item.id] = false; // Default is not clicked
                });
                setCartCounts(initialCounts);
                setClickedCards(initialClicked);
            })
            .catch(error => console.error('Error fetching stock data:', error));
    }, []);

    const handleCardClick = (id) => {
        // Toggle the clicked state for the card
        setClickedCards((prevClicked) => ({
            ...prevClicked,
            [id]: !prevClicked[id],
        }));
    };

    const handleIncrement = (id) => {
        setCartCounts((prevCounts) => {
            const updatedCounts = {
                ...prevCounts,
                [id]: prevCounts[id] + 1,
            };

            // Update the cart items Map
            const selectedItem = stockData.find(item => item.id === id);
            const updatedCartItems = new Map(cartItems);
            updatedCartItems.set(id, { ...selectedItem, count: updatedCounts[id] });
            setCartItems(updatedCartItems);

            return updatedCounts;
        });
    };

    const handleDecrement = (id) => {
        setCartCounts((prevCounts) => {
            const updatedCounts = {
                ...prevCounts,
                [id]: Math.max(prevCounts[id] - 1, 0), // Prevent negative counts
            };

            // Update the cart items Map
            const updatedCartItems = new Map(cartItems);
            if (updatedCounts[id] === 0) {
                updatedCartItems.delete(id); // Remove item if count is 0
            } else {
                const selectedItem = stockData.find(item => item.id === id);
                updatedCartItems.set(id, { ...selectedItem, count: updatedCounts[id] });
            }
            setCartItems(updatedCartItems);

            return updatedCounts;
        });
    };

    const getTotalCount = () => {
        return Array.from(cartItems.values()).reduce((total, item) => total + item.count, 0);
    };

    const handleCheckout = () => {
        navigate('/checkout', { state: { cartItems: Array.from(cartItems.values()) } });
    };

    return (
        <>
            <Header />
            <div className="stock-item">
                {stockData.map((item) => (
                    <div
                        key={item.id}
                        className={`card ${!item.inStock ? 'out-of-stock' : ''}`}
                        onClick={() => item.inStock && handleCardClick(item.id)}
                    >
                        {/* Always show the image in the background */}
                        <img
                            src={item.image}
                            alt={item.x}
                            className="item-image"
                        />

                        {/* Show popup content */}
                        <div className={`popup ${clickedCards[item.id] ? 'cart-mode' : ''}`}>
                            {clickedCards[item.id] ? (
                                <div className="cart-controls">
                                    <button
                                        className="minus-button"
                                        onClick={(e) => {
                                            e.stopPropagation(); // Prevent triggering card click
                                            handleDecrement(item.id);
                                        }}
                                    >
                                        -
                                    </button>
                                    <div className="cart-icon">
                                        🛒
                                        <span className="cart-count">{cartCounts[item.id]}</span>
                                    </div>
                                    <button
                                        className="plus-button"
                                        onClick={(e) => {
                                            e.stopPropagation(); // Prevent triggering card click
                                            handleIncrement(item.id);
                                        }}
                                    >
                                        +
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className='stock-item-details'>
                                        <p>{item.name}</p>
                                        <p>Price: ${item.price.toFixed(2)}</p>
                                        <p>{item.inStock ? 'In Stock' : 'Out of Stock'}</p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                ))}
            </div>

            {/* Footer with Cart Checkout Button */}
            {getTotalCount() > 0 && (
                <div className="cart-footer">
                    <div className="cart-summary">
                        Total Items: {getTotalCount()}
                    </div>
                    <button className="checkout-button" onClick={handleCheckout}>
                        Checkout
                    </button>
                </div>
            )}
        </>
    );
}