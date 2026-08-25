// @ts-nocheck
"use client";
import React from 'react';
import { Input } from '../forms/Input';
import { Button } from '../core/Button';

export function Footer({logoSrc,blurb,columns=[],newsletter=true,style}){
  return <footer style={{background:'var(--navy-950)',borderTop:'1px solid var(--border-inverse)',backgroundImage:'linear-gradient(to right,rgb(255 255 255 / 0.05) 1px,transparent 1px),linear-gradient(to bottom,rgb(255 255 255 / 0.05) 1px,transparent 1px)',backgroundSize:'var(--grid-line) var(--grid-line)',...style}}>
    <div style={{maxWidth:'var(--container)',margin:'0 auto',paddingInline:'var(--gutter-page)',paddingBlock:'var(--rhythm-section) var(--space-9)',display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(220px,1fr))',gap:'var(--rhythm-block) var(--space-10)'}}>
      <div>
        {logoSrc?<img src={logoSrc} alt="ARKAVENA" style={{height:52,display:'block'}}/>:<span style={{fontFamily:'var(--font-display)',fontWeight:700,letterSpacing:'0.22em',color:'var(--text-on-inverse)'}}>ARKAVENA</span>}
        {blurb&&<p style={{marginTop:'var(--space-6)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--text-on-inverse-secondary)',maxWidth:'34ch'}}>{blurb}</p>}
      </div>
      {columns.map(col=><div key={col.title}>
        <h4 style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:'var(--text-base)',color:'var(--text-on-inverse)'}}>{col.title}</h4>
        <ul style={{listStyle:'none',margin:'var(--space-7) 0 0',padding:0,display:'flex',flexDirection:'column',gap:'var(--space-5)'}}>
          {col.links.map(l=><li key={l}><FooterLink>{l}</FooterLink></li>)}
        </ul>
      </div>)}
      {newsletter&&<div>
        <h4 style={{fontFamily:'var(--font-display)',fontWeight:'var(--weight-semibold)',fontSize:'var(--text-base)',color:'var(--text-on-inverse)'}}>Newsletter</h4>
        <p style={{marginTop:'var(--space-7)',fontSize:'var(--text-sm)',lineHeight:'var(--leading-relaxed)',color:'var(--text-on-inverse-secondary)'}}>Dapatkan panduan tentang pengelolaan proyek konstruksi dan perawatannya.</p>
        <div style={{marginTop:'var(--space-5)',display:'flex',flexDirection:'column',gap:'var(--space-4)'}}>
          <Input tone="inverse" placeholder="Masukkan alamat email"/>
          <Button variant="primary" size="sm" fullWidth>Berlangganan</Button>
        </div>
      </div>}
    </div>
    <div style={{maxWidth:'var(--container)',margin:'0 auto',padding:'var(--space-6) var(--gutter-page) var(--space-10)'}}>
      <div style={{height:1,background:'var(--border-inverse)',marginBottom:'var(--space-6)'}}/>
      <div style={{display:'flex',gap:'var(--space-6)',alignItems:'center',flexWrap:'wrap',fontFamily:'var(--font-mono)',fontSize:'var(--text-2xs)',letterSpacing:'0.04em',color:'var(--text-on-inverse-secondary)'}}>
        <span>&copy; 2026 ARKAVENA. All rights reserved.</span><FooterLink small>Kebijakan Privasi</FooterLink><span>&bull;</span><FooterLink small>Syarat &amp; Ketentuan</FooterLink>
      </div>
    </div>
  </footer>;
}

function FooterLink({children,small}){
  const [h,setH]=React.useState(false);
  return <a href="#" onClick={e=>e.preventDefault()} onMouseEnter={()=>setH(true)} onMouseLeave={()=>setH(false)}
    style={{fontFamily:small?'var(--font-mono)':'var(--font-body)',fontSize:small?'var(--text-2xs)':'var(--text-sm)',color:h?'var(--gold-400)':'var(--text-on-inverse-secondary)',border:0,transition:'var(--transition-control)'}}>{children}</a>;
}






