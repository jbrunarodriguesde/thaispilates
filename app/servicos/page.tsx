import {PageIntro,Services,FinalCTA} from '@/components/sections/sections';
import {FAQ} from '@/components/ui/faq';
import {pageMetadata} from '@/lib/seo';
export const metadata=pageMetadata('Serviços','Conheça a proposta de Fisioterapia e Pilates e consulte os atendimentos disponíveis com Thaís Pereira em Antunes, Igaratinga.','/servicos/');
export default function Page(){return <><PageIntro eyebrow="POSSIBILIDADES DE CUIDADO" title="Um cuidado que começa em você." text="Conheça as propostas de atendimento e converse com a profissional sobre suas necessidades, expectativas e disponibilidade."/><Services full/><FAQ compact/><FinalCTA/></>}
