import type { Metadata } from 'next';
import { site, isReview } from '@/config/site';
export function pageMetadata(title:string,description:string,path:string):Metadata {
 return {title,description,alternates:{canonical:`${site.url}${path}`},robots:{index:!isReview,follow:!isReview},openGraph:{title:`${title} | ${site.name}`,description,url:`${site.url}${path}`,siteName:site.fullName,locale:'pt_BR',type:'website',images:[{url:'/og-image.png',width:1200,height:630,alt:site.fullName}]}};
}
