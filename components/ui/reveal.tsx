'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';
export function Reveal(){const path=usePathname();useEffect(()=>{if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;const elements=document.querySelectorAll<HTMLElement>('[data-reveal]');const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}),{threshold:.08});elements.forEach(el=>{el.classList.add('reveal-ready');observer.observe(el);});return()=>{observer.disconnect();elements.forEach(el=>el.classList.remove('reveal-ready'));};},[path]);return null;}
