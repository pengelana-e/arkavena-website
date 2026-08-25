// @ts-nocheck
"use client";
import React from 'react';

const map={ok:['--signal-ok-soft','#2E5B46'],hold:['--signal-hold-soft','#8A6430'],risk:['--signal-risk-soft','#8A3527'],info:['--signal-info-soft','#2F5D7C'],neutral:['--surface-sunken','var(--text-secondary)']};

export function StatusTag({status='neutral',children,style={},...rest}){
  const [bg,fg]=map[status]||map.neutral;
  return <span style={{display:'inline-flex',alignItems:'center',fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',padding:'4px 9px',borderRadius:'var(--radius-xs)',background:bg.startsWith('--')?`var(${bg})`:bg,color:fg,whiteSpace:'nowrap',...style}} {...rest}>{children}</span>;
}





