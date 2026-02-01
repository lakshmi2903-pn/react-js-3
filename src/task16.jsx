import { useState } from "react";

export default function ItemList() {
  // 1. Define an array of data
  const [fruits] = useState([
    { id: 1, name: "Apple", color: "Red" },
    { id: 2, name: "Banana", color: "Yellow" },
    { id: 3, name: "Blueberry", color: "Blue" },
    { id: 4, name: "Kiwi", color: "Green" },
  ]);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Fruit List</h2>
      <ul>
        {/* 2. Use .map() to iterate through the array */}
        {fruits.map((fruit) => (
          <li key={fruit.id} style={{ marginBottom: "8px" }}>
            <strong>{fruit.name}</strong> - <span>{fruit.color}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
