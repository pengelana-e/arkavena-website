// @ts-nocheck
"use client";
import React from 'react';

export function DataTable({columns=[],rows=[],tone='default',style}){
  const inv=tone==='inverse';
  const line=inv?'var(--border-inverse)':'var(--border-subtle)';
  return <div style={{border:'1px solid '+line,background:inv?'var(--navy-850)':'var(--surface-card)',overflow:'hidden',...style}}>
    <table style={{width:'100%',borderCollapse:'collapse',fontFamily:'var(--font-body)'}}>
      <thead><tr>{columns.map(c=><th key={c.key} style={{textAlign:c.align||'left',padding:'12px var(--space-6)',fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',fontWeight:'var(--weight-medium)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:inv?'var(--text-on-inverse-secondary)':'var(--text-muted)',background:inv?'rgb(255 255 255 / 0.03)':'var(--surface-sunken)',borderBottom:'1px solid '+line,whiteSpace:'nowrap'}}>{c.label}</th>)}</tr></thead>
      <tbody>{rows.map((r,i)=><tr key={i}>{columns.map(c=><td key={c.key} style={{textAlign:c.align||'left',padding:'14px var(--space-6)',fontSize:'var(--text-sm)',lineHeight:1.5,color:c.mono?(inv?'var(--text-on-inverse)':'var(--text-primary)'):(inv?'var(--text-on-inverse-secondary)':'var(--text-secondary)'),fontFamily:c.mono?'var(--font-mono)':undefined,letterSpacing:c.mono?'0.02em':undefined,borderBottom:i===rows.length-1?'none':'1px solid '+line}}>{r[c.key]}</td>)}</tr>)}</tbody>
    </table>
  </div>;
}





