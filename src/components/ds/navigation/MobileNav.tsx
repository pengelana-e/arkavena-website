// @ts-nocheck
"use client";
import React from 'react';
import { Button } from '../core/Button';
import { Icon } from '../core/Icon';

export function MobileNav({open=false,items=[],active,onNavigate,onClose,cta,onCta,logoSrc}){
  React.useEffect(()=>{
    if(!open) return;
    const onKey=e=>e.key==='Escape'&&onClose&&onClose();
    window.addEventListener('keydown',onKey);
    return()=>window.removeEventListener('keydown',onKey);
  },[open,onClose]);
  if(!open) return null;
  return <div data-theme="inverse" style={{position:'fixed',inset:0,zIndex:70,background:'var(--navy-950)',display:'flex',flexDirection:'column',overflowY:'auto'}}>
    <div style={{display:'flex',alignItems:'center',padding:'var(--space-6) var(--gutter-page)',borderBottom:'1px solid var(--border-inverse)',flex:'none'}}>
      {logoSrc?<img src={logoSrc} alt="ARKAVENA" style={{height:36}}/>:<span style={{fontFamily:'var(--font-display)',fontWeight:600,letterSpacing:'0.2em',color:'var(--text-inverse)'}}>ARKAVENA</span>}
      <button onClick={onClose} aria-label="Tutup menu" style={{marginLeft:'auto',background:'none',border:0,color:'var(--text-inverse)',cursor:'pointer',display:'flex',padding:4}}><Icon name="x" size={24}/></button>
    </div>
    <nav style={{padding:'var(--space-6) 0',flex:1}}>
      {items.map(it=><button key={it.id} onClick={()=>{onNavigate&&onNavigate(it.id);onClose&&onClose()}}
        style={{display:'flex',alignItems:'center',width:'100%',minHeight:56,padding:'0 var(--gutter-page)',background:'none',border:0,borderBottom:'1px solid var(--border-inverse)',borderLeft:'2px solid '+(active===it.id?'var(--accent)':'transparent'),cursor:'pointer',textAlign:'left',fontFamily:'var(--font-display)',fontWeight:500,fontSize:'var(--text-xl)',letterSpacing:'var(--tracking-snug)',color:active===it.id?'var(--text-inverse)':'var(--text-inverse-secondary)'}}>
        {it.label}<Icon name="arrow-right" size={18} style={{marginLeft:'auto',opacity:.4}}/>
      </button>)}
    </nav>
    {cta&&<div style={{padding:'var(--space-7) var(--gutter-page) var(--space-10)',flex:'none'}}>
      <Button variant="primary" size="lg" fullWidth onClick={()=>{onCta&&onCta();onClose&&onClose()}}>{cta}</Button>
    </div>}
  </div>;
}






