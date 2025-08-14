import React, { useState } from 'react';

export default function TableForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [users, setUsers] = useState([]); // to store multiple entries

  const handleSubmit = (e) => {
    e.preventDefault();

    // Avoid adding empty values
    if (!name.trim() || !email.trim()) return;

    // Add new entry to the list
    setUsers((prev) => [...prev, { name, email }]);

    // Clear form
    setName('');
    setEmail('');
  };

  return (
    <div className='max-w-[1320px] mx-auto'>
      <h1 className="text-2xl font-bold mb-4 text-center">Table Form Example</h1>

      <form onSubmit={handleSubmit} className='flex flex-col gap-2 items-start'>
        <input
          onChange={(e) => setName(e.target.value)}
          value={name}
          type="text"
          placeholder="Enter name..."
          className="border p-2 rounded w-[400px]"
        />
        <label>Name: {name}</label>

        <input
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          type="email"
          placeholder="Enter email..."
          className="border p-2 rounded w-[400px]"
        />
        <label>Email: {email}</label>

        <button type='submit' className='bg-blue-500 text-white p-2 rounded mt-2'>
          Submit
        </button>
      </form>

      <table className='m-10 border-collapse border border-gray-400'>
        <thead>
          <tr>
            <th className='border p-2'>Name</th>
            <th className='border p-2'>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, index) => (
            <tr key={index}>
              <td className='border p-2'>{user.name}</td>
              <td className='border p-2'>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
