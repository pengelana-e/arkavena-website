// @ts-nocheck
"use client";
import React from 'react';

export function Tabs({items=[],value,onChange,tone='default',style}){
  const inv=tone==='inverse';
  return <div role="tablist" style={{display:'flex',gap:'var(--space-8)',borderBottom:'1px solid '+(inv?'var(--border-inverse)':'var(--border-subtle)'),...style}}>
    {items.map(it=>{
      const on=value===it.id;
      return <button key={it.id} role="tab" aria-selected={on} onClick={()=>onChange&&onChange(it.id)}
        style={{background:'none',border:0,cursor:'pointer',padding:'0 0 12px',fontFamily:'var(--font-display)',fontWeight:'var(--weight-medium)',fontSize:'var(--text-base)',color:on?(inv?'var(--text-on-inverse)':'var(--text-primary)'):(inv?'var(--text-on-inverse-secondary)':'var(--text-muted)'),borderBottom:'2px solid '+(on?'var(--gold-500)':'transparent'),marginBottom:-1,transition:'var(--transition-control)'}}>{it.label}</button>;
    })}
  </div>;
}





