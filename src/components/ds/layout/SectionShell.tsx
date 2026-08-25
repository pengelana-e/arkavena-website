// @ts-nocheck
"use client";
import React from 'react';

const RHYTHM={open:'var(--rhythm-section-open)',standard:'var(--rhythm-section)',tight:'var(--rhythm-section-tight)'};

export function SectionShell({ground='light',rhythm='standard',grid=false,seam=false,width='full',id,children,style={},innerStyle={},...rest}: any){
  const inv=ground==='dark'||ground==='deep';
  const bg=ground==='dark'?'var(--navy-900)':ground==='deep'?'var(--navy-950)':ground==='alt'?'var(--bone-200)':'var(--bone-100)';
  return <section id={id} data-theme={inv?'inverse':undefined} className={grid?'arka-grid':undefined}
    style={{background:bg,borderTop:seam?'1px solid var(--seam)':undefined,...style}} {...rest}>
    <div style={{width:'100%',maxWidth:width==='text'?'var(--container-text)':'var(--container)',marginInline:'auto',paddingInline:'var(--gutter-page)',paddingBlock:RHYTHM[rhythm],...innerStyle}}>{children}</div>
  </section>;
}



