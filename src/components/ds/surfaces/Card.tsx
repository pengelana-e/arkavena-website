// @ts-nocheck
"use client";
import React from 'react';

export function Card({tone='default',interactive=false,padding='var(--space-9)',radius='var(--radius-none)',children,style={},...rest}){
  const [h,setH]=React.useState(false);
  const tones={
    default:{background:'var(--surface)',borderColor:'var(--border)',color:'var(--text)'},
    sunken:{background:'var(--surface-sunken)',borderColor:'var(--border-subtle)',color:'var(--text-primary)'},
    inverse:{background:'var(--navy-850)',borderColor:'var(--border-inverse)',color:'var(--text-on-inverse)'},
    accent:{background:'var(--gold-100)',borderColor:'var(--gold-200)',color:'var(--text-primary)'}
  };
  const t=tones[tone];
  return <div onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{border:'1px solid',borderRadius:radius,padding,transition:'border-color var(--dur-fast) var(--ease-standard)',...t,
      borderColor:interactive&&h?(tone==='inverse'?'var(--border-inverse-strong)':'var(--border-default)'):t.borderColor,...style}} {...rest}>{children}</div>;
}





