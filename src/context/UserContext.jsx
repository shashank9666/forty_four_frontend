/* eslint-disable react-refresh/only-export-components */
// src/context/UserContext.jsx
import React, { createContext, useEffect, useState } from 'react';
import { userService } from '../api/userService';

export const UserContext = createContext(null);

const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await userService.getUsers();
      setUsers(res.data);
      setFilteredUsers(res.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError('Failed to fetch users. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const filtered = users.filter((u) => (u.name || '').toLowerCase().includes(term));
    setFilteredUsers(filtered);
  }, [searchTerm, users]);

  const addUser = async (newUser) => {
    try {
      const res = await userService.createUser(newUser);
      setUsers((prev) => [...prev, res.data.user]);
      return { success: true, data: res.data };
    } catch (err) {
      console.error('Error creating user:', err);
      return { success: false, error: err.response?.data?.message || 'Failed to create user' };
    }
  };

  const updateUser = async (id, data) => {
    try {
      const res = await userService.updateUser(id, data);
      if (res.data.changes > 0) {
        setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)));
      }
      return { success: true, data: res.data };
    } catch (err) {
      console.error('Error updating user:', err);
      return { success: false, error: err.response?.data?.message || 'Failed to update user' };
    }
  };

  const deleteUser = async (id) => {
    try {
      const res = await userService.deleteUser(id);
      if (res.data.changes > 0) {
        setUsers((prev) => prev.filter((u) => u.id !== id));
      }
      return { success: true, data: res.data };
    } catch (err) {
      console.error('Error deleting user:', err);
      return { success: false, error: err.response?.data?.message || 'Failed to delete user' };
    }
  };

  const value = {
    users,
    filteredUsers,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    addUser,
    updateUser,
    deleteUser,
    fetchUsers,
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

// Default export the component
export default UserProvider;

// Named export for convenience
export { UserProvider };