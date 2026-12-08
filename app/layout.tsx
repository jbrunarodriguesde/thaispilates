import type {Metadata} from 'next';
import localFont from 'next/font/local';
import '@/styles/globals.css';
import {Header} from '@/components/layout/header';
import {Footer} from '@/components/layout/footer';
import {BookingProvider} from '@/components/ui/booking';
import {Reveal} from '@/components/ui/reveal';
import {site,isReview} from '@/config/site';
const serif=localFont({src:'../public/fonts/cormorant-latin.woff2',variable:'--font-serif',display:'swap',weight:'300 700'});
const serifItalic=localFont({src:'../public/fonts/cormorant-italic-latin.woff2',variable:'--font-serif-italic',display:'swap',weight:'300 700'});
const sans=localFont({src:'../public/fonts/manrope-latin.woff2',variable:'--font-sans',display:'swap',weight:'200 800'});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Thaís Pereira | Fisioterapia e Pilates em Antunes',template:'%s | Thaís Pereira'},description:'Fisioterapia e Pilates em Antunes, Igaratinga. Conheça a proposta de Thaís Pereira e converse sobre saúde, mobilidade e qualidade de vida.',robots:{index:!isReview,follow:!isReview},icons:{icon:'/icon.svg'},openGraph:{images:[{url:'/og-image.png',width:1200,height:630}]}};
export default function RootLayout({children}:{children:React.ReactNode}){
 const structured={'@context':'https://schema.org','@type':'Organization',name:site.fullName,url:site.url,sameAs:[site.instagram],...(site.phoneConfirmed?{telephone:site.phoneDisplay}:{}),...(site.addressConfirmed?{address:site.address}:{})};
 return <html lang="pt-BR" className={`${serif.variable} ${serifItalic.variable} ${sans.variable}`}><body><a className="skip-link" href="#main-content">Pular para o conteúdo</a><BookingProvider><Header/><main id="main-content" tabIndex={-1}>{children}</main><Footer/><Reveal/></BookingProvider>{!isReview&&<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(structured).replace(/</g,'\\u003c')}}/>}</body></html>;
}
