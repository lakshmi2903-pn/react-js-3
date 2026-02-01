import React from 'react';

function FruitList() {
  const fruits = ['Apple', 'Mango', 'Banana', 'Blueberry', 'Dragonfruit'];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h2>Fresh Fruit Selection</h2>
      <ul>
        {/* Map through the array and return a list item for each */}
        {fruits.map((fruit, index) => (
          <li key={index} style={{ padding: '5px 0', fontSize: '1.1rem' }}>
            {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FruitList;
