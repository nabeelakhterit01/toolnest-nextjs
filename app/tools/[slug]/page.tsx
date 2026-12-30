import {guidesForTool,relatedToolsForTool} from '@/lib/related-guides';import {editorialPosts} from '@/lib/editorial-posts';
// Tool pages are pre-rendered independently of the live blog database.
const publishedEditorialGuides=editorialPosts.filter(post=>post.status==='published');
import {tools,canonicalToolSlug} from '@/lib/tools';import {notFound,permanentRedirect} from 'next/navigation';import ToolWorkspace from '@/components/ToolWorkspace';import Link from 'next/link';import type {Metadata} from 'next';import {extraHints} from '@/lib/extra-tools';import {toolSeo} from '@/lib/seo-content';import {toolSearchMetadata} from '@/lib/tool-search';import {additionalToolFaqs} from '@/lib/tool-faqs';

// Keep useful task-specific information once rather than repeating it as SEO copy.
function normalizedCopy(value:string) {
 return value.trim().replace(/\s+/g,' ').replace(/[.!?]+$/,'').toLowerCase();
}
function coveredCopy(value:string, previous:string[]) {
 const key=normalizedCopy(value);
 if(!key)return true;
 return previous.some(item=>{
  const existing=normalizedCopy(item);
  return existing===key||(key.length>=25&&(' '+existing+' ').includes(' '+key+' '))||
   (key.length>=25&&existing.split(/(?<=[.!?])\s+/).some(sentence=>normalizedCopy(sentence)===key));
 });
}
function removeRepeatedEdge(value:string, repeated:string, edge:'start'|'end') {
 const text=value.trim(), part=repeated.trim();
 if(!part)return text;
 if(normalizedCopy(text)===normalizedCopy(part))return '';
 const lower=text.toLowerCase(), match=part.toLowerCase();
 if(edge==='start'&&lower.startsWith(match)&&/^\s/.test(text.slice(part.length)))return text.slice(part.length).trim();
 if(edge==='end'&&lower.endsWith(match)&&/\s$/.test(text.slice(0,-part.length)))return text.slice(0,-part.length).trim();
 return text;
}
function pageCopy(description:string,seo: {intro:string;steps:string[];example:string;limitations:string;faq:{question:string;answer:string}[]},extraFaqs:{question:string;answer:string}[]) {
 const seen=[description];
 const take=(value:string)=>{
  const cleaned=value.trim();
  if(coveredCopy(cleaned,seen))return '';
  seen.push(cleaned);return cleaned;
 };
 const intro=take(removeRepeatedEdge(removeRepeatedEdge(seo.intro,description,'start'),seo.example,'end'));
 const steps=seo.steps.map(take).filter(Boolean);
 const example=take(removeRepeatedEdge(seo.example,description,'start'));
 const limitations=take(seo.limitations);
 const questions=new Set<string>();
 const faq=[...seo.faq,...extraFaqs].filter(item=>{
  const question=normalizedCopy(item.question);
  if(!question||questions.has(question)||coveredCopy(item.answer,seen))return false;
  questions.add(question);seen.push(item.answer);return true;
 });
 return {intro,steps,example,limitations,faq};
}

type P={params:Promise<{slug:string}>};const toolsBySlug=new Map(tools.map(t=>[t.slug,t]));export const dynamicParams=true;export function generateStaticParams(){return tools.filter(t=>canonicalToolSlug(t.slug)===t.slug).slice(0,800).map(t=>({slug:t.slug}))}export async function generateMetadata({params}:P):Promise<Metadata>{const {slug:requestedSlug}=await params;const slug=canonicalToolSlug(requestedSlug);const t=toolsBySlug.get(slug);const seo=toolSeo[slug];if(!t)return {title:'Tool Not Found',robots:{index:false,follow:false}};const meta=toolSearchMetadata(t,seo);const {title,description}=meta;return {title,description,alternates:{canonical:`/tools/${slug}`},openGraph:{title,description,url:`https://toolnestweb.com/tools/${slug}`,type:'website'},twitter:{card:'summary',title,description}}}
export default async function ToolPage({params}:P){const {slug}=await params;const canonical=canonicalToolSlug(slug);if(canonical!==slug)permanentRedirect('/tools/'+canonical);const t=toolsBySlug.get(slug);if(!t)notFound();const guidance:Record<string,string>={'pdf-merge':'Select at least two PDF files, review their order and download the combined document.','pdf-split':'Enter a page range such as 1-3 to create a new PDF containing only those pages.','pdf-rotate':'Select a PDF and choose a 90, 180 or 270 degree clockwise rotation.','pdf-delete-pages':'Enter pages such as 2,4-6 to remove them from the new document.','pdf-extract-pages':'Enter individual pages or ranges, such as 1,3,5-7, to extract them into a new PDF.','pdf-page-counter':'Select a PDF to check the number of pages without uploading it to ToolNest.','image-compressor':'Compare the file size and image quality before using the compressed version on your website.','json-formatter':'Paste valid JSON, then run the formatter to indent nested arrays and objects for easier reading.','json-minifier':'Paste valid JSON to remove unnecessary whitespace while preserving its data values.','password-generator':'Generate a random password and save it in a trusted password manager. Do not reuse passwords between important accounts.'};const specific=guidance[slug]||extraHints[slug]||t.description;const seo=toolSeo[slug];const copy=seo?pageCopy(t.description,seo,additionalToolFaqs[slug]||[]):null;const related=relatedToolsForTool(t,tools);const guides=guidesForTool(t,publishedEditorialGuides);const breadcrumb={'@type':'BreadcrumbList',itemListElement:[{ '@type':'ListItem',position:1,name:'Home',item:'https://toolnestweb.com/'},{'@type':'ListItem',position:2,name:'Tools',item:'https://toolnestweb.com/tools'},{'@type':'ListItem',position:3,name:t.category+' Tools',item:'https://toolnestweb.com/category/'+t.category.toLowerCase()},{'@type':'ListItem',position:4,name:t.name,item:'https://toolnestweb.com/tools/'+slug}]};const structuredData={'@context':'https://schema.org','@type':'WebApplication',name:t.name,description:t.description,url:'https://toolnestweb.com/tools/'+t.slug,applicationCategory:'UtilitiesApplication',operatingSystem:'Any modern browser',isAccessibleForFree:true,publisher:{'@id':'https://toolnestweb.com/#organization'},offers:{'@type':'Offer',price:'0',priceCurrency:'USD'}};return <main className="tool-detail-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@graph':[structuredData,breadcrumb]}).replace(/</g,'\\u003c')}}/><section className="journal-article-hero tool-detail-hero"><div className="container"><div className="journal-crumb"><Link href="/">Home</Link><span>›</span><Link href="/tools">Tools</Link><span>›</span><Link href={'/category/'+t.category.toLowerCase()}>{t.category} Tools</Link></div><div className="journal-kicker">{t.category.toUpperCase()} TOOL</div><h1>{normalizedCopy(toolSearchMetadata(t,seo).heading)===normalizedCopy(t.description)?t.name:toolSearchMetadata(t,seo).heading}<span className="accent-dot">.</span></h1><p>{t.description} No sign-up required.</p></div></section><div className="container tool-detail-content"><div className="tool-layout"><div><ToolWorkspace slug={slug}/><article className="explanation">{copy?<>{copy.intro&&<><h2>Overview</h2><p>{copy.intro}</p></>}{copy.steps.length>0&&<><h2>How to use this tool</h2><ol>{copy.steps.map((step,i)=><li key={i}>{step}</li>)}</ol></>}{copy.example&&<><h2>Practical example</h2><p>{copy.example}</p></>}{copy.limitations&&<><h2>Important limitations</h2><p>{copy.limitations}</p></>}{copy.faq.length>0&&<><h2>Frequently asked questions</h2>{copy.faq.map(item=><div key={item.question}><h3>{item.question}</h3><p>{item.answer}</p></div>)}</>}</>:<><h2>How to use this tool</h2><ol>{!coveredCopy(specific,[t.description])&&<li>{specific}</li>}<li>Follow the controls shown above.</li><li>Review the result before copying or downloading it.</li></ol><p>See the <Link href="/privacy">Privacy Policy</Link> before entering sensitive information.</p></>}{guides.length>0&&<section className="related-articles"><h2>Related practical guides</h2><ul>{guides.map(p=><li key={p.slug}><Link href={'/blog/'+p.slug}>{p.title}</Link></li>)}</ul></section>}</article></div><aside className="sidebar"><div className="aside-box"><h3>Quick tips</h3><p>For best results, use a recent browser and double-check your output before sharing it.</p></div><div className="aside-box"><h3>Related tools</h3><Link href={'/category/'+t.category.toLowerCase()}>Browse all {t.category} tools ↗</Link>{related.map(x=><Link key={x.slug} href={'/tools/'+x.slug}>{x.name} ↗</Link>)}<div className="tool-side-help"><Link href="/contact">Report a tool issue →</Link></div></div></aside></div></div></main>}
