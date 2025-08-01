import axios from 'axios';
import React, { useRef, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const AddPassword = () => {
  const websiteName = useRef();
  const userName = useRef();
  const password = useRef();
  const [showPassword, setShowPassword] = useState(false);

  const clearFields = () => {
    websiteName.current.value = '';
    userName.current.value = '';
    password.current.value = '';
  };

  const handleClick = async (e) => {
    e.preventDefault();
    if (!websiteName.current.value || !userName.current.value || !password.current.value) {
      alert('Please fill all the fields!');
      return;
    }

    const newData = {
      websiteName: websiteName.current.value,
      userName: userName.current.value,
      password: password.current.value,
    };

    try {
      await axios.post('http://localhost:5000/api/passwords', newData);
      alert('Password added successfully!');
      clearFields();
    } catch (error) {
      console.error('Error adding password:', error);
      alert('Failed to add password.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4 text-center">Add Password</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Website"
            ref={websiteName}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <input
            type="text"
            placeholder="Username"
            ref={userName}
            className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Password"
              ref={password}
              className="w-full px-4 py-2 border rounded pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-4 flex items-center text-gray-500 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
            onClick={handleClick}
          >
            Save
          </button>
        </form>
        <p className="mt-4 text-sm text-gray-600 text-center">
          Save your passwords securely and easily.
        </p>
      </div>
    </div>
  );
};

export default AddPassword;