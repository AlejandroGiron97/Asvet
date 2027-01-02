// Recorrido E2E sobre el build de producción. Uso: npm run e2e
// Bloquea todo lo externo (Google Ads, WhatsApp, Maps): no genera conversiones reales.
const {chromium}=require('playwright-core');const fs=require('fs');
const PUERTO=4599,B='http://localhost:'+PUERTO,OUT=__dirname+'/resultados';
const servidor=require('./server.js')(__dirname+'/../dist/e2e/browser',PUERTO);fs.mkdirSync(OUT,{recursive:true});
const res=[];
(async()=>{
const br=await chromium.launch({channel:'chrome'});
await Promise.all([['desktop',{width:1366,height:800}],['movil',{width:390,height:844}]].map(async([dev,vp])=>{
 const mob=dev=='movil';
 async function fresh(url,wait=1800){const ctx=await br.newContext({viewport:vp,isMobile:mob,hasTouch:mob});
  await ctx.route(u=>!u.href.startsWith(B),r=>r.abort());
  await ctx.addInitScript(()=>{window.__open=[];window.open=(u)=>{window.__open.push(u);return null};
   document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[target=_blank],a[href^="tel:"]');if(a){e.preventDefault();window.__open.push(a.href)}},true)});
  const p=await ctx.newPage();p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()=='error'&&!/ERR_FAILED/.test(m.text()))p.errs.push(m.text())});p.on('response',r=>{if(r.status()>=400)p.errs.push(r.status()+r.url())});
  await p.goto(B+url);await p.waitForTimeout(wait);return p}
 const conv=p=>p.evaluate(()=>dataLayer.filter(a=>a[1]=='conversion').length);
 const DESTINO='AW-317889940/qkjICPHyy9AaEJS7ypcB';
 const destinos=p=>p.evaluate(()=>dataLayer.filter(a=>a[1]=='conversion').map(a=>a[2].send_to));
 const opened=p=>p.evaluate(()=>window.__open);
 // Cada prueba usa su propia sesión del navegador, así que corren en paralelo
 const cola=[];const t=(...prueba)=>cola.push(prueba);
 async function correr(name,url,fn,wait){let p;try{p=await fresh(url,wait);const d=await fn(p);if(p.errs.length)throw Error('consola: '+p.errs.join('|'));res.push([dev,name,'PASS',d||''])}catch(e){res.push([dev,name,'FAIL',e.message.split('\n')[0]])}finally{p&&await p.context().close()}}
 const ok=(c,m)=>{if(!c)throw Error(m)};
 // Angular pinta de forma asíncrona: espera hasta 1 s a que se cumpla la condición
 const espera=async(cond,m)=>{for(let i=0;i<20;i++){if(await cond())return;await new Promise(r=>setTimeout(r,50))}throw Error(m)};
 const top=(p,id)=>p.evaluate(i=>{const e=document.getElementById(i);return e?Math.round(e.getBoundingClientRect().top):null},id);
 const nav=async(p,txt)=>{if(mob)await p.click('button[aria-label="Abrir menú"]');await p.click((mob?'header div.absolute a':'header nav a')+`:has-text("${txt}")`)};
 for(const [n,u] of [['home','/'],['especializaciones','/especializaciones'],['empleos','/empleos']])
  t('carga '+n+' + imagenes',u,async p=>{await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=400){window.scrollTo({top:y,behavior:'instant'});await new Promise(r=>setTimeout(r,80))}});await p.waitForTimeout(1200);
   const s=await p.evaluate(()=>({n:document.images.length,bad:[...document.images].filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src),over:document.documentElement.scrollWidth-innerWidth}));
   ok(!s.bad.length,'rotas '+s.bad);await p.evaluate(()=>window.scrollTo({top:0,behavior:'instant'}));await p.screenshot({path:`${OUT}/${dev}-${n}.png`,fullPage:true});return `${s.n} imgs, desborde horizontal ${s.over}px`});
 t('ruta desconocida','/noexiste',async p=>p.url().replace(B,''));
 t('slider hero avanza solo','/',async p=>{const f=()=>p.evaluate(()=>[...document.querySelectorAll('picture')].findIndex(x=>x.parentElement.classList.contains('opacity-100')));const a=await f();await p.waitForTimeout(5200);const b=await f();ok(a!=b,`${a}->${b}`);return `${a}->${b}`});
 if(!mob)t('slider hero flechas','/',async p=>{const f=()=>p.evaluate(()=>[...document.querySelectorAll('picture')].findIndex(x=>x.parentElement.classList.contains('opacity-100')));const a=await f();await p.hover('picture >> nth=0',{force:true});await p.click('[aria-label="Imagen siguiente"]');await espera(async()=>await f()==(a+1)%4,'no avanza');await p.click('[aria-label="Imagen anterior"]');await espera(async()=>await f()==a,'no retrocede');});
 t('slider experiencias','/',async p=>{const s=p.locator('app-experiences');await s.scrollIntoViewIfNeeded();const tr=()=>s.locator('.flex.transition-transform').getAttribute('style');await s.locator('.cursor-pointer').nth(3).click();await espera(async()=>/300%/.test(await tr()),'no va al grupo 4');await s.locator('[aria-label=Siguiente]').click({force:true});await espera(async()=>/400%/.test(await tr()),'no avanza')});
 for(const [i,num] of [[0,'573117771849'],[1,'573007493929']])
  t('hero WhatsApp '+num,'/',async p=>{await p.locator('app-home > section a[href*="wa.me"]').nth(i).click();const o=await opened(p);ok(o.length==1&&o[0].includes(num),o);const d=await destinos(p);ok(d.length==1&&d[0]==DESTINO,'destinos='+d);return 'conversiones=1'});
 for(const [pg,sel,cnt] of [['/','app-services',8],['/especializaciones','app-especializaciones',12]])
  t('modal agenda en '+pg,pg,async p=>{const c=p.locator(sel+' app-tarjeta-servicio');ok(await c.count()==cnt,'tarjetas '+await c.count());const tit=(await c.first().locator('h3').innerText()).trim();await c.first().locator('button').click();const m=p.locator('app-modal-agenda');await espera(async()=>(await m.innerText()).includes(tit),'titulo');
   await m.locator('button').first().click();await espera(async()=>await m.locator('div').count()==0,'no cierra');await c.first().locator('button').click();await m.locator('button:has-text("Pereira")').click();const o=await opened(p);ok(o.length==1&&o[0].includes('573007493929')&&decodeURIComponent(o[0]).includes(tit),o);await espera(async()=>await m.locator('div').count()==0,'no cierra tras agendar');ok(await conv(p)==1,'conversiones='+await conv(p));await c.first().locator('button').click();await espera(async()=>await m.locator('dialog[open]').count()==1,'no reabre');await p.keyboard.press('Escape');await espera(async()=>await m.locator('div').count()==0,'Escape no cierra');return 'conversiones=1'});
 t('sedes: mapas, WhatsApp y telefonos','/',async p=>{const s=p.locator('app-locations');await s.scrollIntoViewIfNeeded();await s.locator('img[alt^="Mapa Man"]').click({force:true});await s.locator('img[alt^="Mapa Per"]').click({force:true});for(let i=0;i<6;i++)await s.locator('a[href*="wa.me"],a[href^="tel:"]').nth(i).click();const o=await opened(p);ok(o.length==8,'abrio '+o.length);const d=await destinos(p);ok(d.length==6&&d.every(x=>x==DESTINO),'destinos='+d);return o.map(x=>x.slice(0,34)).join(' ; ')});
 t('doble clic agenda una sola vez','/especializaciones',async p=>{await p.locator('app-tarjeta-servicio button').first().dblclick();await p.locator('dialog button:has-text("Pereira")').dblclick();await p.waitForTimeout(300);const n=(await opened(p)).length,c=await conv(p);ok(n==1&&c==1,`whatsapp=${n} conversiones=${c}`)});
 t('PQR con doble clic envia una sola vez y no cuenta como conversion','/',async p=>{await p.fill('footer input','x');await p.fill('footer textarea','y');await p.locator('footer button[type=submit]').dblclick();await p.waitForTimeout(1500);const n=(await opened(p)).length,c=await conv(p);ok(n==1&&c==0,`whatsapp=${n} conversiones=${c}`)});
 t('PQR vacio muestra error','/',async p=>{await p.locator('footer button[type=submit]').click();await espera(async()=>await p.locator('footer >> text=llena todos').count()==1,'sin error');ok((await opened(p)).length==0,'abrio')});
 t('PQR valido abre WhatsApp y limpia','/',async p=>{await p.fill('footer input','sugerencia');await p.fill('footer textarea','Hola ñ & prueba');await p.click('footer button[type=submit]');await p.waitForTimeout(1000);const o=await opened(p);ok(o.length==1&&decodeURIComponent(o[0]).includes('*SUGERENCIA*\n\nHola ñ & prueba'),o);await p.waitForTimeout(3200);ok(await p.inputValue('footer input')=='','no limpia')});
 for(const [txt,id,from] of [['Servicios','servicios','/'],['Nuestras Sedes','sedes','/'],['Servicios','servicios','/empleos'],['Nuestras Sedes','sedes','/empleos']])
  t(`menu ${txt} desde ${from}`,from,async p=>{await nav(p,txt);await p.waitForTimeout(3000);const y=await top(p,id);ok(y!==null&&Math.abs(y)<250,`seccion quedo a ${y}px del borde superior`);return `a ${y}px`});
 for(const [txt,u] of [['Especialidades','/especializaciones'],['Trabaja','/empleos']])
  t('menu '+txt,'/',async p=>{await nav(p,txt);await p.waitForTimeout(1200);ok(p.url()==B+u,p.url());await nav(p,'Inicio');await p.waitForTimeout(800);ok(p.url()==B+'/',p.url())});
 for(const f of ['manizales','pereira'])t('enlace directo /#'+f,'/#'+f,async p=>{const h=await p.locator('app-locations h3').allInnerTexts();ok(h.length==1&&h[0].toLowerCase().includes(f),h);await p.waitForTimeout(1200);const y=await top(p,'sedes');ok(Math.abs(y)<250,'a '+y);await nav(p,'Nuestras Sedes');await p.waitForTimeout(300);ok(await p.locator('app-locations h3').count()==2,'no vuelven ambas');return h[0]+' a '+y+'px'});
 t('empleos WhatsApp','/empleos',async p=>{const a=p.locator('app-empleos a');for(let i=0;i<2;i++)await a.nth(i).click();const o=await opened(p);ok(o.length==2&&/Auxiliar/.test(o[1]),o);const c=await conv(p);ok(c==0,'conversiones='+c);return 'conversiones=0'});
 t('iconos del sitio cuadrados y en PNG','/',async p=>{const d=await p.evaluate(()=>Promise.all([...document.querySelectorAll('link[rel="icon"],link[rel="apple-touch-icon"]')].map(async l=>{const r=await fetch(l.href),b=await createImageBitmap(await r.blob());return{tipo:r.headers.get('content-type'),real:b.width+'x'+b.height,dice:l.sizes.value,apple:l.rel!='icon'}})));ok(d.length==3&&d.some(x=>x.apple)&&d.every(x=>/png/.test(x.tipo)&&x.real==x.dice&&b2(x.real)),JSON.stringify(d));function b2(s){const[a,b]=s.split('x');return a==b}});
 t('datos de Google iguales a los de la pagina','/',async p=>{const d=await p.evaluate(()=>{const n=t=>t.replace(/\D/g,'').slice(-10);const g=JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)['@graph'];return{google:g.flatMap(x=>x.telephone.map(n)).sort().join(),pagina:[...document.querySelectorAll('app-locations a[href^="tel:"]')].map(x=>n(x.href)).sort().join(),dir:g.every(x=>document.querySelector('app-locations').textContent.includes(x.address.streetAddress))}});ok(d.google==d.pagina&&d.dir,JSON.stringify(d))});
 t('titulo/canonical por ruta','/empleos',async p=>{const f=()=>p.evaluate(()=>[document.title,document.querySelector('link[rel=canonical]').href]);const a=await f();ok(/Trabaja/.test(a[0])&&a[1].endsWith('/empleos'),a);await nav(p,'Inicio');await p.waitForTimeout(500);const b=await f();ok(b[1]=='https://asvets.com/'&&b[0]!=a[0],b);return a.join(' , ')});
 const trabajador=async()=>{while(cola.length)await correr(...cola.shift())};
 await Promise.all([trabajador(),trabajador(),trabajador()]);
}));
await br.close();servidor.close();process.exitCode=res.some(r=>r[2]=='FAIL')?1:0;for(const r of res)console.log(r.join(' | '));console.log('PASS',res.filter(r=>r[2]=='PASS').length,'FAIL',res.filter(r=>r[2]=='FAIL').length);fs.writeFileSync(OUT+'/resultado.json',JSON.stringify(res,null,1));
})();
