// @ts-nocheck
"use client";
import React from 'react';

const shell=(inv,focus,err)=>({width:'100%',boxSizing:'border-box',fontFamily:'var(--font-body)',fontSize:'var(--text-base)',lineHeight:1.4,padding:'13px 14px',borderRadius:'var(--radius-sm)',border:'1px solid '+(err?'var(--signal-risk)':focus?(inv?'var(--gold-400)':'var(--navy-800)'):(inv?'var(--border-inverse)':'var(--border-default)')),background:inv?'var(--navy-900)':'var(--surface-card)',color:inv?'var(--text-on-inverse)':'var(--text-primary)',outline:'none',transition:'var(--transition-control)'});

export function Input({tone='default',error=false,multiline=false,rows=4,style={},...rest}){
  const [f,setF]=React.useState(false);
  const inv=tone==='inverse';
  const Tag=multiline?'textarea':'input';
  return <Tag rows={multiline?rows:undefined} onFocus={()=>setF(true)} onBlur={()=>setF(false)} style={{...shell(inv,f,error),resize:multiline?'vertical':undefined,...style}} {...rest}/>;
}





