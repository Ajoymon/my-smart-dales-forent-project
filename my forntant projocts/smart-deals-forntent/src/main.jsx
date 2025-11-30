import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'



import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayouts from './components/layouts/RootLayouts.jsx';
import Home from './components/Home/Home.jsx';
import Allproducts from './components/AllProducts/Allproducts.jsx';
import AuthProvider from './contexts/AuthProvider.jsx';
import Register from './components/Register/Register.jsx';
import MyProducts from './components/MyProducts/MyProducts.jsx';
import MyBids from './components/mybids/MyBids.jsx';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    children: [
      {
        index: true,
        Component:Home
      },
      {
        path: 'allproducts',
        Component:Allproducts
      },
      {
        path: 'register',
      Component:Register  
      },
      {
        path: 'myproducts',
        Component:<MyProducts></MyProducts>
      },
      {
        path: 'mybids',
        Component:<MyBids></MyBids>
      }
    ],
    element: <div>Hello World</div>,
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />,
      </AuthProvider>
  </StrictMode>,
)
