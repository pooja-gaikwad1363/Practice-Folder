import React, { useState, useRef } from 'react';

export default function FormComparison() {
  // Controlled input state
  const [controlledName, setControlledName] = useState('');

  // Uncontrolled input ref
  const uncontrolledNameRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Controlled: ${controlledName} \nUncontrolled: ${uncontrolledNameRef.current.value}`);
  };

  return (
    <div className="p-4 max-w-md mx-auto shadow-lg rounded-md">
      <h2 className="text-xl font-bold mb-4">Controlled vs Uncontrolled Inputs</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Controlled Input */}
        <div>
          <label className="block font-medium">Controlled Name:</label>
          <input
            type="text"
            value={controlledName}
            onChange={(e) => setControlledName(e.target.value)}
            className="border p-2 w-full"
            placeholder="Controlled input"
          />
        </div>

        {/* Uncontrolled Input */}
        <div>
          <label className="block font-medium">Uncontrolled Name:</label>
          <input
            type="text"
            ref={uncontrolledNameRef}
            defaultValue=""
            className="border p-2 w-full"
            placeholder="Uncontrolled input"
          />
        </div>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
}
