import { useState } from 'react';
import Topbar from './components/Topbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import GlobePanel from './components/GlobePanel.jsx';
import AgentHero from './components/AgentHero.jsx';
import ChatPanel from './components/ChatPanel.jsx';
import VoicePanel from './components/VoicePanel.jsx';
import NotesPanel from './components/NotesPanel.jsx';
import MemoryPanel from './components/MemoryPanel.jsx';
import SkillsPanel from './components/SkillsPanel.jsx';
import SettingsPanel from './components/SettingsPanel.jsx';
import './styles/tokens.css';
import './styles/theme.css';
import './styles/layout.css';
import './styles/components.css';
import './styles/responsive.css';

const briefing=[
 {tag:'AI & TECHNOLOGY',title:'Your AI workspace is ready',detail:'Connect a secure model API to enable live answers.'},
 {tag:'PRODUCTIVITY',title:'Capture ideas as they arrive',detail:'Use Notes and Memory Vault to keep local information.'},
 {tag:'DEVELOPMENT',title:'Build in modular pieces',detail:'Components, services, and styles are separated.'}
];

function BriefingPanel(){return <section className="glass feature-panel"><div className="section-head"><div><small className="eyebrow">YOUR BRIEFING</small><h3>Workspace updates</h3></div><span className="ready-tag">LOCAL</span></div>{briefing.map(item=><article className="news-item" key={item.tag}><div><small>{item.tag}</small><b>{item.title}</b><span>{item.detail}</span></div></article>)}</section>}

export default function App(){
 const [active,setActive]=useState('Overview');
 function renderModule(){
  switch(active){
   case 'Memory': return <MemoryPanel/>;
   case 'Skills': return <SkillsPanel/>;
   case 'Settings': return <SettingsPanel/>;
   case 'Gallery': return <section className="glass feature-panel"><small className="eyebrow">CREATIVE SPACE</small><h3>Visual Gallery</h3><p className="muted">Gallery storage and image generation need a connected media service. This area is ready for that integration.</p><div className="gallery-grid"><div className="art-tile art-one"><div className="art-sun"/><div className="art-mountains"/></div><div className="art-tile art-two"><div className="art-orb"/></div><div className="art-tile art-three"><div className="art-lines"/></div></div></section>;
   case 'Character': return <section className="glass feature-panel"><small className="eyebrow">AGENT IDENTITY</small><h3>Character configuration</h3><p className="muted">Character profiles, tone presets, and avatar selection can be connected here. No real AI personality is configured yet.</p></section>;
   default:return <div className="workspace-main"><div className="workspace-primary"><AgentHero onStart={()=>document.getElementById('chat-message')?.focus()}/><ChatPanel/></div><div className="workspace-secondary"><VoicePanel/><NotesPanel/><BriefingPanel/></div></div>;
  }
 }
 return <div className="app-shell"><Topbar/><div className="workspace-grid"><Sidebar active={active} onSelect={setActive}/><main className="workspace-content"><div className="welcome-row"><div><small className="eyebrow">PERSONAL AI WORKSPACE</small><h1>Your world.<br/><span>Your intelligence.</span></h1><p>One place to think, create, and get things done.</p></div><div className="date-chip"><span className="live-dot"/> SYSTEM READY</div></div>{active==='Overview'?<div className="workspace-main"><div className="workspace-primary"><AgentHero onStart={()=>document.querySelector('.chat-form input')?.focus()}/><ChatPanel/></div><div className="workspace-secondary"><GlobePanel/><VoicePanel/><NotesPanel/><BriefingPanel/></div></div>:renderModule()}<footer className="footer"><span>STONIC AI · MODULAR WORKSPACE</span><span>LOCAL FRONTEND PROTOTYPE</span></footer></main></div></div>;
}