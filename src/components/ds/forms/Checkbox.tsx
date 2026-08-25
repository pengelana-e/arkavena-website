// @ts-nocheck
"use client";
import React from 'react';
import { Icon } from '../core/Icon';

export function Checkbox({checked=false,onChange,label,tone='default',disabled=false,style}){
  const inv=tone==='inverse';
  return <label style={{display:'inline-flex',alignItems:'flex-start',gap:'var(--space-4)',cursor:disabled?'not-allowed':'pointer',opacity:disabled?0.4:1,...style}}>
    <input type="checkbox" checked={checked} onChange={e=>onChange&&onChange(e.target.checked)} disabled={disabled} style={{position:'absolute',opacity:0,width:0,height:0}}/>
    <span style={{width:19,height:19,flex:'none',marginTop:2,borderRadius:'var(--radius-xs)',border:'1px solid '+(checked?'var(--gold-600)':(inv?'var(--border-inverse-strong)':'var(--border-default)')),background:checked?'var(--gold-500)':(inv?'rgb(255 255 255 / 0.04)':'var(--surface-card)'),display:'grid',placeItems:'center',color:'var(--navy-900)',transition:'var(--transition-control)'}}>
      {checked&&<Icon name="check" size={13} strokeWidth={2.4}/>}
    </span>
    {label&&<span style={{fontSize:'var(--text-sm)',lineHeight:1.5,color:inv?'var(--text-on-inverse-secondary)':'var(--text-secondary)'}}>{label}</span>}
  </label>;
}






