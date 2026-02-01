// import React from "react";

// function ChildComponentTask41({ greetParent }) {
//   return (
//     <div
//       style={{ border: "1px solid #ccc", padding: "10px", marginTop: "10px" }}
//     >
//       <p>I am the Child Component</p>
//       {/* 3. Call the function when the button is clicked */}
//       <button onClick={() => greetParent("Hello from Task 41!")}>
//         Click Me
//       </button>
//     </div>
//   );
// }

// export default ChildComponentTask41;
// import React from "react";

// export default function Modal({ onClose, children }) {
//   return (
//     <div style={overlayStyle} onClick={onClose}>
//       {/* stopPropagation prevents closing when clicking inside the modal content */}
//       <div style={contentStyle} onClick={(e) => e.stopPropagation()}>
//         {children}
//         <button onClick={onClose} style={{ marginTop: "10px" }}>
//           Close
//         </button>
//       </div>
//     </div>
//   );
// }

// // Styles for visual clarity
// const overlayStyle = {
//   position: "fixed",
//   top: 0,
//   left: 0,
//   right: 0,
//   bottom: 0,
//   backgroundColor: "rgba(0, 0, 0, 0.7)",
//   display: "flex",
//   justifyContent: "center",
//   alignItems: "center",
//   zIndex: 1000,
// };

// const contentStyle = {
//   backgroundColor: "#fff",
//   padding: "20px",
//   borderRadius: "8px",
//   minWidth: "300px",
//   textAlign: "center",
// };
import React, { useState } from "react";

const SearchInput = ({ value, onChange }) => (
  <input
    type="text"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    placeholder="Search users..."
    className="search-bar"
  />
);

const UserCard = ({ user }) => (
  <div className="card">
    <h3>{user.name}</h3>
    <p>{user.email}</p>
  </div>
);

export default function UserDashboard({ data }) {
  const [query, setQuery] = useState("");

  const filteredUsers = data.filter((u) =>
    u.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="dashboard">
      <h1>User Directory</h1>

      <SearchInput value={query} onChange={setQuery} />

      <div className="list-container">
        {filteredUsers.map((user) => (
          <UserCard key={user.id} user={user} />
        ))}
      </div>
    </div>
  );
}
