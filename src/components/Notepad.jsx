import React, { useState, useEffect, useRef } from 'react';
import { 
  Bold, 
  Italic, 
  Code, 
  Heading1, 
  Heading2, 
  List, 
  Save, 
  Check, 
  Eye, 
  Edit3
} from 'lucide-react';
import { playClickSound } from '../utils/audio';

// Simple lightweight Markdown Parser
function parseMarkdown(text) {
  if (!text) return "";
  
  let html = text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Code blocks (```lang ... ```)
  html = html.replace(/```([\s\S]*?)```/g, '<pre><code>$1</code></pre>');

  // Inline code (`code`)
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');

  // Bold (**text** or __text__)
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');

  // Italic (*text* or _text_)
  html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

  // Headings
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');

  // Lists (simple - item)
  html = html.replace(/^\s*-\s+(.*$)/gim, '<li>$1</li>');
  // Wrap li groups in ul (approximate)
  html = html.replace(/(<li>.*<\/li>)/gim, '<ul>$1</ul>');
  // Remove consecutive </ul><ul>
  html = html.replace(/<\/ul>\s*<ul>/g, '');

  // Line breaks
  html = html.replace(/\n/g, '<br />');
  // Clean double br inside lists and tables
  html = html.replace(/<\/li><br \/>/g, '</li>');
  html = html.replace(/<\/ul><br \/>/g, '</ul>');
  html = html.replace(/<\/h1><br \/>/g, '</h1>');
  html = html.replace(/<\/h2><br \/>/g, '</h2>');
  html = html.replace(/<\/h3><br \/>/g, '</h3>');
  html = html.replace(/<\/pre><br \/>/g, '</pre>');

  return html;
}

const DEFAULT_NOTE = `# Bloco de Estudos

Bem-vindo ao seu bloco de notas **Markdown** do Pulse! 

Aqui você pode salvar trechos de código, comandos de terminal ou anotações enquanto seu timer Pomodoro está rodando. Suas notas são salvas **automaticamente** no navegador.

### Principais Atalhos de Markdown suportados:
- Use **Negrito** digitando \`**texto**\`
- Escreva *Itálico* com \`*texto*\`
- Insira comandos usando \`código\` em linha
- Crie títulos usando \`# Título\` ou \`## Subtítulo\`

\`\`\`javascript
// Exemplo de código
function pulse() {
  console.log("Foco ativo!");
}
\`\`\`

Pronto para codar?`;

export default function Notepad() {
  const [text, setText] = useState(() => {
    return localStorage.getItem('pulse_notes') || DEFAULT_NOTE;
  });
  
  const [viewMode, setViewMode] = useState('split'); // 'edit', 'preview', 'split'
  const [saveStatus, setSaveStatus] = useState('saved'); // 'saved', 'saving'
  const textareaRef = useRef(null);

  // Auto-save logic
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      localStorage.setItem('pulse_notes', text);
      setSaveStatus('saved');
    }, 600); // Debounce save by 600ms

    return () => clearTimeout(timer);
  }, [text]);

  const insertMarkdown = (syntax) => {
    playClickSound();
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = text.substring(start, end);
    let replacement = "";

    switch(syntax) {
      case 'bold':
        replacement = `**${selectedText || 'texto'}**`;
        break;
      case 'italic':
        replacement = `*${selectedText || 'texto'}*`;
        break;
      case 'code':
        replacement = `\`${selectedText || 'codigo'}\``;
        break;
      case 'h1':
        replacement = `\n# ${selectedText || 'Título 1'}`;
        break;
      case 'h2':
        replacement = `\n## ${selectedText || 'Título 2'}`;
        break;
      case 'list':
        replacement = `\n- ${selectedText || 'item'}`;
        break;
      default:
        return;
    }

    const newText = text.substring(0, start) + replacement + text.substring(end);
    setText(newText);
    
    // Reset focus and selection
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + replacement.length, start + replacement.length);
    }, 0);
  };

  return (
    <div className="notepad-container animate-slide-up">
      <div className="solid-card notepad-card">
        {/* Editor Header / Toolbars */}
        <div className="notepad-header">
          <div className="editor-controls">
            <button onClick={() => insertMarkdown('h1')} className="format-btn" title="Título 1"><Heading1 size={16} /></button>
            <button onClick={() => insertMarkdown('h2')} className="format-btn" title="Título 2"><Heading2 size={16} /></button>
            <button onClick={() => insertMarkdown('bold')} className="format-btn" title="Negrito"><Bold size={16} /></button>
            <button onClick={() => insertMarkdown('italic')} className="format-btn" title="Itálico"><Italic size={16} /></button>
            <button onClick={() => insertMarkdown('code')} className="format-btn" title="Inserir Código"><Code size={16} /></button>
            <button onClick={() => insertMarkdown('list')} className="format-btn" title="Lista"><List size={16} /></button>
          </div>

          <div className="editor-views-n-status">
            {/* Save indicator */}
            <span className={`save-indicator ${saveStatus}`}>
              {saveStatus === 'saved' ? (
                <>
                  <Check size={14} />
                  Salvo
                </>
              ) : (
                'Salvando...'
              )}
            </span>

            {/* Toggle Modes */}
            <div className="view-toggle-group">
              <button 
                onClick={() => { playClickSound(); setViewMode('edit'); }} 
                className={`view-btn ${viewMode === 'edit' ? 'active' : ''}`}
                title="Editor"
              >
                <Edit3 size={15} />
              </button>
              <button 
                onClick={() => { playClickSound(); setViewMode('preview'); }} 
                className={`view-btn ${viewMode === 'preview' ? 'active' : ''}`}
                title="Visualização"
              >
                <Eye size={15} />
              </button>
              <button 
                onClick={() => { playClickSound(); setViewMode('split'); }} 
                className={`view-btn hide-mobile ${viewMode === 'split' ? 'active' : ''}`}
                title="Dividido"
              >
                <span>Split</span>
              </button>
            </div>
          </div>
        </div>

        {/* Workspace Panes */}
        <div className={`notepad-workspace ${viewMode}`}>
          {/* Edit Pane */}
          {(viewMode === 'edit' || viewMode === 'split') && (
            <textarea
              ref={textareaRef}
              className="notepad-textarea"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Comece a digitar em Markdown..."
            />
          )}

          {/* Divider */}
          {viewMode === 'split' && <div className="notepad-divider" />}

          {/* Preview Pane */}
          {(viewMode === 'preview' || viewMode === 'split') && (
            <div 
              className="notepad-preview markdown-body"
              dangerouslySetInnerHTML={{ __html: parseMarkdown(text) }}
            />
          )}
        </div>
      </div>

      <style>{`
        .notepad-container {
          height: calc(100vh - 150px);
          min-height: 500px;
        }

        .notepad-card {
          height: 100%;
          display: flex;
          flex-direction: column;
          padding: 1rem;
          gap: 1rem;
        }

        .notepad-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border-color);
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .editor-controls {
          display: flex;
          gap: 0.35rem;
        }

        .format-btn {
          background: transparent;
          border: 1px solid transparent;
          color: var(--text-secondary);
          width: 32px;
          height: 32px;
          border-radius: 0.35rem;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background-color var(--transition-fast), border-color var(--transition-fast), color var(--transition-fast);
        }

        .format-btn:hover {
          background: rgba(255, 255, 255, 0.04);
          border-color: var(--border-color);
          color: var(--text-primary);
        }

        .editor-views-n-status {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .save-indicator {
          font-size: 0.75rem;
          font-family: var(--font-sans);
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          transition: color var(--transition-fast);
        }

        .save-indicator.saved {
          color: var(--accent-emerald);
        }

        .save-indicator.saving {
          color: var(--text-secondary);
        }

        .view-toggle-group {
          display: flex;
          background: var(--bg-main);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          padding: 0.25rem;
          gap: 0.15rem;
        }

        .view-btn {
          background: transparent;
          border: none;
          color: var(--text-secondary);
          padding: 0.35rem 0.65rem;
          border-radius: 0.35rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-sans);
          font-size: 0.8rem;
          font-weight: 600;
          transition: background-color var(--transition-fast), color var(--transition-fast);
        }

        .view-btn.active {
          background: var(--bg-card-hover);
          color: var(--text-primary);
        }

        /* Workspace Panels */
        .notepad-workspace {
          display: flex;
          flex: 1;
          min-height: 0; /* Important to make content scrollable inside flex */
          border-radius: 6px;
          background: var(--bg-main);
          border: 1px solid var(--border-color);
        }

        .notepad-textarea {
          flex: 1;
          height: 100%;
          background: transparent;
          border: none;
          resize: none;
          outline: none;
          color: var(--text-primary);
          font-family: var(--font-mono);
          font-size: 0.95rem;
          line-height: 1.6;
          padding: 1.25rem;
          overflow-y: auto;
        }

        .notepad-divider {
          width: 1px;
          background: var(--border-color);
          align-self: stretch;
        }

        .notepad-preview {
          flex: 1;
          height: 100%;
          padding: 1.25rem;
          overflow-y: auto;
          text-align: left;
        }

        /* Single Pane Adjustments */
        .notepad-workspace.edit .notepad-textarea {
          width: 100%;
        }

        .notepad-workspace.preview .notepad-preview {
          width: 100%;
        }

        /* Markdown Styling inside preview */
        .markdown-body h1 {
          font-size: 1.75rem;
          margin-bottom: 1rem;
          padding-bottom: 0.3rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          background: none;
          -webkit-background-clip: unset;
          -webkit-text-fill-color: unset;
          color: var(--text-primary);
        }

        .markdown-body h2 {
          font-size: 1.35rem;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }

        .markdown-body h3 {
          font-size: 1.1rem;
          margin-top: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .markdown-body p {
          margin-bottom: 1rem;
          color: var(--text-secondary);
        }

        .markdown-body strong {
          color: var(--text-primary);
          font-weight: 700;
        }

        .markdown-body ul, .markdown-body ol {
          margin-bottom: 1rem;
          padding-left: 1.5rem;
        }

        .markdown-body li {
          margin-bottom: 0.25rem;
          color: var(--text-secondary);
        }

        .markdown-body pre {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid var(--border-color);
          border-radius: 0.5rem;
          padding: 1rem;
          margin-bottom: 1rem;
          overflow-x: auto;
        }

        .markdown-body pre code {
          background: transparent;
          padding: 0;
          border-radius: 0;
          color: #f8fafc;
          font-size: 0.85rem;
          line-height: 1.5;
        }

        .markdown-body code {
          background: var(--bg-card-hover);
          color: var(--text-primary);
          font-family: var(--font-mono);
          padding: 0.2rem 0.4rem;
          border-radius: 4px;
          font-size: 0.85rem;
          border: 1px solid var(--border-color);
        }

        @media (max-width: 768px) {
          .hide-mobile {
            display: none;
          }
          .notepad-workspace.split {
            flex-direction: column;
          }
          .notepad-divider {
            width: 100%;
            height: 1px;
          }
        }
      `}</style>
    </div>
  );
}
