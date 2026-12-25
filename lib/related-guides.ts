import type {Post} from './posts';
import type {Tool} from './tools';

// Generic utility words are not evidence that two subjects are related.
const stop=new Set('how to the a an of in on for and or with without from by is vs guide guides online free tool tools use using your into what when calculator calculators calculate calculation converter convert generator generate checker check builder editor formatter format tester rate rates result results example examples'.split(' '));
const words=(s:string)=>new Set(s.toLowerCase().replace(/sha-256/g,'sha256').replace(/base-64/g,'base64').split(/[^a-z0-9]+/).filter(w=>w.length>1&&!stop.has(w)).map(w=>w.length>4?w.replace(/s$/,''):w));
const overlap=(a:string,b:string)=>{const x=words(a),y=words(b);return [...x].filter(w=>y.has(w)).length};
const category=(s:string)=>s.toLowerCase().replace(/ guides?$/,'').replace(/^writing$/,'text');
const same=(a:string,b:string)=>category(a)===category(b);
const linked=(p:Post,t:Tool)=>p.content.includes('/tools/'+t.slug+')');
const matchScore=(a:string,b:string,sameCategory:boolean,explicit:boolean)=>{
 const common=overlap(a,b);
 return explicit?20+common*4:(common>=2||(common===1&&sameCategory)?common*4+(sameCategory?1:0):0);
};
export function guidesForTool(tool:Tool,posts:Post[]):Post[]{
 return posts.map(p=>({p,score:matchScore(tool.name+' '+tool.slug,p.title+' '+p.slug,same(p.category,tool.category),linked(p,tool))})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.p.slug.localeCompare(b.p.slug)).slice(0,5).map(x=>x.p);
}
export function relatedGuides(post:Post,posts:Post[]):Post[]{
 return posts.filter(p=>p.slug!==post.slug).map(p=>({p,score:matchScore(post.title+' '+post.slug,p.title+' '+p.slug,same(post.category,p.category),post.content.includes('/blog/'+p.slug+')'))})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.p.slug.localeCompare(b.p.slug)).slice(0,5).map(x=>x.p);
}
export function toolsForGuide(post:Post,tools:Tool[]):Tool[]{
 return tools.map(t=>({t,score:matchScore(t.name+' '+t.slug,post.title+' '+post.slug,same(post.category,t.category),linked(post,t))})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score||a.t.slug.localeCompare(b.t.slug)).slice(0,3).map(x=>x.t);
}
export function relatedToolsForTool(tool:Tool,tools:Tool[]):Tool[]{
 const candidates=tools.filter(t=>t.slug!==tool.slug&&t.category===tool.category);
 return candidates.map(t=>({t,score:overlap(tool.name+' '+tool.slug,t.name+' '+t.slug)})).sort((a,b)=>b.score-a.score||a.t.slug.localeCompare(b.t.slug)).filter(x=>x.score>0).slice(0,3).map(x=>x.t);
}
