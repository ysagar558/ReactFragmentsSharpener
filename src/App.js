import React, { Fragment } from "react";

const dummyUsers = [
  { id: 1, name: "Alice", occupation: "Software Engineer", salary: "$80,000", age: 25 },
  { id: 2, name: "Bob", occupation: "Data Analyst", salary: "$70,000", age: 28 },
  { id: 3, name: "Charlie", occupation: "Product Manager", salary: "$90,000", age: 30 },
  { id: 4, name: "David", occupation: "UX Designer", salary: "$75,000", age: 27 },
];

export default function App() {
  return (
    // Remove the Wrapper div and use Fragment
    <>
      <h1 style={{ textAlign: "center" }}>React Fragment Behind the Scenes</h1>

      {dummyUsers.map((user) => (
        <React.Fragment key={user.id}>
          <strong>Name: </strong>{user.name}|{" "}
          <strong>Occupation: </strong>{user.occupation}|{" "}
          <strong>Salary: </strong>{user.salary}|{" "}
          <strong>Age: </strong>{user.age}
          <br /><br/>
    
        
        </React.Fragment>
        
  ))}

      {/* Rendering user list without divs */}
      
    </>
  );
}
