import React from 'react';
import { 
  FolderGit2, 
  GitCommit, 
  Star, 
  Flame, 
  GitFork,
  ArrowUpRight
} from 'lucide-react';

export default function Dashboard({ githubData, pomodoroSessions }) {
  const { user, languages, commitsByDay, recentRepos } = githubData;

  // Calculate sum of commits in current data
  const totalRecentCommits = Object.values(commitsByDay).reduce((a, b) => a + b, 0);

  // SVG Doughnut Chart Calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius; // ~376.99
  let accumulatedPercentage = 0;

  return (
    <div className="dashboard-view animate-slide-up">
      {/* Welcome Banner */}
      <header className="dashboard-header">
        <div>
          <h1>Olá, {user.name}!</h1>
          <p>Seu centro de produtividade está ativo. Veja suas estatísticas de código recentes.</p>
        </div>
        <div className="header-status">
          <Flame size={20} color="var(--text-primary)" />
          <span>Foco Hoje: <strong>{pomodoroSessions * 25} min</strong> ({pomodoroSessions} {pomodoroSessions === 1 ? 'sessão' : 'sessões'})</span>
        </div>
      </header>

      {/* Metrics Row */}
      <section className="metrics-grid">
        <div className="solid-card metric-card">
          <div className="metric-icon cyan">
            <FolderGit2 size={24} />
          </div>
          <div className="metric-data">
            <span className="metric-title">Repositórios</span>
            <span className="metric-value">{user.public_repos}</span>
          </div>
        </div>

        <div className="solid-card metric-card">
          <div className="metric-icon purple">
            <GitCommit size={24} />
          </div>
          <div className="metric-data">
            <span className="metric-title">Commits Recentes</span>
            <span className="metric-value">{totalRecentCommits}</span>
          </div>
        </div>

        <div className="solid-card metric-card">
          <div className="metric-icon yellow">
            <Star size={24} />
          </div>
          <div className="metric-data">
            <span className="metric-title">Estrelas Totais</span>
            <span className="metric-value">{user.total_stars}</span>
          </div>
        </div>

        <div className="solid-card metric-card">
          <div className="metric-icon emerald">
            <GitFork size={24} />
          </div>
          <div className="metric-data">
            <span className="metric-title">Forks Obtidos</span>
            <span className="metric-value">{user.total_forks}</span>
          </div>
        </div>
      </section>

      {/* Charts Grid */}
      <section className="charts-grid grid-2">
        {/* SVG Commit Frequency Chart */}
        <div className="solid-card chart-card">
          <div className="chart-header">
            <h3>Frequência de Commits</h3>
            <span className="chart-subtitle">Commits capturados nos últimos eventos</span>
          </div>
          
          <div className="bar-chart-container">
            <svg viewBox="0 0 500 240" className="bar-chart-svg">
              {/* Grid Lines */}
              <line x1="50" y1="40" x2="480" y2="40" className="chart-grid-line" />
              <line x1="50" y1="100" x2="480" y2="100" className="chart-grid-line" />
              <line x1="50" y1="160" x2="480" y2="160" className="chart-grid-line" />
              <line x1="50" y1="200" x2="480" y2="200" className="chart-axis-line" />

              {/* Bar Elements */}
              {Object.entries(commitsByDay).map(([day, val], idx) => {
                const maxVal = Math.max(...Object.values(commitsByDay), 10);
                const chartHeight = 150; // max height of bars
                const barHeight = (val / maxVal) * chartHeight;
                const barWidth = 32;
                const spacing = 60;
                const x = 70 + idx * spacing;
                const y = 200 - barHeight;
                const gradientId = `bar-grad-${idx}`;

                return (
                  <g key={day} className="bar-group">
                    {/* Gradient definition */}
                    <defs>
                      <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--text-secondary)" />
                        <stop offset="100%" stopColor="var(--border-focus)" />
                      </linearGradient>
                    </defs>

                    {/* Main Bar */}
                    <rect 
                      x={x} 
                      y={y} 
                      width={barWidth} 
                      height={Math.max(barHeight, 4)} 
                      rx={4} 
                      fill={`url(#${gradientId})`}
                      className="bar-rect"
                    />

                    {/* Value text above bar */}
                    <text 
                      x={x + barWidth / 2} 
                      y={y - 8} 
                      textAnchor="middle" 
                      className="chart-value-text"
                    >
                      {val}
                    </text>

                    {/* Day label */}
                    <text 
                      x={x + barWidth / 2} 
                      y={222} 
                      textAnchor="middle" 
                      className="chart-axis-text"
                    >
                      {day.substring(0, 3)}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>

        {/* SVG Donut Language Chart */}
        <div className="solid-card chart-card">
          <div className="chart-header">
            <h3>Linguagens Predominantes</h3>
            <span className="chart-subtitle">Composição com base em repositórios ativos</span>
          </div>

          <div className="donut-chart-wrapper">
            <div className="donut-svg-container">
              <svg viewBox="0 0 200 200" className="donut-chart-svg">
                {/* Background Ring */}
                <circle 
                  cx="100" 
                  cy="100" 
                  r={radius} 
                  fill="transparent" 
                  stroke="rgba(255,255,255,0.03)" 
                  strokeWidth="16" 
                />

                {/* Segments */}
                {languages.map((lang, idx) => {
                  const strokeLength = (lang.value / 100) * circumference;
                  const strokeOffset = circumference - (accumulatedPercentage / 100) * circumference;
                  accumulatedPercentage += lang.value;

                  return (
                    <circle
                      key={lang.name}
                      cx="100"
                      cy="100"
                      r={radius}
                      fill="transparent"
                      stroke={lang.color}
                      strokeWidth="16"
                      strokeDasharray={`${strokeLength} ${circumference - strokeLength}`}
                      strokeDashoffset={strokeOffset}
                      transform="rotate(-90 100 100)"
                      strokeLinecap={lang.value > 3 ? "round" : "butt"}
                      className="donut-segment"
                    />
                  );
                })}
              </svg>
              {/* Centered Profile Picture inside Donut */}
              <div className="donut-center-image">
                <img src={user.avatar_url} alt={user.name} />
              </div>
            </div>

            {/* Language Legend */}
            <div className="donut-legend">
              {languages.map((lang) => (
                <div key={lang.name} className="legend-item">
                  <span className="legend-dot" style={{ backgroundColor: lang.color }} />
                  <span className="legend-name">{lang.name}</span>
                  <span className="legend-value">{lang.value}%</span>
                </div>
              ))}
              {languages.length === 0 && (
                <p className="no-data-text">Sem dados de linguagem.</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Repository Highlights */}
      <section className="dashboard-repos">
        <div className="section-header">
          <h2>Repositórios de Destaque</h2>
          <p>Projetos com maior número de estrelas e engajamento</p>
        </div>

        <div className="repos-grid grid-2">
          {recentRepos.map((repo) => (
            <a 
              key={repo.name} 
              href={`https://github.com/${user.login}/${repo.name}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="solid-card repo-item-card"
            >
              <div className="repo-info-main">
                <div className="repo-title-row">
                  <h4>{repo.name}</h4>
                  <ArrowUpRight size={16} className="arrow-icon" />
                </div>
                <p className="repo-desc">{repo.description}</p>
              </div>

              <div className="repo-meta-row">
                <span className="repo-lang-pill">
                  <span className="repo-lang-dot" style={{ 
                    backgroundColor: 
                      repo.language === 'JavaScript' ? '#f7df1e' : 
                      repo.language === 'TypeScript' ? '#3178c6' : 
                      repo.language === 'React' ? '#61dafb' : 
                      repo.language === 'Node.js' ? '#339933' : '#a855f7'
                  }} />
                  {repo.language}
                </span>
                
                <div className="repo-stats-pills">
                  <span className="repo-stat"><Star size={14} /> {repo.stars}</span>
                  <span className="repo-stat"><GitFork size={14} /> {repo.forks}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      <style>{`
        .dashboard-view {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
        }

        .dashboard-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-status {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.2rem;
          background: rgba(245, 158, 11, 0.08);
          border: 1px solid rgba(245, 158, 11, 0.2);
          border-radius: 2rem;
          font-size: 0.85rem;
          color: var(--text-primary);
        }

        /* Metrics */
        .metrics-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }

        .metric-card {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .metric-icon {
          width: 48px;
          height: 48px;
          border-radius: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .metric-icon.cyan, .metric-icon.purple, .metric-icon.yellow, .metric-icon.emerald { 
          background: var(--bg-main); 
          border: 1px solid var(--border-color);
          color: var(--text-primary); 
        }

        .metric-data {
          display: flex;
          flex-direction: column;
        }

        .metric-title {
          font-size: 0.8rem;
          font-weight: 500;
          color: var(--text-secondary);
        }

        .metric-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        /* Charts styling */
        .chart-card {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .chart-header {
          display: flex;
          flex-direction: column;
        }

        .chart-subtitle {
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .bar-chart-container {
          height: 200px;
          width: 100%;
        }

        .bar-chart-svg {
          width: 100%;
          height: 100%;
        }

        .chart-grid-line {
          stroke: rgba(255, 255, 255, 0.03);
          stroke-width: 1;
        }

        .chart-axis-line {
          stroke: rgba(255, 255, 255, 0.08);
          stroke-width: 1;
        }

        .chart-axis-text {
          fill: var(--text-muted);
          font-size: 12px;
          font-weight: 500;
          font-family: var(--font-sans);
        }

        .chart-value-text {
          fill: var(--text-secondary);
          font-size: 10px;
          font-weight: 600;
          font-family: var(--font-mono);
          opacity: 0;
          transition: opacity var(--transition-fast);
        }

        .bar-group:hover .chart-value-text {
          opacity: 1;
        }

        .bar-rect {
          transition: height var(--transition-normal), y var(--transition-normal);
        }

        .bar-group:hover .bar-rect {
          filter: brightness(1.5);
        }

        /* Donut Chart */
        .donut-chart-wrapper {
          display: flex;
          align-items: center;
          justify-content: space-around;
          gap: 1.5rem;
          height: 180px;
        }

        .donut-svg-container {
          position: relative;
          width: 150px;
          height: 150px;
        }

        .donut-chart-svg {
          width: 100%;
          height: 100%;
        }

        .donut-segment {
          transition: stroke-dashoffset 0.6s ease-out;
        }

        .donut-center-image {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 80px;
          height: 80px;
          border-radius: 50%;
          overflow: hidden;
          border: 4px solid var(--bg-sidebar);
          box-shadow: var(--shadow-lg);
        }

        .donut-center-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .donut-legend {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          min-width: 140px;
        }

        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
        }

        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .legend-name {
          color: var(--text-secondary);
          flex: 1;
        }

        .legend-value {
          font-family: var(--font-mono);
          font-weight: 600;
          color: var(--text-primary);
        }

        /* Repos */
        .dashboard-repos {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .section-header {
          display: flex;
          flex-direction: column;
        }

        .repo-item-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 160px;
          text-decoration: none;
          text-align: left;
        }

        .repo-title-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }

        .repo-title-row h4 {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .arrow-icon {
          color: var(--text-muted);
          transition: transform var(--transition-fast), color var(--transition-fast);
        }

        .repo-item-card:hover .arrow-icon {
          transform: translate(2px, -2px);
          color: var(--text-primary);
        }

        .repo-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .repo-meta-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 1rem;
          padding-top: 0.75rem;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
        }

        .repo-lang-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--text-secondary);
        }

        .repo-lang-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .repo-stats-pills {
          display: flex;
          gap: 0.85rem;
        }

        .repo-stat {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          color: var(--text-muted);
          font-family: var(--font-mono);
        }

        @media (max-width: 1024px) {
          .metrics-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }
          .metrics-grid {
            grid-template-columns: 1fr;
          }
          .donut-chart-wrapper {
            flex-direction: column;
            height: auto;
            gap: 1.5rem;
          }
        }
      `}</style>
    </div>
  );
}
