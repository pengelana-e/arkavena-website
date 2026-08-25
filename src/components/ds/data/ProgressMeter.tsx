// @ts-nocheck
"use client";
import React from 'react';

export function ProgressMeter({value=0,plan,label,tone='default',style}){
  const inv=tone==='inverse';
  const behind=plan!=null&&value<plan-1;
  return <div style={{...style}}>
    <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',marginBottom:'var(--space-3)'}}>
      {label&&<span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:inv?'var(--text-on-inverse-secondary)':'var(--text-muted)'}}>{label}</span>}
      <span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-sm)',fontWeight:'var(--weight-medium)',color:behind?'var(--signal-risk)':(inv?'var(--gold-400)':'var(--gold-700)')}}>{value}%{plan!=null&&<span style={{color:inv?'var(--text-on-inverse-secondary)':'var(--text-muted)'}}> / rencana {plan}%</span>}</span>
    </div>
    <div style={{position:'relative',height:6,background:inv?'rgb(255 255 255 / 0.08)':'var(--surface-sunken)'}}>
      <div style={{position:'absolute',inset:'0 auto 0 0',width:Math.max(0,Math.min(100,value))+'%',background:behind?'var(--signal-risk)':'var(--gold-500)',transition:'width var(--dur-slow) var(--ease-standard)'}}/>
      {plan!=null&&<div style={{position:'absolute',top:-3,bottom:-3,left:Math.max(0,Math.min(100,plan))+'%',width:1,background:inv?'var(--bone-050)':'var(--navy-800)'}}/>}
    </div>
  </div>;
}





