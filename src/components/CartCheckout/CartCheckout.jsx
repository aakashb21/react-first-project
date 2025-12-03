import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../Header/Header'; // Import Header component
import './CartCheckout.css'; // Import CSS for styling

export default function CartCheckout() {
    const location = useLocation();
    const cartItems = location.state?.cartItems || []; // Get selected items from state
    const [isPaymentPopupVisible, setPaymentPopupVisible] = useState(false); // State to manage popup visibility
    const [isProcessing, setIsProcessing] = useState(false); // State to show spinner during payment
    const [paymentStatus, setPaymentStatus] = useState(null); // State to track payment success or failure

    const calculateTotalAmount = () => {
        return cartItems.reduce((total, item) => total + item.count * item.price, 0);
    };

    const handlePaymentClick = () => {
        setPaymentPopupVisible(true); // Show the payment popup
    };

    const handleClosePopup = () => {
        setPaymentPopupVisible(false); // Hide the payment popup
        setPaymentStatus(null); // Reset payment status
    };

    const handleConfirmPayment = () => {
        // Simulate payment processing
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setPaymentStatus('success'); // Simulate success (or 'failure' for failure)
        }, 2000); // Simulate a 2-second delay
    };

    return (
        <>
            {/* Header */}
            <Header />

            {/* Main Content */}
            <div className="cart-checkout">
                <div className="checkout-items">
                    {cartItems.map((item) => (
                        <div key={item.id} className="checkout-item">
                            {/* Left Column: Image */}
                            <div className="item-icon">
                                <img src={item.image} alt={item.name} />
                            </div>

                            {/* Right Column: Details */}
                            <div className="item-details">
                                <h3>{item.name}</h3>
                                <p>Quantity: {item.count} x ${item.price.toFixed(2)}</p>
                                <p>Total: ${(item.count * item.price).toFixed(2)}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Footer */}
            <footer className="cart-footer">
                <div className="cart-summary">
                    Total Items: {cartItems.reduce((total, item) => total + item.count, 0)}
                </div>
                <button className="checkout-button" onClick={handlePaymentClick}>
                    Pay Amount: ${calculateTotalAmount().toFixed(2)}
                </button>
            </footer>

            {/* Payment Popup */}
            {isPaymentPopupVisible && (
                <div className="payment-popup-overlay">
                    <div className="payment-popup">
                        <button className="close-popup" onClick={handleClosePopup}>
                            &times;
                        </button>
                        <h2>Payment Details</h2>

                        {isProcessing ? (
                            <div className="payment-processing">
                                <div className="spinner"></div>
                                <p>Processing your payment...</p>
                            </div>
                        ) : paymentStatus === 'success' ? (
                            <div className="payment-success">
                                <h3>Payment Successful!</h3>
                                <p>Thank you for your purchase.</p>
                                <button onClick={handleClosePopup}>Close</button>
                            </div>
                        ) : paymentStatus === 'failure' ? (
                            <div className="payment-failure">
                                <h3>Payment Failed!</h3>
                                <p>Please try again.</p>
                                <button onClick={handleClosePopup}>Close</button>
                            </div>
                        ) : (
                            <form>
                                <div className="form-group">
                                    <label htmlFor="cardNumber">Credit Card Number</label>
                                    <input type="text" id="cardNumber" placeholder="1234 5678 9012 3456" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="name">Name on Card</label>
                                    <input type="text" id="name" placeholder="John Doe" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="expiry">Expiry Date</label>
                                    <input type="text" id="expiry" placeholder="MM/YY" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="cvv">CVV</label>
                                    <input type="password" id="cvv" placeholder="123" />
                                </div>
                                <button
                                    type="button"
                                    className="confirm-payment"
                                    onClick={handleConfirmPayment}
                                >
                                    Confirm Payment
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </>
    );
}