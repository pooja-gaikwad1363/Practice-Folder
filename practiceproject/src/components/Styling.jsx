import React, { useState } from 'react';

export default function Styling() {
  const [changeColor, setChangeColor] = useState({
    backgroundColor: '',
    color: ''
  });

  let ChangeStyle = (bgColor, textColor) => {
    setChangeColor({
      backgroundColor: bgColor,
      color: textColor
    });
  };

  return (
    <div
      className='shadow-2xl w-[350px] mx-auto m-5 p-2'
      style={changeColor} // Apply dynamic style here
    >
      <img src='https://m.media-amazon.com/images/I/719+6r2sdcL._UF1000,1000_QL80_.jpg' alt='baby' />
      <div>
        <h1 className='text-2xl font-bold p-1'>Hello Baby</h1>
        <p className='p-3'>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque quo iure,
          deserunt cum suscipit aperiam optio quis minus est pariatur similique corrupti,
          nam perferendis facilis autem eveniet eius, accusamus odit?
        </p>
      </div>
      <button
        onClick={() => ChangeStyle('red', 'white')}
        className='border p-3 m-2'
      >
        Change to Red
      </button>
      <button
        onClick={() => ChangeStyle('green', 'yellow')}
        className='border p-3'
      >
        Change to Green
      </button>
    </div>
  );
}
