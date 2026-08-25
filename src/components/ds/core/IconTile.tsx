// @ts-nocheck
"use client";
import React from 'react';
import { Icon } from './Icon';

const tones={
  quiet:{background:'transparent',color:'var(--text-secondary)',borderColor:'var(--border)'},
  accent:{background:'var(--accent-soft)',color:'var(--accent-deep)',borderColor:'var(--gold-200)'},
  solid:{background:'var(--primary)',color:'var(--bone-050)',borderColor:'var(--primary)'},
  inverse:{background:'transparent',color:'var(--text-inverse-secondary)',borderColor:'var(--border-inverse)'}
};

export function IconTile({name,size=38,tone='quiet',style}){
  return <span style={{width:size,height:size,borderRadius:'var(--radius-xs)',border:'1px solid',display:'grid',placeItems:'center',flex:'none',...tones[tone],...style}}>
    <Icon name={name} size={Math.round(size*0.48)}/>
  </span>;
}






