'use strict';
// External icons are optional: HTML includes visible fallback symbols.
window.lucide?.createIcons();
const root = document.documentElement;
const themeButton = document.querySelector('#theme');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.textContent = theme === 'dark' ? '☀' : '☾';
  themeButton.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`);
}
try { applyTheme(localStorage.getItem('spotlight-earth-theme') === 'dark' ? 'dark' : 'light'); } catch { applyTheme('light'); }
themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  try { localStorage.setItem('spotlight-earth-theme', next); } catch { /* Storage may be blocked. */ }
});
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
  let frame = 0;
  // Batch pointer updates to one animation frame; keep tilt restrained.
  card.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => {
      const rect = card.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, event.clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, event.clientY - rect.top));
      card.style.setProperty('--x', `${x}px`);
      card.style.setProperty('--y', `${y}px`);
      if (!reduced.matches) {
        card.style.setProperty('--rx', `${(0.5 - y / rect.height) * 14}deg`);
        card.style.setProperty('--ry', `${(x / rect.width - 0.5) * 14}deg`);
      }
    });
  });
  const reset = () => {
    cancelAnimationFrame(frame);
    for (const prop of ['--x','--y','--rx','--ry']) card.style.removeProperty(prop);
    card.classList.remove('touched');
  };
  card.addEventListener('pointerleave', reset);
  card.addEventListener('pointercancel', reset);
  card.addEventListener('pointerdown', e => { if(e.pointerType === 'touch') card.classList.add('touched'); });
  card.addEventListener('pointerup', e => { if(e.pointerType === 'touch') reset(); });
});
// Reveal once, only when supported; keyboard focus never stays hidden.
if ('IntersectionObserver' in window && !reduced.matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.remove('pending'); observer.unobserve(entry.target); }
  }), {threshold:0.1});
  cards.forEach(card => { card.classList.add('pending'); observer.observe(card); card.addEventListener('focusin', () => card.classList.remove('pending')); });
}
document.querySelectorAll('.ripple').forEach(button => button.addEventListener('click', e => {
  if (reduced.matches) return;
  const rect = button.getBoundingClientRect();
  const wave = document.createElement('span'); wave.className = 'wave';
  wave.style.left = `${e.detail ? e.clientX - rect.left : rect.width / 2}px`;
  wave.style.top = `${e.detail ? e.clientY - rect.top : rect.height / 2}px`;
  button.append(wave); wave.addEventListener('animationend', () => wave.remove(), {once:true});
}));
// Each card opens a real use-case detail; native dialog handles Escape and focus.
const dialog = document.querySelector('#details');
document.querySelectorAll('.detail').forEach(button => button.addEventListener('click', () => {
  document.querySelector('#dialog-title').textContent = button.dataset.title;
  document.querySelector('#dialog-copy').textContent = button.dataset.detail;
  dialog.showModal();
}));

// The hero sculpture responds independently to pointer movement.
const stage = document.querySelector('.stage');
let heroFrame = 0;
stage.addEventListener('pointermove', e => {
  if (reduced.matches || e.pointerType === 'touch') return;
  cancelAnimationFrame(heroFrame);
  heroFrame = requestAnimationFrame(() => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--sx', `${(0.5-(e.clientY-r.top)/r.height)*24}deg`);
    stage.style.setProperty('--sy', `${((e.clientX-r.left)/r.width-0.5)*32}deg`);
  });
});
function resetStage(){cancelAnimationFrame(heroFrame);stage.style.removeProperty('--sx');stage.style.removeProperty('--sy');}
stage.addEventListener('pointerleave', resetStage);
stage.addEventListener('pointercancel', resetStage);

// All lab data is local. No requests or real infrastructure operations.
const lab = document.querySelector('#lab');
const titles = ['Artificial Intelligence','Web Development','Smart Automation','Data Analytics','Creative Design','Cloud Technology'];
let cleanup = () => {};
const $ = id => lab.querySelector('#'+id);
const views = [
`<p class="lab-note">Rule-based text analysis, not a trained AI model.</p><label>Text<textarea id="text" rows="5">Creative web development makes interactive websites useful. Creative design improves the web experience.</textarea></label><button id="run">Analyze text</button><output id="result" aria-live="polite"></output>`,
`<label>HTML<textarea id="html" rows="3">&lt;h1&gt;Hello, developer!&lt;/h1&gt;&lt;button id="demo"&gt;Click me&lt;/button&gt;</textarea></label><label>CSS<textarea id="css" rows="3">body { font-family: system-ui; padding: 20px; background: #f5f2e9; } button { background: #e87539; padding: 12px; border: 0; }</textarea></label><label>JavaScript<textarea id="js" rows="3">document.querySelector('#demo').onclick = () => { document.querySelector('h1').textContent = 'It works!'; };</textarea></label><button id="run">Run code</button><iframe id="preview" title="Sandboxed code preview" sandbox="allow-scripts"></iframe>`,
`<p class="lab-note">Simulated lead-processing workflow. No email is sent.</p><label>Number of leads<input id="count" type="number" min="1" max="100" value="12"></label><div id="steps"></div><button id="run">Run workflow</button><output id="result" aria-live="polite">Ready.</output>`,
`<p class="lab-note">Sample monthly website visits by channel.</p><label>Channel<select id="channel"><option>All</option><option>Organic</option><option>Social</option><option>Direct</option></select></label><div id="bars" class="lab-bars"></div><output id="result" aria-live="polite"></output>`,
`<p>Generate a coordinated palette and copy individual HEX values.</p><label>Base hue<input id="hue" type="range" min="0" max="359" value="25"></label><button id="run">Random palette</button><div id="colors" class="lab-row"></div><output id="result" aria-live="polite">Select a colour to copy.</output>`,
`<p class="lab-note">Local server simulation. No real cloud resources are accessed.</p><label>Traffic (requests/sec)<input id="traffic" type="range" min="0" max="200" value="70"></label><div class="lab-row"><button id="power">Stop server</button><button id="scale">Add instance</button><button id="down">Remove instance</button></div><label>CPU<progress id="cpu" max="100"></progress></label><label>Memory<progress id="mem" max="100"></progress></label><output id="result" aria-live="polite"></output>`
];
function openLab(index){
 cleanup(); cleanup=()=>{}; lab.innerHTML=views[index];
 if(index===0){const run=()=>{const words=$('text').value.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];const counts=new Map();words.filter(w=>w.length>3&&!['this','that','with','from','have','will','your','into','the','and'].includes(w)).forEach(w=>counts.set(w,(counts.get(w)||0)+1));$('result').textContent=`Words: ${words.length}\nCharacters: ${$('text').value.length}\nReading time: ${Math.ceil(words.length/200)} min\nKeywords: ${[...counts].sort((a,b)=>b[1]-a[1]).slice(0,5).map(([w,n])=>`${w} (${n})`).join(', ')||'None'}`;};$('run').onclick=run;run();}
 if(index===1){const run=()=>{$('preview').srcdoc='<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data:;"><style>'+$('css').value.replace(/<\/style/gi,'<\\/style')+'</style>'+$('html').value+'<script>'+ $('js').value.replace(/<\/script/gi,'<\\/script')+'<\/script>';};$('run').onclick=run;run();cleanup=()=>{$('preview').srcdoc='';};}
 if(index===2){let timer;const steps=['Capture leads','Validate records','Prepare follow-up','Complete report'];$('steps').innerHTML=steps.map(s=>`<div class="step">${s}</div>`).join('');$('run').onclick=()=>{clearInterval(timer);const n=Math.max(1,Math.min(100,Math.floor(Number($('count').value)||1)));$('count').value=n;let i=0;const nodes=[...$('steps').children];nodes.forEach((el,j)=>{el.textContent=steps[j];el.classList.remove('active');});$('run').disabled=true;$('result').textContent='Processing…';timer=setInterval(()=>{nodes[i].classList.add('active');nodes[i].textContent=steps[i]+' ✓';i++;if(i===steps.length){clearInterval(timer);$('run').disabled=false;$('result').textContent=`Completed: ${n} sample leads. Estimated manual time saved: ${n*3} minutes (assumes 3 min per lead).`; }},450);};cleanup=()=>clearInterval(timer);}
 if(index===3){const data={Organic:[120,160,190,240,280,320],Social:[80,110,90,150,180,210],Direct:[50,70,80,95,100,130]};const render=()=>{const key=$('channel').value;const values=key==='All'?data.Organic.map((v,i)=>v+data.Social[i]+data.Direct[i]):data[key];$('bars').innerHTML=values.map((v,i)=>`<div class="lab-bar"><span>${['Jan','Feb','Mar','Apr','May','Jun'][i]}</span><span style="width:${v/Math.max(...values)*100}%"></span><span>${v}</span></div>`).join('');$('result').textContent=`Total visits: ${values.reduce((a,b)=>a+b,0)} | Growth: ${Math.round((values[5]/values[0]-1)*100)}%`;};$('channel').onchange=render;render();}
 if(index===4){const hex=(h,s,l)=>{s/=100;l/=100;const a=s*Math.min(l,1-l);const f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};return '#'+f(0)+f(8)+f(4);};const render=()=>{const h=Number($('hue').value);$('colors').replaceChildren();[0,35,180,215,0].forEach((offset,i)=>{const color=hex((h+offset)%360,i===4?15:55,[75,80,72,82,92][i]);const b=document.createElement('button');b.className='swatch';b.style.setProperty('--swatch',color);b.textContent=color;b.onclick=async()=>{try{await navigator.clipboard.writeText(color);$('result').textContent='Copied '+color;}catch{$('result').textContent='Copy manually: '+color;}};$('colors').append(b);});};$('hue').oninput=render;$('run').onclick=()=>{$('hue').value=Math.floor(Math.random()*360);render();};render();}
 if(index===5){let online=true,instances=1;const render=()=>{const traffic=Number($('traffic').value);const cpu=online?Math.min(100,Math.round(traffic/instances)):0;const mem=online?Math.min(100,Math.round(20+traffic/instances*.35)):0;$('cpu').value=cpu;$('mem').value=mem;$('power').textContent=online?'Stop server':'Start server';$('result').textContent=`${online?'ONLINE':'OFFLINE'} | ${instances} instance(s)\nTraffic: ${traffic} req/s | CPU: ${cpu}% | Memory: ${mem}%\nServed: ${online?Math.min(traffic,instances*100):0} req/s`;};$('traffic').oninput=render;$('power').onclick=()=>{online=!online;render();};$('scale').onclick=()=>{instances=Math.min(8,instances+1);render();};$('down').onclick=()=>{instances=Math.max(1,instances-1);render();};render();}
}
document.querySelectorAll('.detail').forEach((b,i)=>b.addEventListener('click',()=>openLab(i)));
dialog.addEventListener('close',()=>{cleanup();cleanup=()=>{};lab.replaceChildren();});
// Manual rotation and motion pause, with keyboard-accessible controls.
let angle=0,drag=null;const scene=stage.querySelector('.scene');const cube=stage.querySelector('.cube');
function rotate(delta){angle+=delta;cube.style.animation='none';cube.style.transform=`rotateX(-25deg) rotateY(${angle}deg)`;}
document.querySelector('#rotate-left').onclick=()=>rotate(-30);document.querySelector('#rotate-right').onclick=()=>rotate(30);
scene.addEventListener('pointerdown',e=>{drag=e.clientX;scene.setPointerCapture(e.pointerId);});scene.addEventListener('pointermove',e=>{if(drag!==null){rotate((e.clientX-drag)*.7);drag=e.clientX;}});['pointerup','pointercancel','lostpointercapture'].forEach(type=>scene.addEventListener(type,()=>drag=null));
document.querySelector('#motion').onclick=e=>{const paused=document.body.classList.toggle('paused');e.currentTarget.textContent=paused?'Resume motion':'Pause motion';e.currentTarget.setAttribute('aria-pressed',String(paused));if(!paused){cube.style.animation='';cube.style.transform='';}};

// Local search and saved components.
let favourites=[];try{favourites=JSON.parse(localStorage.getItem('spotlight-favourites')||'[]');if(!Array.isArray(favourites))favourites=[];}catch{}
const search=document.querySelector('#search'),savedOnly=document.querySelector('#saved-only');
function filterCards(){let count=0;cards.forEach(c=>{const name=c.querySelector('h3').textContent;c.hidden=!(c.textContent.toLowerCase().includes(search.value.toLowerCase())&&(!savedOnly.checked||favourites.includes(name)));if(!c.hidden)count++;});document.querySelector('#result-count').textContent=count+' components';}
cards.forEach(c=>{const name=c.querySelector('h3').textContent,b=document.createElement('button');b.type='button';b.className='fav';function update(){b.textContent=favourites.includes(name)?'★ Saved':'☆ Save';b.setAttribute('aria-pressed',String(favourites.includes(name)));}update();b.onclick=()=>{favourites=favourites.includes(name)?favourites.filter(x=>x!==name):[...favourites,name];try{localStorage.setItem('spotlight-favourites',JSON.stringify(favourites));}catch{}update();filterCards();};c.append(b);});search.addEventListener('input',filterCards);savedOnly.addEventListener('change',filterCards);filterCards();
const sample=document.querySelector('#sample'),color=document.querySelector('#glow-color'),intensity=document.querySelector('#intensity'),depth=document.querySelector('#depth');function glow(){return color.value+Math.round(Number(intensity.value)*2.55).toString(16).padStart(2,'0');}function paint(){sample.style.setProperty('--sg',glow());}color.oninput=intensity.oninput=paint;paint();sample.addEventListener('pointermove',e=>{const r=sample.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;sample.style.setProperty('--sx',x+'px');sample.style.setProperty('--sy',y+'px');if(!reduced.matches&&e.pointerType!=='touch'){sample.style.setProperty('--srx',(.5-y/r.height)*Number(depth.value)+'deg');sample.style.setProperty('--sry',(x/r.width-.5)*Number(depth.value)+'deg');}});sample.addEventListener('pointerleave',()=>{['--srx','--sry','--sx','--sy'].forEach(k=>sample.style.removeProperty(k));});document.querySelector('#copy-demo').onclick=async()=>{const code=`<!doctype html><meta charset="utf-8"><title>Spotlight demo</title><style>#card{padding:60px;border:1px solid #aaa;border-radius:18px;background:radial-gradient(220px circle at var(--x,50%) var(--y,50%),${glow()},transparent);transform:perspective(800px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))}</style><div id="card">Spotlight component</div><script>const c=document.querySelector('#card');c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;c.style.setProperty('--x',x+'px');c.style.setProperty('--y',y+'px');if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&e.pointerType!=='touch'){c.style.setProperty('--rx',(.5-y/r.height)*${Number(depth.value)}+'deg');c.style.setProperty('--ry',(x/r.width-.5)*${Number(depth.value)}+'deg');}};c.onpointerleave=()=>c.removeAttribute('style');<\/script>`;try{await navigator.clipboard.writeText(code);document.querySelector('#copy-status').textContent='Copied.';}catch{document.querySelector('#copy-status').textContent='Clipboard unavailable; use localhost or HTTPS.';}};// Studio navigation and educational workbench.
const menu=document.querySelector('#menu'), navigation=document.querySelector('#navigation');menu.onclick=()=>{const open=navigation.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));};navigation.addEventListener('click',e=>{if(e.target.closest('a')){navigation.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
let scrollFrame=0;function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;document.querySelector('#progress').style.width=(max>0?scrollY/max*100:0)+'%';const links=[...navigation.querySelectorAll('a[href^="#"]')];let active=links[0];links.forEach(a=>{const section=document.querySelector(a.hash);if(section&&section.getBoundingClientRect().top<150)active=a;});links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));}addEventListener('scroll',()=>{cancelAnimationFrame(scrollFrame);scrollFrame=requestAnimationFrame(updateScroll);},{passive:true});updateScroll();
const runEditor=()=>{const html=document.querySelector('#edit-html').value,css=document.querySelector('#edit-css').value,js=document.querySelector('#edit-js').value;document.querySelector('#edit-preview').srcdoc='<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'"><style>'+css+'</style>'+html+'<script>'+js.replace(/<\/script/gi,'<\\/script')+'<\/script>';};document.querySelector('#edit-run').onclick=runEditor;runEditor();
async function copyToken(value){try{await navigator.clipboard.writeText(value);document.querySelector('#token-status').textContent='Copied to clipboard.';}catch{document.querySelector('#token-status').textContent='Clipboard unavailable. Select and copy the displayed values.';}}document.querySelectorAll('[data-token]').forEach(b=>b.onclick=()=>copyToken(b.dataset.token));document.querySelector('#copy-tokens').onclick=()=>copyToken(':root { --ivory: #F8F7F2; --ink: #18201D; --orange: #E96835; --sage: #D4E5C4; --blue: #B6D3E8; }');
const faqSearch=document.querySelector('#faq-search');faqSearch.oninput=()=>{let count=0;document.querySelectorAll('#faq details').forEach(d=>{d.hidden=!d.textContent.toLowerCase().includes(faqSearch.value.toLowerCase());if(!d.hidden)count++;});document.querySelector('#faq-count').textContent=count+' matching questions';};
const palette=document.querySelector('#palette'), commandInput=document.querySelector('#command-input'), results=document.querySelector('#command-results');const destinations=[['Home','#home'],['Technology labs','#components'],['Playground','#studio'],['Code editor','#editor'],['Learn','#learn'],['Design tokens','#tokens'],['Documentation','#docs'],['FAQ','#faq']];function renderCommands(){results.replaceChildren();const items=[...destinations.map(([name,id])=>[name,()=>{palette.close();document.querySelector(id).scrollIntoView();}]),...Array.from(cards,c=>[c.querySelector('h3').textContent,()=>{palette.close();c.querySelector('.detail').click();}]),['Switch theme',()=>{palette.close();themeButton.click();}]];items.filter(([name])=>name.toLowerCase().includes(commandInput.value.toLowerCase())).forEach(([name,action])=>{const b=document.createElement('button');b.textContent=name;b.onclick=action;results.append(b);});if(!results.children.length)results.textContent='No matching commands.';}function openCommands(){if(dialog.open||palette.open)return;commandInput.value='';renderCommands();palette.showModal();commandInput.focus();}document.querySelector('#command').onclick=openCommands;commandInput.oninput=renderCommands;addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openCommands();}});
if('IntersectionObserver'in window&&!reduced.matches){const storyObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('waiting');storyObserver.unobserve(e.target);}}));document.querySelectorAll('.story article').forEach(a=>{a.classList.add('waiting');storyObserver.observe(a);});}document.querySelectorAll('.cta').forEach(b=>{b.onpointermove=e=>{if(reduced.matches||e.pointerType==='touch'||document.body.classList.contains('paused'))return;const r=b.getBoundingClientRect();b.style.translate=`${(e.clientX-r.left-r.width/2)*.08}px ${(e.clientY-r.top-r.height/2)*.12}px`;};b.onpointerleave=()=>b.style.translate='';});
