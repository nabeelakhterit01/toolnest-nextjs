'use client';
import {useState} from 'react';
import {aiPrompts,buildPrompt} from '@/lib/ai-prompts';
export default function AiPromptWorkspace({slug}:{slug:string}){
 const def=aiPrompts.find(p=>p.slug===slug);const [values,setValues]=useState<Record<string,string>>({});const [result,setResult]=useState('');const [error,setError]=useState('');const [copied,setCopied]=useState(false);
 if(!def)return null;
 const generate=()=>{try{setResult(buildPrompt(def,values));setError('');setCopied(false)}catch(e){setError(e instanceof Error?e.message:'Please check your input.');setResult('')}};
 const copy=async()=>{try{await navigator.clipboard.writeText(result);setCopied(true);setError('')}catch{setError('Clipboard unavailable. Select and copy the prompt manually.')}};
 const download=()=>{const url=URL.createObjectURL(new Blob([result],{type:'text/plain;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=slug+'.txt';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)};
 return <div className="workspace"><p>Free template-based prompt builder. Your input stays in this browser; no AI service is called.</p>{def.fields.map((f,i)=><label key={f.key} htmlFor={'ai-'+f.key}>{f.label}{i===0?' (required)':' (optional)'}<textarea id={'ai-'+f.key} rows={i===0?3:2} maxLength={4000} value={values[f.key]||''} placeholder={f.placeholder} onChange={e=>{setValues(old=>({...old,[f.key]:e.target.value}));setResult('');setCopied(false);setError('')}}/></label>)}<button type="button" className="primary" onClick={generate}>Build prompt →</button>{error&&<p role="alert" className="error">{error}</p>}{result&&<div className="result" aria-live="polite"><div className="result-top"><strong>Your prompt</strong><button type="button" onClick={()=>void copy()}>{copied?'Copied':'Copy prompt'}</button><button type="button" onClick={download}>Download TXT</button></div><textarea aria-label="Generated prompt" rows={12} value={result} onChange={e=>{setResult(e.target.value);setCopied(false)}}/></div>}<p className="privacy-note">Review the prompt before sharing it with another service. Do not include confidential information without permission.</p></div>
}
