'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {tools,categories} from '@/lib/tools';

export default function Header(){
 const [open,setOpen]=useState(false);
 const [expanded,setExpanded]=useState<'all'|'ai'|null>(null);
 const headerRef=useRef<HTMLElement>(null);
 const close=()=>{setOpen(false);setExpanded(null)};
 useEffect(()=>{const outside=(event:PointerEvent)=>{if(event.target instanceof Node&&!headerRef.current?.contains(event.target)){setOpen(false);setExpanded(null)}};document.addEventListener('pointerdown',outside);return()=>document.removeEventListener('pointerdown',outside)},[]);
 const toggle=(menu:'all'|'ai')=>setExpanded(current=>current===menu?null:menu);
 return <header className="header" ref={headerRef}><div className="container nav">
 <Link className="logo" href="/" aria-label="ToolNest home" onClick={close}><span className="logo-mark">✳</span> Tool<span>Nest</span></Link>
 <nav className={open?'nav-links nav-open':'nav-links'} aria-label="Main navigation" onKeyDown={event=>{if(event.key==='Escape'){setExpanded(null);setOpen(false)}}}>
 <Link href="/" onClick={close}>Home</Link>
 <Link href="/about" onClick={close}>About Us</Link>
 <div className="nav-dropdown nav-all-tools">
 <div className="nav-category-head"><Link href="/tools" onClick={close}>All Tools</Link><button type="button" className="nav-dropdown-trigger" aria-label="Show all tools" aria-expanded={expanded==='all'} aria-controls="all-tools-menu" onClick={()=>toggle('all')}>⌄</button></div>
 <div id="all-tools-menu" className={'nav-dropdown-menu nav-mega-menu'+(expanded==='all'?' nav-expanded':'')}>
 <Link className="nav-category-all nav-mega-all" href="/tools" onClick={close}>View all tools →</Link><Link className="nav-category-all" href="/categories" onClick={close}>Browse categories →</Link>
 <div className="nav-mega-grid">{categories.filter(category=>category!=='All').map(category=><section className="nav-mega-group" key={category}>
 <Link className="nav-category-all" href={'/category/'+category.toLowerCase()} onClick={close}>{category} Tools →</Link>
 {tools.filter(tool=>tool.category===category).map(tool=><Link href={'/tools/'+tool.slug} key={tool.slug} onClick={close}>{tool.name}</Link>)}
 </section>)}</div>
 </div>
 </div>
 <Link href="/categories" onClick={close}>Categories</Link>
 <div className="nav-dropdown">
 <div className="nav-category-head"><Link href="/category/ai" onClick={close}>AI Tools</Link><button type="button" className="nav-dropdown-trigger" aria-label="Show AI tools" aria-expanded={expanded==='ai'} aria-controls="ai-tools-menu" onClick={()=>toggle('ai')}>⌄</button></div>
 <div id="ai-tools-menu" className={'nav-dropdown-menu'+(expanded==='ai'?' nav-expanded':'')}><Link className="nav-category-all" href="/category/ai" onClick={close}>View all AI tools →</Link>{tools.filter(tool=>tool.category==='AI').map(tool=><Link href={'/tools/'+tool.slug} key={tool.slug} onClick={close}>{tool.name}</Link>)}</div>
 </div>
 <Link href="/blog" onClick={close}>Blog</Link>
 <Link href="/contact" onClick={close}>Contact Us</Link>
 </nav>
 <Link className="nav-search" href="/tools#tool-search" aria-label="Search tools" title="Search tools" onClick={close}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>Search</span></Link>
 <button type="button" className="nav-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} onClick={()=>{if(open)close();else setOpen(true)}}>{open?'✕':'☰'}</button>
 </div></header>
}
