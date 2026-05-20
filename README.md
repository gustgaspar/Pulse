# ⚡ Pulse Dashboard

O **Pulse** é um painel de produtividade e análise focado em desenvolvedores. Projetado com uma estética minimalista e de alta performance ("Pro Developer"), o aplicativo ajuda a gerenciar ciclos de foco, integrar métricas do GitHub em tempo real e documentar trechos de código rapidamente usando Markdown.

Este projeto foi construído para demonstrar o domínio sobre o ecossistema moderno do **React** e o uso avançado de APIs nativas do navegador.

## ✨ Funcionalidades Principais

- ⏱ **Pomodoro Foco & Descanso**: Um timer circular com feedback tátil e sonoro de alta qualidade.
- 📊 **GitHub Analytics**: Integração em tempo real com a API pública do GitHub para extrair métricas de usuários, listar repositórios por popularidade e montar estatísticas visuais.
- 📝 **Notepad Markdown**: Um editor embutido que renderiza sintaxe Markdown (negrito, itálico, listas, blocos de código) simultaneamente, com suporte a salvamento automático no `localStorage`.
- 🎨 **Pro Developer UI**: Estética sóbria, bordas de 1px, tipografia elegante e gráficos renderizados com SVG puro sem dependências pesadas de terceiros (como Chart.js).
- 🔊 **Web Audio API**: Sintetização nativa de efeitos sonoros diretamente no navegador, evitando a necessidade de requisições de arquivos de áudio (`.mp3` ou `.wav`).

## 🛠 Tecnologias Utilizadas

- **[React 18](https://react.dev/)**: Biblioteca de UI moderna, com uso extensivo de Hooks (`useState`, `useEffect`, `useRef`).
- **[Vite](https://vitejs.dev/)**: Bundler e ambiente de desenvolvimento ultrarrápido.
- **Vanilla CSS**: Estilização arquitetada do zero utilizando variáveis e hierarquia nativa (sem Tailwind ou frameworks de terceiros), mantendo forte controle sobre a performance visual.
- **[Lucide React](https://lucide.dev/)**: Conjunto de ícones vetoriais consistentes.
- **Web Audio API**: Geração algorítmica de sons in-browser.
- **GitHub REST API**: Consumo de dados via chamadas HTTP assíncronas.

## ⚙️ Como Executar Localmente

### Pré-requisitos
- Ter o **Node.js** instalado (versão 18+).
- **Git** instalado.

### Passos

1. Clone este repositório:
   ```bash
   git clone https://github.com/gustgaspar/Pulse.git
   ```

2. Acesse a pasta do projeto:
   ```bash
   cd Pulse
   ```

3. Instale as dependências via NPM:
   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento local:
   ```bash
   npm run dev
   ```

5. O Vite inicializará o servidor. Abra `http://localhost:5173` no seu navegador para ver o projeto rodando.

## 🎯 Por que este projeto se destaca? (Technical Highlights)

Se você é um recrutador ou desenvolvedor explorando o código, aqui estão alguns pontos técnicos fortes da aplicação:

- **Engenharia de Som Nativa**: Em vez de carregar arquivos estáticos, o aplicativo gera seus próprios alertas manipulando frequências em Hertz via `OscillatorNode` e `GainNode`, reduzindo o custo de rede.
- **Gráficos Customizados**: A implementação dos componentes de gráficos é feita puramente em `<svg>` utilizando geometria vetorial (coordenadas `x,y`, `rect`, `stroke-dasharray`), demonstrando forte base em UI engineering.
- **Persistência de Componentes**: O roteamento não destrói os componentes inativos (como o Pomodoro que continua rodando em background). O `App.jsx` gerencia as abas injetando estilos de exibição, minimizando perdas de estado crítico sem bibliotecas adicionais como o Redux.

---

Desenvolvido por [Gustavo Gaspar](https://github.com/gustgaspar).
