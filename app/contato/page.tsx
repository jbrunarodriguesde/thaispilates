import {PageIntro,Contact} from '@/components/sections/sections';
import {FAQ} from '@/components/ui/faq';
import {pageMetadata} from '@/lib/seo';
export const metadata=pageMetadata('Contato e agendamento','Converse com Thaís Pereira — Fisioterapia e Pilates em Antunes. Solicite informações sobre atendimentos, disponibilidade e localização.','/contato/');
export default function Page(){return <><PageIntro eyebrow="COMECE COM UMA CONVERSA" title="Seu cuidado merece esse espaço." text="Tire suas dúvidas, consulte os serviços e informe suas preferências. O agendamento será confirmado diretamente pelo estabelecimento."/><Contact full/><FAQ compact/></>}
