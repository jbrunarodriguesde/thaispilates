'use client';
import {useEffect,useRef,useState} from 'react';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Instagram,Menu,X} from 'lucide-react';
import {Brand} from '@/components/ui/brand';
import {BookingButton} from '@/components/ui/booking';
import {navigation,site,isReview} from '@/config/site';
export function Header(){
 const path=usePathname();const [scrolled,setScrolled]=useState(false);const menu=useRef<HTMLDialogElement>(null);const trigger=useRef<HTMLButtonElement>(null);const [menuOpen,setMenuOpen]=useState(false);
 useEffect(()=>{const update=()=>setScrolled(window.scrollY>20);update();window.addEventListener('scroll',update,{passive:true});return()=>window.removeEventListener('scroll',update);},[]);
 function close(){menu.current?.close();setMenuOpen(false);document.body.style.overflow='';trigger.current?.focus();}
 return <>{isReview&&<div className="preview-strip">Prévia para aprovação <span aria-hidden="true">·</span> Fotografias ilustrativas</div>}<header className={`site-header ${scrolled?'is-scrolled':''}`}><div className="header-inner"><Brand/><nav className="desktop-nav" aria-label="Navegação principal">{navigation.map(n=><Link href={n.href} key={n.href} aria-current={path===n.href?'page':undefined}>{n.label}</Link>)}</nav><div className="header-actions"><a href={site.instagram} target="_blank" rel="noopener noreferrer" className="icon-button instagram-header" aria-label="Instagram de Thaís Pereira (abre em nova aba)"><Instagram size={19}/></a><BookingButton className="button primary header-booking"/><button ref={trigger} className="icon-button menu-toggle" aria-label="Abrir menu" aria-expanded={menuOpen} aria-controls="mobile-menu" onClick={()=>{menu.current?.showModal();setMenuOpen(true);document.body.style.overflow='hidden';}}><Menu/></button></div></div></header>
 <dialog id="mobile-menu" ref={menu} className="mobile-menu" aria-labelledby="menu-title" onCancel={close} onClick={e=>{if(e.target===menu.current)close();}}><div className="mobile-menu-inner"><div className="mobile-menu-top"><span id="menu-title" className="eyebrow">THAÍS PEREIRA</span><button className="icon-button" aria-label="Fechar menu" onClick={close}><X/></button></div><nav aria-label="Menu do celular">{navigation.map(n=><Link href={n.href} key={n.href} onClick={close} aria-current={path===n.href?'page':undefined}>{n.label}</Link>)}</nav><Link href="/contato/" className="button primary" onClick={close}>Agendar atendimento</Link><p>Um olhar individualizado.<br/>Um movimento de cada vez.</p></div></dialog></>;
}
