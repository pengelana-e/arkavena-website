// @ts-nocheck
"use client";
import React from 'react';

const base={fontFamily:'var(--font-display)',fontWeight:'var(--weight-medium)',letterSpacing:'var(--tracking-snug)',borderRadius:'var(--radius-sm)',border:'1px solid transparent',display:'inline-flex',alignItems:'center',justifyContent:'center',gap:'var(--space-3)',cursor:'pointer',textDecoration:'none',whiteSpace:'nowrap',lineHeight:1.2,transition:'var(--transition-control)'};
const sizes={sm:{fontSize:'var(--text-sm)',padding:'9px 15px',minHeight:38},md:{fontSize:'var(--text-base)',padding:'13px 22px',minHeight:46},lg:{fontSize:'var(--text-lg)',padding:'16px 30px',minHeight:54}};

function look(variant,h,a){
  switch(variant){
    case 'secondary': return {background:a?'var(--btn-secondary-bg-active)':h?'var(--btn-secondary-bg-hover)':'var(--btn-secondary-bg)',borderColor:h?'var(--btn-secondary-border-hover)':'var(--btn-secondary-border)',color:'var(--btn-secondary-fg)'};
    case 'inverse': return {background:a?'var(--btn-inverse-bg-active)':h?'var(--btn-inverse-bg-hover)':'var(--btn-inverse-bg)',borderColor:h?'var(--btn-inverse-border-hover)':'var(--btn-inverse-border)',color:'var(--btn-inverse-fg)'};
    case 'tertiary': return {background:'transparent',color:h?'var(--btn-tertiary-fg-hover)':'var(--btn-tertiary-fg)',paddingInline:0,minHeight:0,borderBottom:'1px solid '+(h?'currentColor':'transparent'),borderRadius:0};
    default: return {background:a?'var(--btn-primary-bg-active)':h?'var(--btn-primary-bg-hover)':'var(--btn-primary-bg)',color:a?'var(--btn-primary-fg-active)':'var(--btn-primary-fg)'};
  }
}

export function Button({variant='primary',size='md',disabled=false,fullWidth=false,iconLeft,iconRight,href,onClick,style={},children,...rest}){
  const [h,setH]=React.useState(false),[a,setA]=React.useState(false);
  const Tag=href?'a':'button';
  return <Tag href={href} onClick={disabled?undefined:onClick} disabled={Tag==='button'?disabled:undefined}
    onMouseEnter={()=>setH(true)} onMouseLeave={()=>{setH(false);setA(false)}} onMouseDown={()=>setA(true)} onMouseUp={()=>setA(false)}
    onFocus={()=>setH(true)} onBlur={()=>setH(false)}
    style={{...base,...sizes[size],...look(variant,h,a),width:fullWidth?'100%':undefined,opacity:disabled?'var(--state-disabled-opacity)':1,pointerEvents:disabled?'none':undefined,...style}} {...rest}>
    {iconLeft}{children}{iconRight}
  </Tag>;
}





