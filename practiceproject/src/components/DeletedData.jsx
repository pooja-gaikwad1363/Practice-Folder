import React, { use } from 'react'
import { useState } from 'react';
export default function DeletedData() {

  let [users, setUsers] = useState([
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name:'Alice Soni', email: 'alice@example.com' },
        { id: 4, name: 'peter', email: 'peter@example.com' },
          { id: 5, name: 'ravi', email: 'ravi@example.com' },
  ]); 




  let [deletedUsers, setDeletedUsers] = useState([]);

  const handleDelete = (id) => {
    const deletedUser = users.find(user => user.id === id);
    console.log(deletedUser); // log the deleted user
    // If a user is found, add to deletedUsers state
    if (deletedUser) {
      setDeletedUsers(prev => [...prev, deletedUser]); // add to deleted list
    }
    setUsers(users.filter(user => user.id !== id)); // remove from active list
  };
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4 text-center">User Management</h1>
      <div className="p-4 max-w-md mx-auto shadow-lg rounded-md">
        <ul className="space-y-2">
          {users.map(user => (
            <li key={user.id} className="border p-2 rounded flex justify-between items-center">
              <div>
                  <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
              </div>
              <button onClick={() => handleDelete(user.id)} className="bg-red-600 text-white px-2 py-1 rounded mt-2">
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
   {/* Deleted Users Section */}
      {deletedUsers.length > 0 && (
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4 text-red-600">Deleted Users:</h2>
          <ul className="space-y-2">
            {deletedUsers.map(user => (
              <li key={user.id} className="border border-red-400 p-2 rounded bg-red-50">
                <p><strong>ID:</strong> {user.id}</p>
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
