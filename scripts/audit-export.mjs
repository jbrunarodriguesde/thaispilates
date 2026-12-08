import {readFileSync,existsSync} from 'node:fs';
import {join} from 'node:path';
const routes=['/','/sobre/','/servicos/','/pilates/','/fisioterapia/','/nosso-espaco/','/contato/','/privacidade/'];
const errors=[];let internalLinks=0,images=0;
const fileFor=url=>join('out',url.endsWith('/')?url+'index.html':url);
for(const route of routes){
 const file=fileFor(route);if(!existsSync(file)){errors.push(`Rota ausente: ${route}`);continue;}
 const html=readFileSync(file,'utf8');
 if((html.match(/<h1(?: |>)/g)||[]).length!==1)errors.push(`H1 inválido em ${route}`);
 for(const key of ['name="description"','rel="canonical"','property="og:title"','name="robots"'])if(!html.includes(key))errors.push(`Metadado ausente ${key}: ${route}`);
 if(!html.includes('noindex'))errors.push(`Prévia indexável: ${route}`);
 for(const match of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)){
  const href=match[1];if(!href.startsWith('/')||href.startsWith('//'))continue;internalLinks++;
  const [path,hash]=href.split('#');const target=fileFor(path||route);
  if(!existsSync(target)){errors.push(`Link ausente ${href} em ${route}`);continue;}
  if(hash&&!readFileSync(target,'utf8').includes(`id="${hash}"`))errors.push(`Âncora ausente ${href} em ${route}`);
 }
 for(const match of html.matchAll(/<img\b[^>]*src="([^"]+)"[^>]*>/g)){
  images++;if(!match[0].includes('alt='))errors.push(`Imagem sem alt: ${route}`);
  if(match[1].startsWith('/')&&!existsSync(join('out',match[1])))errors.push(`Imagem ausente: ${match[1]}`);
 }
}
if(existsSync('out/__qa.html'))errors.push('Harness de QA não deve estar no deploy');
if(!readFileSync('out/robots.txt','utf8').includes('Disallow: /'))errors.push('robots da prévia precisa bloquear indexação');
if(errors.length){console.error(errors.join('\n'));process.exit(1);}console.log(JSON.stringify({routes:routes.length,internalLinks,images,result:'passed'},null,2));
