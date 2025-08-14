import React, { useState } from 'react';

export default function Array() {
  let [array, setArray] = useState(['apple', 'banana', 'cherry']);
  let [inputValue, setInputValue] = useState('');
  let [indexToUpdate, setIndexToUpdate] = useState(0);

  // Update array value at a specific index
  let handleUpdate = () => {
    if (inputValue.trim() !== '' && indexToUpdate >= 0 && indexToUpdate < array.length) {
      let newArray = [...array]; // copy array
      newArray[indexToUpdate] = inputValue; // update specific index
      setArray(newArray); // update state
      setInputValue(''); // clear input
    }
  };

  return (
    <div>
      <h1>Update Array Values</h1>

      <input
        type="text"
        placeholder="Enter new value"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <input
        type="number"
        min="0"
        max={array.length - 1}
        value={indexToUpdate}
        onChange={(e) => setIndexToUpdate(Number(e.target.value))}
        placeholder="Index"
      />

      <button onClick={handleUpdate}>Update</button>

      <ul>
        {array.map((item, index) => (
          <li key={index}>{index}: {item}</li>
        ))}
      </ul>
    </div>
  );
}
