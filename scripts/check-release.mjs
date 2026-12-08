import {readFileSync} from 'node:fs';
const business=JSON.parse(readFileSync(new URL('../config/business.json',import.meta.url),'utf8'));
if(process.argv.includes('--if-release')&&process.env.NEXT_PUBLIC_RELEASE!=='true'){
 console.log('Prévia privada: indexação desativada e conteúdo pendente protegido.');process.exit(0);
}
const missing=[];
for(const [field,label] of [['phoneConfirmed','Confirmação do WhatsApp'],['servicesConfirmed','Confirmação dos serviços'],['clinicalContentApproved','Revisão dos textos pela profissional'],['identityApproved','Aprovação da identidade visual'],['privacyApproved','Revisão da política de privacidade']])if(!business[field])missing.push(label);
for(const [field,label] of [['fullName','Nome profissional completo'],['registration','Registro profissional'],['degree','Formação acadêmica']])if(!business.professional[field])missing.push(label);
if(!business.privacyContact)missing.push('Responsável e canal de contato para privacidade');
if(!business.heroImage?.authorized)missing.push('Fotografia real e autorizada para a abertura');
if(!business.professional.portrait?.authorized)missing.push('Retrato profissional autorizado');
if(!business.gallery.some(i=>i.authorized))missing.push('Fotografias reais autorizadas para a galeria');
if(!process.env.NEXT_PUBLIC_SITE_URL?.startsWith('https://'))missing.push('URL pública final com HTTPS');
if(missing.length){console.error('Publicação pública bloqueada. Confirme e configure:\n'+missing.map(s=>'• '+s).join('\n'));process.exit(1);}
console.log('Verificações de conteúdo aprovado concluídas.');
