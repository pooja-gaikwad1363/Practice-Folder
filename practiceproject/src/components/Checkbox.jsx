import React, { useState } from 'react';

export default function Checkbox() {
  const skills = ["PHP", "HTML", "JS", "Node", "ExpressJS", "React"];
  const [selected, setSelected] = useState([]);

  const handleCheckbox = (event) => {
    const { value, checked } = event.target; //destruring

    if (checked) {
      // Add skill to selected list
      setSelected([...selected, value]);
    } else {
      // Remove skill from selected list
      setSelected(selected.filter((skill) => skill !== value));
    }
  };

  return (
    <div>
      <h3>Select Your Skills:</h3>
      {skills.map((skill, index) => (
        <div key={index}>
          <label>
            <input
              type='checkbox'
              value={skill}
              checked={selected.includes(skill)}
              onChange={handleCheckbox}
            />
            {skill}
          </label>
        </div>
      ))}

      <p>
        <strong>Selected Skills:</strong>{' '}
        {selected.length ? selected.join(', ') : 'None'}
      </p>
    </div>
  );
}




// *******One checkbox Handle*******
// import React, { useState } from 'react';

// export default function CheckboxExample() {
//   const [isChecked, setIsChecked] = useState(false);

//   const handleChange = (e) => {
//     setIsChecked(e.target.checked);
//   };

//   return (
//     <div>
//       <label> 
//         <input 
//           type="checkbox" 
//           checked={isChecked} 
//           onChange={handleChange} 
//         />
//        Accept Terms & Conditions
//       </label>
//       <p>{isChecked ? "✅ Accepted" : "❌ Not Accepted"}</p>
//     </div>
//   );
// }
