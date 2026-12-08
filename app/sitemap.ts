import type {MetadataRoute} from 'next';
import {site,isReview,navigation} from '@/config/site';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return isReview?[]:[...navigation.map(n=>({url:`${site.url}${n.href}`,lastModified:site.lastReview,changeFrequency:'monthly' as const,priority:n.href==='/'?1:.7})),{url:`${site.url}/privacidade/`,lastModified:site.lastReview,priority:.3}]}
