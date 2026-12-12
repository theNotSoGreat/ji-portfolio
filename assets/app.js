const $=s=>document.querySelector(s),RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
async function load(){const[a,b]=await Promise.all([fetch('/data/site.json'),fetch('/data/projects.json')]);return[await a.json(),await b.json()]}
function reveal(){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');o.unobserve(x.target);x.target.querySelectorAll('.bar i').forEach(i=>i.style.width=i.dataset.w+'%');x.target.querySelectorAll('[data-n]').forEach(count)}}),{threshold:.15});document.querySelectorAll('.rv').forEach(e=>o.observe(e))}
function count(el){const n=+el.dataset.n,s=el.dataset.s||'';if(RM){el.textContent=n+s;return}let t=0;const f=()=>{t+=1/50;el.textContent=Math.round(n*Math.min(t,1))+s;t<1&&requestAnimationFrame(f)};f()}
function tilt(){if(RM)return;document.querySelectorAll('.card').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`};c.onmouseleave=()=>c.style.transform=''})}
function theme(S){document.documentElement.style.setProperty('--ac',S.accent);$('#brand')&&($('#brand').innerHTML='<img class="breathe" src="/uploads/logo-icon.webp" alt="">'+esc(S.brand).replace(/^(\S+)/,'<b>$1</b>'))}
function chrome(){addEventListener('load',()=>setTimeout(()=>$('#veil')?.classList.add('go'),RM?0:2200));$('#veil')?.addEventListener('click',e=>e.currentTarget.classList.add('go'));$('#burger')?.addEventListener('click',()=>$('#menu').classList.toggle('open'));$('#menu')?.addEventListener('click',()=>$('#menu').classList.remove('open'))}
const cardH=p=>`<a class="card rv" href="/project/${p.slug}" data-c="${esc(p.category)}"><img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy"><div><small>${esc(p.category)}</small><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p></div></a>`;
async function home(){const[S,P]=await load();theme(S);
 $('#ht').textContent=S.heroTitle;$('#hs').textContent=S.heroSub;
 const cats=['All',...new Set(P.map(p=>p.category))];
 $('#filters').innerHTML=cats.map((c,i)=>`<button class="${i?'':'on'}">${esc(c)}</button>`).join('');
 const draw=l=>{$('#grid').innerHTML=l.map(cardH).join('');reveal();tilt()};draw(P);
 $('#filters').onclick=e=>{if(e.target.tagName!='BUTTON')return;document.querySelectorAll('#filters button').forEach(b=>b.classList.toggle('on',b==e.target));draw(e.target.textContent=='All'?P:P.filter(p=>p.category==e.target.textContent))};
 $('#svc').innerHTML=S.services.map(s=>`<div class="svc rv"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><a class="btn ghost" href="#contact" data-s="${esc(s.title)}">Request this</a></div>`).join('');
 $('#svc').onclick=e=>{if(e.target.dataset.s)$('#msg').value='I would like to request: '+e.target.dataset.s+'\n\n'};
 $('#skills').innerHTML=S.skills.map(k=>`<div class="rv"><b>${esc(k.name)}</b><div class="bar"><i data-w="${+k.level}"></i></div></div>`).join('');
 $('#stats').innerHTML=S.stats.map(s=>`<div class="rv"><b data-n="${+s.n}" data-s="${esc(s.s)}">0</b>${esc(s.l)}</div>`).join('');
 $('#about').innerHTML=`<h2>${esc(S.aboutTitle)}</h2><p>${esc(S.about)}</p>`;
 $('#photo').outerHTML=S.photo?`<img class="ph" src="${esc(S.photo)}" alt="Ji">`:'<div class="ph">JI</div>';
 $('#links').innerHTML=`<a class="btn" href="mailto:${esc(S.email)}">Email</a><a class="btn ghost" href="${esc(S.whatsapp)}">WhatsApp</a><a class="btn ghost" href="${esc(S.upwork)}">Upwork</a><a class="btn ghost" href="${esc(S.freelancer)}">Freelancer</a>`;
 reveal()}
async function proj(){const[S,P]=await load();theme(S);const q=new URLSearchParams(location.search).get('p'),slug=q||location.pathname.split('/').filter(Boolean).pop(),p=P.find(x=>x.slug==slug);
 if(!p){$('#pj').innerHTML='<h1>Not found</h1><a class="btn" href="/">Back</a>';return}
 document.title=p.title+' | '+S.brand;
 const i=P.findIndex(x=>x.slug==slug),n=P[(i+1)%P.length];
 $('#pj').innerHTML=`<small style="color:var(--ac);font-weight:700">${esc(p.category)}</small><h1>${esc(p.title)}</h1><p style="font-size:1.2rem">${esc(p.summary)}</p>
 <img src="${esc(p.cover)}" alt="${esc(p.title)}" style="width:100%;border-radius:10px;border:1px solid var(--ln)">
 <div class="three" style="margin-top:30px"><div><h3>The problem</h3>${esc(p.problem)}</div><div><h3>My approach</h3>${esc(p.approach)}</div><div><h3>The result</h3>${esc(p.result)}</div></div>
 <div class="gal">${(p.gallery||[]).map(g=>`<img src="${esc(g)}" alt="${esc(p.title)} detail" loading="lazy">`).join('')}</div>
 ${p.model3d?`<model-viewer src="${esc(p.model3d)}" camera-controls auto-rotate alt="3D model"></model-viewer>`:''}
 <h3>Skills & tools used</h3><div class="tags">${(p.tools||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>
 <p style="margin-top:30px"><a class="btn" href="/#contact">Need something like this?</a> <a class="btn ghost" href="/project/${n.slug}">Next project</a></p>`;
 if(p.model3d){const s=document.createElement('script');s.type='module';s.src='https://cdn.jsdelivr.net/npm/@google/model-viewer@3.5.0/dist/model-viewer.min.js';document.head.append(s)}}
chrome();document.body.dataset.page=='project'?proj():home();
