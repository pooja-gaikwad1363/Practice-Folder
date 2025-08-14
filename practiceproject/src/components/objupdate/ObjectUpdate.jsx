
import React, { useState } from "react";
import initialUsers from "./Data"; // Assuming you have an initialUsers.js file with user data

export default function ObjectUpdate() {
  const [users, setUsers] = useState(initialUsers);
  const [formUser, setFormUser] = useState({ id: "", name: "", email: "" });

  const handleChange = (e) => {
    setFormUser({ ...formUser, [e.target.name]: e.target.value });
  };

  const handleAddUser = () => {
    setUsers([...users, { ...formUser, id: Date.now() }]);
    setFormUser({ id: "", name: "", email: "" }); // reset form
  };

  return (
    <div className="max-w-[1320px] mx-auto p-5">
      <input 
        className="border border-gray-300 p-2 rounded-md"
        name="name"
        value={formUser.name}
        onChange={handleChange}
        placeholder="Enter name"
      />
      <input
        name="email"
         className="border border-gray-300 p-2 rounded-md"
        value={formUser.email}
        onChange={handleChange}
        placeholder="Enter email"
      />
      <button className="bg-blue-500 text-white p-2 rounded-md" onClick={handleAddUser}>Add User</button>

      <h3>User List:</h3>
      {users.map((item) => (
        <p key={item.id}>{item.name} - {item.email}</p>
      ))}
    </div>
  );
}
