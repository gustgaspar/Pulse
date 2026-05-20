import React from 'react';
import { 
  LayoutDashboard, 
  Timer, 
  FileText, 
  Activity,
  User
} from 'lucide-react';
import GithubIcon from './GithubIcon';
import { playClickSound } from '../utils/audio';

export default function Sidebar({ currentTab, setCurrentTab, userProfile }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'github', label: 'GitHub Sync', icon: GithubIcon },
    { id: 'pomodoro', label: 'Pomodoro Focus', icon: Timer },
    { id: 'notepad', label: 'Study Notepad', icon: FileText },
  ];

  const handleTabChange = (tabId) => {
    playClickSound();
    setCurrentTab(tabId);
  };

  return (
    <aside className="sidebar">
      {/* Brand Header */}
      <div className="brand-header">
        <div className="logo-icon">
          <Activity size={20} color="var(--text-primary)" />
        </div>
        <span className="brand-name">PULSE</span>
      </div>

      {/* Navigation */}
      <nav className="nav-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => handleTabChange(item.id)}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} className="nav-icon" />
              <span>{item.label}</span>
              {isActive && <div className="active-indicator" />}
            </button>
          );
        })}
      </nav>

      {/* User Footer Profile */}
      <div className="user-profile-footer">
        <img 
          src={userProfile?.avatar_url || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80"} 
          alt={userProfile?.name || "Developer"} 
          className="user-avatar"
        />
        <div className="user-info">
          <span className="user-name">{userProfile?.name || "Developer Demo"}</span>
          <span className="user-role">@{userProfile?.login || "demo"}</span>
        </div>
      </div>

      {/* Styling specific to Sidebar */}
      <style>{`
        .sidebar {
          width: 260px;
          background: var(--bg-sidebar);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          padding: 2rem 1.5rem;
          min-height: 100vh;
        }

        .brand-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 3rem;
          padding-left: 0.5rem;
        }

        .logo-icon {
          width: 38px;
          height: 38px;
          border-radius: 6px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .brand-name {
          font-size: 1.25rem;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: var(--text-primary);
        }

        .nav-menu {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          flex: 1;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          background: transparent;
          border: none;
          color: var(--text-secondary);
          border-radius: 0.5rem;
          cursor: pointer;
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.95rem;
          transition: background-color var(--transition-fast), color var(--transition-fast);
          position: relative;
          text-align: left;
          width: 100%;
        }

        .nav-item:hover {
          background: rgba(255, 255, 255, 0.03);
          color: var(--text-primary);
        }

        .nav-item.active {
          background: var(--bg-card-hover);
          color: var(--text-primary);
          font-weight: 600;
        }

        .nav-icon {
          transition: transform var(--transition-fast);
        }

        .nav-item:hover .nav-icon {
          transform: scale(1.1);
        }

        .active-indicator {
          position: absolute;
          left: 0;
          top: 25%;
          height: 50%;
          width: 3px;
          background: var(--text-primary);
          border-radius: 0 3px 3px 0;
        }

        .user-profile-footer {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
        }

        .user-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(255, 255, 255, 0.1);
        }

        .user-info {
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        .user-name {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text-primary);
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        .user-role {
          font-size: 0.75rem;
          color: var(--text-muted);
          white-space: nowrap;
          text-overflow: ellipsis;
          overflow: hidden;
        }

        @media (max-width: 768px) {
          .sidebar {
            width: 100%;
            min-height: auto;
            border-right: none;
            border-bottom: 1px solid var(--border-color);
            padding: 1.5rem;
          }
          .brand-header {
            margin-bottom: 1.5rem;
          }
          .nav-menu {
            flex-direction: row;
            flex-wrap: wrap;
            margin-bottom: 1rem;
          }
          .nav-item {
            flex: 1;
            min-width: 120px;
            justify-content: center;
            padding: 0.65rem 0.5rem;
            font-size: 0.85rem;
            gap: 0.5rem;
          }
          .active-indicator {
            left: 25%;
            bottom: 0;
            top: auto;
            width: 50%;
            height: 3px;
            border-radius: 4px 4px 0 0;
          }
          .user-profile-footer {
            display: none; /* Hide profile in mobile sidebar top, we will display it in Dashboard */
          }
        }
      `}</style>
    </aside>
  );
}
