import {PageIntro,Space,Contact} from '@/components/sections/sections';
import {pageMetadata} from '@/lib/seo';
export const metadata=pageMetadata('Nosso espaço','Conheça a proposta do espaço Thaís Pereira — Fisioterapia e Pilates em Antunes, Minas Gerais. Consulte orientações de localização.','/nosso-espaco/');
export default function Page(){return <><PageIntro eyebrow="O AMBIENTE TAMBÉM ACOLHE" title="Um lugar para estar presente." text="Movimento, atenção e cuidado. Conheça a proposta do espaço e converse com a profissional para planejar sua visita."/><Space full/><Contact/></>}
