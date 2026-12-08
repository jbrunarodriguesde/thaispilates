import business from './business.json';
export const isReview = process.env.NEXT_PUBLIC_RELEASE !== 'true';
export const site = {...business, url: process.env.NEXT_PUBLIC_SITE_URL || 'https://thais-pereira-pilates.woodsy-lemon-5535.chatgpt.site'};
export type ApprovedImage = {src:string; alt:string; title:string; authorized:boolean; width?:number; height?:number};
export type InstagramPost = {image:string; alt:string; url:string; authorized:boolean};
export type Testimonial = {name:string; text:string; authorized:boolean; approved:boolean};
export const navigation = [
  {label:'Início',href:'/'},{label:'Sobre',href:'/sobre/'},{label:'Serviços',href:'/servicos/'},
  {label:'Pilates',href:'/pilates/'},{label:'Fisioterapia',href:'/fisioterapia/'},
  {label:'Nosso espaço',href:'/nosso-espaco/'},{label:'Contato',href:'/contato/'}
];
export const referenceImages = {
  studio:{src:'/images/studio.webp',alt:'Fotografia de referência de aparelhos de Pilates em um estúdio; não representa o estabelecimento.',title:'Equipamentos de Pilates',authorized:false},
  practice:{src:'/images/practice.webp',alt:'Fotografia ilustrativa de uma prática de Pilates em aparelho; pessoa sem vínculo com o estabelecimento.',title:'Movimento e consciência corporal',authorized:false},
  physio:{src:'/images/physio.webp',alt:'Fotografia ilustrativa de acompanhamento de movimento em fisioterapia; não retrata atendimentos do estabelecimento.',title:'Acompanhamento do movimento',authorized:false},
  wide:{src:'/images/studio-wide.webp',alt:'Fotografia de referência de um ambiente de Pilates; não é o espaço de Thaís Pereira.',title:'Ambiente de Pilates',authorized:false},
};
export const gallery = (site.gallery as ApprovedImage[]).filter(i=>i.authorized);
export const visibleGallery = gallery.length ? gallery : isReview ? [referenceImages.studio,referenceImages.practice,referenceImages.wide] : [];
export const heroImage = site.heroImage as ApprovedImage|null;

export function serviceImage(id:string):ApprovedImage|null { const image=(site.serviceImages as Record<string,ApprovedImage|null>)[id]; return image?.authorized?image:null; }
