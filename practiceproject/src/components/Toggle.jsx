import React, { useState } from 'react'

export default function Toggle() {
const[textChange ,setTextChange] =useState(true)

  const handleToggle = () => {
    setTextChange(!textChange); // toggles true/false
  };

  return (
    <div className='text-center mt-10'>
      {textChange && <h1 className='py-10 font-bold'>Apple</h1>}

      <button
        onClick={handleToggle}
        className='bg-red-200 py-2 px-4 border rounded'
      >
        {textChange ? 'Hide' : 'Show'}
      </button>
    </div>
  );
}
  