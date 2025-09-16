import React, { useState, useEffect } from 'react';

/**
 * UserForm Component: A form to add or update a user.
 */
function UserForm({ addUser, currentUser, updateUser, setCurrentUser }) {
  const [formData, setFormData] = useState({ name: '', id: '' });
  const [message, setMessage] = useState('');
  const isEditing = !!currentUser;

  // When currentUser changes, populate the form for editing
  useEffect(() => {
    if (isEditing) {
      setFormData({ name: currentUser.name, id: currentUser.id });
    } else {
      setFormData({ name: '', id: '' });
    }
  }, [currentUser, isEditing]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // For the ID field, ensure the value is a number
    const processedValue = name === 'id' ? value.replace(/\D/g, '') : value;
    setFormData((prevData) => ({ ...prevData, [name]: processedValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && (isEditing || formData.id)) {
      if (isEditing) {
        updateUser({ ...formData, id: parseInt(formData.id) });
        setMessage(`Successfully updated user: ${formData.name}`);
      } else {
        addUser({ ...formData, id: parseInt(formData.id) });
        setMessage(`Successfully added user: ${formData.name}`);
      }
      setFormData({ name: '', id: '' }); // Clear form
    } else {
      setMessage('Please fill out all fields.');
    }
    setTimeout(() => {
        setMessage('');
        if (setCurrentUser) setCurrentUser(null); // Clear editing state
    }, 2000);
  };

  return (
    <div className="bg-slate-800 border border-slate-600 rounded-lg p-8 shadow-lg w-full max-w-md mx-auto">
      <h2 className="text-3xl font-bold text-white mb-6 text-center">{isEditing ? 'Edit User' : 'Add a New User'}</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="id" className="block text-sm font-medium text-slate-300 mb-2">
            ID
          </label>
          <input
            type="text"
            id="id"
            name="id"
            value={formData.id}
            onChange={handleChange}
            readOnly={isEditing}
            className={`w-full bg-slate-700 border border-slate-500 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200 ${isEditing ? 'cursor-not-allowed bg-slate-600' : ''}`}
            placeholder="Enter user ID (e.g., 123)"
            autoComplete="off"
          />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full bg-slate-700 border border-slate-500 text-white rounded-md px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition duration-200"
            placeholder="Enter user name"
            autoComplete="off"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md transition duration-300 ease-in-out transform hover:scale-105"
        >
          {isEditing ? 'Update User' : 'Add User'}
        </button>
      </form>
      {message && (
        <p className={`mt-4 text-center text-sm ${message.includes('Successfully') ? 'text-green-400' : 'text-red-400'}`}>
          {message}
        </p>
      )}
    </div>
  );
}

export default UserForm;

