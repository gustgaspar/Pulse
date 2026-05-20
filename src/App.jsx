import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Pomodoro from './components/Pomodoro';
import Notepad from './components/Notepad';
import Analytics from './components/Analytics';
import { fetchGitHubMetrics } from './utils/githubApi';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [pomodoroSessions, setPomodoroSessions] = useState(0);
  const [githubData, setGithubData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Sync / Load Initial Profile (Demo)
  useEffect(() => {
    syncGitHubProfile('demo');
  }, []);

  const syncGitHubProfile = async (username) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchGitHubMetrics(username);
      setGithubData(data);
    } catch (err) {
      setError(err.message || 'Houve um erro desconhecido ao carregar o perfil.');
    } finally {
      setLoading(false);
    }
  };

  const handlePomodoroComplete = () => {
    setPomodoroSessions((prev) => prev + 1);
  };

  return (
    <div className="app-container">
      {/* Navigation Sidebar */}
      <Sidebar 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        userProfile={githubData?.user}
      />

      {/* Main Workspace Area */}
      <main className="main-content">
        {loading && !githubData ? (
          <div className="main-loading-screen animate-slide-up">
            <div className="spinner glow-active" />
            <p>Carregando Workspace...</p>
          </div>
        ) : error && !githubData ? (
          <div className="main-error-screen animate-slide-up">
            <h2>Erro de Conexão</h2>
            <p>{error}</p>
            <button 
              className="btn-primary" 
              onClick={() => syncGitHubProfile('demo')}
              style={{ marginTop: '1rem' }}
            >
              Carregar Dados de Demonstração
            </button>
          </div>
        ) : (
          <>
            {/* Render channels with CSS display toggling to preserve background timers */}
            <div style={{ display: currentTab === 'dashboard' ? 'block' : 'none' }}>
              {githubData && (
                <Dashboard 
                  githubData={githubData} 
                  pomodoroSessions={pomodoroSessions} 
                />
              )}
            </div>

            <div style={{ display: currentTab === 'github' ? 'block' : 'none' }}>
              {githubData && (
                <Analytics 
                  githubData={githubData} 
                  onSyncUsername={syncGitHubProfile} 
                  loading={loading} 
                  error={error} 
                />
              )}
            </div>

            <div style={{ display: currentTab === 'pomodoro' ? 'block' : 'none' }}>
              <Pomodoro 
                onSessionComplete={handlePomodoroComplete} 
              />
            </div>

            <div style={{ display: currentTab === 'notepad' ? 'block' : 'none' }}>
              <Notepad />
            </div>
          </>
        )}
      </main>

      <style>{`
        .main-loading-screen, .main-error-screen {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: calc(100vh - 100px);
          gap: 1.5rem;
          color: var(--text-secondary);
        }

        .spinner {
          width: 50px;
          height: 50px;
          border: 4px solid rgba(255, 255, 255, 0.05);
          border-top-color: var(--accent-cyan);
          border-radius: 50%;
          animation: spin 1s infinite linear, pulse-glow 2s infinite ease-in-out;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .tab-error {
          padding: 3rem;
          text-align: center;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
}
