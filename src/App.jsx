import React, { useState, useEffect } from 'react';
import axios from 'axios';

// --- Axios Configuration ---
const apiClient = axios.create({
  baseURL: 'http://localhost:8081/api/v1', // Your Spring Boot backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Components ---

/**
 * HomePage Component: The main landing page view.
 */
const HomePage = () => (
  <div className="text-center py-16">
    <h1 className="text-5xl font-bold text-white">Sandul</h1>
    <p className="text-slate-300 mt-4 text-lg">A React front-end connected to a Spring Boot back-end.</p>
  </div>
);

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
    const processedValue = name === 'id' ? value.replace(/\D/g, '') : value;
    setFormData((prevData) => ({ ...prevData, [name]: processedValue }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && (isEditing || formData.id)) {
      if (isEditing) {
        updateUser({ ...formData, id: parseInt(formData.id, 10) });
        setMessage(`Successfully updated user: ${formData.name}`);
      } else {
        addUser({ ...formData, id: parseInt(formData.id, 10) });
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


/**
 * Main App Component: The root of the application, managing state and views.
 */
function App() {
  const [page, setPage] = useState('home');
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const response = await apiClient.get('/getusers');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  // Fetch users when the users page is navigated to
  useEffect(() => {
    if (page === 'users') {
      fetchUsers();
    }
  }, [page]);

  const addUser = async (user) => {
    try {
      await apiClient.post('/adduser', user);
      setPage('users'); // Switch to users page which will trigger a fetch
    } catch (error) {
      console.error('Error adding user:', error);
    }
  };
  
  const updateUser = async (updatedUser) => {
    try {
      await apiClient.put('/updateuser', updatedUser);
      setCurrentUser(null);
      setPage('users');
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const deleteUser = async (id) => {
    try {
        const userToDelete = users.find(user => user.id === id);
        if (userToDelete) {
            await apiClient.delete('/deleteuser', { data: userToDelete });
            fetchUsers(); // Refetch users after deletion
        }
    } catch (error) {
        console.error('Error deleting user:', error);
    }
  };
  
  const startEditing = (user) => {
    setCurrentUser(user);
    setPage('userForm'); // Go to the form page to edit
  };

  const navigate = (targetPage) => {
    setCurrentUser(null);
    setPage(targetPage);
  }

  const renderPage = () => {
    switch(page) {
      case 'home':
        return <HomePage />;
      case 'userForm':
        return <UserForm addUser={addUser} currentUser={currentUser} updateUser={updateUser} setCurrentUser={setCurrentUser} />;
      case 'users':
        return <UsersPage users={users} startEditing={startEditing} deleteUser={deleteUser} />;
      default:
        return <HomePage />;
    }
  }

  return (
    <>
      <style>{`
        #root { width: 100%; max-width: none; margin: 0; padding: 0; }
        body { place-items: normal; }
      `}</style>
      <div className="min-h-screen bg-slate-900 w-full font-sans text-white">
        
        <header className="py-8 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 py-2">
            Arunasiri Modifications
          </h1>
        </header>

        <nav className="w-full bg-slate-800 p-4 mb-10 shadow-lg sticky top-0 z-10">
          <ul className="flex justify-center items-center space-x-4 md:space-x-8">
            <li><button onClick={() => navigate('home')} className={`font-medium text-lg px-4 py-2 rounded-md transition duration-300 ${page === 'home' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-700'}`}>Home</button></li>
            <li><button onClick={() => navigate('userForm')} className={`font-medium text-lg px-4 py-2 rounded-md transition duration-300 ${page === 'userForm' && !currentUser ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-700'}`}>Add User</button></li>
            <li><button onClick={() => navigate('users')} className={`font-medium text-lg px-4 py-2 rounded-md transition duration-300 ${page === 'users' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-300 hover:bg-slate-700'}`}>Users</button></li>
          </ul>
        </nav>

        <main className="w-full px-6 pb-12">
          {renderPage()}
        </main>
        
      </div>
    </>
  );
}

export default App;

