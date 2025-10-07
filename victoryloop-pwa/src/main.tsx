import React from 'react';
import ReactDOM from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import App from './App';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Readings from './pages/Readings';
import Payments from './pages/Payments';
import Devices from './pages/Devices';
import Clinician from './pages/Clinician';
import Meds from './pages/Meds';
import PairBridge from './pages/PairBridge';
import Scan from './pages/Scan';
import './i18n';

const router = createBrowserRouter([
  { path:'/', element:<App/>, children:[
    { index:true, element:<Dashboard/> },
    { path:'login', element:<Login/> },
    { path:'register', element:<Register/> },
    { path:'readings', element:<Readings/> },
    { path:'payments/*', element:<Payments/> },
    { path:'devices', element:<Devices/> },
    { path:'clinician', element:<Clinician/> },
    { path:'meds', element:<Meds/> },
    { path:'pair-bridge', element:<PairBridge/> },
    { path:'scan', element:<Scan/> },
  ]}
]);
ReactDOM.createRoot(document.getElementById('root')!).render(<RouterProvider router={router} />)

