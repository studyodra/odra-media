(async (P,start)=>{
const t0=Date.now(),left=()=>38000-(Date.now()-t0),O=location.origin,base=location.hostname.split('.').slice(-2).join('.');
const g=async u=>{if(left()<1500)return '';try{const c=new AbortController();setTimeout(()=>c.abort(),8000);const r=await fetch(u,{signal:c.signal});return r.ok&&/html|xml|text/.test(r.headers.get('content-type')||'')?await r.text():''}catch(e){return ''}};
const L=new Set([...document.querySelectorAll('a[href]')].map(a=>a.href.split('#')[0]));
const abs=(h,u)=>{try{return new URL(h,u).href.split('#')[0]}catch(e){return ''}};
const sm=async(u,d)=>{const x=await g(u);const l=[...x.matchAll(/<loc>\s*(?:<!\[CDATA\[)?\s*([^<\]]+?)\s*(?:\]\]>)?\s*<.loc>/g)].map(m=>m[1].replace(/&amp;/g,'&'));if(/<sitemapindex/.test(x)&&d<2)await Promise.all(l.slice(0,16).map(q=>sm(q.replace(/^https?:..[^/]+/,O),d+1)));else l.forEach(q=>L.add(q.replace(/^http:/,'https:')))};
if(!start||!start.length||start.includes('SM')){const rb=await g(O+'/robots.txt');const S=[...rb.matchAll(/sitemap:\s*(\S+)/gi)].map(m=>m[1]);await Promise.all([...new Set([O+'/sitemap.xml',...S.slice(0,4)])].map(u=>sm(u.replace(/^https?:..[^/]+/,O),0)))}
const tx=(h,u)=>{const D=new DOMParser().parseFromString(h,'text/html');const l=[...D.querySelectorAll('a[href]')].map(a=>[(a.textContent||'').replace(/\s+/g,' ').trim(),abs(a.getAttribute('href'),u)]);D.querySelectorAll('script,style,nav,header,footer,noscript').forEach(x=>x.remove());return [((D.querySelector('main')||D.body||D).textContent||'').replace(/\s+/g,' '),l]};
await Promise.all((start||[]).filter(u=>u!=='SM').map(async u=>{const l=tx(await g(abs(u,O)),abs(u,O))[1];l.forEach(x=>{L.add(x[1]);x[0]&&(tx.T=tx.T||{})&&(tx.T[x[1]]=x[0])})}));
const U=[...L].filter(u=>u.startsWith(O)&&!/\.(pdf|jpe?g|png|zip|docx?)$/i.test(u));
const K=/minimum grade|grade of|average grade|final grade|\bGPA\b|Note von|Mindestnote|Gesamtnote|Durchschnittsnote|Abschlussnote|ECTS|credit points|\bCP\b|Leistungspunkte|\bLP\b|GMAT|\bGRE\b|aptitude|Eignungs|bachelor.?s degree in|work experience|Berufserfahrung|einschlägig|relevant degree|closely related/gi;
const out=['urls '+U.length];
for(const [k,re] of P){const R=new RegExp(re,'i');const sc=u=>(/master|msc|m-sc|m\.sc/i.test(u)?-60:0)+(/news|event|people|publi|team|lehrstuhl|aktuell|presse/i.test(u)?200:0)+(/admission|requirement|zulass|zugang|bewerb|applic/i.test(u)?-30:0)+u.length/2;
const c=(/^https?:/.test(re)?[re]:U.filter(u=>R.test(u)||R.test((tx.T||{})[u]||''))).sort((a,b)=>sc(a)-sc(b)).slice(0,3);let best=[],bu='';const seen=new Set();
for(const u of c){const [t,l]=tx(await g(u),u);const sub=l.filter(x=>/admission|requirement|how to apply|application|bewerb|zulass|zugang|voraussetz|eligib/i.test(x[0]+x[1])).map(x=>x[1]).filter(x=>x.startsWith(O)&&!/\.pdf/i.test(x)&&!/login|bachelor/i.test(x)).slice(0,3);
for(const v of [u,...new Set(sub)]){if(seen.has(v))continue;seen.add(v);const q=v===u?t:tx(await g(v),v)[0];const w=[];let la=-999;for(const m of q.matchAll(K)){if(m.index<la)continue;const s=Math.max(0,m.index-140),e=m.index+300;la=e;w.push(q.slice(s,e));if(w.length>=6)break}if(w.join('').length>best.join('').length){best=w;bu=v}}}
const T=best.join(' ## ').replace(/[?&=]/g,'~');out.push(k+' ['+(bu||c[0]||'-').replace(O,'')+'] '+T.slice(0,820));if(T.length>820)out.push('  +'+T.slice(820,1700))}
out.push('ms '+(Date.now()-t0));return out})
