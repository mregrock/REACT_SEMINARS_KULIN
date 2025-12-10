import React from 'react';
import UserList from './components/UserList';
import AxiosCancelDemo from './components/AxiosCancelDemo';

function App() {
  return (
    <div>
      <h1>User Management</h1>
      <UserList />
      <hr />
      <AxiosCancelDemo />
    </div>
  );
}

export default App;
