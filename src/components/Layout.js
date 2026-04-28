import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';

const Layout = () => (
  <div className="app-layout">
    <Sidebar />
    <main className="page-content">
      <Outlet />
    </main>
  </div>
);

export default Layout;
