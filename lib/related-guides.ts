import type {Post} from './posts';
import type {Tool} from './tools';
const stop=new Set('how to the a an of in on for and or with without from by is vs guide guides online free tool tools use using your into what when'.split(' '));
const words=(s:string)=>new Set(s.toLowerCase().replace(/sha-256/g,'sha256').replace(/base-64/g,'base64').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!stop.has(w)).map(w=>w.length>4?w.replace(/s$/,''):w));
const overlap=(a:string,b:string)=>{const x=words(a),y=words(b);return [...x].filter(w=>y.has(w)).length};
const category=(s:string)=>s.toLowerCase().replace(/ guides?$/,'');
const same=(a:string,b:string)=>category(a)===category(b);
const linked=(p:Post,t:Tool)=>p.content.includes('/tools/'+t.slug+')');
export function guidesForTool(tool:Tool,posts:Post[]):Post[]{
 return posts.map(p=>({p,score:(linked(p,tool)?20:0)+overlap(tool.name+' '+tool.slug,p.title+' '+p.slug)*4+(same(p.category,tool.category)?1:0)})).filter(x=>x.score>=4).sort((a,b)=>b.score-a.score||a.p.slug.localeCompare(b.p.slug)).slice(0,5).map(x=>x.p);
}
export function relatedGuides(post:Post,posts:Post[]):Post[]{
 return posts.filter(p=>p.slug!==post.slug).map(p=>({p,score:overlap(post.title+' '+post.slug,p.title+' '+p.slug)*4+(same(post.category,p.category)?2:0)+(post.content.includes('/blog/'+p.slug+')')?12:0)})).filter(x=>x.score>=2).sort((a,b)=>b.score-a.score||a.p.slug.localeCompare(b.p.slug)).slice(0,5).map(x=>x.p);
}
export function toolsForGuide(post:Post,tools:Tool[]):Tool[]{
 return tools.map(t=>({t,score:(linked(post,t)?20:0)+overlap(t.name+' '+t.slug,post.title+' '+post.slug)*4+(same(post.category,t.category)?1:0)})).filter(x=>x.score>=4).sort((a,b)=>b.score-a.score||a.t.slug.localeCompare(b.t.slug)).slice(0,3).map(x=>x.t);
}
