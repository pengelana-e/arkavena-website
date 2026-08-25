// @ts-nocheck
"use client";
import React from 'react';
import { Button } from '../core/Button';
import { Icon } from '../core/Icon';
import { MobileNav } from './MobileNav';

export function Header({items=[],active,onNavigate,cta='Konsultasikan proyek',onCta,logoSrc,transparent=false,style}){
  const [compact,setCompact]=React.useState(false);
  const [drawer,setDrawer]=React.useState(false);
  React.useEffect(()=>{
    const mq=window.matchMedia('(max-width:900px)');
    const on=()=>setCompact(mq.matches); on();
    mq.addEventListener('change',on); return()=>mq.removeEventListener('change',on);
  },[]);
  return <><header style={{position:'sticky',top:0,zIndex:40,background:transparent?'rgb(14 22 38 / 0.92)':'var(--navy-900)',backdropFilter:transparent?'blur(12px)':undefined,borderBottom:'1px solid var(--border-inverse)',...style}}>
    <div style={{maxWidth:'var(--container)',margin:'0 auto',paddingInline:'var(--gutter-page)',height:'clamp(64px,7vw,80px)',display:'flex',alignItems:'center',gap:'var(--space-10)'}}>
      <a href="#" onClick={e=>{e.preventDefault();onNavigate&&onNavigate(items[0]?.id)}} style={{display:'flex',alignItems:'center',border:0,flex:'none'}}>
        {logoSrc?<img src={logoSrc} alt="ARKAVENA" style={{height:42,display:'block'}}/>:<span style={{fontFamily:'var(--font-display)',fontWeight:700,letterSpacing:'0.22em',color:'var(--text-on-inverse)',fontSize:'var(--text-lg)'}}>ARKAVENA</span>}
      </a>
      {!compact&&<><nav style={{display:'flex',gap:'clamp(20px,2.2vw,38px)',marginLeft:'auto',alignItems:'center'}}>
        {items.map(it=><NavLink key={it.id} item={it} active={active===it.id} onClick={()=>onNavigate&&onNavigate(it.id)}/>)}
      </nav>
      <Button variant="primary" size="sm" onClick={onCta} style={{marginLeft:'var(--space-6)'}}>{cta}</Button></>}
      {compact&&<button onClick={()=>setDrawer(true)} aria-label="Buka menu" style={{marginLeft:'auto',background:'none',border:0,color:'var(--bone-050)',cursor:'pointer',display:'flex',padding:8,minHeight:44,alignItems:'center'}}><Icon name="menu" size={24}/></button>}
    </div>
  </header>
  <MobileNav open={drawer} items={items} active={active} onNavigate={onNavigate} onClose={()=>setDrawer(false)} cta={cta} onCta={onCta} logoSrc={logoSrc}/>
  </>;
}

function NavLink({item,active,onClick}){
  const [h,setH]=React.useState(false);
  return <a href="#" onClick={e=>{e.preventDefault();onClick()}} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{fontFamily:'var(--font-display)',fontSize:'var(--text-sm)',fontWeight:'var(--weight-medium)',color:active||h?'var(--text-on-inverse)':'var(--navy-300)',border:0,paddingBottom:3,borderBottom:'2px solid '+(active?'var(--gold-500)':'transparent'),transition:'var(--transition-control)'}}>{item.label}</a>;
}






