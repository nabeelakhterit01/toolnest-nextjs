import {tools,categories} from './tools';
export const base='https://toolnestweb.com';
export const shardSize=10000;
export type SitemapEntry={url:string;lastModified?:string};
const xmlEscape=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&apos;');
export const siteEntries=()=>['','/tools','/categories','/blog','/about','/contact','/privacy','/terms-and-conditions','/cookies-policy','/gdpr',...categories.filter(c=>c!=='All').map(c=>'/category/'+c.toLowerCase())].map(path=>({url:base+path}));
export const toolEntries=()=>[...new Set(tools.map(t=>t.slug))].map(slug=>({url:base+'/tools/'+encodeURIComponent(slug)}));
export function blogEntries(posts:{slug:string;status:string;createdAt:string;updatedAt:string}[]):SitemapEntry[]{
 const rows=new Map<string,SitemapEntry>();
 for(const p of posts){if(p.status!=='published'||!p.slug)continue;const dt=new Date(p.updatedAt||p.createdAt);const url=base+'/blog/'+encodeURIComponent(p.slug);rows.set(url,{url,...(Number.isFinite(dt.getTime())?{lastModified:dt.toISOString()}:{})})}
 return [...rows.values()];
}
export const shardCount=(n:number)=>Math.ceil(n/shardSize);
export const shard=(entries:SitemapEntry[],page:number)=>entries.slice(page*shardSize,(page+1)*shardSize);
export const shardIds=(toolCount:number,blogCount:number)=>['site',...Array.from({length:shardCount(toolCount)},(_,i)=>'tools-'+i),...Array.from({length:shardCount(blogCount)},(_,i)=>'blog-'+i)];
const prefix='<?xml version="1.0" encoding="UTF-8"?>';
export const indexXml=(ids:string[])=>prefix+'<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+ids.map(id=>'<sitemap><loc>'+base+'/sitemaps/'+xmlEscape(id)+'.xml</loc></sitemap>').join('')+'</sitemapindex>';
export const urlsetXml=(entries:SitemapEntry[])=>prefix+'<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+entries.map(e=>'<url><loc>'+xmlEscape(e.url)+'</loc>'+(e.lastModified?'<lastmod>'+xmlEscape(e.lastModified)+'</lastmod>':'')+'</url>').join('')+'</urlset>';
export const xmlResponse=(body:string)=>new Response(body,{headers:{'Content-Type':'application/xml; charset=utf-8','Cache-Control':'public, max-age=300, s-maxage=300'}});
