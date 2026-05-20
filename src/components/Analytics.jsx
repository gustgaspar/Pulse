import React, { useState } from 'react';
import { 
  Search, 
  RefreshCw, 
  AlertTriangle,
  User,
  MapPin,
  Users,
  Star,
  GitFork,
  ArrowLeft
} from 'lucide-react';
import GithubIcon from './GithubIcon';
import { playClickSound } from '../utils/audio';

export default function Analytics({ githubData, onSyncUsername, loading, error }) {
  const [usernameInput, setUsernameInput] = useState('');
  const { user, recentRepos } = githubData;

  const handleSubmit = (e) => {
    e.preventDefault();
    playClickSound();
    if (usernameInput.trim() !== '') {
      onSyncUsername(usernameInput.trim());
    }
  };

  const handleResetToDemo = () => {
    playClickSound();
    setUsernameInput('');
    onSyncUsername('demo');
  };

  return (
    <div className="analytics-view animate-slide-up">
      {/* Header */}
      <header className="analytics-header">
        <div>
          <h1>Integração GitHub</h1>
          <p>Conecte qualquer perfil público do GitHub para analisar linguagens, commits e repositórios em tempo real.</p>
        </div>
      </header>

      {/* Control Box */}
      <section className="solid-card sync-box-card">
        <form onSubmit={handleSubmit} className="sync-form">
          <div className="input-with-icon">
            <GithubIcon size={20} className="input-icon" />
            <input 
              type="text" 
              className="input-field github-input" 
              placeholder="Digite um usuário do GitHub (ex: torvalds)"
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              disabled={loading}
            />
          </div>
          <button type="submit" className="btn-primary sync-btn" disabled={loading}>
            {loading ? (
              <>
                <RefreshCw size={18} className="spin-animation" />
                <span>Sincronizando...</span>
              </>
            ) : (
              <>
                <Search size={18} />
                <span>Sincronizar</span>
              </>
            )}
          </button>
        </form>

        {usernameInput && (
          <button 
            onClick={handleResetToDemo}
            className="btn-secondary reset-btn"
            disabled={loading}
          >
            <ArrowLeft size={16} />
            <span>Voltar ao Modo Demo</span>
          </button>
        )}
      </section>

      {/* Error Message */}
      {error && (
        <div className="error-card animate-slide-up">
          <AlertTriangle size={24} color="var(--accent-rose)" />
          <div className="error-text">
            <h4>Ops! Erro de Sincronização</h4>
            <p>{error}</p>
          </div>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="skeleton-grid grid-2 animate-slide-up">
          <div className="solid-card skeleton-card profile-skeleton">
            <div className="skeleton-avatar glow-active" />
            <div className="skeleton-line title glow-active" />
            <div className="skeleton-line subtitle glow-active" />
            <div className="skeleton-line desc glow-active" />
            <div className="skeleton-line desc glow-active" />
          </div>
          <div className="solid-card skeleton-card repos-skeleton">
            <div className="skeleton-line title glow-active" />
            <div className="skeleton-item glow-active" />
            <div className="skeleton-item glow-active" />
            <div className="skeleton-item glow-active" />
          </div>
        </div>
      )}

      {/* Content Display (When not loading) */}
      {!loading && !error && (
        <div className="analytics-content-grid grid-2">
          {/* Profile Card */}
          <div className="solid-card profile-info-card">
            <div className="profile-hero">
              <img src={user.avatar_url} alt={user.name} className="profile-large-avatar" />
              <div className="profile-titles">
                <h2>{user.name}</h2>
                <span className="profile-handle">@{user.login}</span>
              </div>
            </div>

            <p className="profile-bio-text">{user.bio}</p>

            <div className="profile-stats-row">
              <div className="profile-substat">
                <Users size={16} />
                <span><strong>{user.followers}</strong> seguidores</span>
              </div>
              <div className="profile-substat">
                <Users size={16} />
                <span><strong>{user.following}</strong> seguindo</span>
              </div>
            </div>

            <div className="tech-badge-box">
              <h4>Metadados da Conta</h4>
              <ul className="meta-list">
                <li>Repositórios Públicos: <strong>{user.public_repos}</strong></li>
                <li>Estrelas obtidas nos repos: <strong>{user.total_stars}</strong></li>
                <li>Forks obtidos nos repos: <strong>{user.total_forks}</strong></li>
              </ul>
            </div>
            
            <a 
              href={`https://github.com/${user.login}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-secondary view-github-btn"
            >
              <GithubIcon size={18} />
              <span>Ver Perfil no GitHub</span>
            </a>
          </div>

          {/* Repo List Card */}
          <div className="solid-card repos-list-card">
            <div className="repos-card-header">
              <h3>Todos os Repositórios ({user.public_repos})</h3>
              <p>Ordenados por número de estrelas</p>
            </div>

            <div className="repos-list-scrollable">
              {recentRepos.map((repo) => (
                <div key={repo.name} className="repo-row-item">
                  <div className="repo-row-main">
                    <h5>{repo.name}</h5>
                    <p>{repo.description}</p>
                  </div>
                  <div className="repo-row-stats">
                    <span className="repo-lang-name">{repo.language}</span>
                    <span className="repo-stat"><Star size={12} /> {repo.stars}</span>
                    <span className="repo-stat"><GitFork size={12} /> {repo.forks}</span>
                  </div>
                </div>
              ))}
              {recentRepos.length === 0 && (
                <p className="no-repos-text">Nenhum repositório público encontrado.</p>
              )}
            </div>
          </div>
        </div>
      )}

      <style>{`
        .analytics-view {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .sync-box-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .sync-form {
          display: flex;
          gap: 1rem;
          width: 100%;
        }

        .input-with-icon {
          position: relative;
          flex: 1;
        }

        .input-icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
          pointer-events: none;
        }

        .github-input {
          padding-left: 2.75rem;
        }

        .sync-btn {
          flex-shrink: 0;
        }

        .reset-btn {
          align-self: flex-start;
          font-size: 0.85rem;
          padding: 0.5rem 1rem;
        }

        /* Spin Animation */
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .spin-animation {
          animation: spin 1s infinite linear;
        }

        /* Error Card */
        .error-card {
          background: rgba(244, 63, 94, 0.08);
          border: 1px solid rgba(244, 63, 94, 0.2);
          border-radius: 0.75rem;
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .error-text h4 {
          color: var(--accent-rose);
          font-size: 1rem;
          font-weight: 700;
          margin-bottom: 0.25rem;
        }

        .error-text p {
          color: var(--text-secondary);
          font-size: 0.85rem;
        }

        /* Skeletons */
        .skeleton-card {
          height: 320px;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .skeleton-avatar {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.03);
        }

        .skeleton-line {
          height: 12px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 4px;
        }

        .skeleton-line.title { width: 50%; height: 20px; }
        .skeleton-line.subtitle { width: 30%; }
        .skeleton-line.desc { width: 90%; }

        .skeleton-item {
          height: 48px;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 0.5rem;
          width: 100%;
        }

        /* Profile details */
        .profile-info-card {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: left;
        }

        .profile-hero {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .profile-large-avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          object-fit: cover;
          border: 2px solid rgba(255, 255, 255, 0.05);
        }

        .profile-titles h2 {
          font-size: 1.25rem;
          font-weight: 700;
        }

        .profile-handle {
          font-size: 0.85rem;
          color: var(--accent-cyan);
          font-family: var(--font-mono);
        }

        .profile-bio-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .profile-stats-row {
          display: flex;
          gap: 1.5rem;
        }

        .profile-substat {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.85rem;
          color: var(--text-secondary);
        }

        .tech-badge-box {
          background: rgba(15, 21, 36, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 0.5rem;
          padding: 1rem;
        }

        .tech-badge-box h4 {
          font-size: 0.85rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .meta-list {
          list-style: none;
          padding-left: 0;
          font-size: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          color: var(--text-secondary);
        }

        .meta-list strong {
          color: var(--text-primary);
        }

        .view-github-btn {
          width: 100%;
          justify-content: center;
          margin-top: auto;
          text-decoration: none;
        }

        /* Repos List */
        .repos-list-card {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          text-align: left;
          height: 480px;
        }

        .repos-list-scrollable {
          flex: 1;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          padding-right: 0.25rem;
        }

        .repo-row-item {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 0.5rem;
          padding: 0.85rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          transition: background-color var(--transition-fast);
        }

        .repo-row-item:hover {
          background: rgba(255, 255, 255, 0.03);
        }

        .repo-row-main h5 {
          font-size: 0.95rem;
          color: var(--text-primary);
          margin-bottom: 0.15rem;
        }

        .repo-row-main p {
          font-size: 0.75rem;
          color: var(--text-muted);
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .repo-row-stats {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-shrink: 0;
        }

        .repo-lang-name {
          font-size: 0.75rem;
          color: var(--text-secondary);
          background: rgba(255, 255, 255, 0.04);
          padding: 0.15rem 0.4rem;
          border-radius: 0.25rem;
          font-weight: 600;
        }

        .no-repos-text {
          font-size: 0.9rem;
          color: var(--text-muted);
          text-align: center;
          margin-top: 2rem;
        }

        @media (max-width: 768px) {
          .sync-form {
            flex-direction: column;
          }
          .reset-btn {
            width: 100%;
            justify-content: center;
          }
          .repos-list-card {
            height: 350px;
          }
        }
      `}</style>
    </div>
  );
}
