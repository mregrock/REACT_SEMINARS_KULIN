import React, { useState } from 'react';
import { useGetUsersQuery, useAddUserMutation, useUpdateUserMutation } from '../api/usersApi';

const UserList = () => {
  const { data: users, isLoading, isError } = useGetUsersQuery();
  const [addUser] = useAddUserMutation();
  const [updateUser] = useUpdateUserMutation();
  const [newUser, setNewUser] = useState({ name: '', email: '' });
  const [editingUser, setEditingUser] = useState(null);

  const handleAddUser = async (e) => {
    e.preventDefault();
    if (newUser.name && newUser.email) {
      await addUser(newUser);
      setNewUser({ name: '', email: '' });
    }
  };

  const handleUpdateUser = async (e) => {
    e.preventDefault();
    if (editingUser && editingUser.name && editingUser.email) {
      await updateUser(editingUser);
      setEditingUser(null);
    }
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error loading users</div>;

  return (
    <div>
      <h2>Users</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} ({user.email})
            <button onClick={() => setEditingUser(user)}>Edit</button>
          </li>
        ))}
      </ul>

      <h3>Add User</h3>
      <form onSubmit={handleAddUser}>
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
        />
        <button type="submit">Add</button>
      </form>

      {editingUser && (
        <>
          <h3>Edit User</h3>
          <form onSubmit={handleUpdateUser}>
            <input
              type="text"
              placeholder="Name"
              value={editingUser.name}
              onChange={(e) => setEditingUser({ ...editingUser, name: e.target.value })}
            />
            <input
              type="email"
              placeholder="Email"
              value={editingUser.email}
              onChange={(e) => setEditingUser({ ...editingUser, email: e.target.value })}
            />
            <button type="submit">Update</button>
            <button type="button" onClick={() => setEditingUser(null)}>Cancel</button>
          </form>
        </>
      )}
    </div>
  );
};

export default UserList;