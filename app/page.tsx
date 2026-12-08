import {Hero,Intro,Services,Benefits,About,Space,Audiences,Testimonials,InstagramSection,FinalCTA,Contact} from '@/components/sections/sections';
import {FAQ} from '@/components/ui/faq';
import {pageMetadata} from '@/lib/seo';
export const metadata=pageMetadata('Fisioterapia e Pilates em Antunes','Conheça Thaís Pereira — Fisioterapia e Pilates em Antunes, Igaratinga. Cuidado individualizado, movimento e qualidade de vida.','/');
export default function Home(){return <><Hero/><Intro/><Services/><Benefits/><About/><Space/><Audiences/><Testimonials/><InstagramSection/><FAQ/><FinalCTA/><Contact/></>}
