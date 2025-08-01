import React from 'react';
import { MdOutlineRestaurantMenu } from "react-icons/md";
import { NavLink } from 'react-router-dom';
import { RiDashboardFill } from "react-icons/ri";
import { IoMdAdd } from "react-icons/io";
import { BiLogOut } from "react-icons/bi";
import { FaHome } from "react-icons/fa";
import { IoIosContact } from "react-icons/io";

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <div
      className={`fixed top-0 left-0 h-full bg-white text-gray-800 w-64 transform ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } transition-transform duration-300 ease-in-out z-50 shadow-lg`}
    >
      {/* Header with Close Button */}
      <div className="p-4 flex justify-between items-center border-b border-gray-300">
        <span className="text-lg font-bold">Menu</span>
        <button
          className="text-gray-800 hover:text-gray-600 focus:outline-none"
          onClick={onClose}
        >
          <MdOutlineRestaurantMenu className="h-6 w-6" />
        </button>
      </div>

      {/* Sidebar Links */}
      <ul className="p-4 space-y-3">
      <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center p-2 rounded ${
                isActive ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-100'
              }`
            }
            onClick={onClose}
          >
            <FaHome className="mr-2" />
            Home Page
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `flex items-center p-2 rounded ${
                isActive ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-100'
              }`
            }
            onClick={onClose}
          >
            <RiDashboardFill className="mr-2" />
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/addpassword"
            className={({ isActive }) =>
              `flex items-center p-2 rounded ${
                isActive ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-100'
              }`
            }
            onClick={onClose}
          >
            <IoMdAdd className="mr-2" />
            Add Password
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `flex items-center p-2 rounded ${
                isActive ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-100'
              }`
            }
            onClick={onClose}
          >
            <IoIosContact className="mr-2" />
            Contact Us
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              `flex items-center p-2 rounded ${
                isActive ? 'bg-purple-100 text-purple-700' : 'hover:bg-gray-100'
              }`
            }
            onClick={onClose}
          >
            <BiLogOut className="mr-2" />
            Logout
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;