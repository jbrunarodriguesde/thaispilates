'use client';
import {createContext,useContext,useRef,useState,type ReactNode,type FormEvent,useEffect} from 'react';
import Link from 'next/link';
import {X,MessageCircle,Check,CalendarDays} from 'lucide-react';
import {site,isReview} from '@/config/site';
import {services} from '@/data/content';
import {buildMessage,whatsappUrl} from '@/lib/whatsapp.mjs';
const BookingContext=createContext<(service?:string)=>void>(()=>{});
export function BookingButton({children='Agendar atendimento',service='',className='button primary'}:{children?:ReactNode;service?:string;className?:string}){
 const open=useContext(BookingContext); return <button className={className} onClick={()=>open(service)}>{children}</button>;
}
export function BookingProvider({children}:{children:ReactNode}){
 const dialog=useRef<HTMLDialogElement>(null); const [interest,setInterest]=useState(''); const [message,setMessage]=useState(''); const [error,setError]=useState(''); const [opening,setOpening]=useState(0); const origin=useRef<HTMLElement|null>(null); const reviewFocus=useRef<HTMLParagraphElement>(null); const nameField=useRef<HTMLInputElement>(null);
 function open(service=''){origin.current=document.activeElement as HTMLElement;setInterest(service);setMessage('');setError('');setOpening(v=>v+1);dialog.current?.showModal();document.body.style.overflow='hidden';}
 function close(){dialog.current?.close();document.body.style.overflow='';setMessage('');setInterest('');setError('');setOpening(v=>v+1);origin.current?.focus();}
 useEffect(()=>()=>{document.body.style.overflow='';},[]);
 useEffect(()=>{if(message)reviewFocus.current?.focus();},[message]);
 function submit(e:FormEvent<HTMLFormElement>){e.preventDefault();const values=new FormData(e.currentTarget);const name=String(values.get('name')||'').trim();if(name.length<2){setError('Informe seu nome com pelo menos 2 caracteres.');return;}setError('');setMessage(buildMessage({name,service:values.get('service')==='Outro interesse'&&interest?interest:String(values.get('service')||''),day:String(values.get('day')||''),shift:String(values.get('shift')||'')}));}
 const canContact=site.phoneConfirmed||isReview;
 return <BookingContext.Provider value={open}>{children}<button className="floating-whatsapp" onClick={()=>open()} aria-label="Solicitar atendimento pelo WhatsApp"><MessageCircle size={25}/><span>Vamos conversar?</span></button>
 <dialog ref={dialog} className="booking-dialog" aria-labelledby="booking-title" onCancel={close} onClick={e=>{if(e.target===dialog.current)close();}}>
  <div className="dialog-content"><button className="icon-button dialog-close" aria-label="Fechar agendamento" onClick={close}><X/></button><span className="eyebrow"><CalendarDays size={16}/> SEU PRIMEIRO PASSO</span><h2 id="booking-title">Vamos conversar?</h2><p className="dialog-intro">Conte suas preferências. A confirmação do atendimento acontece diretamente com o estabelecimento.</p>
  {!canContact?<p>Converse pelo <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram oficial</a> para conhecer o canal de agendamento.</p>:<>
   <form key={opening} onSubmit={submit} className={message?'booking-form hidden':'booking-form'}>
    <label>Seu nome<input ref={nameField} name="name" autoComplete="given-name" required minLength={2} maxLength={80} placeholder="Como podemos chamar você?" aria-describedby={error?'form-error':undefined}/></label>
    <label htmlFor="booking-service">Serviço de interesse</label><select id="booking-service" aria-label="Serviço de interesse" name="service" defaultValue={services.some(s=>s.name===interest)?interest:interest?'Outro interesse':'Ainda não sei'}>{services.filter(s=>s.featured||isReview||site.servicesConfirmed).map(s=><option key={s.id}>{s.name}</option>)}<option>Ainda não sei</option><option>Outro interesse</option></select>
    {interest&&!services.some(s=>s.name===interest)&&<p className="form-context">Seu interesse: {interest}</p>}
    <div className="form-row"><label>Preferência de dia<select aria-label="Preferência de dia" name="day" defaultValue="A combinar"><option>A combinar</option>{['Segunda-feira','Terça-feira','Quarta-feira','Quinta-feira','Sexta-feira','Sábado'].map(d=><option key={d}>{d}</option>)}</select></label><label>Preferência de turno<select aria-label="Preferência de turno" name="shift" defaultValue="A combinar"><option>A combinar</option><option>Manhã</option><option>Tarde</option><option>Noite</option></select></label></div>
    <p className="fine-print">Informe apenas seus dados de contato. Não envie diagnósticos ou informações médicas. Os campos não são salvos neste site. <Link href="/privacidade/" onClick={close}>Política de privacidade</Link>.</p>
    {error&&<p id="form-error" role="alert" className="form-error">{error}</p>}
    <button className="button primary full" type="submit">Revisar solicitação</button><span className="fine-print center">Esta solicitação não reserva um horário.</span>
   </form>
   {message&&<div className="message-review"><p ref={reviewFocus} tabIndex={-1} role="status" className="review-success"><Check size={18}/> Sua mensagem está pronta para revisar.</p><pre>{message}</pre>{isReview&&!site.phoneConfirmed&&<p className="review-note">Prévia: número informado no briefing, ainda pendente de confirmação pelo estabelecimento.</p>}<a href={whatsappUrl(site.phone,message)} target="_blank" rel="noopener noreferrer" className="button primary full"><MessageCircle size={18}/> Abrir WhatsApp</a><button className="text-link" onClick={()=>{setMessage('');requestAnimationFrame(()=>nameField.current?.focus());}}>Editar minhas preferências</button><p className="fine-print">O WhatsApp abrirá em outra aba. Confira a mensagem e envie por lá quando desejar. Nenhum agendamento foi confirmado.</p></div>}
  </>}
  </div>
 </dialog></BookingContext.Provider>;
}
