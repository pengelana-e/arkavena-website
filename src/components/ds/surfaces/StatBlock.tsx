// @ts-nocheck
"use client";
import React from 'react';

export function StatBlock({figure,caption,tone='inverse',style}){
  const inv=tone==='inverse';
  return <div style={{textAlign:'center',...style}}>
    <div style={{fontFamily:'var(--font-mono)',fontWeight:'var(--weight-bold)',fontSize:'var(--text-2xl)',letterSpacing:'-0.01em',color:inv?'var(--gold-400)':'var(--gold-600)'}}>{figure}</div>
    <div style={{marginTop:'var(--space-2)',fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:inv?'var(--text-on-inverse-secondary)':'var(--text-muted)'}}>{caption}</div>
  </div>;
}





