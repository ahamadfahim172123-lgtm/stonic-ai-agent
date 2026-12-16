import { Brain, Boxes, UserRound, Settings, LayoutDashboard, Image, ChevronRight } from 'lucide-react';
const items=[['Overview',LayoutDashboard],['Memory',Brain],['Skills',Boxes],['Character',UserRound],['Gallery',Image],['Settings',Settings]];
export default function Sidebar({active='Overview',onSelect=()=>{}}) {
 return <nav className="side-nav" aria-label="Main navigation">{items.map(([label,Icon])=><button key={label} className={active===label?'selected':''} onClick={()=>onSelect(label)}><Icon size={17}/><span>{label}</span><ChevronRight size={14}/></button>)}</nav>;
}