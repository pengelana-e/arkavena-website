// @ts-nocheck
"use client";
import React from 'react';
import { IconTile } from '../core/IconTile';

export function FeatureItem({icon,title,body,tone='default',layout='stack',style}){
  const inv=tone==='inverse';
  return <div style={{display:'flex',gap:'var(--space-5)',flexDirection:layout==='stack'?'column':'row',alignItems:layout==='stack'?'flex-start':'flex-start',...style}}>
    {icon&&<IconTile name={icon} tone={inv?'inverse':'quiet'}/>}
    <div style={{minWidth:0}}>
      <h3 style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:'var(--step-h4)',letterSpacing:'var(--tracking-snug)',lineHeight:'var(--leading-snug)',color:inv?'var(--text-on-inverse)':'var(--text-primary)'}}>{title}</h3>
      {body&&<p style={{marginTop:'var(--rhythm-tight)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:inv?'var(--text-on-inverse-secondary)':'var(--text-secondary)',maxWidth:'var(--measure-card)'}}>{body}</p>}
    </div>
  </div>;
}






