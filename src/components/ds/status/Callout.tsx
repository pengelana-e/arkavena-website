// @ts-nocheck
"use client";
import React from 'react';
import { Icon } from '../core/Icon';

const map={ok:['--signal-ok','--signal-ok-soft','check'],hold:['--signal-hold','--signal-hold-soft','clock'],risk:['--signal-risk','--signal-risk-soft','alert-triangle'],info:['--signal-info','--signal-info-soft','info']};

export function Callout({status='info',title,children,style={},...rest}){
  const [edge,soft,icon]=map[status];
  return <div style={{display:'flex',gap:'var(--space-4)',padding:'var(--space-6)',background:`var(${soft})`,borderLeft:`2px solid var(${edge})`,...style}} {...rest}>
    <span style={{color:`var(${edge})`,flex:'none',marginTop:2}}><Icon name={icon} size={18}/></span>
    <div style={{minWidth:0}}>
      {title&&<div style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:'var(--text-base)',color:'var(--text-primary)'}}>{title}</div>}
      <div style={{marginTop:title?'var(--space-2)':0,fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--text-secondary)'}}>{children}</div>
    </div>
  </div>;
}







