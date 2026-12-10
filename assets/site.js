/* Elixir on Tap · front-page sketch. The Barra (four taps) lives in localStorage and is shared
   by every page: the hero plate, the classics, the header and phone bar, the mixer and the
   request. The request is a demo: nothing is sent. Needs bar-data.js first. */
(function(){
'use strict';
const L = (document.documentElement.lang || 'es').slice(0,2) === 'en' ? 'en' : 'es';
const LOC = L === 'en' ? 'en-US' : 'es-PA';
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const page = document.body.dataset.page || 'home';
const root = document.body.dataset.root || './';          // path back to the Spanish home
const homeHref = document.body.dataset.home || './';      // this language's home

/* Drawn icons, one stroke */
const I = {
  x:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4L4 14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  arrow:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M3 9h11M10 4.5L14.5 9 10 13.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  back:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M15 9H4M8 4.5L3.5 9 8 13.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  prev:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M11 4L6 9l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  next:'<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M7 4l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plus:'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  minus:'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
};

/* ---------- words ---------- */
const TT = {
es:{
  barra:'Tu Barra', of4:n=>`${n} de 4 llaves`, free:'Llave libre', pick:'Elegir', remove:n=>`Quitar ${n}`, quoteBarra:'Cotizar mi Barra',
  pickFor:i=>`Llave ${i}: elige un clásico`, back:'Volver', own:'Crear el mío en el mezclador', dry:'Sin alcohol', newRec:'Receta nueva',
  add:'Agregar a mi Barra', inTaps:l=>l.length>1?`En las llaves ${l.slice(0,-1).join(', ')} y ${l[l.length-1]}`:`En la llave ${l[0]}`,
  full:'Tu Barra ya tiene sus 4 llaves. Quita una para cambiarla.', added:(n,i)=>`${n} va en la llave ${i}.`,
  salud:'Tu Barra está completa: cuatro llaves listas. ¡Salud!', rim:r=>`Escarchado de ${r.toLowerCase()}`, ice:'Sobre hielo, sin decoración',
  quoteAria:n=>`Cotizar mi Barra: ${n} de 4 llaves`, and:'y',
  title:'Cotiza tu Barra', steps:['Tu Barra','Tu evento','Tus datos'], close:'Cerrar',
  s1full:'Cuatro llaves, cuatro cocteles: así llega tu torre.', s1part:'Puedes enviar menos de cuatro; te sugerimos el resto.',
  emptyB:'Tu Barra está vacía.', emptyP:'Elige los cocteles ahora o déjalo para después: te proponemos un menú.', pickCarta:'Elegir de la carta', next1:'Siguiente: tu evento',
  type:'Tipo de evento', types:{cumple:'Cumpleaños', boda:'Boda', empresa:'Empresa', baby:'Baby shower', otro:'Otro'},
  date:'Fecha', notice:d=>`Reservamos con 7 días de anticipación: desde el ${d}.`, noticeNew:d=>`Tu Barra trae una receta nueva: elige desde el ${d}.`,
  legend:['Libre','Lleno','Cerrado'], wd:['L','M','M','J','V','S','D'], prevM:'Mes anterior', nextM:'Mes siguiente',
  guests:'Invitados', guestsH:'Invitados y horario', less:'Menos invitados', more:'Más invitados', start:'Empieza', hours:'Horas de barra', hoursOpt:h=>`${h} horas`, zone:'Distrito', zonePh:'Ej.: San Francisco',
  est:d=>`≈ ${d} cocteles`, estL:(l,t)=>`${l} L · ${t} L por llave`, estS:'Uno por invitado por hora, de 150 ml. Lo ajustamos contigo.',
  needDate:'Elige la fecha del evento.', next2:'Siguiente: tus datos', prev:'Atrás',
  name:'Nombre', phone:'WhatsApp', email:'Correo', notes:'Notas', notesPh:'El lugar, el tema o algo que debamos saber',
  company:'Factura a nombre de una empresa', ruc:'RUC', razon:'Razón social',
  consent:'Acepto que Elixir on Tap use estos datos para preparar mi cotización.', privacy:'Privacidad', promo:'Quiero recibir novedades y promociones por WhatsApp.',
  needName:'Escribe tu nombre.', needPhone:'Escribe un WhatsApp de 7 u 8 dígitos.', needConsent:'Necesitamos tu permiso para cotizar.',
  send:'Enviar mi Barra', sendEmpty:'Enviar solicitud', sumTaps:n=>n?`${n} ${n===1?'llave':'llaves'}`:'menú por definir', guestsN:n=>`${n} invitados`, drinksN:n=>`≈ ${n} cocteles`,
  done:n=>`¡Recibimos tu Barra${n?', '+n:''}!`, doneP:'Te escribimos por WhatsApp en menos de 24 horas con tu cotización.',
  nextSteps:[['Revisamos la fecha y las recetas','Confirmamos que hay barra libre ese día.'],['Te enviamos la cotización','Una página con precios, condiciones y el abono.'],['Reservas con el abono','50 % por Yappy, tarjeta o transferencia; el saldo, 48 horas antes.'],['Degustación','Si tu Barra trae una receta nueva, la pruebas antes.']],
  demo:'Maqueta: esta solicitud no se envió a nadie, y los plazos y montos son de ejemplo.', wa:'Escribir por WhatsApp', waToast:'En el sitio real, aquí se abre WhatsApp con tu solicitud.', ok:'Listo',
  privToast:'La página de privacidad llega con el sitio completo.', menu:'Menú'
},
en:{
  barra:'Your Barra', of4:n=>`${n} of 4 taps`, free:'Free tap', pick:'Choose', remove:n=>`Remove ${n}`, quoteBarra:'Quote my Barra',
  pickFor:i=>`Tap ${i}: pick a classic`, back:'Back', own:'Make my own in the mixer', dry:'Alcohol-free', newRec:'New recipe',
  add:'Add to my Barra', inTaps:l=>l.length>1?`On taps ${l.slice(0,-1).join(', ')} and ${l[l.length-1]}`:`On tap ${l[0]}`,
  full:'Your Barra has all 4 taps. Remove one to change it.', added:(n,i)=>`${n} goes on tap ${i}.`,
  salud:'Your Barra is full: four taps ready. ¡Salud!', rim:r=>`${r} rim`, ice:'Over ice, no garnish',
  quoteAria:n=>`Quote my Barra: ${n} of 4 taps`, and:'and',
  title:'Quote your Barra', steps:['Your Barra','Your event','Your details'], close:'Close',
  s1full:'Four taps, four cocktails: this is your tower.', s1part:'You can send fewer than four; we’ll suggest the rest.',
  emptyB:'Your Barra is empty.', emptyP:'Pick the cocktails now or leave it for later: we’ll suggest a menu.', pickCarta:'Choose from the menu', next1:'Next: your event',
  type:'Kind of event', types:{cumple:'Birthday', boda:'Wedding', empresa:'Company', baby:'Baby shower', otro:'Other'},
  date:'Date', notice:d=>`We book 7 days ahead: from ${d}.`, noticeNew:d=>`Your Barra has a new recipe: pick a date from ${d}.`,
  legend:['Free','Full','Closed'], wd:['M','T','W','T','F','S','S'], prevM:'Previous month', nextM:'Next month',
  guests:'Guests', guestsH:'Guests and hours', less:'Fewer guests', more:'More guests', start:'Starts', hours:'Bar hours', hoursOpt:h=>`${h} hours`, zone:'District', zonePh:'e.g. San Francisco',
  est:d=>`≈ ${d} cocktails`, estL:(l,t)=>`${l} L · ${t} L a tap`, estS:'One 150 ml drink per guest per hour. We’ll fine-tune it with you.',
  needDate:'Pick the date of your event.', next2:'Next: your details', prev:'Back',
  name:'Name', phone:'WhatsApp', email:'Email', notes:'Notes', notesPh:'The venue, the theme, anything we should know',
  company:'Invoice to a company', ruc:'RUC (tax ID)', razon:'Company name',
  consent:'I agree that Elixir on Tap may use these details to prepare my quote.', privacy:'Privacy', promo:'Send me news and offers on WhatsApp.',
  needName:'Enter your name.', needPhone:'Enter a WhatsApp number with 7 or 8 digits.', needConsent:'We need your permission to quote.',
  send:'Send my Barra', sendEmpty:'Send request', sumTaps:n=>n?`${n} ${n===1?'tap':'taps'}`:'menu to be set', guestsN:n=>`${n} guests`, drinksN:n=>`≈ ${n} cocktails`,
  done:n=>`We got your Barra${n?', '+n:''}!`, doneP:'We’ll message you on WhatsApp within 24 hours with your quote.',
  nextSteps:[['We check the date and recipes','We confirm a bar is free that day.'],['We send your quote','One page with prices, terms and the deposit.'],['You book with the deposit','50% by Yappy, card or transfer; the balance 48 hours before.'],['Tasting','If your Barra has a new recipe, you try it first.']],
  demo:'Mockup: this request wasn’t sent to anyone, and the terms and amounts are examples.', wa:'Message us on WhatsApp', waToast:'On the real site, this opens WhatsApp with your request.', ok:'Done',
  privToast:'The privacy page comes with the full site.', menu:'Menu'
}};
const T = TT[L];

/* ---------- drink helpers ---------- */
const ingName = id => L === 'en' ? ING[id].en : ING[id].n;
const listOf = ids => { const n = ids.map((id,i) => i ? ingName(id).toLowerCase() : ingName(id)); return n.length < 2 ? n.join('') : n.slice(0,-1).join(', ')+' '+T.and+' '+n[n.length-1]; };
const descOf = p => L === 'en' ? p.den : p.d;
const ml = v => Math.round(v*PART_ML);
const pidOf = d => d.pid || (PRESETS.find(p => p.n === d.n && !d.custom) || {}).id;
const clone = d => ({n:d.n, parts:d.parts.map(x => [x[0], x[1]]), rim:d.rim||'no', gar:d.gar||'no', custom:!!d.custom, pid:d.pid||undefined});
const fromPreset = p => ({n:p.n, parts:p.parts.map(x => [...x]), rim:p.rim, gar:p.gar, custom:false, pid:p.id});

/* ---------- the Barra, kept between visits ---------- */
const KEY = 'eot-barra-v1';
const valid = d => d && typeof d.n === 'string' && Array.isArray(d.parts) && d.parts.length && d.parts.every(p => Array.isArray(p) && ING[p[0]] && typeof p[1] === 'number');
function load(){ try { const b = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(b) ? b.filter(valid).slice(0,4).map(clone) : []; } catch(e){ return []; } }
let barra = load();
// Review: ?barra=ejemplo shows a sample Barra without saving it
if(/[?&]barra=ejemplo(&|$)/.test(location.search)) barra = ['mango-rita','pink','sea-salt'].map(id => fromPreset(preset(id)));
const subs = [];
function setBarra(b, fresh=-1, opts={}){
  barra = b.filter(valid).slice(0,4).map(clone);
  if(opts.persist !== false){ try { localStorage.setItem(KEY, JSON.stringify(barra)); } catch(e){} }
  render(fresh);
  subs.forEach(fn => fn(barra.map(clone), fresh, opts.from));
  if(fresh === 3 && barra.length === 4 && opts.from !== 'mixer') salud();
}
addEventListener('storage', e => { if(e.key === KEY){ barra = load(); render(-1); subs.forEach(fn => fn(barra.map(clone), -1, 'storage')); } });

/* ---------- rendering ---------- */
function render(fresh){
  $$('[data-taps]').forEach(el => {
    el.innerHTML = [0,1,2,3].map(i => { const d = barra[i];
      return d ? `<i class="on${i===fresh?' pop':''}" style="background:${mixColor(d.parts)}"></i>` : '<i></i>'; }).join('');
  });
  $$('[data-count]').forEach(el => el.textContent = `${barra.length}/4`);
  $$('[data-eot="quote"].barra-btn, .dock [data-eot="quote"]').forEach(b => b.setAttribute('aria-label', T.quoteAria(barra.length)));
  renderPlate(fresh);
  renderCartaMarks();
}

/* The hero plate: the Barra itself, with a picker that swaps in for a free tap */
let picking = false;
function renderPlate(fresh=-1){
  const el = $('#plate'); if(!el) return;
  if(picking){ renderPicker(); return; }
  const rows = [0,1,2,3].map(i => { const d = barra[i];
    if(!d) return `<li><span class="tapn free">${i+1}</span><span class="free-l">${T.free}</span>${i===barra.length?`<button class="pick" data-eot="pick">${T.pick}</button>`:'<span></span>'}</li>`;
    const tags = isDry(d.parts) ? `<span class="tag">${T.dry}</span>` : d.custom ? `<span class="tag line">${T.newRec}</span>` : '';
    return `<li${i===fresh?' class="new"':''}><span class="tapn" style="background:${mixColor(d.parts)};color:var(--ink);box-shadow:inset 0 0 0 1.5px rgba(14,14,12,.22)">${i+1}</span><div style="min-width:0"><b>${esc(d.n)}${tags}</b><small class="i">${listOf(d.parts.map(p=>p[0]))}</small></div><button class="x" data-eot="remove" data-i="${i}" aria-label="${esc(T.remove(d.n))}">${I.x}</button></li>`; }).join('');
  el.innerHTML = `<div class="plate-h"><h2 id="plate-t">${T.barra}</h2><small>${T.of4(barra.length)}</small></div><ol aria-labelledby="plate-t">${rows}</ol>
    <div class="plate-f"><button class="btn btn-ink" data-eot="quote">${T.quoteBarra}</button></div>`;
}
function renderPicker(){
  const el = $('#plate'); const mixer = el.dataset.mixer || 'arma-tu-barra/';
  el.innerHTML = `<div class="picker-h"><h2 id="pick-t">${T.pickFor(barra.length+1)}</h2><button class="x" data-eot="unpick" aria-label="${T.back}">${I.x}</button></div>
    <div class="picker" role="group" aria-labelledby="pick-t">${PRESETS.map(p => `<button class="opt" data-eot="choose" data-p="${p.id}"><span class="dot" style="background:${mixColor(p.parts)}"></span><span><b>${p.n}${isDry(p.parts)?`<span class="tag">${T.dry}</span>`:''}</b><small>${descOf(p)}</small></span></button>`).join('')}
    <a class="own" href="${mixer}?empezar=crear">${T.own} ${I.arrow}</a></div>`;
}

/* La carta: one row per classic, with its drawn glass and its recipe in ml */
function glassSVG(p){
  const t = p.parts.reduce((a,[,v]) => a+v, 0), top = 15, bot = 66, H = bot-top; let y = bot, layers = '';
  p.parts.forEach(([id,v]) => { const h = H*v/t; y -= h; layers += `<rect x="0" y="${y.toFixed(1)}" width="56" height="${(h+.6).toFixed(1)}" fill="${ING[id].c}"/>`; });
  const rim = p.rim !== 'no' ? `<path d="M6.4 8 L49.6 8 L49.1 12 L6.9 12 Z" fill="${RIMS[p.rim].c}" stroke="#0E0E0C" stroke-width="1.2" stroke-linejoin="round"/>` : '';
  const g = p.gar;
  const gar = (g==='limon'||g==='naranja'||g==='pina') ? `<g transform="translate(47 9)"><circle r="8" fill="${g==='limon'?'#CFE07A':g==='naranja'?'#F59E2C':'#F4D35E'}" stroke="#0E0E0C" stroke-width="1.4"/><path d="M0-5.5V5.5M-4.8-2.8L4.8 2.8M-4.8 2.8L4.8-2.8" stroke="#0E0E0C" stroke-width=".9" opacity=".45"/></g>`
    : g==='cereza' ? `<path d="M44 7 Q46 -1 51 -3" fill="none" stroke="#0E0E0C" stroke-width="1.4" stroke-linecap="round"/><circle cx="43" cy="10" r="5" fill="#B3143B" stroke="#0E0E0C" stroke-width="1.4"/>`
    : g==='menta' ? `<ellipse cx="44" cy="5" rx="3.6" ry="7" transform="rotate(-28 44 5)" fill="#5E9E5A" stroke="#0E0E0C" stroke-width="1.2"/><ellipse cx="50" cy="6" rx="3.2" ry="6" transform="rotate(24 50 6)" fill="#7FB069" stroke="#0E0E0C" stroke-width="1.2"/>` : '';
  return `<svg class="glass" viewBox="0 0 56 72" aria-hidden="true"><defs><clipPath id="cg-${p.id}"><path d="M6.4 8 L49.6 8 L45 67 L11 67 Z"/></clipPath></defs>
    <path d="M6.4 8 L49.6 8 L45 67 L11 67 Z" fill="#FFFFFF"/><g clip-path="url(#cg-${p.id})">${layers}<rect x="14" y="17" width="9" height="9" rx="2" fill="#FFFFFF" opacity=".55"/><rect x="27" y="21" width="8" height="8" rx="2" fill="#FFFFFF" opacity=".45"/></g>
    <path d="M6.4 8 L49.6 8 L45 67 L11 67 Z" fill="none" stroke="#0E0E0C" stroke-width="2" stroke-linejoin="round"/>${rim}${gar}</svg>`;
}
function recipeLine(p){
  const a = p.parts.map(([id,v]) => `<span class="nw">${ml(v)} ml ${ingName(id).toLowerCase()}</span>`).join('\u00a0· ');
  const b = []; if(p.rim !== 'no') b.push(T.rim(L==='en'?RIMS[p.rim].en:RIMS[p.rim].n)); if(p.gar !== 'no') b.push((L==='en'?GARNISH[p.gar].en:GARNISH[p.gar].n).toLowerCase());
  const s = b.length ? b.join(' · ') : T.ice; return `${a}<br><span class="sub">${s.charAt(0).toUpperCase()+s.slice(1)}</span>`;
}
function renderCarta(){
  const el = $('#carta-list'); if(!el) return;
  el.innerHTML = PRESETS.map(p => `<li>${glassSVG(p)}<div><h3>${p.n}${isDry(p.parts)?`<span class="tag">${T.dry}</span>`:''}</h3><p class="d">${descOf(p)}</p></div>
    <p class="rec">${recipeLine(p)}</p><div class="act"><button class="btn btn-line" data-eot="add" data-p="${p.id}">${I.plus}${T.add}</button><span class="in" data-in="${p.id}"></span></div></li>`).join('');
}
function renderCartaMarks(){
  $$('[data-in]').forEach(el => { const taps = barra.map((d,i) => pidOf(d) === el.dataset.in ? i+1 : 0).filter(Boolean); el.textContent = taps.length ? T.inTaps(taps) : ''; });
}

/* ---------- moments ---------- */
let toastT = 0;
function toast(msg, ms=3200){
  let el = $('#toast'); if(!el){ el = document.createElement('p'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role','status'); document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms);
}
function visible(el){ if(!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.bottom > 0 && r.top < innerHeight && getComputedStyle(el).visibility !== 'hidden'; }
/* A drop of the drink flies from where it was picked into its tap */
function fly(from, i, color, done){
  const targets = [$('.top [data-taps]'), $('.dock [data-taps]')].map(t => t && t.children[i]).filter(visible);
  const to = targets[0];
  if(reduced() || !to || !from){ done(); return; }
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
  const sx = a.left + a.width/2, sy = a.top + a.height/2, ex = b.left + b.width/2, ey = b.top + b.height/2;
  const cx = (sx+ex)/2, cy = Math.min(sy, ey) - 140;
  const tok = document.createElement('div'); tok.className = 'token'; tok.style.background = color; document.body.appendChild(tok);
  const frames = []; for(let k=0; k<=14; k++){ const t = k/14, u = 1-t, x = u*u*sx+2*u*t*cx+t*t*ex, y = u*u*sy+2*u*t*cy+t*t*ey, s = 1-.66*t;
    frames.push({transform:`translate(${(x-18).toFixed(1)}px,${(y-18).toFixed(1)}px) scale(${s.toFixed(3)})`}); }
  const an = tok.animate(frames, {duration:680, easing:'cubic-bezier(.45,0,.25,1)'});
  an.onfinish = () => { tok.remove(); done(); };
}
function salud(){
  ['.top','.dock','#plate'].forEach(s => { const el = $(s); if(!el) return; el.classList.remove('full'); void el.offsetWidth; el.classList.add('full'); setTimeout(() => el.classList.remove('full'), 1600); });
  toast(T.salud, 3600);
}
function addPreset(id, from){
  const p = preset(id); if(!p) return;
  if(barra.length >= 4){ toast(T.full); return; }
  const i = barra.length, next = barra.concat([fromPreset(p)]);
  fly(from, i, mixColor(p.parts), () => { setBarra(next, i); toast(T.added(p.n, i+1)); });
}

/* ---------- the request: four steps in a dialog ---------- */
const QKEY = 'eot-req-v1';
const Q = Object.assign({step:1, type:'cumple', date:null, month:null, guests:80, start:'19:00', hours:4, zone:'', name:'', phone:'', email:'', notes:'', company:false, ruc:'', razon:'', consent:false, promo:false},
  (() => { try { return JSON.parse(sessionStorage.getItem(QKEY) || '{}'); } catch(e){ return {}; } })());
const saveQ = () => { try { sessionStorage.setItem(QKEY, JSON.stringify(Q)); } catch(e){} };
let errs = {};
const iso = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const parse = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const today = () => { const d = new Date(); d.setHours(0,0,0,0); return d; };
const hasNew = () => barra.some(d => d.custom);
const minDate = () => { const d = today(); d.setDate(d.getDate() + (hasNew() ? 14 : 7)); return d; };
const CLOSED = ['12-24','12-25','12-31','01-01','01-09'];   // days the owner blocks (examples: holidays and a ley seca)
const status = d => { const md = iso(d).slice(5);
  if(d < minDate() || CLOSED.includes(md)) return 'x';
  if((d.getDay()===6 || d.getDay()===5) && (d.getDate()*3 + d.getMonth()) % 5 === 1) return 'full';   // two bars already booked
  return 'free'; };
const fDate = (d, o) => new Intl.DateTimeFormat(LOC, o).format(d);
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const nf = n => new Intl.NumberFormat(LOC, {maximumFractionDigits:1}).format(n);
const drinks = () => Math.max(0, Q.guests|0) * Q.hours;

function towerSVG(colors, lit){
  const xs = [70,136,204,270];
  const glow = lit ? xs.map(x => `<circle cx="${x}" cy="22" r="26" fill="url(#eotGlow)"/>`).join('') : '';
  const taps = xs.map((x,i) => `<rect x="${x-9}" y="72" width="18" height="26" rx="4" fill="url(#eotSteelV)" stroke="#6F6F6C"/>
    <path d="M${x-4} 98 h8 v14 q0 5 -4 5 q-4 0 -4 -5z" fill="url(#eotSteelH)" stroke="#6F6F6C"/>
    <rect x="${x-5}" y="26" width="10" height="50" rx="5" fill="${lit?'#1E1E1B':'#0E0E0C'}" stroke="${lit?'#8A8A84':'none'}" stroke-width="1.2"/>
    <circle cx="${x}" cy="22" r="12" fill="${colors[i]||'#FFFFFF'}" stroke="#0E0E0C" stroke-width="2"/>
    <text x="${x}" y="26.5" text-anchor="middle" font-family="Outfit, sans-serif" font-size="12.5" font-weight="600" fill="#0E0E0C">${i+1}</text>`).join('');
  return `<svg viewBox="0 0 340 172" aria-hidden="true"><defs>
    <linearGradient id="eotSteelV" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7F7F5"/><stop offset=".45" stop-color="#C9C9C7"/><stop offset=".8" stop-color="#8F8F8D"/><stop offset="1" stop-color="#D3D3D1"/></linearGradient>
    <linearGradient id="eotSteelH" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9A9A98"/><stop offset=".35" stop-color="#F2F2F0"/><stop offset=".7" stop-color="#BDBDBB"/><stop offset="1" stop-color="#8A8A88"/></linearGradient>
    <radialGradient id="eotGlow"><stop offset="0" stop-color="#BCBCBB" stop-opacity=".9"/><stop offset="1" stop-color="#BCBCBB" stop-opacity="0"/></radialGradient></defs>
    ${glow}<rect x="150" y="96" width="40" height="58" fill="url(#eotSteelH)" stroke="#6F6F6C"/><rect x="26" y="68" width="288" height="32" rx="16" fill="url(#eotSteelV)" stroke="#6F6F6C"/>
    ${taps}<rect x="44" y="154" width="252" height="12" rx="2" fill="#232321"/><path d="M52 157 h236" stroke="#55554F" stroke-width="1.2" stroke-dasharray="3 4"/></svg>`;
}
const towerNow = lit => towerSVG([0,1,2,3].map(i => barra[i] ? mixColor(barra[i].parts) : '#FFFFFF'), lit);

let dlg = null;
function ensureDialog(){
  if(dlg) return dlg;
  dlg = document.createElement('dialog'); dlg.className = 'req'; dlg.setAttribute('aria-labelledby','req-t');
  document.body.appendChild(dlg);
  dlg.addEventListener('click', e => { if(e.target === dlg) closeQuote(); });
  dlg.addEventListener('close', () => { if(Q.step === 4){ Q.step = 1; Q.date = null; saveQ(); } });
  dlg.addEventListener('input', onInput); dlg.addEventListener('change', onInput);
  return dlg;
}
function openQuote(o={}){
  ensureDialog();
  ['type','guests','date'].forEach(k => { if(o[k] != null && o[k] !== '') Q[k] = o[k]; });
  if(Q.date && status(parse(Q.date)) !== 'free') Q.date = null;
  Q.step = o.step || 1; if(Q.date) Q.month = Q.date.slice(0,7);
  drawQuote(); if(!dlg.open) dlg.showModal(); focusStep();
  closeMenu();
}
function closeQuote(){ if(dlg && dlg.open) dlg.close(); }
function focusStep(){ const h = $('#req-s', dlg); if(h) h.focus({preventScroll:true}); }
function drawQuote(){
  const s = Q.step, prog = T.steps.map((t,i) => `<span class="${i < Math.min(s,3) || s===4 ? 'on' : ''}">${t}</span>`).join('');
  let body = '', foot = '';
  if(s === 1){
    const rows = [0,1,2,3].map(i => { const d = barra[i];
      if(!d) return `<li><span class="tapn free">${i+1}</span><span class="free-l">${T.free}</span><span></span></li>`;
      const tag = isDry(d.parts) ? `<span class="tag">${T.dry}</span>` : d.custom ? `<span class="tag line">${T.newRec}</span>` : '';
      return `<li><span class="tapn" style="background:${mixColor(d.parts)};color:var(--ink);box-shadow:inset 0 0 0 1.5px rgba(14,14,12,.22)">${i+1}</span><span><b>${esc(d.n)}</b>${tag}<small>${d.parts.map(([id,v]) => `<span class="nw">${ml(v)} ml ${ingName(id).toLowerCase()}</span>`).join('\u00a0· ')}</small></span><button class="x" data-eot="remove" data-i="${i}" aria-label="${esc(T.remove(d.n))}">${I.x}</button></li>`; }).join('');
    body = `<h3 class="sr" id="req-s" tabindex="-1">${T.steps[0]}</h3><div class="tower-art">${towerNow(barra.length===4)}</div>
      ${barra.length ? `<p class="lede2">${barra.length===4 ? T.s1full : T.s1part}</p>` : `<div class="empty-box"><b>${T.emptyB}</b> ${T.emptyP}<br><button class="btn btn-line" data-eot="to-carta">${T.pickCarta}</button></div>`}
      <ul class="rows" style="margin-top:10px">${rows}</ul>`;
    foot = `<button class="btn btn-ink" data-eot="step" data-to="2">${T.next1} ${I.arrow}</button>`;
  } else if(s === 2){
    body = `<h3 class="sr" id="req-s" tabindex="-1">${T.steps[1]}</h3>
      <span class="step">${T.type}</span><div class="chips" role="group" aria-label="${T.type}">${Object.entries(T.types).map(([k,v]) => `<button class="chip" data-eot="type" data-v="${k}" aria-pressed="${Q.type===k}">${v}</button>`).join('')}</div>
      <span class="step" id="cal-l">${T.date}</span>${calHTML()}
      <p class="cal-note">${(hasNew() ? T.noticeNew : T.notice)(fDate(minDate(), {day:'numeric', month:'long'}))}</p>${errs.date ? `<span class="err" role="alert">${errs.date}</span>` : ''}
      <span class="step">${T.guestsH}</span>
      <div class="fields">
        <div class="f"><span id="g-l">${T.guests}</span><div class="stepper"><button data-eot="guests" data-d="-10" aria-label="${T.less}">${I.minus}</button><input id="q-guests" name="guests" inputmode="numeric" value="${Q.guests}" aria-labelledby="g-l"><button data-eot="guests" data-d="10" aria-label="${T.more}">${I.plus}</button></div></div>
        <label class="f"><span>${T.hours}</span><select name="hours">${[2,3,4,5,6].map(h => `<option value="${h}"${+Q.hours===h?' selected':''}>${T.hoursOpt(h)}</option>`).join('')}</select></label>
        <label class="f"><span>${T.start}</span><select name="start">${Array.from({length:12}, (_,k) => { const h = 11+k, v = `${String(h).padStart(2,'0')}:00`; return `<option value="${v}"${Q.start===v?' selected':''}>${fDate(new Date(2027,0,1,h), {hour:'numeric', minute:'2-digit'})}</option>`; }).join('')}</select></label>
        <label class="f"><span>${T.zone}</span><input name="zone" list="zonas" value="${esc(Q.zone)}" placeholder="${T.zonePh}" autocomplete="address-level2"></label>
      </div><datalist id="zonas">${['San Francisco','Bella Vista','Obarrio','El Cangrejo','Costa del Este','Punta Pacífica','Casco Antiguo','Clayton','Albrook','Condado del Rey','San Miguelito','Arraiján','La Chorrera','Panamá Norte'].map(z => `<option value="${z}">`).join('')}</datalist>
      <div class="est" aria-live="polite" id="q-est">${estHTML()}</div>`;
    foot = `<button class="btn btn-line" data-eot="step" data-to="1">${I.back}<span class="sr">${T.prev}</span></button><button class="btn btn-ink" data-eot="step" data-to="3">${T.next2} ${I.arrow}</button>`;
  } else if(s === 3){
    const f = (k, label, type, attrs='', w='') => `<label class="f${w}${errs[k]?' bad':''}"><span>${label}</span><input name="${k}" type="${type}" value="${esc(Q[k])}" ${attrs}${errs[k]?` aria-invalid="true" aria-describedby="e-${k}"`:''}></label>`;
    body = `<h3 class="sr" id="req-s" tabindex="-1">${T.steps[2]}</h3><span class="step">${T.steps[2]}</span>
      <div class="fields">${f('name', T.name, 'text', 'autocomplete="name" enterkeyhint="next"', ' w')}${f('phone', T.phone, 'tel', 'autocomplete="tel" inputmode="tel" placeholder="6000-0000"')}${f('email', T.email, 'email', 'autocomplete="email" autocapitalize="none"')}
        <label class="f w"><span>${T.notes}</span><textarea name="notes" rows="3" placeholder="${T.notesPh}">${esc(Q.notes)}</textarea></label></div>
      ${errs.name ? `<span class="err" id="e-name" role="alert">${errs.name}</span>` : ''}${errs.phone ? `<span class="err" id="e-phone" role="alert">${errs.phone}</span>` : ''}
      <label class="toggle"><span>${T.company}</span><input type="checkbox" name="company" role="switch"${Q.company?' checked':''}></label>
      ${Q.company ? `<div class="fields" style="margin-top:8px">${f('ruc', T.ruc, 'text', 'autocomplete="off"')}${f('razon', T.razon, 'text', 'autocomplete="organization"')}</div>` : ''}
      <label class="check"><input type="checkbox" name="consent"${Q.consent?' checked':''}${errs.consent?' aria-invalid="true" aria-describedby="e-consent"':''}><span>${T.consent} <a href="#" data-eot="privacy">${T.privacy}</a></span></label>
      ${errs.consent ? `<span class="err" id="e-consent" role="alert">${errs.consent}</span>` : ''}
      <label class="check"><input type="checkbox" name="promo"${Q.promo?' checked':''}><span>${T.promo}</span></label>
      <div class="sum"><b>${T.types[Q.type]} · ${Q.date ? fDate(parse(Q.date), {weekday:'long', day:'numeric', month:'long'}) : '—'}</b>${T.guestsN(Q.guests)} · ${T.sumTaps(barra.length)} · ${T.drinksN(nf(drinks()))}</div>`;
    foot = `<button class="btn btn-line" data-eot="step" data-to="2">${I.back}<span class="sr">${T.prev}</span></button><button class="btn btn-ink" data-eot="send">${barra.length ? T.send : T.sendEmpty}</button>`;
  } else {
    const first = (Q.name || '').trim().split(/\s+/)[0];
    body = `<div class="done"><div class="tower-art">${towerNow(true)}</div><h3 id="req-s" tabindex="-1">${esc(T.done(first))}</h3><p class="lede2">${T.doneP}</p></div>
      <ol class="next">${T.nextSteps.map(([b,p]) => `<li><span><b>${b}</b>${p}</span></li>`).join('')}</ol><p class="demo-note">${T.demo}</p>`;
    foot = `<button class="btn btn-line" data-eot="wa">${T.wa}</button><button class="btn btn-ink" data-eot="close">${T.ok}</button>`;
  }
  dlg.innerHTML = `<div class="req-h"><h2 id="req-t">${T.title}</h2><button class="x" data-eot="close" aria-label="${T.close}">${I.x}</button></div>
    <div class="prog" aria-hidden="true">${prog}</div><div class="req-b">${body}</div><div class="req-f">${foot}</div>`;
}
function calHTML(){
  const min = minDate(), m0 = new Date(min.getFullYear(), min.getMonth(), 1);
  const [y, m] = (Q.month || iso(m0).slice(0,7)).split('-').map(Number);
  let first = new Date(y, m-1, 1); if(first < m0) first = m0;
  const last = new Date(m0.getFullYear(), m0.getMonth()+12, 1);
  const days = new Date(first.getFullYear(), first.getMonth()+1, 0).getDate(), lead = (first.getDay()+6) % 7;
  let g = T.wd.map(w => `<span class="w" aria-hidden="true">${w}</span>`).join('') + '<span class="pad"></span>'.repeat(lead);
  for(let d=1; d<=days; d++){
    const dt = new Date(first.getFullYear(), first.getMonth(), d), st = status(dt), id = iso(dt), on = Q.date === id;
    const lab = fDate(dt, {weekday:'long', day:'numeric', month:'long'}) + (st==='full' ? ` · ${T.legend[1]}` : st==='x' ? ` · ${T.legend[2]}` : '');
    g += `<button class="${st==='full'?'full':''}" data-eot="date" data-v="${id}" aria-pressed="${on}" aria-label="${lab}"${st!=='free'?' disabled':''}>${d}</button>`;
  }
  const prevOk = first > m0, nextOk = new Date(first.getFullYear(), first.getMonth()+1, 1) < last;
  return `<div class="cal" role="group" aria-labelledby="cal-l"><div class="cal-h"><button data-eot="month" data-d="-1" aria-label="${T.prevM}"${prevOk?'':' disabled'}>${I.prev}</button><b>${cap(fDate(first, {month:'long', year:'numeric'}))}</b><button data-eot="month" data-d="1" aria-label="${T.nextM}"${nextOk?'':' disabled'}>${I.next}</button></div>
    <div class="cal-g">${g}</div><div class="legend"><span><i class="l-free"></i>${T.legend[0]}</span><span><i class="l-full"></i>${T.legend[1]}</span><span><i class="l-x"></i>${T.legend[2]}</span></div></div>`;
}
function estHTML(){
  const n = drinks(), l = n*.15, per = l / (barra.length || 4);
  return `<b>${T.est(nf(n))}</b><span>${T.estL(nf(l), nf(per))}</span><small>${T.estS}</small>`;
}
function onInput(e){
  const t = e.target; if(!t.name) return;
  if(t.type === 'checkbox'){ Q[t.name] = t.checked; if(t.name === 'company'){ saveQ(); drawQuote(); $('[name=company]', dlg).focus(); return; } if(t.name === 'consent' && t.checked){ delete errs.consent; } }
  else if(t.name === 'guests'){ Q.guests = Math.max(0, Math.min(2000, parseInt(t.value.replace(/\D/g,''),10) || 0)); }
  else if(t.name === 'hours'){ Q.hours = +t.value; }
  else Q[t.name] = t.value;
  if(errs[t.name] && t.value){ delete errs[t.name]; t.closest('.f') && t.closest('.f').classList.remove('bad'); }
  saveQ(); const est = $('#q-est', dlg); if(est) est.innerHTML = estHTML();
}
function check3(){
  errs = {};
  if(!Q.name.trim()) errs.name = T.needName;
  const digits = (Q.phone || '').replace(/\D/g,'').replace(/^507/, '');
  if(digits.length < 7 || digits.length > 8) errs.phone = T.needPhone;
  if(!Q.consent) errs.consent = T.needConsent;
  return !Object.keys(errs).length;
}
function go(to){
  if(to === 3 && Q.step === 2 && !Q.date){ errs = {date:T.needDate}; drawQuote(); const c = $('.cal', dlg); c && c.scrollIntoView({block:'nearest'}); return; }
  if(to < Q.step || to !== 4) errs = {};
  Q.step = to; saveQ(); drawQuote(); $('.req-b', dlg).scrollTop = 0; focusStep();
}

/* ---------- menu (tablet and phone) ---------- */
function closeMenu(){ const m = $('#menu'), b = $('.menu-btn'); if(m && m.classList.contains('on')){ m.classList.remove('on'); b && b.setAttribute('aria-expanded','false'); } }

/* ---------- one listener for every control ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-eot]');
  if(!t){ if(!e.target.closest('#menu, .menu-btn')) closeMenu(); return; }
  const a = t.dataset.eot;
  if(a === 'quote'){ e.preventDefault(); openQuote({step:1}); }
  else if(a === 'quick'){ e.preventDefault(); openQuote({step:2}); }
  else if(a === 'pick'){ picking = true; renderPlate(); const o = $('#plate .opt'); o && o.focus(); }
  else if(a === 'unpick'){ picking = false; renderPlate(); const p = $('#plate [data-eot="pick"]'); p && p.focus(); }
  else if(a === 'choose'){ picking = false; const p = preset(t.dataset.p), i = barra.length; if(i >= 4){ toast(T.full); renderPlate(); return; }
    setBarra(barra.concat([fromPreset(p)]), i); const nx = $('#plate [data-eot="pick"]') || $('#plate [data-eot="quote"]'); nx && nx.focus(); }
  else if(a === 'add'){ addPreset(t.dataset.p, t); }
  else if(a === 'remove'){ const i = +t.dataset.i, b = barra.slice(); b.splice(i,1); setBarra(b); if(dlg && dlg.open && Q.step === 1) drawQuote(); }
  else if(a === 'close'){ closeQuote(); }
  else if(a === 'step'){ go(+t.dataset.to); }
  else if(a === 'type'){ Q.type = t.dataset.v; saveQ(); $$('[data-eot="type"]', dlg).forEach(c => c.setAttribute('aria-pressed', String(c === t))); }
  else if(a === 'date'){ Q.date = t.dataset.v; delete errs.date; saveQ(); $$('.cal-g button[aria-pressed="true"]', dlg).forEach(c => c.setAttribute('aria-pressed','false')); t.setAttribute('aria-pressed','true'); const er = $('.err', dlg); er && er.remove(); }
  else if(a === 'month'){ const cur = (Q.month || iso(minDate()).slice(0,7)).split('-').map(Number), d = new Date(cur[0], cur[1]-1+(+t.dataset.d), 1); Q.month = iso(d).slice(0,7); saveQ();
    $('.cal', dlg).outerHTML = calHTML(); const btn = $(`.cal-h [data-d="${t.dataset.d}"]`, dlg);
    (btn && !btn.disabled ? btn : $('.cal-g button:not([disabled])', dlg))?.focus(); }
  else if(a === 'guests'){ Q.guests = Math.max(10, Math.min(2000, (Q.guests|0) + (+t.dataset.d))); saveQ(); $('#q-guests', dlg).value = Q.guests; $('#q-est', dlg).innerHTML = estHTML(); }
  else if(a === 'send'){ if(check3()) go(4); else { drawQuote(); const bad = $('[aria-invalid="true"]', dlg); bad && bad.focus(); } }
  else if(a === 'wa'){ toast(T.waToast); }
  else if(a === 'privacy'){ e.preventDefault(); toast(T.privToast); }
  else if(a === 'to-carta'){ closeQuote(); if(page === 'home'){ const c = $('#carta'); c && c.scrollIntoView({behavior: reduced() ? 'auto' : 'smooth'}); } else if(page !== 'mixer') location.href = homeHref + '#carta'; }
  else if(a === 'menu'){ const m = $('#menu'), on = !m.classList.contains('on'); m.classList.toggle('on', on); t.setAttribute('aria-expanded', String(on)); if(on){ const f = $('a', m); f && f.focus(); } }
  else if(a === 'menu-link'){ closeMenu(); }
});
document.addEventListener('keydown', e => { if(e.key === 'Escape'){ if(picking){ picking = false; renderPlate(); } closeMenu(); } });

/* The quick quote on the ink band opens the request at the event step */
const qf = $('#quick');
if(qf){ const qd = $('[name="date"]', qf); if(qd) qd.min = iso(minDate()); }
if(qf) qf.addEventListener('submit', e => { e.preventDefault(); const fd = new FormData(qf);
  openQuote({step:2, type:fd.get('type'), guests:parseInt(fd.get('guests'),10) || null, date:fd.get('date') || null}); });

/* ---------- 18+ check: once per visit; under 18 stays out ---------- */
const gate = $('#gate');
function lockPage(on){ $$('body > :not(#gate):not(script)').forEach(el => { el.inert = on; }); }
if(gate){
  if(!document.documentElement.classList.contains('edad-ok')){ lockPage(true); const y = $('[data-age="yes"]', gate); y && setTimeout(() => y.focus(), 50); }
  gate.addEventListener('click', e => { const b = e.target.closest('[data-age]'); if(!b) return;
    if(b.dataset.age === 'yes'){ try { sessionStorage.setItem('eot-edad','ok'); } catch(err){} document.documentElement.classList.add('edad-ok'); lockPage(false); const m = $('#main'); m && m.focus({preventScroll:true}); }
    else { gate.classList.add('no'); const bye = $('.bye', gate); bye && bye.focus(); } });
}

/* ---------- start ---------- */
renderCarta(); render(-1);
window.EOT = {
  get barra(){ return barra.map(clone); },
  set:(b, fresh, opts) => setBarra(b, fresh, opts),
  onChange:fn => subs.push(fn),
  openQuote, toast, salud, lang:L, ingName, listOf
};
})();
