import React from 'react';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

import User from './getUser/User';
import AddUser from './addUser/AddUser';
import Update from './updateUser/Update';

function App() {
  const router = createBrowserRouter([
    {
      path: '/',
      element: <User />,
    },
    {
      path: '/adduser',
      element: <AddUser />,
    },
    {
      path: '/update/:id',
      element: <Update />,
    },
  ]);

  return (
    <div className="App">
      <h1>Full STACK MERN CRUD</h1>
      <RouterProvider router={router} />
      <Toaster position="top-right" /> 
    </div>
  );
}

export default App;
