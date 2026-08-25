// @ts-nocheck
"use client";
import React from 'react';
import { Label } from './Label';

export function SectionHeading({label,title,children,align='left',rule=true,level=2,style}){
  const H='h'+level;
  return <div style={{textAlign:align,...style}}>
    {label&&<Label style={{marginBottom:'var(--space-4)'}}>{label}</Label>}
    {rule&&label&&<div style={{width:40,height:1,background:'var(--gold-500)',margin:align==='center'?'0 auto var(--space-6)':'0 0 var(--space-6)'}}/>}
    <H style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-bold)',fontSize:'var(--text-3xl)',lineHeight:'var(--leading-tight)',letterSpacing:'var(--tracking-tight)',color:'var(--text-primary)',maxWidth:'22ch',marginInline:align==='center'?'auto':undefined}}>{title}</H>
    {children&&<div style={{marginTop:'var(--space-6)',color:'var(--text-secondary)',fontSize:'var(--text-base)',lineHeight:'var(--leading-relaxed)',maxWidth:'58ch',marginInline:align==='center'?'auto':undefined,display:'flex',flexDirection:'column',gap:'var(--space-5)'}}>{children}</div>}
  </div>;
}






