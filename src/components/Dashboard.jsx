import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

const Dashboard = () => {
  const [storedPassword, setStoredPassword] = useState([]);
  const [showPassword, setShowPassword] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({});
  const [showEditPassword, setShowEditPassword] = useState(false);

  // Fetch passwords from the backend
  const fetchPasswords = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/passwords');
      setStoredPassword(response.data);
    } catch (error) {
      console.error('Error fetching passwords:', error);
    }
  };

  useEffect(() => {
    fetchPasswords();
  }, []);

  // Toggle password visibility
  const togglePassword = (index) => {
    const updated = [...showPassword];
    updated[index] = !updated[index];
    setShowPassword(updated);
  };

  // Handle delete functionality
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/passwords/${id}`);
      setStoredPassword(storedPassword.filter((item) => item._id !== id));
      alert('Password deleted successfully!');
    } catch (error) {
      console.error('Error deleting password:', error);
      alert('Failed to delete password.');
    }
  };

  // Handle edit functionality
  const handleEdit = (item) => {
    setEditMode(true);
    setEditData(item);
  };

  // Handle save after editing
  const handleSave = async () => {
    try {
      await axios.put(`http://localhost:5000/api/passwords/${editData._id}`, editData);
      setStoredPassword(
        storedPassword.map((item) =>
          item._id === editData._id ? editData : item
        )
      );
      setEditMode(false);
      setEditData({});
      alert('Password updated successfully!');
    } catch (error) {
      console.error('Error updating password:', error);
      alert('Failed to update password.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-6">Your Saved Passwords</h2>
      <div className="w-full max-w-2xl space-y-5">
        {storedPassword.length === 0 ? (
          <p className="text-gray-600 text-center">No passwords saved.</p>
        ) : (
          storedPassword.map((item, index) => (
            <div key={index} className="bg-white shadow rounded-lg p-5">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-lg font-semibold text-blue-600">
                  {item.websiteName || 'Untitled Website'}
                </h3>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-100 rounded hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item._id)}
                    className="px-3 py-1 text-sm font-medium text-red-600 bg-red-100 rounded hover:bg-red-200 focus:outline-none focus:ring-2 focus:ring-red-500"
                  >
                    Delete
                  </button>
                </div>
              </div>
              <p className="mb-1 text-gray-700">
                <span className="font-medium">Username:</span> {item.userName}
              </p>
              <div className="flex justify-between items-center bg-gray-100 p-2 rounded">
                <p className="text-gray-800 tracking-wide">
                  <span className="font-medium">Password:</span>{' '}
                  {showPassword[index] ? item.password : '••••••••'}
                </p>
                <button
                  onClick={() => togglePassword(index)}
                  className="text-gray-600 hover:text-black focus:outline-none focus:ring-2 focus:ring-gray-400 rounded"
                >
                  {showPassword[index] ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Edit Modal */}
      {editMode && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-6">Edit Password</h3>
            <form className="space-y-5">
              <input
                type="text"
                value={editData.websiteName}
                onChange={(e) =>
                  setEditData({ ...editData, websiteName: e.target.value })
                }
                placeholder="Website Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <input
                type="text"
                value={editData.userName}
                onChange={(e) =>
                  setEditData({ ...editData, userName: e.target.value })
                }
                placeholder="Username"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <div className="relative">
                <input
                  type={showEditPassword ? 'text' : 'password'}
                  value={editData.password}
                  onChange={(e) =>
                    setEditData({ ...editData, password: e.target.value })
                  }
                  placeholder="Password"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <button
                  type="button"
                  onClick={() => setShowEditPassword(!showEditPassword)}
                  className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700 focus:outline-none"
                >
                  {showEditPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className="px-4 py-2 bg-gray-300 rounded-lg hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;