import {publishedPosts} from '@/lib/posts';
import {siteEntries,toolEntries,blogEntries,shardCount,shard,urlsetXml,xmlResponse} from '@/lib/sitemap-data';
export const dynamic='force-dynamic';
export async function GET(_request:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;
 if(id==='site.xml')return xmlResponse(urlsetXml(siteEntries()));
 const m=/^(tools|blog)-(0|[1-9]\d*)\.xml$/.exec(id);
 if(!m)return new Response('Not found',{status:404});
 const page=Number(m[2]);if(!Number.isSafeInteger(page))return new Response('Not found',{status:404});
 const entries=m[1]==='tools'?toolEntries():blogEntries(await publishedPosts());
 if(page>=shardCount(entries.length))return new Response('Not found',{status:404});
 return xmlResponse(urlsetXml(shard(entries,page)));
}
