// @ts-nocheck
"use client";
import React from 'react';

export function Label({tone='accent',as='span',children,style={},...rest}){
  const tones={accent:'var(--text-accent)',muted:'var(--text-muted)',inverse:'var(--gold-400)',primary:'var(--text-primary)'};
  const Tag=as;
  return <Tag style={{fontFamily:'var(--font-mono)',fontSize:'var(--text-3xs)',fontWeight:'var(--weight-medium)',letterSpacing:'var(--tracking-label)',textTransform:'uppercase',color:tones[tone],display:'block',...style}} {...rest}>{children}</Tag>;
}





