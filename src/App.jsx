
import './App.css'
import { RouterProvider } from 'react-router-dom'
import Router from './router/Router'
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    if (user?.expiry && Date.now() > user.expiry) {
      dispatch(logout());
    }
  }, []);

  return (
    <>
      <RouterProvider router={Router}/>
    </>
  )
}

export default App
