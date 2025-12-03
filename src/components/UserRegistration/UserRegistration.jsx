import React, { useState } from 'react';
import './UserRegistration.css'; // Import CSS for styling
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'; // Import Font Awesome component
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'; // Import icons
import { useNavigate } from 'react-router-dom';



export default function UserRegistration() {
    const [isExistingUser, setIsExistingUser] = useState(false); // Track if the username exists
    const [username, setUsername] = useState(''); // Track the entered username
    const [icon, setIcon] = useState('/assets/Hello.png'); // Default icon
    const [passwordVisible, setPasswordVisible] = useState(false); // Track password visibility


    const handleUsernameBlur = async () => {
        if (!username.trim()) return; // Skip if username is empty

        try {
            // Simulate an API call to check if the username exists
            const response = await fetch(`http://localhost:8081/checkUsername?username=${username}`);
            if (response.status === 200) {
                setIsExistingUser(true); // Username exists
            } else {
                setIsExistingUser(false); // Username does not exist
            }
        } catch (err) {
            console.log('Error checking username:', err);
        }
    };


    const handleRegister = async(e) => {
        e.preventDefault(); // Prevent default form submission behavior
        setError(''); // Clear any previous errors

        // Prepare the form data
        const formData = {
            username,
            email,
            mobile,
            address,
            password,
        };

        
    }

    return (
        <div className="registration-container">
            <div className="registration-box">
                {/* Top Center Image Icon */}
                <div className="icon-container">
                    <img
                        src={icon} // Change icon based on user existence
                        alt="User Icon"
                        className="user-icon"
                    />
                </div>

                {/* Registration Form */}
                <form className="registration-form">
                    {!isExistingUser && (
                        <>
                            <input
                                type="text"
                                placeholder="Username"
                                className="form-input"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                onBlur={handleUsernameBlur} // Trigger API call on blur    
                                onFocus={() => setIcon('/assets/Hello.png')}
                            />
                            <input type="tel" placeholder="Mobile Number" className="form-input" />
                            <input type="text" placeholder="Address" className="form-input" />
                        </>
                    )}
                    <input
                        type="email" placeholder="Email Address"
                        className="form-input"
                        onFocus={() => setIcon('/assets/Correct.png')}
                    />

                    <div className='password-container'>
                        <input 
                                type={passwordVisible ? 'text' : 'password'} // Toggle password visibility
                                placeholder="Password" 
                                className="form-input password-input" 
                                onFocus={() => setIcon(passwordVisible ? '/assets/Peek.png' : '/assets/Hide.png')}
                                onBlur={() => {
                                    setPasswordVisible(false);
                                    setIcon('/assets/Hide.png')
                                }                                
                            } 
                        />
                        <span
                            className="eye-icon"
                            onClick={() =>{
                                    setPasswordVisible(!passwordVisible);
                                    setIcon(passwordVisible ? '/assets/Hide.png' : '/assets/Peek.png');
                                }                            
                            }
                        > <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
                        </span>
                    </div>

                    <button type="submit" className="register-button">
                        {isExistingUser ? 'Sign In' : 'Register'}
                    </button>
                </form>
            </div>
        </div>
    );
}