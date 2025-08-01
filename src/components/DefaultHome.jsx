import React from 'react';

const DefaultHome = () => {
  return (
    <div className="flex flex-col h-screen bg-gray-100">
      {/* Header */}
      <div className="bg-purple-600 text-white py-4 shadow-md text-center">
        <h1 className="text-2xl font-bold">Welcome to Password Vault Pro</h1>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-xl text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Manage Your Passwords Securely
          </h2>
          <p className="text-gray-600 mb-6">
            This application helps you securely store and manage your passwords with ease.
          </p>
          <ul className="text-gray-700 text-left mb-6 space-y-3">
            <li>
              <strong>Dashboard:</strong> View all your saved passwords. Navigate to the <strong>Dashboard</strong> page from the sidebar.
            </li>
            <li>
              <strong>Add Password:</strong> Add new passwords to your vault. Navigate to the <strong>Add Password</strong> page from the sidebar.
            </li>
            <li>
              <strong>Contact:</strong> You can also contact me by going to the <strong>Contact</strong> page from the sidebar.
            </li>
          </ul>
          <p className="text-gray-600">
            This application was created by <strong>Rohan</strong> to help you manage your passwords securely and efficiently.
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-200 py-3 text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} Password Vault Pro. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default DefaultHome;