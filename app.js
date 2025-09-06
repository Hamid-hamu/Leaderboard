import React, { useState } from 'react';
import Sidebar from './Components/Sidebar';
import Header from './Components/Header';
import Footer from './Components/Footer';
import Home from './Components/Home';
import Profile from './Components/profile';
import Users from './Components/users';
import Analytics from './Components/Analytics';
import styles from './App.css'


function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [activePage, setActivePage] = useState('home');

  const toggleSidebar = () => {
    setCollapsed(!collapsed);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'home': return <Home />;
      case 'profile': return <Profile />;
      case 'users': return <Users />;
      case 'analytics': return <Analytics />;
      
      default: return <Home />;
    }
  };

  return (
    <div className={`d-flex flex-column ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <Sidebar active={activePage} setActive={setActivePage} collapsed={collapsed} />
      <Header toggleSidebar={toggleSidebar} collapsed={collapsed} />
      <main id="content" className={`flex-grow-1 ${collapsed ? 'collapsed' : ''}`}>
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

export default App;
