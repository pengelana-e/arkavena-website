// @ts-nocheck
"use client";
import React from 'react';
import { Icon } from '../core/Icon';

export function Dialog({open=false,title,label,onClose,footer,width=560,children,style}){
  if(!open) return null;
  return <div style={{position:'fixed',inset:0,zIndex:80,display:'grid',placeItems:'center',padding:'var(--space-8)',background:'rgb(8 13 24 / 0.62)',overflowY:'auto'}} onClick={onClose}>
    <div role="dialog" aria-modal="true" onClick={e=>e.stopPropagation()}
      style={{width:'100%',maxWidth:width,background:'var(--surface-card)',border:'1px solid var(--border-subtle)',borderRadius:'var(--radius-md)',boxShadow:'var(--shadow-overlay)',maxHeight:'100%',display:'flex',flexDirection:'column',...style}}>
      <div style={{display:'flex',alignItems:'flex-start',gap:'var(--space-6)',padding:'var(--space-8) var(--space-8) var(--space-6)',borderBottom:'1px solid var(--border-subtle)',flex:'none'}}>
        <div style={{minWidth:0}}>
          {label&&<span style={{display:'block',fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:'var(--text-accent)',marginBottom:'var(--space-3)'}}>{label}</span>}
          <h2 style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-bold)',fontSize:'var(--text-xl)',letterSpacing:'var(--tracking-snug)',lineHeight:'var(--leading-snug)'}}>{title}</h2>
        </div>
        <button onClick={onClose} aria-label="Tutup" style={{marginLeft:'auto',background:'none',border:0,cursor:'pointer',color:'var(--text-muted)',display:'flex',padding:2}}><Icon name="x" size={20}/></button>
      </div>
      <div style={{padding:'var(--space-8)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--text-secondary)',overflowY:'auto',minHeight:0}}>{children}</div>
      {footer&&<div style={{padding:'var(--space-6) var(--space-8)',borderTop:'1px solid var(--border-subtle)',background:'var(--surface-sunken)',display:'flex',gap:'var(--space-4)',justifyContent:'flex-end',flex:'none'}}>{footer}</div>}
    </div>
  </div>;
}






