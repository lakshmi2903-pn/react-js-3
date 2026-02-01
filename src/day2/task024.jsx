import React, { useState } from "react";
function ProductFilter() {
  const [searchTerm, setSearchTerm] = useState("");
  const products = [
    "Laptop",
    "Smartphone",
    "Tablet",
    "Monitor",
    "Keyboard",
    "Mouse",
    "Headphones",
    "Printer",
  ];

  const filteredProducts = products.filter((product) => {
    return product.toLowerCase().includes(searchTerm.toLowerCase());
  });
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Product Catalog</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)} 
        style={{
          padding: "10px",
          fontSize: "1rem",
          width: "300px",
          marginBottom: "20px",
        }}
      />
      <ul style={{ listStyleType: "none", padding: 0 }}>
        {filteredProducts.map((product, index) => (
          <li
            key={index}
            style={{ padding: "8px 0", borderBottom: "1px solid #eee" }}
          >
            {product}
          </li>
        ))}
      </ul>

      {filteredProducts.length === 0 && searchTerm && (
        <p>No products found matching "{searchTerm}".</p>
      )}
    </div>
  );
}
export default ProductFilter;
