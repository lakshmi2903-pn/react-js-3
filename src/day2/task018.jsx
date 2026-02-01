import React from "react";

function StudentList() {
  const students = [
    { id: 1, name: "Alice Johnson" },
    { id: 2, name: "Bob Smith" },
    { id: 3, name: "Charlie Brown" },
    { id: 4, name: "Diana Prince" },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student Roster</h2>
      <ul style={{ listStyleType: "disc" }}>
        {/* Map through the students array to create <li> elements */}
        {students.map((student) => (
          <li key={student.id} style={{ padding: "5px 0" }}>
            {student.name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
