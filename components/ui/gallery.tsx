'use client';
import {useRef,useState} from 'react';
import Image from 'next/image';
import {X,Expand,ChevronLeft,ChevronRight} from 'lucide-react';
import type {ApprovedImage} from '@/config/site';
export function Gallery({images}:{images:ApprovedImage[]}){
 const modal=useRef<HTMLDialogElement>(null);const [index,setIndex]=useState(0);const returnFocus=useRef<HTMLButtonElement|null>(null);
 function close(){modal.current?.close();document.body.style.overflow='';returnFocus.current?.focus();}
 function move(delta:number){setIndex(i=>(i+delta+images.length)%images.length);}
 if(!images.length)return null;
 return <><div className="bento-gallery">{images.map((image,i)=><button className={`gallery-item gallery-${i}`} key={image.src} onClick={e=>{returnFocus.current=e.currentTarget;setIndex(i);modal.current?.showModal();document.body.style.overflow='hidden';}} aria-label={`Ampliar: ${image.title}`}><Image src={image.src} alt={image.alt} fill sizes="(max-width: 767px) 100vw, 60vw"/><span className="gallery-caption">{image.title}<Expand size={17}/></span></button>)}</div><dialog ref={modal} className="lightbox" aria-label="Galeria de fotografias" onCancel={close} onClick={e=>{if(e.target===modal.current)close();}} onKeyDown={e=>{if(e.key==='ArrowRight')move(1);if(e.key==='ArrowLeft')move(-1);}}><button className="icon-button lightbox-close" aria-label="Fechar fotografia" onClick={close}><X/></button><div className="lightbox-image"><Image src={images[index].src} alt={images[index].alt} fill sizes="90vw"/></div><div className="lightbox-controls"><button className="icon-button" aria-label="Fotografia anterior" onClick={()=>move(-1)}><ChevronLeft/></button><p aria-live="polite">{images[index].title}<small>{index+1} de {images.length}{!images[index].authorized?' · Imagem ilustrativa':''}</small></p><button className="icon-button" aria-label="Próxima fotografia" onClick={()=>move(1)}><ChevronRight/></button></div></dialog></>;
}
