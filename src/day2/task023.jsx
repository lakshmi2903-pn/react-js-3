import React, { useState } from 'react';

function PasswordToggleInput() {
  // Start with 'password' type by default
  const [inputType, setInputType] = useState('password');
  const [password, setPassword] = useState('');

  const toggleVisibility = () => {
    // Switch the input type when the button is clicked
    setInputType(prevType => (prevType === 'password' ? 'text' : 'password'));
  };

  const inputStyle = {
    padding: '10px',
    fontSize: '1rem',
    width: '200px',
    marginRight: '5px'
  };

  const buttonStyle = {
    padding: '10px 15px',
    cursor: 'pointer',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px'
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <label htmlFor="password-input">Enter Password:</label>
      <div style={{ display: 'flex', alignItems: 'center', marginTop: '5px' }}>
        <input
          id="password-input"
          type={inputType} // Dynamically controlled type
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />
        <button onClick={toggleVisibility} style={buttonStyle}>
          {inputType === 'password' ? 'Show' : 'Hide'}
        </button>
      </div>
      <p style={{ marginTop: '10px', fontSize: '0.8rem', color: '#666' }}>
          Current input type: <strong>{inputType}</strong>
      </p>
    </div>
  );
}

export default PasswordToggleInput;
