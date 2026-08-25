// @ts-nocheck
"use client";
import React from 'react';

export function SectionIntro({eyebrow,title,lede,meta=null,align='left',rule=false,level=2,size='h2',style={}}){
  const H='h'+level;
  const step=size==='h1'?'var(--step-h1)':size==='h3'?'var(--step-h3)':'var(--step-h2)';
  return <div style={{textAlign:align,maxWidth:align==='center'?'var(--container-text)':undefined,marginInline:align==='center'?'auto':undefined,...style}}>
    {eyebrow&&<span style={{display:'block',fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',fontWeight:'var(--weight-medium)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:'var(--text-accent)'}}>{eyebrow}</span>}
    {rule&&<div style={{width:32,height:1,background:'var(--accent)',margin:align==='center'?'var(--space-6) auto 0':'var(--space-6) 0 0'}}/>}
    <H style={{marginTop:eyebrow||rule?'var(--space-7)':0,fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:step,lineHeight:'var(--leading-tight)',letterSpacing:'var(--tracking-tight)',color:'var(--text)',maxWidth:'var(--measure-title)',marginInline:align==='center'?'auto':undefined}}>{title}</H>
    {lede&&<p style={{marginTop:'var(--space-7)',fontSize:'var(--step-lede)',lineHeight:'var(--leading-normal)',color:'var(--text-secondary)',maxWidth:'var(--measure-lede)',marginInline:align==='center'?'auto':undefined}}>{lede}</p>}
    {meta&&<div style={{marginTop:'var(--rhythm-stack)',display:'flex',flexDirection:'column',gap:'var(--space-5)',fontSize:'var(--text-base)',lineHeight:'var(--leading-relaxed)',color:'var(--text-secondary)',maxWidth:'var(--measure-body)',marginInline:align==='center'?'auto':undefined}}>{meta}</div>}
  </div>;
}







