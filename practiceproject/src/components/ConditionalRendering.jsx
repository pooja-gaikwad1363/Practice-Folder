import React, { useState } from 'react';

export default function ConditionalRendering() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(!isLoggedIn); // Toggle login status
  };

  return (
    <div className="p-6 text-center">
      <h1 className="text-2xl font-semibold">
        {isLoggedIn ? 'Welcome back, user!' : 'Please log in to continue.'}
      </h1>

      <button
        onClick={handleLogin}
        className="mt-4 px-5 py-2 bg-green-500 text-white rounded"
      >
        {isLoggedIn ? 'Logout' : 'Login'}
      </button>
    </div>
  );
}
