import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Coffee, 
  Brain,
  Volume2,
  VolumeX
} from 'lucide-react';
import { 
  playClickSound, 
  playPomodoroFinishSound, 
  playBreakFinishSound 
} from '../utils/audio';

export default function Pomodoro({ onSessionComplete }) {
  const FOCUS_TIME = 25 * 60; // 25 minutes in seconds
  const BREAK_TIME = 5 * 60;  // 5 minutes in seconds

  const [timeLeft, setTimeLeft] = useState(FOCUS_TIME);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState('focus'); // 'focus' or 'break'
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  const timerRef = useRef(null);

  // Clean up interval on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Timer Tick Logic
  useEffect(() => {
    if (isActive) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prevTime) => {
          if (prevTime <= 1) {
            // Timer Finished
            clearInterval(timerRef.current);
            handleTimerComplete();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, mode]);

  const handleTimerComplete = () => {
    setIsActive(false);
    if (mode === 'focus') {
      if (soundEnabled) playPomodoroFinishSound();
      onSessionComplete(); // Increment focus sessions counter in App.jsx
      setMode('break');
      setTimeLeft(BREAK_TIME);
    } else {
      if (soundEnabled) playBreakFinishSound();
      setMode('focus');
      setTimeLeft(FOCUS_TIME);
    }
  };

  const toggleTimer = () => {
    if (soundEnabled) playClickSound();
    setIsActive(!isActive);
  };

  const resetTimer = () => {
    if (soundEnabled) playClickSound();
    setIsActive(false);
    setTimeLeft(mode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  const switchMode = (newMode) => {
    if (soundEnabled) playClickSound();
    setIsActive(false);
    setMode(newMode);
    setTimeLeft(newMode === 'focus' ? FOCUS_TIME : BREAK_TIME);
  };

  // Format seconds to MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Circular Progress calculations
  const totalDuration = mode === 'focus' ? FOCUS_TIME : BREAK_TIME;
  const radius = 110;
  const circumference = 2 * Math.PI * radius; // ~691.15
  const strokeDashoffset = circumference - (timeLeft / totalDuration) * circumference;

  return (
    <div className="pomodoro-container animate-slide-up">
      <div className="solid-card pomodoro-card">
        {/* Card Header */}
        <div className="pomo-card-header">
          <div>
            <h3>Foco Pomodoro</h3>
            <p>Gerencie seus blocos de estudo e trabalho com alta performance.</p>
          </div>
          <button 
            className="sound-toggle-btn"
            onClick={() => setSoundEnabled(!soundEnabled)}
            title={soundEnabled ? "Desativar Sons" : "Ativar Sons"}
          >
            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} color="#f43f5e" />}
          </button>
        </div>

        {/* Mode Selector Tabs */}
        <div className="pomo-mode-selector">
          <button 
            onClick={() => switchMode('focus')}
            className={`pomo-tab ${mode === 'focus' ? 'active focus' : ''}`}
          >
            <Brain size={16} />
            <span>Foco</span>
          </button>
          <button 
            onClick={() => switchMode('break')}
            className={`pomo-tab ${mode === 'break' ? 'active break' : ''}`}
          >
            <Coffee size={16} />
            <span>Descanso</span>
          </button>
        </div>

        {/* Circular Timer Display */}
        <div className="timer-visual-wrapper">
          <svg className="timer-svg" viewBox="0 0 250 250">
            {/* Background Circle */}
            <circle 
              cx="125" 
              cy="125" 
              r={radius} 
              fill="transparent" 
              stroke="rgba(255,255,255,0.02)" 
              strokeWidth="8"
            />
            {/* Foreground Progress Ring */}
            <circle 
              cx="125" 
              cy="125" 
              r={radius} 
              fill="transparent" 
              stroke={mode === 'focus' ? 'var(--accent-blue)' : 'var(--text-secondary)'} 
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform="rotate(-90 125 125)"
              className="progress-ring-circle"
            />
          </svg>

          {/* Time text centered */}
          <div className="time-display-container">
            <span className="time-number">{formatTime(timeLeft)}</span>
            <span className="time-status">{isActive ? 'FOCADO' : 'PAUSADO'}</span>
          </div>
        </div>

        {/* Timer Control Buttons */}
        <div className="timer-controls">
          <button 
            className="btn-secondary control-btn"
            onClick={resetTimer}
            disabled={timeLeft === totalDuration}
            title="Reiniciar Timer"
          >
            <RotateCcw size={20} />
          </button>

          <button 
            className={`control-btn play-pause-btn ${mode}`}
            onClick={toggleTimer}
          >
            {isActive ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" />}
          </button>
          
          <div style={{ width: '42px' }}></div> {/* Spacer for symmetry */}
        </div>
      </div>

      <style>{`
        .pomodoro-container {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 1rem 0;
        }

        .pomodoro-card {
          width: 100%;
          max-width: 480px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          padding: 2rem;
          text-align: center;
        }

        .pomo-card-header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          text-align: left;
        }

        .sound-toggle-btn {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-color);
          border-radius: 0.5rem;
          color: var(--text-secondary);
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .sound-toggle-btn:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--text-primary);
        }

        .pomo-mode-selector {
          display: flex;
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 0.35rem;
          width: 100%;
          gap: 0.25rem;
        }

        .pomo-tab {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.6rem 1rem;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          font-family: var(--font-sans);
          font-weight: 500;
          font-size: 0.9rem;
          border-radius: 4px;
          cursor: pointer;
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .pomo-tab:hover {
          color: var(--text-primary);
        }

        .pomo-tab.active.focus {
          background: var(--bg-card-hover);
          color: var(--text-primary);
        }

        .pomo-tab.active.break {
          background: var(--bg-card-hover);
          color: var(--text-primary);
        }

        /* Circle */
        .timer-visual-wrapper {
          position: relative;
          width: 250px;
          height: 250px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .timer-svg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          z-index: 2;
        }

        .progress-ring-circle {
          transition: stroke-dashoffset 0.1s linear;
        }

        /* Removed glow animations */

        .time-display-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          z-index: 3;
        }

        .time-number {
          font-family: var(--font-mono);
          font-size: 3rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1;
          letter-spacing: -0.02em;
        }

        .time-status {
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.2em;
          color: var(--text-muted);
          margin-top: 0.5rem;
        }

        /* Controls */
        .timer-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          width: 100%;
        }

        .control-btn {
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .control-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
        }

        .play-pause-btn {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          color: var(--bg-main);
          box-shadow: var(--shadow-sm);
          transition: transform var(--transition-fast), opacity var(--transition-fast);
        }

        .play-pause-btn.focus {
          background: var(--accent-blue);
        }

        .play-pause-btn.break {
          background: var(--text-secondary);
        }

        .play-pause-btn:hover {
          transform: scale(1.05);
          opacity: 0.9;
        }

        .play-pause-btn:active {
          transform: scale(0.95);
        }
      `}</style>
    </div>
  );
}
