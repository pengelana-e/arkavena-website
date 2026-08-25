// @ts-nocheck
"use client";
import React from 'react';
import { Icon } from '../core/Icon';

export function Select({options=[],tone='default',placeholder,style={},...rest}){
  const [f,setF]=React.useState(false);
  const inv=tone==='inverse';
  return <span style={{position:'relative',display:'block'}}>
    <select onFocus={()=>setF(true)} onBlur={()=>setF(false)}
      style={{width:'100%',boxSizing:'border-box',appearance:'none',fontFamily:'var(--font-body)',fontSize:'var(--text-base)',padding:'13px 40px 13px 14px',borderRadius:'var(--radius-sm)',border:'1px solid '+(f?(inv?'var(--gold-400)':'var(--navy-800)'):(inv?'var(--border-inverse)':'var(--border-default)')),background:inv?'var(--navy-900)':'var(--surface-card)',color:inv?'var(--text-on-inverse)':'var(--text-primary)',outline:'none',transition:'var(--transition-control)',...style}} {...rest}>
      {placeholder&&<option value="">{placeholder}</option>}
      {options.map(o=>{const v=typeof o==='string'?o:o.value,l=typeof o==='string'?o:o.label;return <option key={v} value={v}>{l}</option>})}
    </select>
    <span style={{position:'absolute',right:13,top:'50%',transform:'translateY(-50%)',pointerEvents:'none',color:inv?'var(--text-on-inverse-secondary)':'var(--text-muted)',display:'flex'}}><Icon name="chevron-down" size={17}/></span>
  </span>;
}






