import React from 'react';

function Header({ toggleSidebar, collapsed }) {
  return (
    <header id="header" className={collapsed ? 'collapsed' : ''}>
      <i id="sidebarCollapseBtn" className="bi bi-list" onClick={toggleSidebar}></i>
      REEM AI Dashboard
    </header>
  );
}

export default Header;
