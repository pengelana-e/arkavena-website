// @ts-nocheck
"use client";
import React from 'react';

/* A documented hole where a real ARKAVENA photograph will go.
   It is never a fake photograph: until a src arrives it renders a labelled
   architectural placeholder carrying the slot's name, ratio, and intent, so a
   composition can be judged — and later filled — without redesigning it. */
const RATIOS={'21:9':'21 / 9','16:9':'16 / 9','3:2':'3 / 2','4:3':'4 / 3','1:1':'1 / 1','4:5':'4 / 5','3:4':'3 / 4','2:3':'2 / 3'};

export function ImageSlot({name,src,alt='',ratio='3:2',ratioMobile,focal='50% 50%',overlay='none',tone='dark',intent,chrome='full',children,style={},...rest}){
  const [mobile,setMobile]=React.useState(false);
  React.useEffect(()=>{
    const mq=window.matchMedia('(max-width:600px)');
    const on=()=>setMobile(mq.matches); on();
    mq.addEventListener('change',on); return()=>mq.removeEventListener('change',on);
  },[]);
  const ar=RATIOS[(mobile&&ratioMobile)||ratio]||ratio;
  const scrim=overlay==='strong'?'var(--scrim-strong)':overlay==='soft'?'var(--scrim-soft)':overlay==='flat'?'rgb(14 22 38 / 0.52)':null;
  const dark=tone==='dark';
  return <div style={{position:'relative',aspectRatio:ar,overflow:'hidden',background:dark?'var(--navy-850)':'var(--bone-200)',...style}} {...rest}>
    {src
      ? <img src={src} alt={alt} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',objectPosition:focal}}/>
      : <div aria-hidden="true" style={{position:'absolute',inset:0,background:dark
          ? 'repeating-linear-gradient(112deg,#3a4454 0 34px,#323b49 34px 70px,#434e60 70px 102px)'
          : 'repeating-linear-gradient(112deg,#d8d2c6 0 34px,#cfc8bb 34px 70px,#e1dbd0 70px 102px)'}}/>}
    {scrim&&<div aria-hidden="true" style={{position:'absolute',inset:0,background:scrim}}/>}
    {!src&&chrome!=='none'&&<div style={{position:'absolute',inset:0,padding:'var(--space-6)',display:'flex',flexDirection:'column',justifyContent:'space-between',pointerEvents:'none'}}>
      <span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:dark?'var(--gold-400)':'var(--gold-700)'}}>{name}</span>
      {chrome==='full'&&<span style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-2xs)',letterSpacing:'var(--tracking-meta)',color:dark?'rgb(255 255 255 / 0.5)':'var(--text-muted)',maxWidth:'34ch',lineHeight:1.5}}>
        {ar.replace(' / ',':')}{focal!=='50% 50%'?' \u00B7 focal '+focal:''}{intent?' \u00B7 '+intent:''}
      </span>}
    </div>}
    {children&&<div style={{position:'relative',height:'100%'}}>{children}</div>}
  </div>;
}






