import React, { useState } from 'react'

export default function Form() {
  let[name,setName]=useState('');
    let[email,setEmail]=useState('')
      let[password,setPassword]=useState('')

      const handleSubmit = (e) => {
  e.preventDefault();
  console.log("Submitted:", { name, email, password });

  setName('');
  setEmail('');
  setPassword('');
};
  return (
    <form onSubmit={handleSubmit} className='max-w-[400px] mx-auto p-5 border-1 border-gray-300 shadow-lg rounded-md'>
      <input type="text" placeholder='enter user name'name='name'value={name}className='border-1 p-3 m-5' onChange={(e)=>setName(e.target.value)}/><br/>
      <input type="email" placeholder='enter email' name='email'className='border-1 p-3 m-5' value={email} onChange={(e)=>setEmail(e.target.value)}/><br/>
      <input type='password'placeholder='enter password'name='password'className='border-1 p-3 m-5'value={password} onChange={(e)=>setPassword(e.target.value)}/><br/>

      <button className='bg-[#ccc] px-5 py-2 m-5'>submit</button>


      <div className='max-w-[400px] h-[300px] bg-blue-100 border-1'>
        <h1>{name}</h1>
          <h1>{email}</h1>
            <h1>{password}</h1>
      </div>
    </form>
  )
}
