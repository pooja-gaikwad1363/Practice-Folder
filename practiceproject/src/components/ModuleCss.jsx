import React, { useState } from 'react';
import styles from './Styling.module.css';

export default function ModuleCss() {
  const [activeStyle, setActiveStyle] = useState('');

  return (
    <div className={`${styles.container} `}>
      <img
        src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLOTWJjtBPQgc6FR49YCEre4mt_RNHdVlnumT1XZzYYMI4graa2yubmGNUrWFY3wmLWsg&usqp=CAU'
        alt='baby'
      />
      <div>
        <h1 className={styles.title}>Hello Baby</h1>
        <p className={`${styles.description} ${styles[activeStyle]}`}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque quo iure,
          deserunt cum suscipit aperiam optio quis minus est pariatur similique corrupti,
          nam perferendis facilis autem eveniet eius, accusamus odit?
        </p>
      </div>
      <button
        className={styles.button}
        onClick={() => setActiveStyle('redBackground')}
      >
        Change to Red
      </button>
      <button
        className={styles.button}
        onClick={() => setActiveStyle('greenBackground')}
      >
        Change to Green
      </button>
    </div>
  );
}
