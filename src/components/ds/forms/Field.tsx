// @ts-nocheck
"use client";
import React from 'react';

export function Field({label,hint,error,required=false,tone='default',children,style}){
  const inv=tone==='inverse';
  return <label style={{display:'block',...style}}>
    {label&&<span style={{display:'block',fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:inv?'var(--text-on-inverse-secondary)':'var(--text-muted)',marginBottom:'var(--space-3)'}}>{label}{required&&<span style={{color:'var(--gold-600)'}}> *</span>}</span>}
    {children}
    {(hint||error)&&<span style={{display:'block',marginTop:'var(--space-3)',fontSize:'var(--text-xs)',lineHeight:1.5,color:error?'var(--signal-risk)':(inv?'var(--text-on-inverse-secondary)':'var(--text-muted)')}}>{error||hint}</span>}
  </label>;
}





