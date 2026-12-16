# Stonic AI Agent

A responsive, modular React + Vite frontend prototype for a futuristic personal AI agent workspace.

## Included modules

- Overview dashboard with responsive navigation
- Interactive 3D android agent with metallic materials, emissive eyes, animated hover, orbital halo, lighting, reflections, particles, and mouse/touch orbit controls
- Interactive Three.js 3D globe with orbital rings and drag controls (visual simulation, not a live map)
- Animated holographic agent hero and workspace briefing
- Chat panel with a local demo reply engine and browser-persisted history
- Voice input using the browser Speech Recognition API where supported
- Speech output using the browser Speech Synthesis API
- Notes and Memory Vault stored in localStorage
- Skills catalog with available and planned capability states
- Character and Gallery integration placeholders
- Settings for compact layout, sound preference, and accent theme
- Responsive phone, tablet, and desktop layouts
- Persistent cyan, violet, and green accent themes
- `Ctrl + K` / `Cmd + K` keyboard shortcut to focus workspace search

## Project structure

```text
src/
  App.jsx
  main.jsx
  components/
    Topbar.jsx
    Sidebar.jsx
    GlobePanel.jsx
    AgentHero.jsx
    ChatPanel.jsx
    VoicePanel.jsx
    NotesPanel.jsx
    MemoryPanel.jsx
    SkillsPanel.jsx
    SettingsPanel.jsx
  services/
    api.js
    chatEngine.js
    config.js
    events.js
    format.js
    memory.js
    notes.js
    skills.js
    storage.js
    validation.js
    voice.js
  styles/
    tokens.css
    theme.css
    layout.css
    components.css
    responsive.css
  styles.css
index.html
package.json
```

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Backend and AI integration

The current repository is a frontend prototype, not a fully deployed AI agent. The chat engine uses local demo replies. Live model responses require a secure backend and an AI provider. Do not put private API keys in browser code. The API service expects a `VITE_API_BASE_URL` environment variable for a backend endpoint.

Live web research, generated images, cloud-synced memory, task automation, and device control are not connected. Browser voice features depend on browser support and user permissions. Local notes, preferences, chat history, and manually saved memory use browser localStorage.
