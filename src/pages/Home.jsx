import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { IoMenu } from "react-icons/io5";
import { Outlet } from 'react-router-dom'; 

const Home = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content */}
      <div
        className={`flex-1 transition-all duration-300 ${
          isSidebarOpen ? 'ml-64' : 'ml-0'
        }`}
      >
        {/* Header */}
        <div className="bg-white shadow p-4 flex items-center">
          {/* Menu Button */}
          <button
            className="text-gray-800 hover:text-gray-600 focus:outline-none text-3xl"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            {isSidebarOpen ? "" : <IoMenu />}
          </button>
          <h1 className="ml-4 text-xl font-bold">Rohan's Password Manager</h1>
        </div>

        {/* Page Content */}
        <div className="p-6">
          <Outlet /> 
        </div>
      </div>
    </div>
  );
};

export default Home;