import React from 'react';

/**
 * UsersPage Component: Displays a list of users with edit and delete options.
 */
const UsersPage = ({ users, startEditing, deleteUser }) => (
  <div className="w-full max-w-4xl mx-auto">
    <h2 className="text-4xl font-bold text-white text-center mb-8">Manage Users</h2>
    {users && users.length > 0 ? (
      <div className="space-y-4">
        {users.map(user => (
          <div key={user.id} className="bg-slate-800 rounded-lg p-4 flex justify-between items-center shadow-md transition duration-300 hover:bg-slate-700">
            <div>
              <p className="text-xl font-semibold text-white">{user.name}</p>
              <p className="text-sm text-slate-400">ID: {user.id}</p>
            </div>
            <div className="space-x-2">
              <button onClick={() => startEditing(user)} className="bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-2 px-4 rounded-md transition duration-200">Edit</button>
              <button onClick={() => deleteUser(user.id)} className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition duration-200">Delete</button>
            </div>
          </div>
        ))}
      </div>
    ) : (
      <p className="text-slate-300 text-center mt-4">No users found. Add one to get started!</p>
    )}
  </div>
);

export default UsersPage;

