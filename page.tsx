*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

:root {
  --bg: #0a0a08;
  --bg-card: #111110;
  --bg-card-hover: #181816;
  --border: #2a2a26;
  --border-light: #3a3a34;
  --text-primary: #f0ede6;
  --text-secondary: #8a8880;
  --text-muted: #5a5854;
  --accent: #e8a020;
  --accent-dim: #b87c18;
  --accent-glow: rgba(232, 160, 32, 0.12);
  --tag-bg: #1e1e1a;
  --tag-text: #a0a09a;
  --red: #e84040;
  --green: #40a060;
  --font-display: 'Bebas Neue', sans-serif;
  --font-mono: 'IBM Plex Mono', monospace;
  --font-body: 'IBM Plex Sans', sans-serif;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  background: var(--bg);
  color: var(--text-primary);
  font-family: var(--font-body);
  font-weight: 300;
  line-height: 1.6;
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: var(--accent);
  color: var(--bg);
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: var(--bg);
}
::-webkit-scrollbar-thumb {
  background: var(--border-light);
  border-radius: 3px;
}

a {
  color: inherit;
  text-decoration: none;
}

button {
  cursor: pointer;
  font-family: var(--font-body);
  border: none;
  background: none;
}
