import { useState, useEffect } from 'react';
import './App.css';
import Homepage from './components/homepage';
import Login from './components 2/login';
import Register from './components 2/register';
import Post from './components/post';
import Edit from './components/Edit';
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom';
import { UserContext } from './context/userConText';
import AuthWrapper from './components/AuthWrapper';
function App() {
  const [LoggedUser, setLoggedUser] = useState(localStorage.getItem("hello"));
  

  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route path='/homepage' element={<AuthWrapper><Homepage /></AuthWrapper>} />
        <Route path='/post' element={<AuthWrapper><Post /></AuthWrapper>} />
        <Route path='/edit' element={<AuthWrapper><Edit /></AuthWrapper>} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/' element={<Register />} />
      </>
    )
  );

  return (
    <UserContext.Provider value={{ LoggedUser, setLoggedUser }}>
      <RouterProvider router={router} />
    </UserContext.Provider>
  );
}

export default App;
