'use client';
import {useEffect,useState} from 'react';
import {utilityDefinitions,imageDefinitions,type UtilityDefinition,type UtilityField} from '@/lib/utility-catalog';
import {runUtility} from '@/lib/utility-engine';

function Fields({fields,values,onChange}:{fields:UtilityField[];values:string[];onChange:(i:number,value:string)=>void}){return <>{fields.map((field,i)=><label key={i}>{field.label}{field.type==='select'?<select value={values[i]} onChange={e=>onChange(i,e.target.value)}>{field.options?.map(option=><option key={option}>{option}</option>)}</select>:field.type==='textarea'?<textarea rows={6} value={values[i]} onChange={e=>onChange(i,e.target.value)}/>:<input type={field.type} step={field.type==='number'?'any':undefined} value={values[i]} onChange={e=>onChange(i,e.target.value)}/>}</label>)}</>}
const download=(url:string,name:string)=>{const a=document.createElement('a');a.href=url;a.download=name;a.click()};
function TextUtility({def}:{def:UtilityDefinition}){
 const [values,setValues]=useState(def.fields.map(f=>f.value)),[result,setResult]=useState<string|null>(null),[error,setError]=useState(''),[busy,setBusy]=useState(false),[copied,setCopied]=useState(false);
 const run=async()=>{setError('');setResult(null);setCopied(false);setBusy(true);try{if(values.some(v=>v.length>200000))throw Error('Limit each input to 200,000 characters.');setResult(await runUtility(def.slug,values))}catch(e){setError(e instanceof Error?e.message:'Unable to process input.')}finally{setBusy(false)}};
 return <div className="workspace"><Fields fields={def.fields} values={values} onChange={(i,v)=>{setValues(old=>old.map((x,j)=>i===j?v:x));setResult(null);setError('')}}/><button className="primary" type="button" disabled={busy} onClick={()=>void run()}>{busy?'Working…':'Run tool →'}</button>{error&&<p className="error" role="alert">{error}</p>}{result!==null&&<div className="result" aria-live="polite"><div className="result-top"><strong>Result</strong><button type="button" onClick={async()=>{try{await navigator.clipboard.writeText(result);setCopied(true)}catch{setError('Select the result to copy manually.')}}}>{copied?'Copied':'Copy'}</button><button type="button" onClick={()=>{const url=URL.createObjectURL(new Blob([result],{type:'text/plain;charset=utf-8'}));download(url,def.slug+'.txt');setTimeout(()=>URL.revokeObjectURL(url),1000)}}>Download</button></div><pre>{result}</pre></div>}<p className="privacy-note">Processing happens on your device. No account required.</p></div>
}
const range=(v:string,min:number,max:number)=>{if(!v.trim()||!Number.isFinite(Number(v))||Number(v)<min||Number(v)>max)throw Error('Enter a number from '+min+' to '+max+'.');return Number(v)};
const whole=(v:string,min:number,max:number)=>{const n=range(v,min,max);if(!Number.isInteger(n))throw Error('Use whole pixel values.');return n};
const color=(v:string)=>{if(!/^#[a-f0-9]{6}$/i.test(v))throw Error('Use a six-digit hex color, such as #ffffff.');return v};
function ImageUtility({def}:{def:UtilityDefinition}){
 const [values,setValues]=useState(def.fields.map(f=>f.value)),[file,setFile]=useState<File|null>(null),[preview,setPreview]=useState(''),[result,setResult]=useState(''),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>()=>{if(preview)URL.revokeObjectURL(preview)},[preview]);
 const run=async()=>{setError('');setPreview('');setResult('');setBusy(true);let bitmap:ImageBitmap|undefined;try{
 if(!file||!file.type.startsWith('image/'))throw Error('Select a supported image file.');if(file.size>30*1024*1024)throw Error('Select a file under 30 MB.');
 bitmap=await createImageBitmap(file);const w=bitmap.width,h=bitmap.height;
 if(w*h>16000000||w>8192||h>8192)throw Error('Image exceeds the 16 megapixel or 8192px dimension limit. Resize first.');
 const canvas=document.createElement('canvas');let ow=w,oh=h,sx=0,sy=0,border=0;
 if(def.kind==='border'){border=whole(values[0],0,200);ow=w+border*2;oh=h+border*2}
 if(def.kind==='crop'){sx=whole(values[0],0,w-1);sy=whole(values[1],0,h-1);ow=whole(values[2],1,w-sx);oh=whole(values[3],1,h-sy)}
 if(def.kind==='square'){ow=oh=Math.max(w,h)}
 if(def.kind==='dimensions'){let a=w,b=h;while(b){const t=a%b;a=b;b=t}setResult(w+' × '+h+' px\nAspect ratio: '+w/a+':'+h/a+'\nFile size: '+file.size+' bytes');return}
 if(ow*oh>20000000||ow>8192||oh>8192)throw Error('Output size is too large.');
 canvas.width=ow;canvas.height=oh;const ctx=canvas.getContext('2d');if(!ctx)throw Error('Canvas is unavailable.');
 const filters:Record<string,string>={blur:'blur('+rangeIf(def.kind,'blur',values[0],0,30,0)+'px)',brightness:'brightness('+rangeIf(def.kind,'brightness',values[0],0,300,100)+'%)',contrast:'contrast('+rangeIf(def.kind,'contrast',values[0],0,300,100)+'%)',grayscale:'grayscale(100%)',sepia:'sepia('+rangeIf(def.kind,'sepia',values[0],0,100,100)+'%)',invert:'invert('+rangeIf(def.kind,'invert',values[0],0,100,100)+'%)',saturation:'saturate('+rangeIf(def.kind,'saturation',values[0],0,300,100)+'%)',hue:'hue-rotate('+rangeIf(def.kind,'hue',values[0],-360,360,0)+'deg)'};
 if(def.kind&&filters[def.kind]){if(!('filter' in ctx))throw Error('Image filters are not supported by this browser. Try a recent Chromium browser.');ctx.filter=filters[def.kind]}
 if(def.kind==='border'){ctx.fillStyle=color(values[1]);ctx.fillRect(0,0,ow,oh)}
 if(def.kind==='flip'){if(values[0]==='Horizontal'){ctx.translate(w,0);ctx.scale(-1,1)}else{ctx.translate(0,h);ctx.scale(1,-1)}}
 if(def.kind==='round'){const r=range(values[0],0,Math.min(w,h)/2);ctx.beginPath();ctx.roundRect(0,0,w,h,r);ctx.clip()}
 if(def.kind==='background'||def.kind==='square'){ctx.fillStyle=color(values[0]);ctx.fillRect(0,0,ow,oh)}
 if(def.kind==='opacity')ctx.globalAlpha=range(values[0],0,100)/100;
 if(def.kind==='crop')ctx.drawImage(bitmap,sx,sy,ow,oh,0,0,ow,oh);
 else if(def.kind==='square')ctx.drawImage(bitmap,(ow-w)/2,(oh-h)/2,w,h);
 else if(def.kind==='pixelate'){const n=whole(values[0],1, Math.max(w,h)),small=document.createElement('canvas');small.width=Math.max(1,Math.ceil(w/n));small.height=Math.max(1,Math.ceil(h/n));const sc=small.getContext('2d');if(!sc)throw Error('Canvas unavailable.');sc.drawImage(bitmap,0,0,small.width,small.height);ctx.imageSmoothingEnabled=false;ctx.drawImage(small,0,0,w,h)}
 else ctx.drawImage(bitmap,border,border,w,h);
 ctx.globalAlpha=1;
 if(def.kind==='threshold'||def.kind==='posterize'){if(w*h>8000000)throw Error('Use an image up to 8 megapixels.');const pixels=ctx.getImageData(0,0,w,h),d=pixels.data;if(def.kind==='threshold'){const t=whole(values[0],0,255);for(let j=0;j<d.length;j+=4){const c=(.2126*d[j]+.7152*d[j+1]+.0722*d[j+2])>=t?255:0;d[j]=d[j+1]=d[j+2]=c}}else{const levels=whole(values[0],2,64);for(let j=0;j<d.length;j+=4)for(let k=0;k<3;k++)d[j+k]=Math.round(Math.round(d[j+k]*(levels-1)/255)*255/(levels-1))}ctx.putImageData(pixels,0,0)}
 ctx.filter='none';
 if(def.kind==='watermark'){const size=range(values[1],8,300);ctx.globalAlpha=range(values[2],0,100)/100;ctx.font='bold '+size+'px sans-serif';ctx.textAlign='right';ctx.textBaseline='bottom';ctx.strokeStyle='#111111';ctx.lineWidth=2;ctx.strokeText(values[0].slice(0,250),Math.max(0,w-10),Math.max(0,h-10),Math.max(1,w-20));ctx.fillStyle='#ffffff';ctx.fillText(values[0].slice(0,250),Math.max(0,w-10),Math.max(0,h-10),Math.max(1,w-20));ctx.globalAlpha=1}
 if(def.kind==='picker'){const x=whole(values[0],0,w-1),y=whole(values[1],0,h-1);const p=ctx.getImageData(x,y,1,1).data;setResult('HEX: #'+Array.from(p.slice(0,3)).map(n=>n.toString(16).padStart(2,'0')).join('')+'\nRGBA: '+Array.from(p).join(', '));return}
 if(def.kind==='sharpen'){if(w*h>4000000)throw Error('Sharpening supports up to 4 megapixels. Resize first.');const strength=range(values[0],0,3),pixels=ctx.getImageData(0,0,w,h),out=ctx.createImageData(w,h);out.data.set(pixels.data);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++)for(let c=0;c<3;c++){const i=(y*w+x)*4+c;out.data[i]=(1+4*strength)*pixels.data[i]-strength*(pixels.data[i-4]+pixels.data[i+4]+pixels.data[i-w*4]+pixels.data[i+w*4])}ctx.putImageData(out,0,0)}
 const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('Image export failed.')),'image/png'));setPreview(URL.createObjectURL(blob));setResult(ow+' × '+oh+' px · '+Math.round(blob.size/1024)+' KB PNG');
 }catch(e){setError(e instanceof Error?e.message:'Unable to process image.')}finally{bitmap?.close();setBusy(false)}};
 return <div className="workspace"><label>Image file<input type="file" accept="image/png,image/jpeg,image/webp,image/gif,image/bmp" onChange={e=>{setFile(e.target.files?.[0]||null);setPreview('');setResult('');setError('')}}/></label><Fields fields={def.fields} values={values} onChange={(i,v)=>{setValues(old=>old.map((x,j)=>i===j?v:x));setPreview('');setResult('');setError('')}}/><button type="button" className="primary" disabled={busy||!file} onClick={()=>void run()}>{busy?'Processing…':'Apply →'}</button>{error&&<p className="error" role="alert">{error}</p>}{result&&<div className="result" aria-live="polite"><pre>{result}</pre>{preview&&<><img src={preview} alt="Processed image preview" style={{width:'100%',maxHeight:440,objectFit:'contain'}}/><button type="button" onClick={()=>download(preview,def.slug+'.png')}>Download PNG</button></>}</div>}<p className="privacy-note">Your file is processed in your browser. Animated files are processed as a single frame.</p></div>
}
function rangeIf(kind:string|undefined,target:string,value:string,min:number,max:number,fallback:number){return kind===target?range(value,min,max):fallback}
export default function UtilityWorkspace({slug}:{slug:string}){const image=imageDefinitions.find(d=>d.slug===slug);if(image)return <ImageUtility key={slug} def={image}/>;const def=utilityDefinitions.find(d=>d.slug===slug);return def?<TextUtility key={slug} def={def}/>:null}
