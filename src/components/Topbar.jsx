import { useEffect, useRef, useState } from 'react';
import { Search, Sparkles, CircleHelp, Moon } from 'lucide-react';

const accents = ['cyan', 'violet', 'green'];

export default function Topbar({ status = 'Agent ready' }) {
  const [accent, setAccent] = useState('cyan');
  const searchRef = useRef(null);

  useEffect(() => {
    const saved = window.localStorage.getItem('stonic-accent');
    if (accents.includes(saved)) setAccent(saved);
    const onShortcut = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        searchRef.current?.focus();
      }
      if (event.key === 'Escape') searchRef.current?.blur();
    };
    window.addEventListener('keydown', onShortcut);
    return () => window.removeEventListener('keydown', onShortcut);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.accent = accent;
    window.localStorage.setItem('stonic-accent', accent);
  }, [accent]);

  function cycleAccent() {
    setAccent((current) => accents[(accents.indexOf(current) + 1) % accents.length]);
  }

  return (
    <header className="topbar">
      <div className="brand">
        <div className="brand-mark"><Sparkles size={19} /></div>
        <div><b>STONIC <span>AI</span></b><small>Your intelligent workspace</small></div>
      </div>
      <label className="top-search">
        <Search size={16} />
        <input ref={searchRef} aria-label="Search workspace" placeholder="Search your workspace..." />
        <kbd>Ctrl K</kbd>
      </label>
      <div className="top-actions">
        <span className="status-pill"><i />{status}</span>
        <button className="icon-btn" type="button" aria-label="Change accent theme" title={`Accent: ${accent}. Click to change`} onClick={cycleAccent}><Moon size={17} /></button>
        <button className="icon-btn" type="button" aria-label="Help" title="Workspace help"><CircleHelp size={17} /></button>
        <div className="avatar" aria-label="Profile">F</div>
      </div>
    </header>
  );
}
