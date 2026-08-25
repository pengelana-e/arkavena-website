// @ts-nocheck
"use client";
import React from 'react';

export function RuledGrid({columns=2,minCell=280,tone='default',padding='var(--space-9)',children,style={},...rest}){
  const items=React.Children.toArray(children);
  const line=tone==='inverse'?'var(--border-inverse)':'var(--border)';
  const ref=React.useRef(null);
  const [cols,setCols]=React.useState(columns);
  React.useEffect(()=>{
    const el=ref.current; if(!el||typeof ResizeObserver==='undefined') return;
    const ro=new ResizeObserver(([e])=>{
      const w=e.contentRect.width;
      setCols(Math.max(1,Math.min(columns,Math.floor(w/minCell)||1)));
    });
    ro.observe(el); return()=>ro.disconnect();
  },[columns,minCell]);
  return <div ref={ref} style={{display:'grid',gridTemplateColumns:`repeat(${cols},minmax(0,1fr))`,border:'1px solid '+line,background:tone==='inverse'?'transparent':'var(--surface)',...style}} {...rest}>
    {items.map((c,i)=>{
      const rows=Math.ceil(items.length/cols);
      const lastRow=Math.floor(i/cols)===rows-1;
      return <div key={i} style={{padding,borderRight:(i+1)%cols&&i!==items.length-1?'1px solid '+line:'none',borderBottom:lastRow?'none':'1px solid '+line,minWidth:0}}>{c}</div>;
    })}
  </div>;
}





