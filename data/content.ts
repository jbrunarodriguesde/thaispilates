export const services = [
 {id:'fisioterapia',name:'Fisioterapia',category:'Cuidado & funcionalidade',description:'Atendimento voltado à avaliação das necessidades individuais, funcionalidade, mobilidade e reabilitação física.',image:'/images/physio.webp',alt:'Referência ilustrativa de fisioterapia, sem vínculo com o estabelecimento.',href:'/fisioterapia/',featured:true},
 {id:'pilates',name:'Pilates',category:'Consciência & movimento',description:'Movimento consciente, controle corporal, equilíbrio, mobilidade e fortalecimento, respeitando as necessidades individuais.',image:'/images/practice.webp',alt:'Imagem ilustrativa de Pilates em aparelho, não realizada no estabelecimento.',href:'/pilates/',featured:true},
 {id:'ventosaterapia',name:'Ventosaterapia',category:'Um olhar individual',description:'Conheça a técnica e converse com a profissional sobre suas indicações, limitações e adequação ao seu caso.',image:'/images/cups.webp',alt:'Imagem ilustrativa de instrumentos para ventosaterapia.',href:'/servicos/#ventosaterapia',featured:false},
 {id:'podologia',name:'Podologia',category:'Atenção a cada passo',description:'Converse sobre os cuidados oferecidos para a saúde e o bem-estar dos pés e consulte a disponibilidade.',image:'/images/feet.webp',alt:'Imagem ilustrativa de cuidados com os pés, sem vínculo com o estabelecimento.',href:'/servicos/#podologia',featured:false}
];
export const benefits = [
 {icon:'strength',title:'Fortalecimento',text:'Trabalhar a força muscular com atenção ao movimento.'},
 {icon:'balance',title:'Equilíbrio',text:'Explorar a estabilidade e o controle corporal.'},
 {icon:'mobility',title:'Mobilidade',text:'Desenvolver mobilidade e flexibilidade.'},
 {icon:'awareness',title:'Consciência corporal',text:'Perceber o corpo e a forma de se movimentar.'},
 {icon:'control',title:'Controle dos movimentos',text:'Praticar movimentos com intenção e atenção.'},
 {icon:'autonomy',title:'Autonomia',text:'Ter a funcionalidade do dia a dia como objetivo.'}
];
export const audiences = [
 {title:'Para quem quer começar',text:'Um primeiro contato para tirar dúvidas, conhecer a proposta e conversar sobre seus objetivos.',service:'Pilates — iniciantes'},
 {title:'Para a vida adulta',text:'Uma conversa sobre movimento, rotina e necessidades individuais.',service:'Pilates — adultos'},
 {title:'Para a terceira idade',text:'Autonomia e movimento podem fazer parte da conversa. A adequação depende da avaliação individual.',service:'Pilates — pessoas idosas'},
 {title:'Para explorar a mobilidade',text:'Converse sobre suas possibilidades e sobre o acompanhamento adequado para você.',service:'Pilates — mobilidade'},
 {title:'Para quem está em reabilitação',text:'A participação depende da avaliação profissional e da compatibilidade com o acompanhamento já realizado.',service:'Fisioterapia — reabilitação'}
];
export const faq = [
 {question:'Preciso ter experiência para começar o Pilates?',answer:'Conte à profissional se esta será sua primeira experiência. Ela poderá esclarecer como funciona a prática e avaliar a adequação às suas necessidades.'},
 {question:'Como funciona o primeiro atendimento?',answer:'Entre em contato para conhecer as etapas do primeiro atendimento e as orientações de preparação. O formato será informado pela profissional.'},
 {question:'Como posso agendar uma avaliação?',answer:'Use o botão de agendamento, preencha suas preferências e abra a mensagem no WhatsApp. O dia e o horário só estarão confirmados após a resposta do estabelecimento.'},
 {question:'Quais serviços estão disponíveis?',answer:'Os serviços oferecidos são Fisioterapia, Pilates, Ventosaterapia e Podologia. Entre em contato para conhecer os detalhes e consultar a disponibilidade de agenda.'},
 {question:'Onde fica o estabelecimento?',answer:'Em Antunes, no município de Igaratinga, Minas Gerais. Solicite o endereço completo e as orientações de chegada pelo canal de contato.'},
 {question:'Quais são os horários de atendimento?',answer:'Os horários e as vagas disponíveis devem ser consultados diretamente com o estabelecimento. A preferência de turno no formulário não reserva um horário.'},
 {question:'Como consultar os valores das sessões?',answer:'Entre em contato e informe o serviço de interesse. A profissional poderá esclarecer os valores e as condições do atendimento.'}
];
export const serviceDetails = {
 pilates:{eyebrow:'Pilates em Antunes',title:'Presença em cada movimento.',lead:'Uma prática que convida você a perceber o corpo, explorar o movimento e respeitar seu próprio ritmo.',image:'/images/practice.webp',intro:'Movimento consciente. Um olhar para você.',description:'Controle corporal, equilíbrio, mobilidade e fortalecimento são possíveis objetivos da prática. A adequação dos exercícios e a organização do atendimento devem ser conversadas com a profissional.',goals:['Fortalecimento muscular','Mobilidade e flexibilidade','Equilíbrio e consciência corporal','Controle dos movimentos','Autonomia funcional'],faqs:faq.filter((_,i)=>[0,1,2,6].includes(i))},
 fisioterapia:{eyebrow:'Fisioterapia em Antunes',title:'Cuidado que acompanha o seu movimento.',lead:'Um olhar para suas necessidades, sua funcionalidade e as possibilidades do seu corpo.',image:'/images/physio.webp',intro:'Cada história merece atenção.',description:'A avaliação individual é o ponto de partida para conversar sobre mobilidade, funcionalidade e reabilitação física. O acompanhamento, quando indicado, considera as necessidades identificadas pela profissional.',goals:['Avaliação das necessidades individuais','Mobilidade e funcionalidade','Reabilitação física','Orientação sobre o acompanhamento'],faqs:faq.filter((_,i)=>[1,2,4,6].includes(i))}
};
