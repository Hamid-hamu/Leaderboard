import React from 'react';

function Sidebar({ active, setActive, collapsed }) {
  const navItems = [
    { id: 'home', icon: 'house-door-fill', label: 'Home' },
    { id: 'profile', icon: 'person-circle', label: 'Profile' },
    { id: 'users', icon: 'people-fill', label: 'Users' },
    { id: 'analytics', icon: 'bar-chart-fill', label: 'Analytics' },
    { id: 'settings', icon: 'gear-fill', label: 'Settings' },
  ];

  return (
    <nav id="sidebar" className={collapsed ? 'collapsed' : ''}>
      <ul className="nav flex-column px-2">
        {navItems.map(item => (
          <li className="nav-item" key={item.id}>
            <button
              className={`nav-link btn w-100 text-start ${active === item.id ? 'active' : ''}`}
              onClick={() => setActive(item.id)}
            >
              <i className={`bi bi-${item.icon}`}></i> {item.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default Sidebar;
