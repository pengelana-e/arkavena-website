// @ts-nocheck
"use client";
import React from 'react';

/* Lucide, loaded once from CDN. 1.5px stroke, currentColor, never filled. */
let loading=null;
function ensureLucide(){
  if(window.lucide) return Promise.resolve();
  if(!loading) loading=new Promise(res=>{
    const s=document.createElement('script');
    s.src='https://unpkg.com/lucide@latest/dist/umd/lucide.min.js';
    s.onload=res; s.onerror=res; document.head.appendChild(s);
  });
  return loading;
}

export function Icon({name,size=20,strokeWidth=1.5,style={},...rest}){
  const ref=React.useRef(null);
  React.useEffect(()=>{
    let dead=false;
    ensureLucide().then(()=>{
      if(dead||!ref.current||!window.lucide) return;
      const node=window.lucide.icons?.[toPascal(name)];
      ref.current.innerHTML='';
      const el=document.createElement('i');
      el.setAttribute('data-lucide',name);
      ref.current.appendChild(el);
      window.lucide.createIcons({attrs:{width:size,height:size,'stroke-width':strokeWidth},nameAttr:'data-lucide'});
      void node;
    });
    return()=>{dead=true};
  },[name,size,strokeWidth]);
  return <span ref={ref} aria-hidden="true" style={{display:'inline-flex',width:size,height:size,flex:'none',...style}} {...rest}/>;
}
function toPascal(n){return String(n).split('-').map(p=>p[0].toUpperCase()+p.slice(1)).join('')}





