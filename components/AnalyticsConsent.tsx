'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';

const KEY='toolnest-analytics-consent-v1';
const MEASUREMENT_ID='G-148KSMH621';
type Choice='accepted'|'declined';
type TagWindow=Window & {dataLayer?:unknown[];gtag?:(...args:unknown[])=>void};

function startAnalytics(){
  if(document.getElementById('toolnest-ga4'))return;
  const w=window as TagWindow;
  w.dataLayer=w.dataLayer||[];
  w.gtag=function(){w.dataLayer!.push(arguments);};
  w.gtag('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
  w.gtag('js',new Date());
  w.gtag('config',MEASUREMENT_ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const script=document.createElement('script');
  script.id='toolnest-ga4';
  script.async=true;
  script.src='https://www.googletagmanager.com/gtag/js?id='+MEASUREMENT_ID;
  document.head.appendChild(script);
}

export default function AnalyticsConsent(){
  const [choice,setChoice]=useState<Choice|null>(null);
  const [ready,setReady]=useState(false);
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    try{const saved=localStorage.getItem(KEY);if(saved==='accepted'||saved==='declined')setChoice(saved);else setOpen(true);}
    catch{setOpen(true);}
    setReady(true);
  },[]);
  useEffect(()=>{
    if(ready&&choice==='accepted'&&!location.pathname.startsWith('/admin'))startAnalytics();
  },[ready,choice]);
  function choose(next:Choice){
    const wasAccepted=choice==='accepted';
    try{localStorage.setItem(KEY,next);}catch{/* Consent applies for this page when storage is unavailable. */}
    setChoice(next);setOpen(false);
    if(wasAccepted&&next==='declined'){
      const w=window as TagWindow;
      w.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
      // Remove common first-party Google Analytics cookies where accessible.
      for(const value of document.cookie.split(';')){
        const name=value.split('=')[0].trim();
        if(/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)){
          document.cookie=name+'=; Max-Age=0; path=/; SameSite=Lax';
          document.cookie=name+'=; Max-Age=0; path=/; domain=toolnestweb.com; SameSite=Lax';
        }
      }
      location.reload();
    }
  }
  if(!ready)return null;
  const buttonStyle={padding:'10px 14px',border:'1px solid #cbd5e1',borderRadius:8,background:'#fff',color:'#172033',fontWeight:600,cursor:'pointer'} as const;
  return <div style={{padding:'0 16px 16px',textAlign:'center'}}>
    <button type="button" onClick={()=>setOpen(true)} style={{...buttonStyle,fontSize:13}}>Cookie preferences</button>
    {open&&<section aria-label="Analytics cookie preferences" style={{position:'fixed',bottom:16,left:16,right:16,maxWidth:480,zIndex:1000,margin:'0 auto',background:'#fff',color:'#172033',border:'1px solid #cbd5e1',borderRadius:12,padding:18,boxShadow:'0 10px 32px rgba(15,23,42,.18)',textAlign:'left'}}>
      <strong style={{fontSize:17}}>Optional analytics</strong>
      <p style={{fontSize:14,lineHeight:1.6,margin:'8px 0 12px'}}>Allow Google analytics tags to measure visits and help improve ToolNest. Your choice is optional; tools work either way. See our <Link href="/cookies-policy" style={{textDecoration:'underline'}}>Cookie Policy</Link>.</p>
      <div style={{display:'flex',flexWrap:'wrap',gap:8}}>
        <button type="button" onClick={()=>choose('accepted')} style={buttonStyle}>Accept analytics</button>
        <button type="button" onClick={()=>choose('declined')} style={buttonStyle}>Reject analytics</button>
      </div>
    </section>}
  </div>;
}
