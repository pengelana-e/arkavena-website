// @ts-nocheck
"use client";
import React from 'react';
import { Icon } from '../core/Icon';

export function ProcessStep({index,icon,title,body,tone='default',style={}}){
  const inv=tone==='inverse';
  return <div style={{...style}}>
    <div style={{display:'flex',alignItems:'center',gap:'var(--space-4)',paddingBottom:'var(--space-4)',borderBottom:'1px solid '+(inv?'var(--border-inverse)':'var(--border-subtle)')}}>
      <span style={{width:28,height:28,borderRadius:'var(--radius-sm)',border:'1px solid '+(inv?'var(--border-inverse)':'var(--border-subtle)'),display:'grid',placeItems:'center',color:inv?'var(--gold-400)':'var(--gold-700)',flex:'none'}}><Icon name={icon} size={15}/></span>
      <span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:inv?'var(--text-on-inverse-secondary)':'var(--text-muted)'}}>STEP {String(index).padStart(2,'0')}</span>
    </div>
    <h3 style={{marginTop:'var(--space-6)',fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:'var(--text-lg)',letterSpacing:'var(--tracking-snug)',color:inv?'var(--text-on-inverse)':'var(--text-primary)'}}>{title}</h3>
    <p style={{marginTop:'var(--space-3)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:inv?'var(--text-on-inverse-secondary)':'var(--text-secondary)',maxWidth:'30ch'}}>{body}</p>
  </div>;
}







