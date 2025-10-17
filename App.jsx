import React, { useState } from 'react';

const ClickEvent = () => {
  const [message, setMessage] = useState("Click the button to see a change!");

  const handleClick = () => {
    setMessage("Button Clicked Successfully! 🎉");
  };

  const buttonStyle = {
    padding: '10px 20px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    marginRight: '10px'
  };

  const messageStyle = {
    marginTop: '15px',
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    backgroundColor: '#f8f9fa',
    color: message.includes('Successfully') ? 'green' : 'black'
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <button onClick={handleClick} style={buttonStyle}>
        Click Me
      </button>
      <p style={messageStyle}>{message}</p>
    </div>
  );
};

export default ClickEvent;