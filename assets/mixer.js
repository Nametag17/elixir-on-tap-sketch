/* Elixir on Tap · Arma tu Barra / Build your Barra: the playful mixer's engine, shared by
   arma-tu-barra/ and en/build-your-barra/. Needs bar-data.js, site.js and GSAP first. */
/* Arma tu Barra, the playful mixer (locked in 2026-12-10). On top of the motion-pass-2 engine:
   the tap becomes a lever that builds a surprise drink, the drink's colour fills the bar,
   the host can shake it by hand (or phone), a name sticker on the glass, a drink card to
   share, bottles that sway with the scroll, and fiesta on by default behind a switch. */

/* The pantry, the rules and the menu live in bar-data.js, shared with the home page. The words for
   each language are in TX below; the page's <html lang> picks them (Spanish at arma-tu-barra/,
   English at en/build-your-barra/). */

/* ---------- words: one engine, two languages (the page's lang picks) ---------- */
const EN = (window.EOT && EOT.lang) === 'en';
const ASSETS = (document.currentScript && document.currentScript.src) ? new URL('./', document.currentScript.src).href : '../assets/';
const nm = id => EN ? ING[id].en : ING[id].n;                                   // full name
const tileName = id => EN ? (ING[id].sen || ING[id].en) : (ING[id].s || ING[id].n);
const kName = k => EN ? k.enl : k.n;                                           // "Vodka cocktail" / "Con vodka"
const kShort = k => EN ? k.en : (k.s || k.n);                                  // the chip: "Vodka"
const kArt = k => EN ? k.arten : k.art;                                        // "a vodka cocktail"
const chipName = r => EN ? (r.sen || r.en) : (r.s || r.n);                     // rims and garnishes
const tc = s => s.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
const escH = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const TX = {
es:{
  part:'parte', parts:'partes', or:' o ',
  dry:'sin alcohol', light:'alcohol suave', medium:'alcohol medio',
  fresh:'refrescante', tart:'ácido', sweet:'dulce', balanced:'balanceado',
  myWay:n => `${n} a mi manera`,
  cap:a => `Ese es el máximo de alcohol para ${a}: así se mantiene ligero.`,
  tookOut:(l,n,a) => `Quitamos ${l}: no va en ${a}.`,
  pickKind:'Elige un tipo de coctel para empezar.',
  liqueurAny:(x,k) => `${x} lleva alcohol: va en cualquier tipo menos «${k}».`,
  notIn:(x,a) => `${x} no va en ${a}.`, findIn:k => ` Lo encuentras en «${k}».`,
  maxFlav:m => `Máximo ${m} sabores por coctel: así se distingue cada uno.`,
  full:'El vaso está lleno. Mézclalo o ajusta las partes.',
  surpriseTap:'Sorpréndeme',
  pourAria:(x,a) => `Servir ${x}${a?`: no va en ${a}`:''}`,
  emptyKind:'Toca una botella|o jala la llave', emptyNone:'Elige un tipo|de coctel',
  shookHard:'¡Eso es agitar! Quedó bien espumoso.', shook:'Bien agitado: más espuma.',
  myCocktail:'Mi coctel', onTap:(n,i,t) => `${n} va en la llave ${i}: ${t}.`,
  salud:'Tu Barra está completa: cuatro llaves listas. ¡Salud!',
  dryTag:'Sin alcohol', step1:'1 · Tipo de coctel', step2:'2 · Sirve de la barra', howto:m => `Toca: 1 parte (${m} ml) · Mantén: sirve más`,
  ofParts:m => `de ${m} partes`, asPoured:'así sale de la llave', composed:'así se compone', yourCocktail:'Tu coctel',
  cartaHint:(s,dry) => `Así sale de la llave, ${dry?'sin alcohol':'con '+s}. Agrégalo tal cual o personalízalo.`,
  base:l => `Empieza por la base: ${l}.`, noIdea:' ¿Sin idea? Jala la llave.',
  keep:(p,m) => `Sigue sirviendo: faltan ${p} (${m} ml) para un vaso completo.`,
  tooTart:'Quedó ácido. Suavízalo con un endulzante o una fruta dulce.', tooSweet:'Quedó dulce. Equilíbralo con un poco de limón.',
  goodMix:'Buen balance. Mézclalo para ver el color final.', ready:'Listo. Ponle nombre y agrégalo a tu Barra.', undo:'Deshacer',
  nameAria:'Nombre', namePh:'Ponle nombre', nameLong:'Nombre del coctel en tu Barra', another:'Otro nombre',
  theRecipe:'La receta', yourRecipe:'Tu receta', less:n => `Menos ${n}`, more:n => `Más ${n}`, unit:m => `1 parte = ${m} ml (½ oz)`, nothing:'Todavía no has servido nada.',
  rimGar:'Escarchado y decoración', rim:'Escarchado', garnish:'Decoración', rimGarDesc:(r,g) => `${RIMS[r].n} · ${GARNISH[g].n}`,
  add:'Agregar a mi Barra', customize:'Personalizar', confirm:'Toda receta nueva la confirmamos contigo.', fullBarra:'Tu Barra tiene sus 4 llaves. ¿Quieres más? Te cotizamos otra torre.',
  layers:'Ver capas', mix:'Mezclar', empty:'Vaciar', share:'Compartir', shareAria:'Compartir tu coctel',
  free:'Llave libre', remove:n => `Quitar ${n}`, of4:n => `${n} de 4 llaves`,
  emptied:'Vaciamos el vaso.', restored:'Listo: volvió tu receta.', replaced:'Reemplazamos tu receta anterior con esta.',
  house:'La de la casa', made:(n,t) => `Te armamos «${n}»: ${t}. Mézclalo o ajústalo a tu gusto.`, pulled:'Jalaste la llave: te armamos uno…',
  motionOn:'Listo: agita el teléfono.', motionOff:'Sin permiso de movimiento: arrastra el vaso para agitarlo.', usePhone:'Usar el teléfono',
  coachTouch:'¡Agítalo tú! Arrastra el vaso o agita el teléfono: más agitado, más espuma.', coachMouse:'¡Agítalo tú! Arrastra el vaso arriba y abajo: más agitado, más espuma.',
  lessMotion:'Tu sistema pide menos movimiento', slug:'coctel', cardTitle:'Arma tu Barra', cardLegal:'Maqueta de propuesta · receta de ejemplo',
  cardAlt:n => `Tarjeta de ${n}`, shareText:'Mi coctel para la Barra · Elixir on Tap', abc:'abcdefghijklmnopqrstuvwxyzáéíóúñ',
  rita:{mango:'Mango Tango', maracuya:'Maracu-Rita', sandia:'Sandi-Rita', fresa:'Fresa-Rita', pina:'Piña-Rita', jamaica:'Jamai-Rita', limon:'Limón-Rita', tropical:'Tropi-Rita'},
  sugs:(kind,f) => { const l=f&&f.toLowerCase(), o=[];
    if(kind==='sangria') o.push(f?`Sangría de ${l}`:'Sangría de la casa');
    if(kind==='vodka' && f) o.push(`${f} on Tap`);
    if(kind==='ron' && f) o.push(`Ron & ${f}`);
    if(kind==='ginebra' && f) o.push(`Gin de ${l}`);
    if(kind==='soda' && f) o.push(`Soda de ${l}`);
    o.push('La de la casa', 'La del cumpleañero'); return o; },
  puns:(kind, id, F, has, parts) => { const f=F&&F.toLowerCase(), o=[];
    if(kind==='margarita'){ if(F) o.push(RITA[id]||`${F}-Rita`); o.push('Rita la Coqueta'); if(has('jalapeno')) o.push('Rita la Picante'); if(has('mezcal')) o.push('Rita Ahumada'); }
    if(kind==='sangria'){ o.push(f?`Sangría de ${f}`:'Sangría de la casa', 'Sangría Sabrosa'); if(has('espumante')) o.push('Sangría con Burbujas'); }
    if(kind==='vodka'){ if(F) o.push(`${F} on Tap`, `${F} Bonita`); o.push('Vodka con Flow'); }
    if(kind==='ron'){ if(F) o.push(`Ron & ${F}`); o.push('Ron con Flow', 'Ron-Ron'); }
    if(kind==='ginebra'){ if(f) o.push(`Gin de ${f}`); o.push('Gin-tástico'); }
    if(kind==='soda'){ if(f) o.push(`Burbuja de ${f}`, `Soda de ${f}`); o.push('Pa’ los Pelaos'); }
    if(has('cafe')) o.push('Despierta Fiesta'); if(has('curacao') && isBlue(parts)) o.push('Azul Pacífico'); if(has('vermutrojo')||has('aperitivo')) o.push('Amargo y Coqueto');
    if(Math.random()<.3 || !o.length) o.push(pick(['Pa’ la Foto', 'Llave Mágica', 'La del Cumpleañero']));
    return o; }
},
en:{
  part:'part', parts:'parts', or:' or ',
  dry:'alcohol-free', light:'light on alcohol', medium:'medium alcohol',
  fresh:'refreshing', tart:'tart', sweet:'sweet', balanced:'balanced',
  myWay:n => `My ${n}`,
  cap:a => `That’s the most alcohol for ${a}: it keeps the drink light.`,
  tookOut:(l,n,a) => `We took out the ${l}: ${n>1?'they don’t':'it doesn’t'} go in ${a}.`,
  pickKind:'Pick a kind of cocktail to start.',
  liqueurAny:(x,k) => `${x} has alcohol: it goes in any kind but “${k}”.`,
  notIn:(x,a) => `${x} doesn’t go in ${a}.`, findIn:k => ` You’ll find it under “${k}”.`,
  maxFlav:m => `Up to ${m} flavors a cocktail, so each one comes through.`,
  full:'The glass is full. Mix it or adjust the parts.',
  surpriseTap:'Surprise me',
  pourAria:(x,a) => `Pour ${x}${a?`: not for ${a}`:''}`,
  emptyKind:'Tap a bottle|or pull the tap', emptyNone:'Pick a kind|of cocktail',
  shookHard:'Now that’s a shake! Nice and foamy.', shook:'Well shaken: more foam.',
  myCocktail:'My cocktail', onTap:(n,i,t) => `${n} goes on tap ${i}: ${t}.`,
  salud:'Your Barra is full: four taps ready. ¡Salud!',
  dryTag:'Alcohol-free', step1:'1 · Kind of cocktail', step2:'2 · Pour from the bar', howto:m => `Tap: 1 part (${m} ml) · Hold: pour more`,
  ofParts:m => `of ${m} parts`, asPoured:'as it pours from the tap', composed:'what goes in', yourCocktail:'Your cocktail',
  cartaHint:(s) => `Straight from the tap, ${s}. Add it as is or customize it.`,
  base:l => `Start with the base: ${l}.`, noIdea:' No idea? Pull the tap.',
  keep:(p,m) => `Keep pouring: ${p} (${m} ml) to go for a full glass.`,
  tooTart:'It came out tart. Soften it with a sweetener or a sweet fruit.', tooSweet:'It came out sweet. Balance it with a little lime.',
  goodMix:'Good balance. Mix it to see the final color.', ready:'Done. Name it and add it to your Barra.', undo:'Undo',
  nameAria:'Name', namePh:'Name it', nameLong:'Cocktail name for your Barra', another:'Another name',
  theRecipe:'The recipe', yourRecipe:'Your recipe', less:n => `Less ${n}`, more:n => `More ${n}`, unit:m => `1 part = ${m} ml (½ oz)`, nothing:'You haven’t poured anything yet.',
  rimGar:'Rim and garnish', rim:'Rim', garnish:'Garnish', rimGarDesc:(r,g) => `${r==='no'?RIMS.no.en:RIMS[r].en+' rim'} · ${GARNISH[g].en}`,
  add:'Add to my Barra', customize:'Customize', confirm:'We confirm every new recipe with you.', fullBarra:'Your Barra has all 4 taps. Want more? We’ll quote you another tower.',
  layers:'See layers', mix:'Mix', empty:'Empty', share:'Share', shareAria:'Share your cocktail',
  free:'Free tap', remove:n => `Remove ${n}`, of4:n => `${n} of 4 taps`,
  emptied:'We emptied the glass.', restored:'Done: your recipe is back.', replaced:'We replaced your earlier recipe with this one.',
  house:'House Special', made:(n,t) => `We made you “${n}”: ${t}. Mix it or adjust it to taste.`, pulled:'You pulled the tap: making you one…',
  motionOn:'Ready: shake your phone.', motionOff:'No motion permission: drag the glass to shake it.', usePhone:'Use my phone',
  coachTouch:'Shake it yourself! Drag the glass or shake your phone: the harder you shake, the more foam.', coachMouse:'Shake it yourself! Drag the glass up and down: the harder you shake, the more foam.',
  lessMotion:'Your system asks for less motion', slug:'cocktail', cardTitle:'Build your Barra', cardLegal:'Proposal mockup · sample recipe',
  cardAlt:n => `Drink card for ${n}`, shareText:'My cocktail for the Barra · Elixir on Tap', abc:'abcdefghijklmnopqrstuvwxyz',
  groups:{licor:'Spirits and wines', aperitivo:'Liqueurs and aperitivos', mezcla:'Mixers', fruta:'Fruit and juices', dulce:'Sweeteners', toque:'Accents'},
  rita:{mango:'Mango Tango', maracuya:'Passion-Rita', sandia:'Melon-Rita', fresa:'Berry-Rita', pina:'Piña-Rita', jamaica:'Hibiscus-Rita', limon:'Lime-Rita', cereza:'Cherry-Rita', tropical:'Tropi-Rita'},
  sugs:(kind,f) => { const o=[];
    if(kind==='sangria') o.push(f?`${f} Sangría`:'House Sangría');
    if(kind==='vodka' && f) o.push(`${f} on Tap`);
    if(kind==='ron' && f) o.push(`Rum & ${f}`);
    if(kind==='ginebra' && f) o.push(`${f} Gin`);
    if(kind==='soda' && f) o.push(`${f} Soda`);
    o.push('House Special', 'Birthday Pour'); return o; },
  puns:(kind, id, F, has, parts) => { const o=[];
    if(kind==='margarita'){ if(F) o.push(RITA[id]||`${F}-Rita`); o.push('Seño-Rita'); if(has('jalapeno')) o.push('Spicy Rita'); if(has('mezcal')) o.push('Smoky Rita'); }
    if(kind==='sangria'){ o.push(F?`${F} Sangría`:'House Sangría', 'Sangría Fiesta'); if(has('espumante')) o.push('Bubbly Sangría'); }
    if(kind==='vodka'){ if(F) o.push(`${F} on Tap`, `${F} Crush`); o.push('Vodka Vibes'); }
    if(kind==='ron'){ if(F) o.push(`Rum & ${F}`); o.push('Rum Rhythm', 'Rum Runner'); }
    if(kind==='ginebra'){ if(F) o.push(`${F} Gin`); o.push('Gin-credible'); }
    if(kind==='soda'){ if(F) o.push(`${F} Fizz`, `${F} Soda`); o.push('Zero-Proof Party'); }
    if(has('cafe')) o.push('Wake-Up Call'); if(has('curacao') && isBlue(parts)) o.push('Pacific Blue'); if(has('vermutrojo')||has('aperitivo')) o.push('Bittersweet');
    if(Math.random()<.3 || !o.length) o.push(pick(['Picture Perfect', 'Magic Tap', 'Birthday Pour']));
    return o; }
}}[EN ? 'en' : 'es'];
const isClassic = n => PRESETS.some(p => p.n.toLowerCase()===String(n).trim().toLowerCase());   // a custom drink never takes a classic's name
const isBlue = parts => { const [r,g,b]=mixLin(parts); return b>r*1.15 && b>g*.9; };

const S = {mode:'carta', preset:'mango-rita', kind:null, parts:[], rim:'sal', gar:'limon', name:'', mixed:false, pouring:null, barra:[], fresh:-1};
let draft = null;                 // the custom drink, kept while the host browses the menu
let undo = null, undoT = 0;       // the last recipe we replaced or emptied

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s);
const NS = 'http://www.w3.org/2000/svg';
const total = () => S.parts.reduce((t,[,v]) => t+v, 0);
const alcParts = () => S.parts.reduce((t,[id,v]) => t+(ING[id].alc?v:0), 0);
const fmt = n => { const s=(Math.round(n*2)/2).toString(); return EN ? s : s.replace('.',','); };
const partsWord = n => fmt(n) + ' ' + (n===1 ? TX.part : TX.parts);
const ml = p => Math.round(p*PART_ML);
function oz(p){ const q=Math.round(p*2)/4, w=Math.floor(q), f={0:'',0.25:'¼',0.5:'½',0.75:'¾'}[q-w]; return (w||!f ? w : '')+f+' oz'; }
const linLerp = (a,b,t) => a.map((x,i) => x+(b[i]-x)*t);
const capLum = (c,max) => { const y=.2126*c[0]+.7152*c[1]+.0722*c[2]; return y>max ? c.map(x => x*max/y) : c; };
function balanceOf(parts){ const t=parts.reduce((a,[,v])=>a+v,0); if(!t) return 0; return parts.reduce((s,[id,v]) => s+v*(ING[id].d-ING[id].a), 0)/t; }
const balance = () => balanceOf(S.parts);
function strength(parts){ const t=parts.reduce((a,[,v])=>a+v,0), al=parts.reduce((a,[id,v])=>a+(ING[id].alc?v:0),0); if(!al) return TX.dry; return al/t<=.3 ? TX.light : TX.medium; }
const listL = ids => EOT.listOf(ids);
function orList(ids){ const n=ids.map(id => nm(id).toLowerCase()); return n.length<2?n.join(''):n.slice(0,-1).join(', ')+TX.or+n[n.length-1]; }
const RITA = TX.rita;
const K = () => KINDS[S.kind];
const isFlavor = id => { const k=K(); return !!k && id!==k.base && !k.spirits.includes(id); };
const flavorCount = () => S.parts.filter(([id]) => isFlavor(id)).length;
const capMsg = () => TX.cap(kArt(K()));
const homeKind = id => Object.values(KINDS).find(k => k.base===id) || Object.values(KINDS).find(k => k.spirits.includes(id));
function tasting(parts){
  const b=balanceOf(parts), w=[];
  if(parts.some(([id]) => ING[id].fizz || ['limon','sandia','menta','hinojo','albahaca','maracuya','mar','pepino'].includes(id))) w.push(TX.fresh);
  w.push(b<-.6?TX.tart:b>1.4?TX.sweet:TX.balanced); w.push(strength(parts));
  return w.join(', ');
}

/* ---------- state changes ---------- */
function loadPreset(id){ const p=preset(id); S.mode='carta'; S.preset=id; S.kind=p.kind; S.parts=p.parts.map(x=>[...x]); S.rim=p.rim; S.gar=p.gar; S.name=p.n; S.mixed=false; }
function startKind(k){ S.mode='crear'; S.preset=null; S.kind=k; S.parts=[]; S.rim=KINDS[k].rim?'sal':'no'; S.gar='no'; S.name=''; S.mixed=false; }
const snap = () => ({kind:S.kind, parts:S.parts.map(x=>[...x]), rim:S.rim, gar:S.gar, name:S.name, mixed:S.mixed});
function restore(d){ S.mode='crear'; S.preset=null; S.kind=d.kind; S.parts=d.parts.map(x=>[...x]); S.rim=d.rim; S.gar=d.gar; S.name=d.name; S.mixed=d.mixed; }
function personalize(){ const p=preset(S.preset); S.mode='crear'; S.preset=null; S.kind=p.kind; S.name=TX.myWay(p.n); S.mixed=false; }
/* A new type keeps the fruit, sweeteners and touches; only spirits that don't belong come out */
function changeKind(k){
  const before=snap(), Kn=KINDS[k];
  const out=S.parts.filter(([id]) => ING[id].alc && !Kn.spirits.includes(id)).map(r=>r[0]);
  S.kind=k; S.parts=S.parts.filter(([id]) => !out.includes(id));
  let over=alcParts()-Kn.alcMax;
  [...S.parts].reverse().forEach(r => { if(over>0 && ING[r[0]].alc){ const cut=Math.min(r[1],over); r[1]-=cut; over-=cut; } });
  S.parts=S.parts.filter(r => r[1]>0);
  if(!Kn.rim) S.rim='no'; else if(!before.parts.length && S.rim==='no') S.rim='sal';
  S.mixed=false;
  if(out.length) offerUndo(TX.tookOut(listL(out).toLowerCase(), out.length, kArt(Kn)), before);
}
function offerUndo(msg, before){ undo=before; clearTimeout(undoT); undoT=setTimeout(()=>{ undo=null; renderHint(); }, 9000); flash(msg, 9000); }
function markUnmixed(){ if(!S.mixed) return; S.mixed=false; scene(TL().to(V,{mix:0,duration:.35,ease:'power2.out'}).to(V,{labelsO:1,duration:.25},'<.1')); }

/* Why an ingredient can't be poured right now, or null */
function blocked(id){
  const k=K(); if(!k) return TX.pickKind;
  const x=ING[id];
  if(x.alc && !k.spirits.includes(id)){ if(x.g==='aperitivo') return TX.liqueurAny(nm(id), kShort(k)); const h=homeKind(id); return TX.notIn(nm(id), kArt(k))+(h?TX.findIn(kShort(h)):''); }
  if(!S.parts.some(r=>r[0]===id) && isFlavor(id) && flavorCount()>=MAX_FLAVORS) return TX.maxFlav(MAX_FLAVORS);
  if(MAX-total()<=0.001) return TX.full;
  if(x.alc && k.alcMax-alcParts()<=0.001) return capMsg();
  return null;
}
/* Pour up to `amt` parts of one ingredient, within the owner's limits. Returns the amount poured. */
function pour(id, amt){
  const k=K(); if(!k) return 0;
  let row=S.parts.find(r=>r[0]===id);
  if(!row){
    if(isFlavor(id) && flavorCount()>=MAX_FLAVORS){ flash(TX.maxFlav(MAX_FLAVORS)); return 0; }
    row=[id,0]; S.parts.push(row);
  }
  let room=MAX-total();
  if(ING[id].alc) room=Math.min(room, k.alcMax-alcParts());
  const got=Math.max(0,Math.min(amt,room));
  row[1]+=got;
  if(row[1]<=0) S.parts=S.parts.filter(r=>r!==row);
  if(got<amt){ if(MAX-total()<=0.001) flash(TX.full); else if(ING[id].alc) flash(capMsg()); }
  markUnmixed();
  return got;
}
function setParts(id, delta){
  const row=S.parts.find(r=>r[0]===id); if(!row) return;
  if(delta>0){ pour(id, delta); }
  else { row[1]=Math.max(0,row[1]+delta); if(row[1]<=0) S.parts=S.parts.filter(r=>r!==row); markUnmixed(); }
}

let flashMsg=null, flashT=0, flashAct=null;
function flash(m, ms=3600, act=null){ flashMsg=m; flashAct=act; clearTimeout(flashT); flashT=setTimeout(()=>{flashMsg=null; flashAct=null; renderHint();}, ms); renderHint(); }

/* =====================================================================
   The glass: one SVG built once, redrawn from the view state V on GSAP's
   ticker only while something moves. The bottles fly in a page-wide
   overlay (#fly), so they can leave the wall and cross to the glass.
   ===================================================================== */
const RM = matchMedia('(prefers-reduced-motion: reduce)');
const reduced = () => RM.matches;
/* Fiesta is on unless the visitor switches it off; reduced motion always turns it off */
let FIESTA_ON = (() => { try{ return localStorage.getItem('eot-fiesta')!=='0'; }catch(e){ return true; } })();
const fiesta = () => FIESTA_ON && !reduced();
const haptic = p => { if(fiesta() && navigator.vibrate && navigator.userActivation?.hasBeenActive !== false) try{ navigator.vibrate(p); }catch(e){} };   // only after a real tap: review links would only log blocked calls
const G = {x0:110, top:104, w:180, taper:24, floor:296, fillTop:128}; G.cx=G.x0+G.w/2;
let emptyShown=null;
const UNIT = (G.floor-G.fillTop)/MAX;
const PIV = [200,172];
const TIN = 'M100 136 L127 12 Q129 4 137 4 L263 4 Q271 4 273 12 L300 136 Z';
function wallX(y, side){ const k=(y-G.top)/(G.floor+10-G.top); return side<0 ? G.x0+G.taper*k : G.x0+G.w-G.taper*k; }
const svg = $('#glass'), fly = $('#fly');

const V = {
  order:[], disp:{}, fillK:1, freeze:false, mix:0, labelsO:1, wave:0, phase:0, foam:0,
  cup:{dy:0}, tap:{x:0,y:0,o:1,pull:0,wig:0}, burst:0, stk:{o:0,s:1,r:-3,fit:1},
  st:{on:false, c:'#fff', ft:0, fb:0},
  sk:{x:0, y:0, r:0, a:0, ph:0},
  tin:{y:-260, r:0}, frost:0, impact:0, swirl:0, swA:0, nudge:0,
  ice:{o:0, c:[{k:0},{k:0},{k:0}]},
  rim:{o:0, w:1, id:'no'}, gar:{y:0, r:0, sy:1, o:0, id:'no'}
};
const ICE = [{dx:-38,sz:24,rot:14},{dx:2,sz:27,rot:-9},{dx:36,sz:22,rot:24}];
let phase='compone', sceneTl=null, idle=0, shaking=false;
/* Versión lúdica: the lever, the surprise, the hand shake, the sticker, the swaying wall */
const TAPX=180, TAPY=26;
let SR=null, washKey='', stkName=null, stkVis=false, leverKey='', dragEnded=false, levSuppress=false, coached=false, motionOK=false, lastAct=0, wiggles=0, drag=null, lev=null;
const SK={on:false, left:0, hand:false, energy:0, total:0, F:false, g:false, lastHit:0};
let swayX=0, swayV=0, scrollVel=0, lastSwayDir=0;
const WASH0=hex2lin('#F2F2F0'), WHITE_L=hex2lin('#FFFFFF'), WALL0=hex2lin('#1D1D1B');
const kick = () => { idle=0; };
const drops=[], spray=[], bubbles=[], grains=[], fx=[], fog=[], sparks=[];
let dropT=0, bubbleT=0, emitT=0, ambT=0;
const rnd=(a,b)=>a+Math.random()*(b-a);

function initScene(){
  const inner=`${wallX(G.top,-1)+4},${G.top} ${wallX(G.floor,-1)+4},${G.floor} ${wallX(G.floor,1)-4},${G.floor} ${wallX(G.top,1)-4},${G.top}`;
  const outline=`M${wallX(G.top,-1)} ${G.top} L${wallX(G.floor+10,-1).toFixed(1)} ${G.floor+10} L${wallX(G.floor+10,1).toFixed(1)} ${G.floor+10} L${wallX(G.top,1)} ${G.top}`;
  const rb=G.top+13;
  let ticks='';
  for(let i=1;i<=MAX;i++){
    const y=G.floor-i*UNIT, x=wallX(y,-1)-5, L=i%2?5:9;
    ticks+=`<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x-L).toFixed(1)}" y2="${y.toFixed(1)}" stroke="#0E0E0C" stroke-width="1.2" opacity=".5"/>`;
    if(!(i%2)) ticks+=`<text class="lbl3" x="${(x-L-4).toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="end">${i*PART_ML}${i===MAX?' ml':''}</text>`;
  }
  svg.setAttribute('viewBox','0 0 470 340');
  svg.innerHTML=`<defs>
    <clipPath id="inside"><polygon points="${inner}"/></clipPath>
    <clipPath id="rimClip"><rect id="rimClipR" x="${G.x0-12}" y="${G.top-4}" width="${G.w+24}" height="22"/></clipPath>
    <clipPath id="tinClip"><path d="${TIN}"/></clipPath>
    <pattern id="grain" width="6" height="6" patternUnits="userSpaceOnUse"><rect id="grainBg" width="6" height="6" fill="#FFFFFF"/><circle cx="1.5" cy="1.5" r="1.1" fill="#0E0E0C" opacity=".28"/><circle cx="4.5" cy="4.2" r=".9" fill="#0E0E0C" opacity=".16"/></pattern>
    <pattern id="frostDots" width="9" height="9" patternUnits="userSpaceOnUse"><circle cx="2" cy="3" r="1.3" fill="#FFFFFF"/><circle cx="6.5" cy="7" r=".9" fill="#FFFFFF"/></pattern>
    <linearGradient id="steel" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#9C9C9A"/><stop offset=".32" stop-color="#E6E6E4"/><stop offset=".58" stop-color="#C6C6C4"/><stop offset="1" stop-color="#8F8F8D"/></linearGradient>
  </defs>
  <line x1="40" y1="${G.floor+22}" x2="430" y2="${G.floor+22}" stroke="#BCBCBB" stroke-width="2"/>
  <g id="tap">
    <rect x="138" y="34" width="124" height="12" rx="3" fill="url(#steel)" stroke="#0E0E0C" stroke-width="2"/>
    <g id="tapLbl" opacity="0"><text class="tap-l" x="200" y="-12" text-anchor="middle">${TX.surpriseTap}</text></g>
    <g id="handle"><rect x="192" y="0" width="16" height="30" rx="6" fill="#0E0E0C"/><rect x="196.5" y="6" width="7" height="8" fill="#FFFFFF"/><rect x="198" y="26" width="4" height="9" fill="#0E0E0C"/></g>
    <rect x="195" y="29" width="10" height="6" rx="1" fill="url(#steel)" stroke="#0E0E0C" stroke-width="1.5"/>
    <path d="M194.5 46 h11 v13 q0 7 -4 9 h-3 q-4 -2 -4 -9 z" fill="url(#steel)" stroke="#0E0E0C" stroke-width="2" stroke-linejoin="round"/>
  </g>
  <use id="gh2" href="#shaker" display="none"/><use id="gh1" href="#shaker" display="none"/>
  <g id="shaker">
    <g id="cup">
      <polygon points="${inner}" fill="#FFFFFF" opacity=".55"/>
      <g id="jigger">${ticks}</g>
      <g clip-path="url(#inside)"><g id="layers"></g><g id="swirl"></g><g id="ice"></g><rect id="foam" x="${G.x0}" y="0" width="${G.w}" height="8" rx="4" fill="#FFFFFF" opacity="0"/><g id="bubbles"></g><g id="drops"></g></g>
      <line x1="${wallX(G.fillTop,-1)+6}" y1="${G.fillTop}" x2="${wallX(G.fillTop,1)-6}" y2="${G.fillTop}" stroke="#0E0E0C" stroke-width="1" stroke-dasharray="3 5" opacity=".35"/>
      <path d="${outline}" fill="none" stroke="#0E0E0C" stroke-width="3.5" stroke-linejoin="round"/>
      <line x1="${wallX(G.floor,-1)+3}" y1="${G.floor+2}" x2="${wallX(G.floor,1)-3}" y2="${G.floor+2}" stroke="#0E0E0C" stroke-width="1.5"/>
      <polygon id="rim" points="${wallX(G.top,-1)-2},${G.top} ${(wallX(rb,-1)-2).toFixed(1)},${rb} ${(wallX(rb,1)+2).toFixed(1)},${rb} ${wallX(G.top,1)+2},${G.top}" fill="url(#grain)" stroke="#0E0E0C" stroke-width="1.5" stroke-linejoin="round" clip-path="url(#rimClip)" opacity="0"/>
      <g id="sticker" opacity="0"><rect id="stkR" x="-40" y="-15" width="80" height="26" fill="#0E0E0C"/><text id="stkT" class="stk-t" x="0" y="5" text-anchor="middle"></text></g>
      <g id="garn"></g>
      <g id="amb"></g>
      <g id="spray"></g>
    </g>
    <g id="tin" opacity="0">
      <path d="${TIN}" fill="url(#steel)" stroke="#0E0E0C" stroke-width="3" stroke-linejoin="round"/>
      <g clip-path="url(#tinClip)"><rect id="frost" x="96" y="0" width="210" height="140" fill="#FFFFFF" opacity="0"/><rect id="frostD" x="96" y="0" width="210" height="140" fill="url(#frostDots)" opacity="0"/></g>
      <line x1="148" y1="18" x2="129" y2="122" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity=".55"/>
      <line x1="103" y1="124" x2="297" y2="124" stroke="#0E0E0C" stroke-width="1.5" opacity=".3"/>
    </g>
    <g id="impact"></g>
  </g>
  <path id="streamO" fill="none" stroke="#0E0E0C" stroke-linecap="round" opacity="0"/><path id="stream" fill="none" stroke-linecap="round" opacity="0"/>
  <g id="grains"></g>
  <g id="labels"></g>
  <text id="emptyMsg" class="lbl2" x="${G.cx}" y="${G.floor-104}" text-anchor="middle"></text>`; emptyShown=null; stkName=null; stkVis=false;
  fly.innerHTML='<path id="flySO" fill="none" stroke="#0E0E0C" stroke-linecap="round" opacity="0"/><path id="flyS" fill="none" stroke-linecap="round" opacity="0"/><g id="flyB"></g><g id="flyFx"></g><g id="flyTop"></g>';
}

/* ---------- bottles: drawn with the mouth at 0,0 and the base at y = H ---------- */
const SH = {
  tall:     {H:96, o:'M-4.5 0 L4.5 0 L4.5 22 C4.5 30 13 31 13 38 L13 92 Q13 96 9 96 L-9 96 Q-13 96 -13 92 L-13 38 C-13 31 -4.5 30 -4.5 22 Z', hull:[[-4.5,0],[4.5,0],[13,38],[13,96],[-13,96],[-13,38]], lv:52, lab:[-13,60,26,22], cap:'<rect class="cap" x="-5.5" y="-5" width="11" height="7" rx="1.5"/>'},
  square:   {H:90, o:'M-4 0 L4 0 L4 16 L15 24 L15 88 Q15 90 13 90 L-13 90 Q-15 90 -15 88 L-15 24 L-4 16 Z', hull:[[-4,0],[4,0],[15,24],[15,90],[-15,90],[-15,24]], lv:40, lab:[-15,46,30,24], cap:'<rect class="cap" x="-5" y="-6" width="10" height="8" rx="1"/>'},
  agave:    {H:84, o:'M-5 0 L5 0 L5 14 L17 34 L17 80 Q17 84 13 84 L-13 84 Q-17 84 -17 80 L-17 34 L-5 14 Z', hull:[[-5,0],[5,0],[17,34],[17,84],[-17,84],[-17,34]], lv:44, lab:[-17,50,34,18], cap:'<rect class="cap" x="-6.5" y="-8" width="13" height="10" rx="3"/>'},
  round:    {H:80, o:'M-4 0 L4 0 L4 18 C4 24 18 28 18 50 C18 72 12 80 0 80 C-12 80 -18 72 -18 50 C-18 28 -4 24 -4 18 Z', hull:[[-4,0],[4,0],[15,30],[18,50],[13,74],[0,80],[-13,74],[-18,50],[-15,30]], lv:46, lab:[-12,40,24,13], cap:'<rect class="cap" x="-5.5" y="-5" width="11" height="7" rx="1.5"/>'},
  wine:     {H:98, o:'M-4 0 L4 0 L4 30 C4 38 13 38 13 48 L13 96 Q13 98 11 98 L-11 98 Q-13 98 -13 96 L-13 48 C-13 38 -4 38 -4 30 Z', hull:[[-4,0],[4,0],[13,48],[13,98],[-13,98],[-13,48]], lv:44, lab:[-13,62,26,24], cap:'<rect class="cap" x="-5" y="-2" width="10" height="16" rx="1"/>'},
  sparkling:{H:98, o:'M-5 0 L5 0 L5 26 C5 36 15 38 15 50 L15 96 Q15 98 13 98 L-13 98 Q-15 98 -15 96 L-15 50 C-15 38 -5 36 -5 26 Z', hull:[[-5,0],[5,0],[15,50],[15,98],[-15,98],[-15,50]], lv:46, lab:[-15,62,30,22], cap:'<path class="foil" d="M-6 -4 L6 -4 L6 22 L-6 22 Z"/>'},
  soda:     {H:72, o:'M-4 0 L4 0 L4 10 C4 18 11 20 11 30 L11 68 Q11 72 7 72 L-7 72 Q-11 72 -11 68 L-11 30 C-11 20 -4 18 -4 10 Z', hull:[[-4,0],[4,0],[11,30],[11,72],[-11,72],[-11,30]], lv:24, lab:[-11,40,22,14], cap:'<rect class="cap" x="-5.5" y="-4" width="11" height="5" rx="1"/>'},
  stubby:   {H:62, o:'M-5 0 L5 0 L5 8 C5 14 13 15 13 22 L13 58 Q13 62 9 62 L-9 62 Q-13 62 -13 58 L-13 22 C-13 15 -5 14 -5 8 Z', hull:[[-5,0],[5,0],[13,22],[13,62],[-13,62],[-13,22]], lv:18, lab:[-13,30,26,16], cap:'<rect class="cap" x="-6" y="-4" width="12" height="5" rx="1"/>'},
  jug:      {H:82, o:'M-6 0 L7 0 L7 8 C16 14 19 22 19 32 L19 74 Q19 82 11 82 L-11 82 Q-19 82 -19 74 L-19 32 C-19 22 -14 14 -8 8 Z', hull:[[-6,0],[7,0],[19,32],[19,82],[-19,82],[-19,32]], lv:28, extra:'<path class="handle" d="M-19 30 C-32 30 -32 62 -19 62"/>'},
  carafe:   {H:80, o:'M-6 0 L6 0 L7 8 C7 14 18 32 18 52 L18 76 Q18 80 14 80 L-14 80 Q-18 80 -18 76 L-18 52 C-18 32 -7 14 -7 8 Z', hull:[[-6,0],[6,0],[18,52],[18,80],[-18,80],[-18,52]], lv:32},
  syrup:    {H:64, o:'M-12 21 L12 21 L12 58 Q12 64 6 64 L-6 64 Q-12 64 -12 58 Z', hull:[[-2.5,0],[2.5,0],[12,21],[12,64],[-12,64],[-12,21]], lv:30, lab:[-12,38,24,13], cap:'<rect class="cap" x="-7" y="13" width="14" height="9" rx="1.5"/><path class="cap" d="M-2.5 0 L2.5 0 L5 13 L-5 13 Z"/>'},
  dropper:  {H:56, o:'M-3.5 0 L3.5 0 L3.5 10 C3.5 14 10 15 10 20 L10 52 Q10 56 6 56 L-6 56 Q-10 56 -10 52 L-10 20 C-10 15 -3.5 14 -3.5 10 Z', hull:[[-3.5,0],[3.5,0],[10,20],[10,56],[-10,56],[-10,20]], lv:26, lab:[-10,27,20,20], cap:'<path class="cap" d="M-4.5 -7 L4.5 -7 L4.5 2 L-4.5 2 Z M-1.5 -10 L1.5 -10 L1.5 -7 L-1.5 -7 Z"/>'}
};
function bottleSVG(id, clip){
  const x=ING[id], s=SH[x.sh], lb=s.lab;
  return `<clipPath id="${clip}"><path d="${s.o}"/></clipPath>${s.extra||''}<path class="bo" d="${s.o}"/>`+
    `<g clip-path="url(#${clip})"><g class="lw"><rect class="lq" x="-150" y="${s.lv}" width="300" height="280" fill="${x.c}"/><circle class="air" r="0"/></g></g>`+
    (lb?`<rect class="lb" x="${lb[0]}" y="${lb[1]}" width="${lb[2]}" height="${lb[3]}"/><line class="ll" x1="${lb[0]+5}" x2="${lb[0]+lb[2]-5}" y1="${lb[1]+lb[3]/2}" y2="${lb[1]+lb[3]/2}"/>`:'')+
    `<path class="bs" d="${s.o}"/>${s.cap||''}`;
}
const BASE = 98;      // where bottles stand in a shelf slot
function slotHTML(id, k){
  const x=ING[id], s=SH[x.sh], off=x.alc && !k.spirits.includes(id);
  return `<button class="bt${off?' off':''}${FL.has(id)?' out':''}" data-ing="${id}" aria-label="${TX.pourAria(nm(id), off?kArt(k):'')}"><span class="n" data-n="${id}"></span>`+
    `<svg class="bot" viewBox="-26 -10 52 110" aria-hidden="true"><g transform="translate(0 ${BASE-s.H})">${bottleSVG(id,'sc-'+id)}</g></svg><span class="bt-n">${tileName(id)}</span></button>`;
}

/* ---------- garnish, drawn in place on the rim ---------- */
const GX=wallX(G.top,1)-6, GY=G.top-6, LX=wallX(G.top,-1)+30;
function wheel(c, rind, seeds){
  let sp=''; for(let i=0;i<8;i++){ const a=i*Math.PI/4; sp+=`<line x1="${GX}" y1="${GY}" x2="${(GX+Math.cos(a)*17).toFixed(1)}" y2="${(GY+Math.sin(a)*17).toFixed(1)}" stroke="#0E0E0C" stroke-width="1.2"/>`; }
  if(seeds){ sp=''; for(let i=0;i<7;i++){ const a=i*Math.PI*2/7; sp+=`<ellipse cx="${(GX+Math.cos(a)*9).toFixed(1)}" cy="${(GY+Math.sin(a)*9).toFixed(1)}" rx="2.2" ry="1.3" transform="rotate(${(a*57.3).toFixed(0)} ${(GX+Math.cos(a)*9).toFixed(1)} ${(GY+Math.sin(a)*9).toFixed(1)})" fill="#F4F8EC" stroke="#0E0E0C" stroke-width=".7"/>`; } }
  return `<circle cx="${GX}" cy="${GY}" r="24" fill="${rind}" stroke="#0E0E0C" stroke-width="2.5"/><circle cx="${GX}" cy="${GY}" r="19" fill="${c}" stroke="#0E0E0C" stroke-width="1.2"/>${sp}`;
}
function garnishMarkup(id){
  const ink='#0E0E0C', t=G.top;
  if(id==='limon') return wheel('#CFE07A','#9DBB3E');
  if(id==='naranja') return wheel('#F59E2C','#E07B12');
  if(id==='pepino') return wheel('#CFE6B8','#3F7D3A',true);
  if(id==='menta') return `<path d="M${LX} ${t+14} C${LX-18} ${t-6} ${LX-6} ${t-30} ${LX+12} ${t-34} C${LX+14} ${t-12} ${LX+8} ${t+4} ${LX} ${t+14}Z" fill="#5E9E5A" stroke="${ink}" stroke-width="2"/><path d="M${LX+4} ${t+14} C${LX+24} ${t-2} ${LX+40} ${t-6} ${LX+52} ${t-22} C${LX+34} ${t-26} ${LX+16} ${t-14} ${LX+4} ${t+14}Z" fill="#7FB069" stroke="${ink}" stroke-width="2"/>`;
  if(id==='romero'){ let n=''; for(let i=0;i<9;i++){ const k=i/8, x=LX+4+k*20, y=t+14-k*58, s=i%2?1:-1; n+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)} q${s*9} -2 ${s*13} -9" fill="none" stroke="#4F7A43" stroke-width="3.2" stroke-linecap="round"/>`; }
    return `<path d="M${LX+2} ${t+18} C${LX+8} ${t-6} ${LX+18} ${t-30} ${LX+26} ${t-48}" fill="none" stroke="${ink}" stroke-width="2.2" stroke-linecap="round"/>${n}`; }
  if(id==='cereza') return `<path d="M${GX-4} ${GY+2} C${GX-2} ${GY-20} ${GX+10} ${GY-30} ${GX+22} ${GY-34}" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="round"/><circle cx="${GX-6}" cy="${GY+6}" r="13" fill="#B3143B" stroke="${ink}" stroke-width="2.5"/><circle cx="${GX-10}" cy="${GY+2}" r="3" fill="#FFFFFF" opacity=".6"/>`;
  if(id==='fresa'){ let sd=''; [[-6,-4],[5,-5],[0,3],[-8,5],[7,5],[-2,12],[4,-11]].forEach(([dx,dy])=>{ sd+=`<ellipse cx="${GX+dx}" cy="${GY+dy}" rx="1.3" ry="2" fill="#F7E3A1"/>`; });
    return `<path d="M${GX} ${GY+22} C${GX-24} ${GY+6} ${GX-22} ${GY-16} ${GX-8} ${GY-16} C${GX-4} ${GY-16} ${GX} ${GY-14} ${GX} ${GY-12} C${GX} ${GY-14} ${GX+4} ${GY-16} ${GX+8} ${GY-16} C${GX+22} ${GY-16} ${GX+24} ${GY+6} ${GX} ${GY+22}Z" fill="#E5484D" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/>${sd}<path d="M${GX-12} ${GY-15} L${GX-5} ${GY-23} L${GX} ${GY-16} L${GX+5} ${GY-23} L${GX+12} ${GY-15} Z" fill="#5E9E5A" stroke="${ink}" stroke-width="1.8" stroke-linejoin="round"/>`; }
  if(id==='pina') return `<path d="M${GX} ${GY-26} C${GX-6} ${GY-40} ${GX-14} ${GY-46} ${GX-22} ${GY-48} C${GX-12} ${GY-38} ${GX-5} ${GY-32} ${GX} ${GY-26}Z" fill="#5E9E5A" stroke="${ink}" stroke-width="2"/><path d="M${GX} ${GY-26} C${GX+4} ${GY-42} ${GX+12} ${GY-50} ${GX+18} ${GY-52} C${GX+12} ${GY-40} ${GX+6} ${GY-32} ${GX} ${GY-26}Z" fill="#7FB069" stroke="${ink}" stroke-width="2"/><path d="M${GX-24} ${GY+12} L${GX+22} ${GY+12} L${GX} ${GY-26} Z" fill="#F4D35E" stroke="${ink}" stroke-width="2.5" stroke-linejoin="round"/><path d="M${GX-24} ${GY+12} L${GX+22} ${GY+12} L${GX+20} ${GY+19} L${GX-22} ${GY+19} Z" fill="#B08A3A" stroke="${ink}" stroke-width="2" stroke-linejoin="round"/>`;
  return '';
}
function garnPivot(id){ return (id==='menta'||id==='romero') ? [LX+2, G.top+14] : id==='cereza' ? [GX-6, GY+18] : (id==='fresa'||id==='pina') ? [GX, GY+18] : [GX, GY]; }
function setGarn(id){ V.gar.id=id; $('#garn').innerHTML=garnishMarkup(id); }
function setRim(id){ V.rim.id=id; if(id!=='no') $('#grainBg').setAttribute('fill', RIMS[id].c); }

/* ---------- view helpers ---------- */
const shown = id => (V.disp[id]||0)*V.fillK;
const dispTotal = () => V.order.reduce((t,id) => t+shown(id), 0);
const surfaceY = () => G.floor - dispTotal()*UNIT;
const viewParts = () => V.order.map(id => [id, V.disp[id]||0]).filter(([,v]) => v>0.001);
function pt(x,y){ const p=svg.createSVGPoint(); p.x=x; p.y=y; return p; }
const glassPt = (x,y) => pt(x,y).matrixTransform(svg.getScreenCTM());
function syncInstant(){
  V.order=S.parts.map(r=>r[0]); V.disp=Object.fromEntries(S.parts.map(([id,v])=>[id,v]));
  Object.assign(V, {fillK:1, freeze:false, mix:S.mixed?1:0, labelsO:1, wave:0, foam:0, frost:0, impact:0, swirl:0, nudge:0});
  Object.assign(V.sk, {x:0,y:0,r:0,a:0}); Object.assign(V.tin, {y:-260,r:0}); V.cup.dy=0; shaking=false;
  V.ice.o=total()>0?1:0; V.ice.c.forEach(c=>c.k=0);
  setRim(S.rim); Object.assign(V.rim, {o:S.rim!=='no'?1:0, w:1});
  setGarn(S.gar); Object.assign(V.gar, {y:0, r:0, sy:1, o:(S.gar!=='no' && total()>0)?1:0});
  Object.assign(V.tap, {x:S.mode==='carta'?0:TAPX, y:S.mode==='carta'?0:TAPY, o:1, pull:0, wig:0}); V.burst=0; V.stk.o=0; stkVis=false;
  V.st.on=false; [drops,spray,grains,fx,fog,sparks].forEach(a=>a.length=0); kick();
}
/* Run a scene timeline; a new one finishes the previous, so the state never splits */
function scene(tl){
  if(sceneTl && sceneTl!==tl && sceneTl.isActive()) sceneTl.progress(1);
  sceneTl=tl; if(reduced()) tl.progress(1);
  return tl;
}
function finishScene(){ finishSurprise(); if(sceneTl && sceneTl.isActive()) sceneTl.progress(1); if(SK.on) endShakeLoop(true); }
const TL = vars => gsap.timeline({onUpdate:kick, ...vars});

/* ---------- particles ---------- */
function splash(x, y, c, n){ if(reduced()) return; for(let i=0;i<n;i++) drops.push({x:x+rnd(-4,4), y:y-1, vx:rnd(-70,70), vy:rnd(-150,-70), t:0, life:rnd(.28,.48), c, r:rnd(1.6,3)}); }
function puff(c, n){ if(reduced()) return; for(let i=0;i<n;i++){ const sd=i%2?1:-1; spray.push({x:G.cx+sd*rnd(70,100), y:132, vx:sd*rnd(40,160), vy:rnd(-260,-120), t:0, life:rnd(.4,.7), c, r:rnd(1.8,3.4)}); } }
function sprinkle(id){ if(reduced()||id==='no') return; for(let i=0;i<18;i++) grains.push({x:rnd(G.x0+4, G.x0+G.w-4), y:rnd(20,64), vy:rnd(0,40), delay:i*.018, c:RIMS[id].c}); }
function bubble(){ const y=G.floor-rnd(2,8); bubbles.push({x:rnd(wallX(y,-1)+10, wallX(y,1)-10), y, r:rnd(1.4,2.6), vy:rnd(-38,-22), ph:rnd(0,6)}); }
const WHEELS=[['#CFE07A','#9DBB3E'],['#F59E2C','#E07B12'],['#E5484D','#B3243A'],['#F4D35E','#C9A227']];
function confetti(x, y, n, up=1){
  if(!fiesta()) return;
  for(let i=0;i<n;i++){ const w=WHEELS[i%WHEELS.length]; fx.push({kind:'wheel', x:x+rnd(-20,20), y, vx:rnd(-300,300), vy:-rnd(380,720)*up, rot:rnd(0,360), vr:rnd(-720,720), t:0, life:rnd(1.4,2.2), c:w[0], c2:w[1], sz:rnd(7,11)}); }
  kick();
}
function chips(x, y, c){ fx.push({kind:Math.random()<.5?'ice':'drop', x, y, vx:rnd(-220,220), vy:-rnd(160,420), rot:rnd(0,90), vr:rnd(-500,500), t:0, life:rnd(.6,1), c, sz:rnd(3,6)}); }

/* =====================================================================
   Bottles that fly: each lifts off its shelf slot, floats over the glass,
   tips and pours, then goes home. The liquid inside stays level.
   ===================================================================== */
const FL = new Map();
const FS = {on:false, id:null, ft:0, fb:0};
const PARK=[156,62], POUR=[192,70];
const WALL_LINE=hex2lin('#F4F4F2'), INK_LIN=hex2lin('#0E0E0C'), CAP_LIN=hex2lin('#BCBCBB');
const slotEl = id => document.querySelector(`.bt[data-ing="${id}"]`);
function flyer(id){
  let f=FL.get(id); if(f) return f;
  f={id, k:0, p:0, r:0, hop:0, sl:0, slv:0, lastR:0, glug:0, tl:null, back:null, sx:0, sy:0, sr:0, ss:1};
  f.g=document.createElementNS(NS,'g'); f.g.setAttribute('class','bot');
  f.g.innerHTML=bottleSVG(id,'fc-'+id);
  f.lw=f.g.querySelector('.lw'); f.lq=f.g.querySelector('.lq'); f.air=f.g.querySelector('.air');
  f.bo=f.g.querySelector('.bo'); f.ink=[...f.g.querySelectorAll('.bs,.handle')]; f.caps=[...f.g.querySelectorAll('.cap')];
  $('#flyB').appendChild(f.g); FL.set(id,f);
  const sl=slotEl(id); if(sl) sl.classList.add('out');
  return f;
}
function dropFlyer(f, settle){
  if(f.tl) f.tl.kill(); if(f.back) f.back.kill();
  f.g.remove(); FL.delete(f.id);
  const sl=slotEl(f.id);
  if(sl){ sl.classList.remove('out'); if(settle && !reduced()){ sl.classList.remove('land'); void sl.offsetWidth; sl.classList.add('land'); } }
}
function clearFlyers(){ [...FL.values()].forEach(f=>dropFlyer(f,false)); FS.on=false; }
function slotAnchor(f){
  const sl=slotEl(f.id), sh=SH[ING[f.id].sh];
  if(!sl || S.mode!=='crear'){ const g=glassAnchor(0); return {x:g.x-300, y:g.y+60, s:g.s*.7, vis:false}; }
  const el=sl.querySelector('svg'), m=el.getScreenCTM(), p=pt(0, BASE-sh.H).matrixTransform(m);
  const box=$('#shelf').getBoundingClientRect(), top=Math.max(0,box.top), bot=Math.min(innerHeight,box.bottom);
  const vis=p.y>top-8 && p.y<bot+8;
  return {x:p.x, y:Math.max(top-40, Math.min(bot+40, p.y)), s:m.a, vis};
}
function glassAnchor(p){ const m=svg.getScreenCTM(); const q=pt(PARK[0]+(POUR[0]-PARK[0])*p, PARK[1]+(POUR[1]-PARK[1])*p).matrixTransform(m); return {x:q.x, y:q.y, s:m.a*1.12}; }
function flyIn(f){
  if(f.tl) f.tl.kill(); if(f.back){ f.back.kill(); f.back=null; }
  gsap.killTweensOf(FS); FS.on=false;
  const tl=gsap.timeline({onUpdate:kick}), flip=!reduced() && f.k<.02;   // every bottle flips on its way to the glass
  if(f.k<.98){
    const at=flip?.17:0;
    if(flip) tl.to(f,{hop:-18, duration:.1, ease:'power2.out'}).to(f,{hop:0, duration:.12, ease:'power2.in'});
    tl.to(f,{k:1, duration:.46, ease:'power2.inOut'}, at)
      .to(f,{r:(flip?360:0)+68, duration:.46, ease:'power1.inOut'}, at)
      .add(()=>{ if(f.r>=300){ f.r-=360; f.lastR-=360; } });
  }
  tl.to(f,{p:1, r:118, duration:.17, ease:'back.out(1.7)'})
    .add(()=>{ Object.assign(FS,{on:true, id:f.id, ft:0, fb:0}); }, '-=.06')
    .to(FS,{fb:1, duration:.1, ease:'power1.in'})
    .add(()=>{ if(P && P.id===f.id) P.flowing=true; });
  if(P && P.id===f.id && P.fast) tl.timeScale(1.8);
  f.tl=tl; if(reduced()) tl.progress(1);
}
function sendBack(f){
  if(f.back){ f.back.kill(); f.back=null; } if(f.tl) f.tl.kill();
  const tl=gsap.timeline({onUpdate:kick, onComplete:()=>dropFlyer(f,true)});
  tl.to(f,{p:0, duration:.16, ease:'power1.out'},0)
    .to(f,{r:fiesta()?-360:0, duration:.52, ease:'power2.inOut'},0)
    .to(f,{k:0, duration:.52, ease:'power2.inOut'},0);
  f.tl=tl; if(reduced()) tl.progress(1);
}

/* ---------- per-frame step and draw ---------- */
let lastLive=0, P=null, waveTw=null;
function settle(a){ if(waveTw) waveTw.kill(); V.wave=Math.max(V.wave,a); waveTw=gsap.to(V,{wave:0, duration:1.1, ease:'power2.out', onUpdate:kick}); if(reduced()) waveTw.progress(1); }
function step(dt, now){
  stepWhimsy(dt);
  // Pouring: the model fills at RATE parts a second once the stream lands
  if(P && P.flowing){
    let amt=RATE*(P.fast||1)*dt; if(P.quota) amt=Math.min(amt, P.quota-P.poured);
    const got = amt>0 ? pour(P.id, amt) : 0; P.poured+=got;
    dropT-=dt; if(dropT<=0){ dropT=.06; splash(G.cx+2, surfaceY(), ING[P.id].c, 2); }
    if(ING[P.id].fizz && !reduced()){ bubbleT-=dt; if(bubbleT<=0){ bubbleT=.07; bubble(); } }
    const f=FL.get(P.id); if(f){ const g0=Math.floor(f.glug); f.glug+=dt*5.2; if(Math.floor(f.glug)!==g0) haptic(6); }
    if(got<amt-1e-6 || (P.quota && P.poured>=P.quota-1e-6) || (!P.holding && !P.quota)) endPour();
    if(now-lastLive>90){ lastLive=now; renderLive(true); }
    kick();
  }
  // The shown level follows the model smoothly (pours, + and −, undo)
  if(!V.freeze){
    const ids=S.parts.map(r=>r[0]);
    const ord=V.order.filter(id => ids.includes(id) || (V.disp[id]||0)>0.004); ids.forEach(id => { if(!ord.includes(id)) ord.push(id); }); V.order=ord;
    const k=reduced()?1:1-Math.exp(-dt*16);
    V.order.forEach(id => { const tgt=(S.parts.find(r=>r[0]===id)||[0,0])[1], cur=V.disp[id]||0;
      if(Math.abs(tgt-cur)>1e-4){ V.disp[id]=cur+(tgt-cur)*k; kick(); } else V.disp[id]=tgt; });
    V.order=V.order.filter(id => (V.disp[id]||0)>0.004 || ids.includes(id));
  }
  if(V.wave>0.01 || (P && P.flowing)){ V.phase+=dt*7; kick(); }
  if(V.sk.a>.01){ V.sk.ph+=dt*Math.PI*2*(fiesta()?8.5:7); kick(); }
  if(V.swirl>.01){ V.swA+=dt*400*(.35+V.swirl); kick(); }
  // Bottles in flight: the liquid sloshes when they turn
  FL.forEach(f => { const w=(f.r-f.lastR)/Math.max(dt,1e-3); f.lastR=f.r; if(reduced()){ f.sl=0; return; }
    const tgt=Math.max(-24,Math.min(24,-w*.05)); f.slv+=((tgt-f.sl)*110-f.slv*8)*dt; f.sl+=f.slv*dt; if(Math.abs(f.slv)>.05||Math.abs(f.sl)>.05) kick(); });
  // Particles in the glass
  for(let i=drops.length-1;i>=0;i--){ const d=drops[i]; d.vy+=650*dt; d.x+=d.vx*dt; d.y+=d.vy*dt; d.t+=dt; if(d.t>d.life || (d.vy>0 && d.y>surfaceY()+2)) drops.splice(i,1); }
  for(let i=spray.length-1;i>=0;i--){ const d=spray[i]; d.vy+=900*dt; d.x+=d.vx*dt; d.y+=d.vy*dt; d.t+=dt; if(d.t>d.life) spray.splice(i,1); }
  for(let i=grains.length-1;i>=0;i--){ const g=grains[i]; if(g.delay>0){ g.delay-=dt; continue; } g.vy+=700*dt; g.y+=g.vy*dt; if(g.y>=G.top+6) grains.splice(i,1); }
  const s=surfaceY();
  for(let i=bubbles.length-1;i>=0;i--){ const b=bubbles[i]; b.y+=b.vy*dt; b.ph+=dt*6; if(b.y<s+4) bubbles.splice(i,1); }
  const fizzy=S.parts.some(([id])=>ING[id].fizz);
  if(!reduced() && fizzy && dispTotal()>.3 && V.fillK>.9){ bubbleT-=dt; if(bubbleT<=0){ bubbleT=rnd(.3,.6); if(bubbles.length<8) bubble(); } }
  // Fiesta: drinks that smoke and sparkle when their name asks for it
  const wet=dispTotal()>.5 && V.fillK>.9 && V.tin.y<-200;
  const smoky=fiesta() && wet && (S.mode==='carta' ? S.preset==='spooky' : /spooky|bruja|halloween|miedo|witch|scary|ghost/i.test(S.name));
  const sparkly=fiesta() && wet && S.mode==='crear' && /cumple|birthday|bday/i.test(S.name);
  if(smoky){ ambT-=dt; if(ambT<=0){ ambT=.11; const sd=Math.random()<.5?-1:1; fog.push({x:G.cx+sd*rnd(10,70), y:G.top+rnd(-4,4), vx:sd*rnd(12,30), vy:rnd(-6,2), rx:rnd(10,16), ry:rnd(5,8), t:0, life:rnd(1.8,2.6)}); } }
  for(let i=fog.length-1;i>=0;i--){ const w=fog[i]; w.t+=dt; w.x+=w.vx*dt; if(Math.abs(w.x-G.cx)>G.w/2-6) w.vy+=36*dt; w.y+=w.vy*dt; w.rx*=1+dt*.35; if(w.t>w.life) fog.splice(i,1); }
  if(sparkly){ for(let i=0;i<3;i++){ const a=rnd(0,Math.PI*2), v=rnd(70,170); sparks.push({x:LX-8, y:G.top-50, vx:Math.cos(a)*v, vy:Math.sin(a)*v-40, t:0, life:rnd(.22,.42)}); } }
  for(let i=sparks.length-1;i>=0;i--){ const p=sparks[i]; p.t+=dt; p.vy+=260*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; if(p.t>p.life) sparks.splice(i,1); }
  // Fiesta: ice and drops fly out of the shaker
  if(fiesta() && shaking){ emitT-=dt; if(emitT<=0){ emitT=.05; const m=$('#shaker').getScreenCTM(); const sd=Math.random()<.5?0:1; const q=pt(sd?296:104, 134).matrixTransform(m); chips(q.x, q.y, mixColor(viewParts())); } }
  for(let i=fx.length-1;i>=0;i--){ const p=fx[i]; p.t+=dt; p.vy+=1500*dt; p.vx*=1-dt*.5; p.x+=p.vx*dt; p.y+=p.vy*dt; p.rot+=p.vr*dt; if(p.t>p.life || p.y>innerHeight+60) fx.splice(i,1); }
  if(drops.length||spray.length||grains.length||bubbles.length||fx.length||fog.length||sparks.length||smoky||sparkly||FL.size) kick();
}

function waveD(L, R, y, A){ let d=''; for(let x=L; x<=R+.1; x+=10){ const yy=y+A*(Math.sin(x*.07+V.phase)+.5*Math.sin(x*.15-V.phase*1.4)); d+=` L${x} ${yy.toFixed(1)}`; } return d; }
function curvePts(P0, C, P1, a, b){ let d=''; for(let i=0;i<=10;i++){ const t=a+(b-a)*i/10, u=1-t; const x=u*u*P0[0]+2*u*t*C[0]+t*t*P1[0], y=u*u*P0[1]+2*u*t*C[1]+t*t*P1[1]; d+=(i?' L':'M')+x.toFixed(1)+' '+y.toFixed(1); } return d; }
function setStream(main, outline, d, c, w){
  main.setAttribute('d', d); main.setAttribute('stroke', c); main.setAttribute('stroke-width', w.toFixed(2)); main.setAttribute('opacity','1');
  outline.setAttribute('d', d); outline.setAttribute('stroke-width', (w+2.6).toFixed(2)); outline.setAttribute('opacity','1');
}
function draw(now){
  const surf=surfaceY(), vp=viewParts(), mixL=mixLin(vp), tot=dispTotal();
  // Liquid layers, bottom up; the top one carries the wave
  const A=V.wave+(P&&P.flowing?1.3:0)+(shaking?2:0);
  const ids=V.order.filter(id=>shown(id)>0.002), L=G.x0-12, R=G.x0+G.w+12;
  let y=G.floor+8, h='', labs=[];
  ids.forEach((id,i) => {
    const hh=shown(id)*UNIT + (i===0?8:0), y0=y; y-=hh;
    const col=lin2hex(linLerp(LIN[id], mixL, V.mix));
    const amp=(i===ids.length-1) ? A : (shaking ? A*.8 : 0);
    const top=amp>0.02 ? waveD(L,R,y,amp) : ` L${L} ${y.toFixed(1)} L${R} ${y.toFixed(1)}`;
    h+=`<path d="M${L} ${(y0+.6).toFixed(1)}${top} L${R} ${(y0+.6).toFixed(1)}Z" fill="${col}"/>`;
    labs.push({id, v:V.disp[id], cy:(y0+y)/2 - (i===0?4:0)});
  });
  $('#layers').innerHTML=h;
  // The swirl when the tin comes off: each ingredient's color spins into the blend
  let sw='';
  if(V.swirl>.01 && tot>.3){
    const cy=(surf+G.floor)/2, hgt=G.floor-surf, comps=vp.slice(-4), n=comps.length;
    comps.forEach(([id],i) => { const a0=(V.swA+i*360/n)*Math.PI/180, sweep=2.2, R0=(26+(i%2)*24)*(1+(1-V.swirl)*.6), ry=Math.min(hgt*.42, R0*.5);
      const x1=G.cx+Math.cos(a0)*R0, y1=cy+Math.sin(a0)*ry, x2=G.cx+Math.cos(a0+sweep)*R0, y2=cy+Math.sin(a0+sweep)*ry;
      sw+=`<path d="M${x1.toFixed(1)} ${y1.toFixed(1)} A${R0.toFixed(1)} ${ry.toFixed(1)} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${lin2hex(linLerp(LIN[id], mixL, 1-V.swirl))}" stroke-width="${(16*V.swirl+2).toFixed(1)}" stroke-linecap="round" opacity="${(V.swirl*.9).toFixed(2)}"/>`; });
  }
  $('#swirl').innerHTML=sw;
  // Ice: it rides the surface, rests on the bottom when the glass is empty, rattles in the shake
  let ih='';
  if(V.ice.o>.01){ const wetI=tot>.4;
    ICE.forEach((c,i) => { let yy=(wetI? surf-c.sz*.22 : G.floor-c.sz*.5-2)+V.ice.c[i].k+(wetI? Math.sin(V.phase*.55+i*2.1)*1.3:0), xx=G.cx+c.dx, rot=c.rot+(wetI?Math.sin(V.phase*.4+i)*3:0);
      if(shaking){ xx+=rnd(-4,4); yy+=rnd(-6,6); rot+=rnd(-16,16); }
      const hs=c.sz/2;
      ih+=`<g transform="translate(${xx.toFixed(1)} ${yy.toFixed(1)}) rotate(${rot.toFixed(1)})" opacity="${V.ice.o.toFixed(2)}"><rect x="${-hs}" y="${-hs}" width="${c.sz}" height="${c.sz}" rx="5" fill="#FFFFFF" fill-opacity=".62" stroke="#0E0E0C" stroke-opacity=".3" stroke-width="1.3"/><path d="M${-hs+5} ${-hs+9} L${-hs+5} ${-hs+5} L${-hs+9} ${-hs+5}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/></g>`; });
  }
  $('#ice').innerHTML=ih;
  // Composition labels, kept apart so they never overlap
  const lo=V.labelsO*(1-V.mix); let lab='';
  if(lo>0.01 && labs.length){
    let last=1e9; const pos=labs.map(l => { const ly=Math.min(l.cy, last-34); last=ly; return {...l, ly}; });
    pos.forEach(l => { const wx=wallX(l.cy,1)+8, v=Math.max(.5,Math.round(l.v*2)/2);
      lab+=`<path d="M${wx.toFixed(1)} ${l.cy.toFixed(1)} L${(wx+18).toFixed(1)} ${l.cy.toFixed(1)} L${G.x0+G.w+34} ${l.ly.toFixed(1)} L${G.x0+G.w+44} ${l.ly.toFixed(1)}" fill="none" stroke="#0E0E0C" stroke-width="1"/>
      <text class="lbl" x="${G.x0+G.w+50}" y="${(l.ly-1).toFixed(1)}">${nm(l.id)}</text><text class="lbl2" x="${G.x0+G.w+50}" y="${(l.ly+15).toFixed(1)}">${partsWord(v)} · ${ml(v)} ml</text>`; });
  }
  const lg=$('#labels'); lg.innerHTML=lab; lg.setAttribute('opacity', lo.toFixed(3));
  const foam=$('#foam'), fh=8*Math.max(1,V.foam); foam.setAttribute('y',(surf-2-(fh-8)*.5).toFixed(1)); foam.setAttribute('height',fh.toFixed(1)); foam.setAttribute('rx',(fh/2).toFixed(1)); foam.setAttribute('opacity',(tot>.2?Math.min(1,V.foam)*.9:0).toFixed(3));
  $('#drops').innerHTML=drops.map(d=>`<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r.toFixed(1)}" fill="${d.c}" stroke="#0E0E0C" stroke-width=".6"/>`).join('');
  $('#spray').innerHTML=spray.map(d=>`<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${d.r.toFixed(1)}" fill="${d.c}" stroke="#0E0E0C" stroke-width=".6"/>`).join('');
  $('#bubbles').innerHTML=bubbles.map(b=>`<circle cx="${(b.x+Math.sin(b.ph)*1.5).toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="none" stroke="#FFFFFF" stroke-width="1.2" opacity=".85"/>`).join('');
  $('#grains').innerHTML=grains.filter(g=>g.delay<=0).map(g=>`<rect x="${(g.x-1.4).toFixed(1)}" y="${(g.y-1.4).toFixed(1)}" width="2.8" height="2.8" fill="${g.c}" stroke="#0E0E0C" stroke-width=".6"/>`).join('');
  // Fiesta extras on the glass: fog, the birthday sparkler
  let am=fog.map(w=>`<ellipse cx="${w.x.toFixed(1)}" cy="${w.y.toFixed(1)}" rx="${w.rx.toFixed(1)}" ry="${w.ry.toFixed(1)}" fill="#FFFFFF" stroke="#0E0E0C" stroke-opacity=".12" opacity="${(.85*Math.sin(Math.PI*w.t/w.life)).toFixed(2)}"/>`).join('');
  if(sparks.length || (fiesta() && S.mode==='crear' && /cumple|birthday|bday/i.test(S.name) && tot>.5)) am+=`<line x1="${LX+10}" y1="${G.top+46}" x2="${LX-8}" y2="${G.top-50}" stroke="#55554F" stroke-width="3" stroke-linecap="round"/><circle cx="${LX-8}" cy="${G.top-50}" r="4" fill="#F7C948"/>`+sparks.map(p=>`<line x1="${p.x.toFixed(1)}" y1="${p.y.toFixed(1)}" x2="${(p.x-p.vx*.03).toFixed(1)}" y2="${(p.y-p.vy*.03).toFixed(1)}" stroke="${p.t<p.life*.4?'#FFFFFF':'#F7C948'}" stroke-width="1.6" stroke-linecap="round"/>`).join('');
  $('#amb').innerHTML=am;
  // The tap's stream (classics)
  const st=$('#stream'), so=$('#streamO');
  if(V.st.on && V.st.fb>V.st.ft){ setStream(st, so, curvePts([G.cx,67],[G.cx,(67+surf)/2],[G.cx,surf],V.st.ft,V.st.fb), V.st.c, 5.5+Math.sin(now*.025)*.8); }
  else { st.setAttribute('opacity','0'); so.setAttribute('opacity','0'); }
  // Tap
  $('#tap').setAttribute('transform', `translate(${V.tap.x.toFixed(1)} ${V.tap.y.toFixed(1)})`); $('#tap').setAttribute('opacity', V.tap.o.toFixed(3));
  $('#handle').setAttribute('transform', `rotate(${(-30*V.tap.pull+V.tap.wig).toFixed(2)} 200 34)`);
  $('#tapLbl').setAttribute('opacity', Math.max(0,Math.min(1,V.tap.x/TAPX*1.6-.6)).toFixed(2));
  // The shaker: glass and tin move as one, smeared while they shake
  const sk=V.sk, rad=sk.r*Math.PI/180, ax=Math.sin(rad), ay=-Math.cos(rad), off=sk.a*Math.sin(sk.ph);
  const tx=sk.x+off*ax, ty=sk.y+off*ay+V.cup.dy;
  $('#shaker').setAttribute('transform', `translate(${tx.toFixed(2)} ${ty.toFixed(2)}) rotate(${sk.r.toFixed(2)} ${PIV[0]} ${PIV[1]})`);
  const vel=Math.cos(sk.ph);
  ['#gh1','#gh2'].forEach((sel,i) => { const e=$(sel); if(sk.a<.6){ e.setAttribute('display','none'); return; }
    const d=-(i+1)*sk.a*.6*vel; e.setAttribute('display','inline'); e.setAttribute('transform', `translate(${(d*ax).toFixed(1)} ${(d*ay).toFixed(1)})`); e.setAttribute('opacity', i?'.08':'.17'); });
  const tin=$('#tin'); tin.setAttribute('transform', `translate(0 ${V.tin.y.toFixed(1)}) rotate(${V.tin.r.toFixed(1)} 200 136)`); tin.setAttribute('opacity', V.tin.y>-250?'1':'0');
  const fy=(136-132*V.frost).toFixed(1); $('#frost').setAttribute('y',fy); $('#frostD').setAttribute('y',fy);
  $('#frost').setAttribute('opacity',(.42*Math.min(1,V.frost*1.6)).toFixed(2)); $('#frostD').setAttribute('opacity',(.9*V.frost).toFixed(2));
  let im='';
  if(V.impact>.01){ const Lr=4+12*V.impact; [-1,1].forEach(sd => [[1,-.7],[1,0],[1,.7]].forEach(([dx,dy]) => { const n=Math.hypot(dx,dy), ux=sd*dx/n, uy=dy/n, x0=200+sd*106, y0=132;
    im+=`<line x1="${(x0+ux*6).toFixed(1)}" y1="${(y0+uy*6).toFixed(1)}" x2="${(x0+ux*(6+Lr)).toFixed(1)}" y2="${(y0+uy*(6+Lr)).toFixed(1)}" stroke="#0E0E0C" stroke-width="2.2" stroke-linecap="round" opacity="${V.impact.toFixed(2)}"/>`; })); }
  $('#impact').innerHTML=im;
  const gw=svg.parentNode; if(V.nudge>.01) gw.style.transform=`translate(${(rnd(-1,1)*V.nudge*5).toFixed(1)}px,${(rnd(-1,1)*V.nudge*4).toFixed(1)}px)`; else if(gw.style.transform) gw.style.transform='';
  // Rim and garnish
  $('#rim').setAttribute('opacity', (V.rim.id==='no'?0:V.rim.o).toFixed(3)); $('#rimClipR').setAttribute('width', ((G.w+24)*V.rim.w).toFixed(1));
  const [px,py]=garnPivot(V.gar.id), sprig=V.gar.id==='menta'||V.gar.id==='romero', gc=sprig?[px,py-14]:[GX,GY];
  const gg=$('#garn'); gg.setAttribute('opacity', V.gar.o.toFixed(3));
  gg.setAttribute('transform', `translate(0 ${V.gar.y.toFixed(1)}) rotate(${V.gar.r.toFixed(1)} ${gc[0]} ${gc[1]}) translate(${px} ${py}) scale(1 ${V.gar.sy.toFixed(3)}) translate(${-px} ${-py})`);
  const em=(tot<.01 && !FS.on && S.mode==='crear' && !V.freeze && !SR) ? (S.kind?TX.emptyKind:TX.emptyNone) : '';
  if(em!==emptyShown){ emptyShown=em; $('#emptyMsg').innerHTML=em ? em.split('|').map((t,i)=>`<tspan x="${G.cx}" dy="${i?'1.3em':0}">${t}</tspan>`).join('') : ''; }
  drawWhimsy(tot, mixL);
  drawFly(now);
}
/* The page-wide overlay: bottles in flight, their stream, confetti */
function drawFly(now){
  FL.forEach(f => {
    const A=slotAnchor(f), B=glassAnchor(f.p), k=f.k, u=1-k;
    const cx=(A.x+B.x)/2, cy=Math.min(A.y,B.y)-120;
    const x=u*u*A.x+2*u*k*cx+k*k*B.x, y=u*u*A.y+2*u*k*cy+k*k*B.y+f.hop, s=A.s+(B.s-A.s)*k;
    const pouring=P && P.id===f.id && P.flowing, r=f.r+(pouring?Math.sin(f.glug*Math.PI*2)*1.6:0);
    Object.assign(f,{sx:x, sy:y, sr:r, ss:s});
    f.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(2)}) scale(${s.toFixed(3)})`);
    f.g.setAttribute('opacity', (A.vis?1:Math.min(1,k*5)).toFixed(2));
    // backlit on the wall, inked once it leaves it, so the bottle matches the glass
    const w=Math.min(1,k*3.5), ink=lin2hex(linLerp(WALL_LINE, INK_LIN, w));
    f.ink.forEach(e => { e.style.stroke=ink; e.style.strokeWidth=(1.5+.5*w).toFixed(2); });
    f.bo.style.fillOpacity=(.2+.42*w).toFixed(2); f.caps.forEach(e => { e.style.fill=lin2hex(linLerp(CAP_LIN, INK_LIN, w)); });
    const sh=SH[ING[f.id].sh], rr=r*Math.PI/180, sn=Math.sin(rr), cs=Math.cos(rr);
    let low=-1e9; sh.hull.forEach(([hx,hy]) => { low=Math.max(low, hx*sn+hy*cs); });
    const surf=low-(sh.H-sh.lv), bx=-(sh.H*.6)*sn, by=(sh.H*.6)*cs;
    f.lw.setAttribute('transform', `rotate(${(-r).toFixed(2)}) rotate(${f.sl.toFixed(2)} ${bx.toFixed(1)} ${surf.toFixed(1)})`);
    f.lq.setAttribute('y', surf.toFixed(1));
    if(pouring){ const ph=f.glug%1; f.air.setAttribute('cx',(bx*ph).toFixed(1)); f.air.setAttribute('cy',(by*ph-2).toFixed(1)); f.air.setAttribute('r',(3*(1-ph*.5)).toFixed(1)); }
    else f.air.setAttribute('r','0');
  });
  const fs=$('#flyS'), fo=$('#flySO'), f=FS.on && FL.get(FS.id);
  if(f && FS.fb>FS.ft){
    const rr=f.sr*Math.PI/180, dir=[Math.sin(rr), -Math.cos(rr)], E=glassPt(G.cx+2, surfaceY());
    const C=[f.sx+dir[0]*26*f.ss, f.sy+dir[1]*26*f.ss], gl=Math.max(0,Math.sin(f.glug*Math.PI*2));
    setStream(fs, fo, curvePts([f.sx,f.sy], C, [E.x,E.y], FS.ft, FS.fb), ING[f.id].c, 5*f.ss/1.12*(1+.38*gl));
  } else { fs.setAttribute('opacity','0'); fo.setAttribute('opacity','0'); }
  $('#flyFx').innerHTML=fx.map(p => {
    const o=Math.min(1,(p.life-p.t)*3).toFixed(2), tr=`translate(${p.x.toFixed(1)} ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(0)})`;
    if(p.kind==='wheel'){ const r=p.sz; return `<g transform="${tr}" opacity="${o}"><circle r="${r}" fill="${p.c2}" stroke="#0E0E0C" stroke-width="1.5"/><circle r="${(r*.76).toFixed(1)}" fill="${p.c}" stroke="#0E0E0C" stroke-width=".8"/><path d="M${-r*.7} 0 L${r*.7} 0 M0 ${-r*.7} L0 ${r*.7}" stroke="#0E0E0C" stroke-width=".8"/></g>`; }
    if(p.kind==='ice') return `<rect transform="${tr}" x="${-p.sz}" y="${-p.sz}" width="${p.sz*2}" height="${p.sz*2}" rx="2" fill="#FFFFFF" stroke="#0E0E0C" stroke-opacity=".5" opacity="${o}"/>`;
    if(p.kind==='spark') return `<line transform="${tr}" x1="0" y1="0" x2="${p.sz}" y2="0" stroke="#0E0E0C" stroke-width="2.4" stroke-linecap="round" opacity="${o}"/>`;
    return `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${p.sz.toFixed(1)}" fill="${p.c}" stroke="#0E0E0C" stroke-width=".7" opacity="${o}"/>`;
  }).join('');
}

/* ---------- timelines ---------- */
function garnLift(){ return TL().to(V.gar,{y:-28, o:0, duration:.15, ease:'power2.in'}); }
function garnDrop(id){
  const tl=TL(); if(id==='no') return tl;
  const wheelG=['limon','naranja','pepino'].includes(id), sprig=id==='menta'||id==='romero';
  tl.set(V.gar,{y:-150, o:1, sy:1, r: wheelG?-150: sprig?-18:0});
  if(wheelG) tl.to(V.gar,{y:0, duration:.55, ease:'bounce.out'},0).to(V.gar,{r:0, duration:.5, ease:'power2.out'},0).to(V.gar,{sy:.86, duration:.06},.2).to(V.gar,{sy:1, duration:.22, ease:'back.out(3)'},.26);
  else if(sprig) tl.to(V.gar,{y:0, duration:.62, ease:'power1.out'},0).to(V.gar,{keyframes:{r:[-18,14,-9,5,0]}, duration:.62, ease:'none'},0);
  else tl.to(V.gar,{y:0, duration:.48, ease:'bounce.out'},0).to(V.gar,{sy:.82, duration:.06},.17).to(V.gar,{sy:1, duration:.2, ease:'back.out(3)'},.23);
  return tl;
}
function rimIn(id){
  const tl=TL(); if(id==='no') return tl;
  tl.add(()=>{ setRim(id); sprinkle(id); }).set(V.rim,{o:1, w:0}).to(V.rim,{w:1, duration:.5, ease:'power1.inOut'},.12);
  return tl;
}
function iceDropTl(){
  const tl=TL(); tl.set(V.ice,{o:1}).fromTo(V.ice.c,{k:i=>-170-i*24},{k:0, duration:.5, ease:'bounce.out', stagger:.07});
  return tl;
}
function iceIn(){ const tl=iceDropTl(); if(reduced()) tl.progress(1); return tl; }
function changeRim(id){
  const tl=TL();
  if(V.rim.id!=='no' && V.rim.o>0) tl.to(V.rim,{o:0, duration:.14});
  if(id==='no') tl.add(()=>setRim('no')); else tl.add(rimIn(id));
  scene(tl);
}
function changeGarnish(id){
  const tl=TL(), wet=total()>0;
  if(V.gar.id!=='no' && V.gar.o>0) tl.add(garnLift());
  tl.add(()=>setGarn(id));
  if(wet) tl.add(garnDrop(id)); else tl.set(V.gar,{o:0});
  scene(tl);
}
/* Empty the glass (the model already changed), then show the new state */
function drainTl(){
  const tl=TL(); V.freeze=true;
  const had=dispTotal()>.01;
  if(V.gar.o>0) tl.add(garnLift(),0);
  tl.to(V,{labelsO:0, duration:.15},0);
  if(had) tl.to(V,{fillK:0, duration:.34, ease:'power2.in'},.05);
  if(V.ice.o>0 && !total()) tl.to(V.ice,{o:0, duration:.22},.12);
  if(V.rim.o>0 && (S.rim!==V.rim.id || S.rim==='no')) tl.to(V.rim,{o:0, duration:.14},0);
  tl.add(()=>{ V.order=S.parts.map(r=>r[0]); V.disp=Object.fromEntries(S.parts.map(([id,v])=>[id,v])); V.fillK=1; V.mix=0; V.labelsO=1; V.freeze=false; setGarn(S.gar); V.gar.o=0; });
  if(S.rim!=='no' && !(V.rim.o>0 && V.rim.id===S.rim)) tl.add(rimIn(S.rim));
  return tl;
}
const drainTo = () => scene(drainTl());
/* Switch drinks: drain the one shown, then fill the other */
function swapTl(){
  const tl=TL(); V.freeze=true; const had=dispTotal()>.01;
  if(V.gar.o>0) tl.add(garnLift(),0);
  tl.to(V,{labelsO:0, duration:.15},0);
  if(had) tl.to(V,{fillK:0, duration:.32, ease:'power2.in'},.05);
  const keepRim=V.rim.o>0 && V.rim.id===S.rim && S.rim!=='no';
  if(V.rim.o>0 && !keepRim) tl.to(V.rim,{o:0, duration:.14},0);
  if(V.ice.o>0) tl.to(V.ice,{o:0, duration:.2},.18);
  tl.add(()=>{ V.order=S.parts.map(r=>r[0]); V.disp=Object.fromEntries(S.parts.map(([id,v])=>[id,v])); V.fillK=0; V.mix=S.mixed?1:0; V.labelsO=0; setGarn(S.gar); V.gar.o=0; });
  const t=tl.duration();
  if(S.rim!=='no' && !keepRim) tl.add(rimIn(S.rim), t);
  if(total()>0){
    tl.add(iceDropTl(), t).to(V,{fillK:1, duration:.5, ease:'power2.out'}, t+.25).add(()=>{ V.freeze=false; }).to(V,{labelsO:S.mixed?0:1, duration:.3});
    if(S.gar!=='no') tl.add(garnDrop(S.gar), t+.6);
  } else tl.add(()=>{ V.fillK=1; V.freeze=false; V.labelsO=1; });
  return tl;
}
/* Bring the glass in line with the model after an undo or a new type */
function morphTl(){
  const tl=TL(), wet=total()>0;
  if(V.rim.id!==S.rim || (S.rim!=='no' && V.rim.o<.5)){ if(V.rim.o>0) tl.to(V.rim,{o:0, duration:.14},0); if(S.rim!=='no') tl.add(rimIn(S.rim),.14); }
  if(V.gar.o>0 && (!wet || V.gar.id!==S.gar)) tl.add(garnLift(),0);
  if(wet && S.gar!=='no' && (V.gar.o<.5 || V.gar.id!==S.gar)) tl.add(()=>setGarn(S.gar),.16).add(garnDrop(S.gar),.18);
  if(wet && V.ice.o<.5) tl.add(iceDropTl(),0);
  if(!wet && V.ice.o>0) tl.to(V.ice,{o:0, duration:.25},0);
  tl.to(V,{mix:S.mixed?1:0, duration:.35},0).to(V,{labelsO:S.mixed?0:1, duration:.25},0);
  return tl;
}
const tapTo = show => TL().to(V.tap,{x:show?0:TAPX, y:show?0:TAPY, o:1, duration:.42, ease:'power3.inOut'});   // to the glass for a classic, aside as the lever
/* A classic from the menu: ice, rim, poured from Elixir's tap, garnished, then shown layer by layer */
function buildPreset(){
  const tl=TL(); V.freeze=true; phase='llave'; renderReadouts();
  const had=dispTotal()>.01;
  if(V.rim.o>0) tl.to(V.rim,{o:0, duration:.14},0);
  if(V.gar.o>0) tl.add(garnLift(),0);
  if(had) tl.to(V,{labelsO:0, duration:.14},0).to(V,{fillK:0, duration:.32, ease:'power2.in'},.05);
  if(V.ice.o>0) tl.to(V.ice,{o:0, duration:.2},.1);
  if(V.tap.x>1 || V.tap.o<1) tl.add(tapTo(true), had?.1:0);
  tl.add(()=>{ V.order=S.parts.map(r=>r[0]); V.disp=Object.fromEntries(S.parts.map(([id,v])=>[id,v])); V.fillK=0; V.mix=1; V.labelsO=0; V.st.on=false; setGarn(S.gar); V.gar.o=0; });
  const t0=tl.duration();
  tl.add(iceDropTl(), t0);
  if(S.rim!=='no') tl.add(rimIn(S.rim), t0+.1);
  tl.to(V.tap,{pull:1, duration:.16, ease:'power2.out'}, t0+.42)
    .add(()=>{ Object.assign(V.st,{on:true, c:mixColor(S.parts), ft:0, fb:0}); })
    .to(V.st,{fb:1, duration:.12, ease:'power1.in'})
    .to(V,{fillK:1, duration:.72, ease:'power1.inOut'})
    .to(V,{wave:1.8, duration:.2},'<')
    .to(V.st,{ft:1, duration:.14, ease:'power2.in'})
    .to(V.tap,{pull:0, duration:.34, ease:'back.out(2.4)'},'<')
    .to(V,{wave:0, duration:.9, ease:'power2.out'},'<')
    .add(()=>{ V.st.on=false; V.freeze=false; });
  if(S.gar!=='no') tl.add(garnDrop(S.gar),'-=.95');
  tl.add(()=>{ phase='compone'; renderReadouts(); }, '+=.05')
    .to(V,{mix:0, duration:.5, ease:'power2.inOut'},'<')
    .to(V,{labelsO:1, duration:.3},'-=.22');
  return scene(tl);
}
/* Mezclar: the tin snaps on, the shaker lifts and shakes, lands, the tin pops off and the colors swirl into one */
function shake(){
  const tl=TL(), g=V.gar.id!=='no' && V.gar.o>0, F=fiesta(), mixC=mixColor(viewParts());
  if(g) tl.add(garnLift(),0);
  tl.to(V,{labelsO:0, duration:.18},0)
    .set(V.tin,{y:-260, r:0},0).set(V,{frost:0},0)
    .to(V.tin,{y:0, duration:.24, ease:'power3.in'},.05)
    .set(V,{impact:1},.29).to(V,{impact:0, duration:.24, ease:'power1.out'},.29)
    .to(V.cup,{dy:3, duration:.05, yoyo:true, repeat:1},.29)
    .add(()=>haptic(18),.29)
    .to(V.sk,{y:6, r:5, duration:.12, ease:'power2.out'},.42);
  let t=.54;
  if(F){
    // tossed up, a full spin, caught
    tl.to(V.sk,{y:-125, duration:.32, ease:'power2.out'},t)
      .to(V.sk,{r:-355, duration:.56, ease:'power1.inOut'},t)
      .to(V.sk,{y:-44, duration:.24, ease:'power2.in'},t+.32)
      .add(()=>{ V.sk.r+=360; haptic(25); },t+.56)
      .to(V.sk,{r:-32, duration:.1, ease:'power2.out'},t+.56)
      .to(V.cup,{dy:4, duration:.05, yoyo:true, repeat:1},t+.56);
    t+=.62;
  } else {
    tl.to(V.sk,{y:-44, r:-32, duration:.22, ease:'back.out(1.4)'},t); t+=.18;
  }
  tl.add(()=>startShake(F, g), t);
  $('.stage').classList.add('shaking');
  return scene(tl);
}
/* Versión lúdica: the shake runs while the hand (or the phone) keeps going; alone, it shakes for a beat */
function startShake(F, g){
  Object.assign(SK,{on:true, left:(!coached && matchMedia('(pointer:coarse)').matches)?1.8:.95, hand:false, energy:0, total:0, F, g});
  shaking=true; haptic(F?[30,40,30,40,30,40,30]:0);
  gsap.to(V.sk,{a:F?15:12, duration:.1, onUpdate:kick});
  if(F){ gsap.to(V,{nudge:1, duration:.08, onUpdate:kick}); gsap.to(V,{nudge:0, duration:.25, delay:.72, onUpdate:kick}); }
  if(reduced()){ endShakeLoop(true); kick(); return; }   // no hand-shake under reduced motion, so no coaching either
  if(!coached){ coached=true; coach(); }
  kick();
}
function endShakeLoop(instant){
  if(!SK.on) return; SK.on=false; SK.hand=false; drag=null;
  $('.stage').classList.remove('shaking');
  gsap.killTweensOf(V.sk); gsap.killTweensOf(V,'nudge'); V.nudge=0;
  const tl=TL(), F=SK.F, mixC=mixColor(viewParts()), foamK=Math.min(2.4, 1+SK.energy*.1);
  tl.to(V.sk,{a:0, duration:.12},0).add(()=>{ shaking=false; },.12)
    .to(V.sk,{x:0, y:0, r:0, duration:.26, ease:'power2.in'},.06)
    .to(V.cup,{dy:3, duration:.05, yoyo:true, repeat:1},.32);
  const t=.42;
  tl.to(V.tin,{r:-7, duration:.1, ease:'power2.out'},t)
    .to(V.tin,{y:-280, r:24, duration:.44, ease:'power3.out'},t+.1)
    .add(()=>{ puff(mixC, F?16+Math.min(20,SK.energy):8); haptic(12); },t+.1)
    .set(V,{swirl:1},t+.12).to(V,{swirl:0, duration:1.05, ease:'power1.out'},t+.12)
    .to(V,{mix:1, duration:.7, ease:'power2.out'},t+.12)
    .set(V,{foam:foamK},t+.12).to(V,{foam:0, duration:1.6+foamK*.7, ease:'power1.in'},t+.12)
    .to(V,{wave:2.4, duration:.1},t+.12).to(V,{wave:0, duration:1.1, ease:'power2.out'},t+.22)
    .set(V,{burst:1},t+.12).to(V,{burst:0, duration:1.5, ease:'power2.out'},t+.12)
    .set(V,{frost:0},t+.6);
  if(F) tl.add(()=>{ const q=glassPt(G.cx, G.top); confetti(q.x, q.y, 22+Math.min(24,SK.energy*2)); },t+.16);
  if(SK.g) tl.add(garnDrop(V.gar.id),t+.32);
  if(SK.energy>=6) tl.add(()=>flash(SK.energy>=14?TX.shookHard:TX.shook),t+.5);
  scene(tl); if(instant) tl.progress(1);
}
function unmix(){ return scene(TL().to(V,{mix:0, duration:.45, ease:'power2.inOut'}).to(V,{labelsO:1, duration:.3},'-=.2')); }

/* ---------- pouring from the wall ---------- */
function startPour(id, el, tap){
  if(S.mode!=='crear') return;
  const why=blocked(id); if(why){ flash(why); nudge(el); return; }
  finishScene();
  if(P && P.id===id){   // the same bottle again: taps stack, a press keeps pouring
    if(tap) P.quota=(P.quota||P.poured)+1; else { P.base=P.quota||P.poured; P.quota=0; P.holding=true; }
    return;
  }
  if(P){ if(P.quota && P.poured<P.quota) P.poured+=pour(P.id, P.quota-P.poured); endPour(); }
  FL.forEach(f => { if(f.id!==id) sendBack(f); });
  if(!total() && V.ice.o<.5) iceIn();
  P={id, el, holding:!tap, quota:tap?1:0, base:0, poured:0, flowing:false};
  S.pouring=id; updateBadges();
  flyIn(flyer(id));
}
function releasePour(){
  if(!P) return; P.holding=false;
  if(P.quota) return;
  if(P.poured-P.base<1) P.quota=P.base+1;   // a quick tap still pours one part
  else endPour();
}
function endPour(){
  if(!P) return; const id=P.id, done=P.done, fast=P.fast; P=null; S.pouring=null;
  const row=S.parts.find(r=>r[0]===id); if(row){ row[1]=Math.max(.5,Math.round(row[1]*2)/2); if(total()>MAX) row[1]-=total()-MAX; }
  gsap.to(FS,{ft:1, duration:.13, ease:'power2.in', onUpdate:kick, onComplete:()=>{ FS.on=false; }});
  const f=FL.get(id);
  if(f){ if(f.tl) f.tl.kill(); f.tl=gsap.timeline({onUpdate:kick}).to(f,{p:0, r:68, duration:.22, ease:'power2.out'});
    if(reduced()){ f.tl.progress(1); FS.on=false; sendBack(f); } else f.back=gsap.delayedCall(fast?.15:.9, ()=>sendBack(f)); }
  settle(2.4);
  // first liquid in a glass with a garnish picked: drop it in
  if(S.gar!=='no' && total()>0 && V.gar.o<.01){ if(V.gar.id!==S.gar) setGarn(S.gar); scene(TL({delay:.3}).add(garnDrop(S.gar))); }
  renderLive();
  if(done) done();
}
function nudge(el){ if(!el || reduced()) return; gsap.fromTo(el,{x:0},{keyframes:{x:[-6,6,-4,3,0]}, duration:.34, ease:'none', clearProps:'transform'}); }

/* ---------- into the Barra ---------- */
let flying=false;
function addToBarra(){
  if(S.barra.length>=4 || flying) return;
  finishScene();
  const name=(S.mode==='carta'?preset(S.preset).n:(S.name.trim()||suggestions()[0]||TX.myCocktail));
  const d={n:name, parts:S.parts.map(x=>[...x]), rim:S.rim, gar:S.gar, custom:S.mode==='crear', pid:S.mode==='carta'?S.preset:undefined}, i=S.barra.length;
  const land=()=>{ flying=false; S.barra.push(d); S.fresh=i; EOT.set(S.barra, i, {from:'mixer'}); renderBarra(); renderCard(); haptic(15);
    flash(TX.onTap(name, i+1, tasting(d.parts))); if(S.barra.length===4) setTimeout(salud, 350); };
  const desk=getComputedStyle($('.barra')).display!=='none';
  const slot=desk ? $('#slots').children[i] : $('#dockTaps').children[i];
  if(reduced() || !slot){ land(); return; }
  const r=desk ? slot.querySelector('.tapn').getBoundingClientRect() : slot.getBoundingClientRect();
  const ex=desk ? r.right+21 : r.left+r.width/2, ey=r.top+r.height/2, s1=desk?.41:.32;
  const sp=glassPt(G.cx, (surfaceY()+G.floor)/2);
  const cx=(sp.x+ex)/2, cy=Math.min(sp.y, ey)-150;
  const tok=document.createElement('div'); tok.className='token'; tok.style.background=mixColor(d.parts); document.body.appendChild(tok);
  const o={t:0, s:0}; flying=true;
  TL().to(V.cup,{dy:-9, duration:.14, ease:'power2.out'}).to(V.cup,{dy:0, duration:.4, ease:'bounce.out'});
  gsap.to(o,{t:1, duration:.8, ease:'power2.inOut', onUpdate(){ const t=o.t, u=1-t, x=u*u*sp.x+2*u*t*cx+t*t*ex, y=u*u*sp.y+2*u*t*cy+t*t*ey, s=1-(1-s1)*t, spin=fiesta()?t*540:0;
    tok.style.transform=`translate(${(x-22).toFixed(1)}px,${(y-22).toFixed(1)}px) scale(${s.toFixed(3)}) rotate(${spin.toFixed(0)}deg)`; }, onComplete(){ tok.remove(); land(); }});
}
/* Four taps full: the taps light up in turn and two glasses clink; fiesta adds confetti and haptics */
function salud(){
  const desk=getComputedStyle($('.barra')).display!=='none', el=desk?$('.barra'):$('.dock');
  el.classList.remove('full'); void el.offsetWidth; el.classList.add('full'); setTimeout(()=>el.classList.remove('full'), 1600);
  flash(TX.salud);
  if(reduced()) return;
  const r=el.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top-58;
  const glassG=c=>`<path d="M-15 -42 L15 -42 L11 8 L-11 8 Z" fill="#FFFFFF"/><path d="M-13.4 -22 L13.4 -22 L11 8 L-11 8 Z" fill="${c}"/><path d="M-15 -42 L15 -42 L11 8 L-11 8 Z" fill="none" stroke="#0E0E0C" stroke-width="2.5" stroke-linejoin="round"/>`;
  const g=document.createElementNS(NS,'g'); $('#flyTop').appendChild(g);
  g.innerHTML=`<g class="c1">${glassG(mixColor(S.barra[0].parts))}</g><g class="c2">${glassG(mixColor(S.barra[3].parts))}</g><g class="cs"></g><g class="ct" opacity="0"><rect x="-66" y="-27" width="132" height="44" fill="#0E0E0C"/><text x="0" y="7" text-anchor="middle" font-family="Outfit, system-ui, sans-serif" font-weight="600" font-size="28" fill="#FFFFFF">¡Salud!</text></g>`;
  const c1=g.querySelector('.c1'), c2=g.querySelector('.c2'), cs=g.querySelector('.cs'), ct=g.querySelector('.ct');
  const o={p:0, ts:0, to:0, up:0, f:1};
  const put=()=>{ const d=150*(1-o.p)+15, rot=20*o.p;
    c1.setAttribute('transform', `translate(${(cx-d).toFixed(1)} ${(cy-o.up).toFixed(1)}) rotate(${rot.toFixed(1)})`);
    c2.setAttribute('transform', `translate(${(cx+d).toFixed(1)} ${(cy-o.up).toFixed(1)}) rotate(${(-rot).toFixed(1)})`);
    ct.setAttribute('transform', `translate(${cx.toFixed(1)} ${(cy-82-o.up).toFixed(1)}) scale(${o.ts.toFixed(3)})`); ct.setAttribute('opacity', o.to.toFixed(2));
    g.setAttribute('opacity', o.f.toFixed(2)); };
  put();
  gsap.timeline({onUpdate:put, onComplete:()=>g.remove()})
    .to(o,{p:1, duration:.42, ease:'power3.in'})
    .add(()=>{ haptic([20,30,20]); for(let i=0;i<10;i++){ const a=-Math.PI/2+rnd(-1.3,1.3); fx.push({kind:'spark', x:cx, y:cy-40, vx:Math.cos(a)*rnd(180,320), vy:Math.sin(a)*rnd(180,320), rot:a*57.3, vr:0, t:0, life:.35, sz:9}); } confetti(cx, cy-30, 26); kick(); })
    .to(o,{p:.82, duration:.3, ease:'power2.out'})
    .to(o,{ts:1, to:1, duration:.4, ease:'back.out(2.6)'},'<-.2')
    .to(o,{up:30, f:0, duration:.45, ease:'power2.in'},'+=.7');
}

/* ---------- rendering (DOM) ---------- */
function renderTabs(){
  document.querySelectorAll('.tab').forEach(t => t.setAttribute('aria-selected', String(t.dataset.mode===S.mode)));
  $('#work').className='work mode-'+S.mode;
}
function renderShelf(){
  const el=$('#shelf');
  if(S.mode==='carta'){
    el.innerHTML=PRESETS.map(p => `<button class="preset" data-preset="${p.id}" aria-pressed="${p.id===S.preset}">
      <span class="dot" style="background:${mixColor(p.parts)}"></span>
      <span><b>${p.n}${isDry(p.parts)?`<span class="tag">${TX.dryTag}</span>`:''}</b><small>${EN?p.den:p.d}</small></span></button>`).join('');
    return;
  }
  const k=K();
  let h=`<div class="kinds-wrap"><p class="step">${TX.step1}</p><div class="kinds">${Object.entries(KINDS).map(([id,x]) => `<button class="kind" data-kind="${id}" aria-pressed="${id===S.kind}" aria-label="${kName(x)}">${kShort(x)}</button>`).join('')}</div></div>`;
  h+=`<div class="wall"><div class="wall-h"><p class="step">${TX.step2}</p><p class="howto">${TX.howto(PART_ML)}</p></div>`;
  GROUPS.forEach(([g,lbl]) => { const label=(TX.groups||{})[g]||lbl, ids=Object.keys(ING).filter(id => ING[id].g===g);
    h+=`<section class="shelf-row" aria-label="${label}"><h4>${label}</h4><div class="bottles">${ids.map(id => slotHTML(id,k)).join('')}</div></section>`; });
  el.innerHTML=h+'</div>';
  updateBadges();
}
function updateBadges(){
  document.querySelectorAll('[data-n]').forEach(b => { const r=S.parts.find(x=>x[0]===b.dataset.n); b.textContent=r?fmt(Math.max(.5,r[1])):''; });
}
function renderReadouts(){
  const t=total(), b=balance();
  $('#mk').style.left=(50+Math.max(-2,Math.min(2,b))*25)+'%';
  $('#fill').innerHTML=`<b>${fmt(t)}</b> ${TX.ofParts(MAX)} · ${ml(t)} ml<span class="oz"> (${oz(t)})</span>`;
  const k=K();
  $('#stageTitle').innerHTML = S.mode==='carta'
    ? `${preset(S.preset).n} <span>· ${(S.mixed||phase==='llave')?TX.asPoured:TX.composed}</span>`
    : `${k?kName(k):TX.yourCocktail}${k&&!k.alcMax?'':` <span>· ${strength(S.parts)}</span>`}`;
}
function renderHint(){
  const el=$('#hint'); let m;
  if(flashMsg) m=flashMsg;
  else if(S.mode==='carta') m=TX.cartaHint(strength(S.parts), isDry(S.parts));
  else {
    const k=K(), t=total(), b=balance();
    if(!k) m=TX.pickKind;
    else if(k.spirits.length && !S.parts.some(([id])=>k.spirits.includes(id) && ING[id].g==='licor')) { m=TX.base(orList(k.spirits.filter(id=>ING[id].g==='licor' && id!=='espumante')))+(t?'':TX.noIdea); }
    else if(t<6) m=TX.keep(partsWord(6-t), ml(6-t));
    else if(b<-.6) m=TX.tooTart;
    else if(b>1.4) m=TX.tooSweet;
    else if(!S.mixed) m=TX.goodMix;
    else m=TX.ready;
  }
  el.innerHTML=`<i aria-hidden="true">i</i><span>${m}</span>`+(undo?`<button class="undo" data-action="undo">${TX.undo}</button>`:'')+(flashMsg&&flashAct?`<button class="undo" data-action="${flashAct.action}">${flashAct.label}</button>`:'');
}
function suggestions(){
  const k=K(); if(!k||!S.parts.length) return [];
  const main=[...S.parts].filter(([id])=>ING[id].g==='fruta').sort((a,b)=>b[1]-a[1])[0];
  const f=main?(EN?tc(nm(main[0])):nm(main[0])):null; const out=[];
  if(S.kind==='margarita' && main) out.push(RITA[main[0]]||`${f}-Rita`);
  out.push(...TX.sugs(S.kind, f));
  return out.filter(x => !isClassic(x)).slice(0,2);
}
function renderCard(){
  const el=$('#card'); const ro=S.mode==='carta'; const k=K();
  let h=`<div class="card-body${ro?' ro':''}">`;
  if(ro){
    const p=preset(S.preset);
    h+=`<input class="name" value="${p.n}" readonly aria-label="${TX.nameAria}"><p class="desc">${EN?p.den:p.d}</p>`;
  } else {
    h+=`<input class="name" id="name" placeholder="${TX.namePh}" value="${S.name.replace(/"/g,'&quot;')}" maxlength="28" aria-label="${TX.nameLong}">`;
    const sg=suggestions(); if(sg.length) h+=`<div class="sugs">${sg.map(s=>`<button class="chip" data-name="${escH(s)}">${escH(s)}</button>`).join('')}<button class="chip chip-roll" data-action="rename">${TX.another}</button></div>`;
  }
  h+=`<p class="step">${ro?TX.theRecipe:TX.yourRecipe}</p>`;
  h+= S.parts.length ? `<ul class="rows">${S.parts.map(([id,v]) => `<li><span class="dot" style="background:${ING[id].c}"></span><span>${nm(id)}</span><span class="ml">${ml(v)} ml</span><span class="qty"><button data-dec="${id}" aria-label="${TX.less(nm(id))}">−</button><b>${fmt(v)}</b><button data-inc="${id}" aria-label="${TX.more(nm(id))}">+</button></span></li>`).join('')}</ul><p class="unit">${TX.unit(PART_ML)}</p>` : `<p class="desc">${TX.nothing}</p>`;
  if(ro){
    h+=`<p class="step">${TX.rimGar}</p><p class="desc">${TX.rimGarDesc(S.rim, S.gar)}</p>`;
  } else {
    h+=`<p class="step">3 · ${TX.rimGar}</p><div class="chips" aria-label="${TX.rim}">${Object.entries(RIMS).filter(([id])=>k&&(k.rim||id==='no')).map(([id,r]) => `<button class="chip" data-rim="${id}" aria-pressed="${S.rim===id}">${chipName(r)}</button>`).join('')}</div>`;
    h+=`<div class="chips" aria-label="${TX.garnish}">${Object.entries(GARNISH).map(([id,g]) => `<button class="chip" data-gar="${id}" aria-pressed="${S.gar===id}">${chipName(g)}</button>`).join('')}</div>`;
  }
  h+=`</div><div class="card-foot">`;
  const full=S.barra.length>=4;
  if(ro) h+=`<button class="btn btn-ink" data-action="add"${full?' disabled':''}>${TX.add}</button><button class="btn btn-line" data-action="personalize">${TX.customize}</button>`;
  else h+=`<button class="btn btn-ink" data-action="add"${(total()<6||full)?' disabled':''}>${TX.add}</button><p class="note">${TX.confirm}</p>`;
  if(full) h+=`<p class="note">${TX.fullBarra}</p>`;
  el.innerHTML=h+'</div>';
  const n=$('#name'); if(n) n.addEventListener('input', e => { S.name=e.target.value; kick(); });
}
const SHARE_ICON='<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><path d="M9 2.5v9M5.5 6L9 2.5 12.5 6M3.5 9.5v6h11v-6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function renderStageActions(){
  const t=total(), card=S.mode==='carta' || t>=6;
  $('#stageActions').innerHTML = `<button class="btn btn-ink" data-action="mix"${t?'':' disabled'}>${S.mixed?TX.layers:TX.mix}</button>` + (S.mode==='crear' ? `<button class="btn chip-btn" data-action="empty"${t?'':' disabled'}>${TX.empty}</button>` : '')
    + `<button class="btn chip-btn share-b" data-action="card" aria-label="${TX.shareAria}"${card?'':' disabled'}>${SHARE_ICON}<span>${TX.share}</span></button>`;
}
function renderBarra(){
  const slots=[0,1,2,3].map(i => { const d=S.barra[i];
    if(!d) return `<li class="slot empty"><span class="tapn">${i+1}</span><span>${TX.free}</span></li>`;
    return `<li class="slot${S.fresh===i?' new':''}"><span class="tapn">${i+1}</span><span class="dot" style="background:${mixColor(d.parts)}"></span><span><b>${escH(d.n)}</b><small>${isDry(d.parts)?TX.dryTag:listL(d.parts.map(([id])=>id))}</small></span><button class="x" data-remove="${i}" aria-label="${escH(TX.remove(d.n))}">×</button></li>`; });
  $('#slots').innerHTML=slots.join('');
  $('#barraCount').textContent=TX.of4(S.barra.length);
  S.fresh=-1;
}
function renderAll(){ renderTabs(); renderShelf(); renderReadouts(); renderHint(); renderCard(); renderStageActions(); renderBarra(); }
function renderLive(lite){ renderReadouts(); renderHint(); if(!lite) renderCard(); else updateRows(); renderStageActions(); updateBadges(); }
function updateRows(){ const rows=document.querySelectorAll('#card .rows li'); if(rows.length!==S.parts.length){ renderCard(); return; } rows.forEach((li,i)=>{ li.querySelector('.qty b').textContent=fmt(S.parts[i][1]); li.querySelector('.ml').textContent=ml(S.parts[i][1])+' ml'; }); }

/* ---------- events ---------- */
function leaveCrear(){ finishScene(); if(P) endPour(); clearFlyers(); }
document.addEventListener('click', e => {
  const t=e.target.closest('button,[data-action],#glass'); if(!t) return;
  if(t.id==='glass'){ if(dragEnded) return; if(SR){ finishSurprise(); return; } if(SK.on){ endShakeLoop(true); return; } if(sceneTl && sceneTl.isActive()) sceneTl.progress(1); return; }   // tap the glass to skip an animation
  if(t.dataset.mode){
    if(t.dataset.mode===S.mode) return;
    undo=null; clearTimeout(undoT); flashMsg=null;
    if(t.dataset.mode==='carta'){ leaveCrear(); draft=snap(); loadPreset(S.preset||'mango-rita'); renderAll(); buildPreset(); }
    else { finishScene(); if(draft){ restore(draft); draft=null; } else startKind('margarita'); renderAll(); scene(TL().add(tapTo(false),0).add(swapTl(),0)); }
    return;
  }
  if(t.dataset.preset){ if(t.dataset.preset===S.preset && S.mode==='carta') return; finishScene(); loadPreset(t.dataset.preset); renderAll(); buildPreset(); return; }
  if(t.dataset.kind){ if(t.dataset.kind===S.kind) return; finishScene(); if(P) endPour(); changeKind(t.dataset.kind); renderAll(); scene(morphTl()); return; }
  if(t.dataset.ing && e.detail===0){ startPour(t.dataset.ing, t, true); return; }   // keyboard: one part
  if(t.dataset.inc){ setParts(t.dataset.inc,.5); renderLive(); if(V.ice.o<.5) iceIn(); return; }
  if(t.dataset.dec){ setParts(t.dataset.dec,-.5); renderLive(); if(!total()){ if(V.gar.o>0) scene(garnLift()); gsap.to(V.ice,{o:0, duration:.25, onUpdate:kick}); } return; }
  if(t.dataset.rim){ if(S.rim===t.dataset.rim) return; S.rim=t.dataset.rim; renderLive(); changeRim(S.rim); return; }
  if(t.dataset.gar){ if(S.gar===t.dataset.gar) return; S.gar=t.dataset.gar; renderLive(); changeGarnish(S.gar); return; }
  if(t.dataset.name){ S.name=t.dataset.name; renderCard(); kick(); return; }
  if(t.dataset.remove){ S.barra.splice(+t.dataset.remove,1); EOT.set(S.barra, -1, {from:'mixer'}); renderBarra(); renderCard(); return; }
  const a=t.dataset.action;
  if(a==='mix'){ if(!total()) return; finishScene(); if(P) endPour();
    if(shaking){ shaking=false; Object.assign(V.sk,{x:0,y:0,r:0,a:0}); V.tin.y=-260; V.frost=0; }   // leaving a frozen review frame
    S.mixed=!S.mixed; renderLive(); S.mixed?shake():unmix(); }
  else if(a==='empty'){ finishScene(); if(P) endPour(); const before=snap(); S.parts=[]; S.mixed=false; renderLive(); drainTo(); offerUndo(TX.emptied, before); }
  else if(a==='undo'){ if(!undo) return; finishScene(); if(P) endPour(); const b=undo; undo=null; clearTimeout(undoT); restore(b); renderAll(); scene(morphTl()); flash(TX.restored); }
  else if(a==='personalize'){ finishScene(); const prev=draft; personalize(); draft=null; renderAll(); scene(tapTo(false)); if(prev && prev.parts.length) offerUndo(TX.replaced, prev); }
  else if(a==='add'){ addToBarra(); }
  else if(a==='quote'){ EOT.openQuote({step:1}); }
  else if(a==='surprise'){ if(levSuppress) return; surprise(); }
  else if(a==='fiesta'){ FIESTA_ON=!FIESTA_ON; try{ localStorage.setItem('eot-fiesta', FIESTA_ON?'1':'0'); }catch(_){} applyFiesta(); }
  else if(a==='rename'){ if(S.mode!=='crear' || !total()) return; S.name=punName(S.kind, S.parts, S.name); renderCard(); scrambleName(); kick(); }
  else if(a==='card'){ openShare(); }
  else if(a==='share-go'){ shareCard(); }
  else if(a==='share-save'){ saveCard(); }
  else if(a==='share-add'){ $('#share').close(); addToBarra(); }
  else if(a==='share-close'){ $('#share').close(); }
  else if(a==='motion'){ askMotion(); }
});

/* Hold to pour; a quick tap pours one part. On touch the press waits a beat,
   so a finger that scrolls the wall doesn't lift a bottle. */
let pend=null;
function cancelPour(){
  if(!P) return;
  if(!P.flowing && !P.poured && !P.quota){ const f=FL.get(P.id); P=null; S.pouring=null; if(f) sendBack(f); return; }
  releasePour();
}
document.addEventListener('pointerdown', e => {
  const t=e.target.closest('.bt'); if(!t || e.button>0) return;
  if(e.pointerType==='touch'){
    if(pend) clearTimeout(pend.t);
    pend={id:t.dataset.ing, el:t, x:e.clientX, y:e.clientY, t:setTimeout(() => { const p=pend; pend=null; if(p) startPour(p.id, p.el, false); }, 110)};
    return;
  }
  e.preventDefault(); startPour(t.dataset.ing, t, false);
});
document.addEventListener('pointermove', e => { if(pend && Math.hypot(e.clientX-pend.x, e.clientY-pend.y)>8){ clearTimeout(pend.t); pend=null; } }, {passive:true});
document.addEventListener('pointerup', () => { if(pend){ clearTimeout(pend.t); const p=pend; pend=null; startPour(p.id, p.el, true); } else releasePour(); });
document.addEventListener('pointercancel', () => { if(pend){ clearTimeout(pend.t); pend=null; } else cancelPour(); });
document.addEventListener('contextmenu', e => { if(e.target.closest('.bt')) e.preventDefault(); });
const scrollPrev={};
document.addEventListener('scroll', e => {
  const el=e.target, key=el===document?'doc':(el.id||'');
  if(key==='doc' || key==='shelf'){ const pos=key==='doc'?scrollY:el.scrollTop, now=performance.now(), pv=scrollPrev[key];
    if(pv && now-pv.t<150) scrollVel=scrollVel*.4+(pos-pv.p)/Math.max(8,now-pv.t)*1000*.6;
    scrollPrev[key]={p:pos, t:now}; }
  kick();
}, {passive:true, capture:true});
addEventListener('resize', kick, {passive:true});

/* Fiesta: the bottles lean toward the pointer */
let leanAt=null;
document.addEventListener('pointermove', e => {
  if(!fiesta() || e.pointerType!=='mouse') return;
  const queued=!!leanAt; leanAt=[e.clientX, e.clientY]; if(queued) return;
  requestAnimationFrame(() => { const [px,py]=leanAt; leanAt=null;
    document.querySelectorAll('.bt').forEach(b => { const r=b.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
      const near=Math.max(0, 1-Math.abs(py-cy)/170), lean=Math.max(-1,Math.min(1,(px-cx)/150))*9*near;
      b.style.setProperty('--lean', lean.toFixed(1)+'deg'); }); });
}, {passive:true});

/* =====================================================================
   Versión lúdica. Everything below rides the same engine: the lever is
   Elixir's tap, the surprise pours real bottles from the wall, the hand
   shake drives the same shaker, and the card draws the same glass.
   ===================================================================== */
const pick = a => a[Math.floor(Math.random()*a.length)];
const inGroup = g => Object.keys(ING).filter(id => ING[id].g===g);
const wait = ms => new Promise(r => setTimeout(r, ms));
const cap = w => w.charAt(0).toUpperCase()+w.slice(1);

/* ---------- Sorpréndeme: a balanced drink of the chosen type, with a name ---------- */
const GORDER = {licor:0, aperitivo:1, fruta:2, dulce:3, toque:4, mezcla:5};
const GARN_FOR = {naranja:'naranja', pina:'pina', fresa:'fresa', cereza:'cereza', mango:'limon', maracuya:'limon', sandia:'menta', jamaica:'naranja', tropical:'pina', manzana:'romero'};
function randomRecipe(kind){
  const k=KINDS[kind], flav=id => id!==k.base && !k.spirits.includes(id);
  for(let attempt=0; attempt<16; attempt++){
    const parts=[], get=id => parts.find(p => p[0]===id);
    const sum=() => parts.reduce((t,[,v]) => t+v, 0), alc=() => parts.reduce((t,[id,v]) => t+(ING[id].alc?v:0), 0);
    const add=(id,v) => { v=Math.round(v*2)/2; if(v<=0) return; const r=get(id); if(r){ r[1]+=v; return; }
      if(flav(id) && parts.filter(([x]) => flav(x)).length>=MAX_FLAVORS) return; parts.push([id,v]); };
    if(k.alcMax){
      const bases=k.spirits.filter(id => ING[id].g==='licor' && id!=='espumante');
      add(Math.random()<.6 ? k.base : pick(bases), kind==='sangria' ? pick([3.5,4,4.5]) : kind==='margarita' ? pick([2.5,3]) : pick([2,2.5]));
      if(kind==='sangria' && Math.random()<.3) add('espumante', 1);
      if(Math.random()<.6) add(pick(LIQUEURS), Math.min(pick([.5,1,1]), k.alcMax-alc()));
    } else add(pick(['soda','soda','tonica','ginger','toronja','coco']), pick([3,3.5,4]));
    const fruits=inGroup('fruta').filter(id => id!=='limon'), f1=pick(fruits);
    add(f1, pick([2.5,3,3.5]));
    if(Math.random()<.35) add(pick(fruits.filter(id => id!==f1)), pick([1,1.5]));
    if(Math.random()<.45) add(pick(inGroup('toque')), .5);
    const T=pick([9,9.5,10]);
    if(['vodka','ron','ginebra','soda'].includes(kind) && Math.random()<.65) add(pick(['soda','tonica','ginger','toronja','coco']), T-sum()-1);
    if(sum()<T) add(f1, T-sum());
    const over=sum()-MAX; if(over>0){ const r=get(f1); r[1]=Math.max(1, r[1]-over); }
    // balance by trading some of the main fruit for lime or a sweetener, so the glass stays full
    const trade=(to,v) => { const r=get(f1); v=Math.min(v, r[1]-1); if(v<=0) return; const n=parts.length; add(to,v); if(parts.length>n || get(to)) r[1]-=v; };
    let b=balanceOf(parts);
    if(b>.8) trade('limon', b>1.5?1.5:1);
    b=balanceOf(parts);
    if(b<-.35) trade(pick(inGroup('dulce')), b<-.9?1:.5);
    const t=sum(); b=balanceOf(parts);
    if(t<6 || t>MAX+1e-6 || alc()>k.alcMax+1e-6 || b<-.6 || b>1.4) continue;
    parts.sort((a,c) => (GORDER[ING[a[0]].g]-GORDER[ING[c[0]].g]) || (a[0]===k.base?-1:c[0]===k.base?1:0));
    const rim=k.rim ? pick(kind==='margarita'?['sal','sal','tajin','tajin','azucar']:['sal','tajin','azucar','no','no']) : 'no';
    let gar=Math.random()<.2 ? pick(Object.keys(GARNISH).filter(g => g!=='no')) : (GARN_FOR[f1]||'limon');
    if(parts.some(([id]) => id==='menta'||id==='albahaca') && Math.random()<.5) gar='menta';
    return {parts, rim, gar, name:punName(kind, parts)};
  }
  const base=k.alcMax ? k.base : 'soda';
  return {parts:[[base, k.alcMax?Math.min(3,k.alcMax):4], ['mango',4.5], ['limon',1.5]], rim:k.rim?'sal':'no', gar:'limon', name:TX.house};
}
function punName(kind, parts, avoid){
  const fr=parts.filter(([id]) => ING[id].g==='fruta' && id!=='limon').sort((a,b) => b[1]-a[1])[0];
  const id=fr&&fr[0], F=fr?(EN?tc(nm(id)):nm(id)):null, has=x => parts.some(p => p[0]===x);
  const o=TX.puns(kind, id, F, has, parts);
  const c=o.filter(x => x && x!==avoid && x.length<=28 && !isClassic(x));
  return pick(c.length?c:o);
}

/* Pull the lever: the wall lights up, the bottles come over one by one and pour */
function pullLever(){
  haptic(15);
  const tl=gsap.timeline({onUpdate:kick});
  tl.to(V.tap,{pull:1, wig:0, duration:.14, ease:'power2.out'}).to(V.cup,{dy:2, duration:.05, yoyo:true, repeat:1},'<.1').to(V.tap,{pull:0, duration:.55, ease:'back.out(2.6)'},'+=.12');
  if(reduced()) tl.progress(1);
}
function wallChase(ids){
  if(reduced()) return;
  const bts=[...document.querySelectorAll('.bt:not(.off)')]; if(!bts.length) return;
  let n=0; const iv=setInterval(() => {
    bts.forEach(b => b.classList.remove('lit'));
    if(++n>11 || !SR){ clearInterval(iv); if(SR) ids.forEach(id => { const b=slotEl(id); if(b) b.classList.add('pick'); }); return; }
    for(let i=0;i<5;i++) bts[Math.floor(Math.random()*bts.length)].classList.add('lit');
  }, 62);
}
function autoPour(id, amt){
  return new Promise(res => {
    FL.forEach(f => { if(f.id!==id) sendBack(f); });
    if(!total() && V.ice.o<.5) iceIn();
    const el=slotEl(id); if(el) el.classList.remove('pick');
    P={id, el, holding:false, quota:amt, base:0, poured:0, flowing:false, fast:3.2, done:res};
    S.pouring=id; updateBadges(); flyIn(flyer(id));
  });
}
function applyRecipe(r){ S.parts=r.parts.map(x => [...x]); S.rim=r.rim; S.gar=r.gar; S.name=r.name; S.mixed=false; }
function surpriseDone(me){
  renderLive();
  const m=TX.made(me.r.name, tasting(me.r.parts));
  if(me.before) offerUndo(m, me.before); else flash(m, 6500);
}
function surprise(){
  if(S.mode!=='crear' || SR) return;
  lastAct=performance.now();
  finishScene(); if(P) endPour(); clearFlyers();
  if(!S.kind) S.kind='margarita';
  const r=randomRecipe(S.kind), me={r, before: total()>0 ? snap() : null};
  undo=null; clearTimeout(undoT); flashMsg=null;
  pullLever();
  if(reduced()){ applyRecipe(r); renderAll(); syncInstant(); surpriseDone(me); return; }
  SR=me;
  S.parts=[]; S.mixed=false; S.rim=r.rim; S.gar='no'; S.name='';
  renderLive();
  const tl=TL().add(drainTl()); scene(tl);
  wallChase(r.parts.map(p => p[0]));
  flash(TX.pulled, 5000);
  (async () => {
    await wait(Math.max(820, tl.duration()*1000+120));
    for(const [id,v] of r.parts){ if(SR!==me) return; await autoPour(id, v); if(SR!==me) return; await wait(40); }
    if(SR!==me) return;
    SR=null;
    S.gar=r.gar; S.name=r.name; renderCard(); changeGarnish(r.gar); scrambleName();
    surpriseDone(me);
  })();
}
/* A tap on the glass, or any other action, lands the surprise at once */
function finishSurprise(){
  if(!SR) return; const me=SR; SR=null;
  if(P) P.done=null;
  if(sceneTl && sceneTl.isActive()) sceneTl.progress(1);
  P=null; S.pouring=null; gsap.killTweensOf(FS); clearFlyers();
  document.querySelectorAll('.bt.lit,.bt.pick').forEach(b => b.classList.remove('lit','pick'));
  applyRecipe(me.r); renderAll(); syncInstant(); surpriseDone(me); kick();
}
function scrambleName(){
  const el=$('#name'); if(!el || reduced()) return;
  const target=S.name, abc=TX.abc; let i=0; const n=14;
  const iv=setInterval(() => { i++; const k=Math.floor(target.length*i/n);
    el.value=target.slice(0,k)+[...target.slice(k)].map(c => c===' '?' ':abc[Math.floor(Math.random()*abc.length)]).join('');
    if(i>=n){ clearInterval(iv); el.value=target; } }, 32);
}

/* The lever can be pulled: drag the handle down, or just tap it */
document.addEventListener('pointerdown', e => { const h=e.target.closest('#leverHit'); if(!h || e.button>0) return; lev={id:e.pointerId, y:e.clientY, moved:false}; try{ h.setPointerCapture(e.pointerId); }catch(_){} });
document.addEventListener('pointermove', e => { if(!lev || e.pointerId!==lev.id) return; const dy=e.clientY-lev.y; if(!lev.moved && Math.abs(dy)<5) return;
  lev.moved=true; gsap.killTweensOf(V.tap,'pull'); V.tap.pull=Math.max(0,Math.min(1,dy/70)); kick(); });
document.addEventListener('pointerup', e => { if(!lev || e.pointerId!==lev.id) return; const l=lev; lev=null; if(!l.moved) return;
  levSuppress=true; setTimeout(() => { levSuppress=false; }, 60);
  if(V.tap.pull>.5) surprise(); else gsap.to(V.tap,{pull:0, duration:.4, ease:'back.out(3)', onUpdate:kick}); });
document.addEventListener('pointerdown', () => { lastAct=performance.now(); }, {passive:true, capture:true});
/* An empty glass nudges the lever now and then, three times at most */
setInterval(() => {
  if(document.hidden || reduced() || S.mode!=='crear' || total() || SR || wiggles>=3 || performance.now()-lastAct<3500) return;
  wiggles++; gsap.to(V.tap,{keyframes:{wig:[0,-10,8,-5,3,0]}, duration:.8, ease:'none', onUpdate:kick});
}, 4200);
function placeLever(){
  const lh=$('#leverHit'); if(!lh) return;
  const on=S.mode==='crear' && V.tap.x>TAPX*.9, key=on?'on'+Math.round(V.tap.x):'off';
  if(key===leverKey) return; leverKey=key;
  if(!on){ lh.hidden=true; return; }
  lh.hidden=false;
  const m=svg.getScreenCTM(), sb=$('.stage').getBoundingClientRect();
  const a=pt(TAPX+145, TAPY-32).matrixTransform(m), b=pt(TAPX+255, TAPY+40).matrixTransform(m);
  let x=a.x-sb.left, y=a.y-sb.top, w=b.x-a.x, h=b.y-a.y;
  if(w<44){ x-=(44-w)/2; w=44; } if(h<44){ y-=(44-h)/2; h=44; }
  Object.assign(lh.style,{left:x.toFixed(1)+'px', top:y.toFixed(1)+'px', width:w.toFixed(1)+'px', height:h.toFixed(1)+'px'});
}
new ResizeObserver(() => { leverKey=''; kick(); }).observe(svg);

/* ---------- shake it yourself: drag the shaker, or shake the phone ---------- */
function shakeHit(){
  SK.energy++; SK.left=Math.max(SK.left,.55);
  V.frost=Math.min(1,V.frost+.05); V.mix=Math.min(.85,V.mix+.04); haptic(8);
  if(fiesta()){ const m=$('#shaker').getScreenCTM(), q=pt(Math.random()<.5?104:296, 134).matrixTransform(m); for(let i=0;i<3;i++) chips(q.x, q.y, mixColor(viewParts())); }
  kick();
}
svg.addEventListener('pointerdown', e => {
  if(!SK.on || e.button>0) return;
  drag={id:e.pointerId, x:e.clientX, y:e.clientY, lx:e.clientX, ly:e.clientY, lt:performance.now(), v:0, peak:0, moved:false, sc:1/svg.getScreenCTM().a};
  try{ svg.setPointerCapture(e.pointerId); }catch(_){}
});
svg.addEventListener('pointermove', e => {
  if(!drag || e.pointerId!==drag.id || !SK.on) return;
  const dx=e.clientX-drag.x, dy=e.clientY-drag.y;
  if(!drag.moved){ if(Math.hypot(dx,dy)<6) return; drag.moved=true; SK.hand=true; gsap.killTweensOf(V.sk); V.sk.a=0; }
  V.sk.x=Math.max(-70,Math.min(70,dx*drag.sc*.85));
  V.sk.y=-44+Math.max(-70,Math.min(46,dy*drag.sc*.9));
  V.sk.r=-32+Math.max(-24,Math.min(24,dx*drag.sc*.3));
  const now=performance.now(), dt=Math.max(4,now-drag.lt)/1000;
  const vx=(e.clientX-drag.lx)/dt, vy=(e.clientY-drag.ly)/dt, v=Math.abs(vy)>=Math.abs(vx)?vy:vx;
  drag.peak=Math.max(drag.peak, Math.abs(v));
  if(drag.v && Math.sign(v)!==Math.sign(drag.v) && drag.peak>320){ shakeHit(); drag.peak=0; }
  if(Math.abs(v)>30) drag.v=v;
  drag.lx=e.clientX; drag.ly=e.clientY; drag.lt=now; kick();
});
function endDrag(e){
  if(!drag || (e && e.pointerId!==drag.id)) return;
  const moved=drag.moved; drag=null; if(!moved) return;
  dragEnded=true; setTimeout(() => { dragEnded=false; }, 60);
  SK.hand=false; if(!SK.on) return;
  SK.left=Math.max(SK.left,.3);
  gsap.to(V.sk,{x:0, y:-44, r:-32, duration:.28, ease:'power2.out', onUpdate:kick});
  gsap.to(V.sk,{a:SK.F?15:12, duration:.15, onUpdate:kick});
}
svg.addEventListener('pointerup', endDrag); svg.addEventListener('pointercancel', endDrag);
function onMotion(e){
  if(!SK.on) return; const a=e.acceleration; if(!a || a.x==null) return;
  const m=Math.hypot(a.x, a.y||0, a.z||0), now=performance.now();
  if(m>13 && now-SK.lastHit>140){ SK.lastHit=now; shakeHit(); V.sk.a=Math.min(22, (V.sk.a||0)+3); }
}
function addMotion(){ if(addMotion.done) return; addMotion.done=true; addEventListener('devicemotion', onMotion, {passive:true}); }
const MOTION_ASK = !!(window.DeviceMotionEvent && typeof DeviceMotionEvent.requestPermission==='function');
if(window.DeviceMotionEvent && !MOTION_ASK) addMotion();
function askMotion(){
  if(!MOTION_ASK) return;
  DeviceMotionEvent.requestPermission().then(r => {
    if(r==='granted'){ motionOK=true; addMotion(); if(SK.on) SK.left=Math.max(SK.left,2.4); flash(TX.motionOn, 3000); }
    else flash(TX.motionOff, 4000);
  }).catch(() => {});
}
function coach(){
  const touch=matchMedia('(pointer:coarse)').matches;
  const act=(touch && MOTION_ASK && !motionOK) ? {label:TX.usePhone, action:'motion'} : null;
  flash(touch ? TX.coachTouch : TX.coachMouse, 5500, act);
}

/* ---------- the colour of the drink, the sticker, the lever, per frame ---------- */
function drawWhimsy(tot, mixL){
  const has=tot>.05, key=(has?lin2hex(mixL):'0')+V.burst.toFixed(2);
  if(key!==washKey){ washKey=key; const w=$('#work').style;
    w.setProperty('--wash', has?lin2hex(linLerp(WASH0,mixL,.2+.12*V.burst)):'#EDEDEB');
    w.setProperty('--glow', has?lin2hex(linLerp(WHITE_L,mixL,.46+.34*V.burst)):'#F4F4F2');
    w.setProperty('--wall-light', has?lin2hex(capLum(linLerp(WALL0,mixL,.32+.2*V.burst),.06+.04*V.burst)):'#1D1D1B'); }
  const nm=(S.mode==='carta' ? preset(S.preset).n : S.name.trim());
  if(nm!==stkName){ stkName=nm; setSticker(nm); }
  const vis=!!nm && tot>.3 && V.tin.y<-200 && V.fillK>.9;
  if(vis && !stkVis){ stkVis=true; slap(); }
  else if(!vis && stkVis){ stkVis=false; gsap.to(V.stk,{o:0, duration:.15, onUpdate:kick}); }
  const st=$('#sticker'); st.setAttribute('opacity', V.stk.o.toFixed(2));
  st.setAttribute('transform', `translate(${G.cx} ${G.floor-34}) rotate(${V.stk.r.toFixed(1)}) scale(${(V.stk.s*V.stk.fit).toFixed(3)})`);
  placeLever();
}
function setSticker(nm){
  const t=$('#stkT'), r=$('#stkR'); t.textContent=nm||''; if(!nm) return;
  let w=0; try{ w=t.getComputedTextLength(); }catch(e){ w=nm.length*8; }
  const pad=10; r.setAttribute('x',(-w/2-pad).toFixed(1)); r.setAttribute('width',(w+pad*2).toFixed(1));
  V.stk.fit=Math.min(1, 124/(w+pad*2));
}
function slap(){
  if(reduced()){ Object.assign(V.stk,{o:1, s:1, r:-3}); return; }
  gsap.killTweensOf(V.stk);
  gsap.set(V.stk,{o:0, s:1.7, r:8});
  gsap.to(V.stk,{o:1, duration:.1, onUpdate:kick});
  gsap.to(V.stk,{s:1, r:-3, duration:.42, ease:'back.out(2.3)', onUpdate:kick});
}
document.fonts && document.fonts.ready.then(() => { stkName=null; kick(); });

/* ---------- the wall sways with the scroll, and the bottles clink ---------- */
function stepWhimsy(dt){
  if(SK.on){ SK.total+=dt; if(!SK.hand) SK.left-=dt;
    V.frost=Math.min(1, V.frost+dt*1.15); V.mix=Math.min(.85, V.mix+dt*1.05);
    if(SK.left<=0 || SK.total>6) endShakeLoop(false);
    kick(); }
  const live=fiesta() && S.mode==='crear';
  scrollVel*=Math.exp(-dt*9);
  const tgt=live ? Math.max(-9,Math.min(9,-scrollVel*.0065)) : 0;
  for(let i=0;i<2;i++){ const h=dt/2; swayV+=((tgt-swayX)*170-swayV*11)*h; swayX+=swayV*h; }
  const wl=$('.wall');
  if(Math.abs(swayX)>.04 || Math.abs(swayV)>.4){
    if(wl){ wl.style.setProperty('--sway', swayX.toFixed(2)+'deg');
      const dir=Math.sign(swayV);
      if(live && dir && dir!==lastSwayDir && Math.abs(swayX)>3.2){ wl.classList.remove('clink'); void wl.offsetWidth; wl.classList.add('clink'); }
      lastSwayDir=dir; }
    kick();
  } else if(swayX!==0){ swayX=0; swayV=0; if(wl) wl.style.setProperty('--sway','0deg'); }
}

/* ---------- fiesta switch ---------- */
function applyFiesta(){
  const on=fiesta(); document.body.classList.toggle('fiesta', on);
  const sw=$('#fsw'); if(sw){ sw.setAttribute('aria-checked', String(FIESTA_ON && !reduced())); sw.disabled=reduced(); if(reduced()) sw.title=TX.lessMotion; }
  if(!on) document.querySelectorAll('.bt').forEach(b => b.style.removeProperty('--lean'));
  kick();
}
RM.addEventListener && RM.addEventListener('change', applyFiesta);

/* ---------- the drink card: drawn on a canvas, shared as a picture ---------- */
let shareFile=null, shareURL=null;
const slugify = w => w.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||TX.slug;
function loadImg(src){ return new Promise((res,rej) => { const i=new Image(); i.onload=() => res(i); i.onerror=rej; i.src=src; }); }
function cardGlassSVG(){
  const parts=S.parts, t=parts.reduce((a,[,v]) => a+v, 0), surf=G.floor-t*UNIT, mixed=S.mixed || S.mode==='carta';
  const inner=`${wallX(G.top,-1)+4},${G.top} ${wallX(G.floor,-1)+4},${G.floor} ${wallX(G.floor,1)-4},${G.floor} ${wallX(G.top,1)-4},${G.top}`;
  const outline=`M${wallX(G.top,-1)} ${G.top} L${wallX(G.floor+10,-1).toFixed(1)} ${G.floor+10} L${wallX(G.floor+10,1).toFixed(1)} ${G.floor+10} L${wallX(G.top,1)} ${G.top}`;
  let liq='';
  if(mixed) liq=`<rect x="90" y="${surf.toFixed(1)}" width="220" height="${(G.floor+12-surf).toFixed(1)}" fill="${mixColor(parts)}"/><rect x="${G.x0}" y="${(surf-3).toFixed(1)}" width="${G.w}" height="9" rx="4.5" fill="#FFFFFF" opacity=".85"/>`;
  else { let y=G.floor+8; parts.forEach(([id,v],i) => { const h=v*UNIT+(i===0?8:0); y-=h; liq+=`<rect x="90" y="${y.toFixed(1)}" width="220" height="${(h+.6).toFixed(1)}" fill="${ING[id].c}"/>`; }); }
  let ice=''; ICE.forEach(c => { const hs=c.sz/2; ice+=`<g transform="translate(${G.cx+c.dx} ${(surf-c.sz*.22).toFixed(1)}) rotate(${c.rot})"><rect x="${-hs}" y="${-hs}" width="${c.sz}" height="${c.sz}" rx="5" fill="#FFFFFF" fill-opacity=".62" stroke="#0E0E0C" stroke-opacity=".3" stroke-width="1.3"/></g>`; });
  const rb=G.top+13;
  const rim=S.rim!=='no' ? `<defs><pattern id="g" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="${RIMS[S.rim].c}"/><circle cx="1.5" cy="1.5" r="1.1" fill="#0E0E0C" opacity=".28"/><circle cx="4.5" cy="4.2" r=".9" fill="#0E0E0C" opacity=".16"/></pattern></defs><polygon points="${wallX(G.top,-1)-2},${G.top} ${(wallX(rb,-1)-2).toFixed(1)},${rb} ${(wallX(rb,1)+2).toFixed(1)},${rb} ${wallX(G.top,1)+2},${G.top}" fill="url(#g)" stroke="#0E0E0C" stroke-width="1.5" stroke-linejoin="round"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="60 20 300 300" width="900" height="900"><defs><clipPath id="in"><polygon points="${inner}"/></clipPath></defs><polygon points="${inner}" fill="#FFFFFF" opacity=".7"/><g clip-path="url(#in)">${liq}${t?ice:''}</g><path d="${outline}" fill="none" stroke="#0E0E0C" stroke-width="3.5" stroke-linejoin="round"/>${rim}${t?garnishMarkup(S.gar):''}</svg>`;
}
function wrapItems(x, items, max){ const out=[]; let ln=''; items.forEach(it => { const t=ln?ln+'  ·  '+it:it; if(x.measureText(t).width>max && ln){ out.push(ln); ln=it; } else ln=t; }); if(ln) out.push(ln); return out; }
async function drawCard(name){
  const W=1080, H=1350, c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const F='Outfit, system-ui, sans-serif';
  try{ await Promise.all(['400 30px Outfit','500 30px Outfit','600 72px Outfit'].map(f => document.fonts.load(f))); }catch(_){}
  const parts=S.parts, mixL=mixLin(parts);
  const wash=lin2hex(linLerp(WASH0,mixL,.24)), glow=lin2hex(linLerp(WHITE_L,mixL,.62));
  x.fillStyle=wash; x.fillRect(0,0,W,H);
  const g=x.createRadialGradient(540,540,30,540,540,500); g.addColorStop(0,glow); g.addColorStop(1,wash); x.fillStyle=g; x.fillRect(0,150,W,1070);
  x.fillStyle='#0E0E0C'; x.fillRect(0,0,W,150);
  try{ const logo=await loadImg(ASSETS+'img/logo-lockup-white.svg'); x.drawImage(logo, 72, 40, 161, 70); }catch(_){}
  x.fillStyle='#A9A9A4'; x.font=`500 30px ${F}`; x.textAlign='right'; x.textBaseline='alphabetic'; x.fillText(TX.cardTitle, W-72, 88);
  const gi=await loadImg('data:image/svg+xml;charset=utf-8,'+encodeURIComponent(cardGlassSVG()));
  x.drawImage(gi, 180, 165, 720, 720);
  let fs=76; x.font=`600 ${fs}px ${F}`; while(x.measureText(name).width>860 && fs>40){ fs-=4; x.font=`600 ${fs}px ${F}`; }
  const tw=x.measureText(name).width, bw=tw+fs*.56, bh=fs*1.3;
  x.save(); x.translate(540, 935); x.rotate(-1.5*Math.PI/180); x.fillStyle='#0E0E0C'; x.fillRect(-bw/2, -bh/2, bw, bh);
  x.fillStyle='#FFFFFF'; x.textAlign='center'; x.textBaseline='middle'; x.fillText(name, 0, fs*.04); x.restore();
  x.textAlign='center'; x.textBaseline='alphabetic'; x.fillStyle='#55554F'; x.font=`400 30px ${F}`;
  x.fillText(cap(tasting(parts)), 540, 1040);
  x.fillStyle='#0E0E0C'; x.font=`500 28px ${F}`;
  wrapItems(x, parts.map(([id,v]) => `${nm(id)} ${ml(v)} ml`), 940).slice(0,3).forEach((ln,i) => x.fillText(ln, 540, 1092+i*40));
  x.fillStyle='#0E0E0C'; x.fillRect(0,1220,W,130);
  x.textAlign='left'; x.fillStyle='#FFFFFF'; x.font=`600 30px ${F}`; x.fillText('Elixir on Tap', 72, 1276);
  x.fillStyle='#A9A9A4'; x.font=`400 24px ${F}`; x.fillText(TX.cardLegal, 72, 1314);
  x.textAlign='right'; x.fillStyle='#FFFFFF'; x.font=`500 28px ${F}`; x.fillText('@elixirpanama', W-72, 1296);
  return await new Promise(r => c.toBlob(r, 'image/png'));
}
async function openShare(){
  const d=$('#share'); if(!d || d.open) return;
  finishScene();
  const name=(S.mode==='carta' ? preset(S.preset).n : (S.name.trim()||suggestions()[0]||TX.myCocktail));
  const img=$('#shareImg'); img.removeAttribute('src'); img.alt=TX.cardAlt(name);
  d.querySelector('.share-add').hidden = S.barra.length>=4 || (S.mode==='crear' && total()<6);
  d.querySelector('[data-action="share-go"]').hidden = true;
  shareFile=null; d.showModal();
  try{
    const blob=await drawCard(name); if(shareURL) URL.revokeObjectURL(shareURL);
    shareURL=URL.createObjectURL(blob); img.src=shareURL;
    shareFile=new File([blob], slugify(name)+'.png', {type:'image/png'});
    d.querySelector('[data-action="share-go"]').hidden = !(navigator.canShare && navigator.canShare({files:[shareFile]}));
  }catch(err){ console.error(err); }
}
function shareCard(){ if(!shareFile) return; navigator.share({files:[shareFile], title:shareFile.name.replace(/\.png$/,''), text:TX.shareText}).catch(() => {}); }
function saveCard(){ if(!shareURL) return; const a=document.createElement('a'); a.href=shareURL; a.download=shareFile?shareFile.name:TX.slug+'.png'; document.body.appendChild(a); a.click(); a.remove(); }
$('#share').addEventListener('click', e => { if(e.target===e.currentTarget) e.currentTarget.close(); });

/* The frame loop: GSAP's ticker, drawing only while something moves */
gsap.ticker.add((time, dtMs) => { const dt=Math.min(dtMs,50)/1000; step(dt, time*1000); if(idle<30){ draw(time*1000); idle++; } });

/* ---------- review states: #carta (default), #crear, #pared (#crear, scrolled to the wall on a phone),
   #mezclar, #barra, plus #sorpresa (pulls the lever) and #tarjeta (opens the drink card) ---------- */
function demo(){
  let h=location.hash.slice(1); const review=['carta','crear','pared','mezclar','barra'].includes(h); const toWall=h==='pared'; if(toWall) h='crear';
  finishScene(); if(P) endPour(); clearFlyers(); draft=null; undo=null;
  if(h==='sorpresa' || h==='tarjeta'){
    S.barra=EOT.barra; startKind('margarita');
    if(h==='tarjeta'){ S.parts=[['tequila',3],['maracuya',3.5],['limon',1],['mango',2.5]]; S.rim='tajin'; S.gar='limon'; S.name=RITA.maracuya; S.mixed=true; }
    renderAll(); syncInstant(); kick();
    setTimeout(h==='sorpresa'?surprise:openShare, 600); return;
  }
  const add=id => { const p=preset(id); S.barra.push({n:p.n, parts:p.parts.map(x=>[...x]), rim:p.rim, gar:p.gar, pid:p.id}); };
  if(!review){
    const q=new URLSearchParams(location.search); S.barra=EOT.barra;
    if(q.get('empezar')==='crear'){ startKind('margarita'); renderAll(); syncInstant(); }
    else { loadPreset(preset(q.get('coctel'))?q.get('coctel'):'mango-rita'); renderAll(); syncInstant(); if(!reduced()){ V.order=[]; V.disp={}; V.rim.o=0; V.gar.o=0; V.ice.o=0; buildPreset(); } }
    kick(); return;
  }
  S.barra=[];
  if(h==='crear' || h==='barra' || h==='mezclar'){
    startKind('margarita'); S.parts=[['tequila',3],['maracuya',3.5],['limon',1]]; S.rim='tajin'; S.gar='limon';
    add('margarita'); add('pink');
    if(h==='barra'){ S.parts.push(['mango',2.5]); S.mixed=true; S.name=RITA.maracuya; S.barra.unshift({n:'Mango-Rita', parts:preset('mango-rita').parts.map(x=>[...x])}); S.barra.push({n:RITA.maracuya, parts:S.parts.map(x=>[...x]), custom:true}); }
    if(h==='mezclar') S.parts.push(['mango',2.5]);
    renderAll(); syncInstant();
    // Still frames for the deck's renders (reduced motion); live, these play as animations
    if(h==='crear' && reduced()){ S.pouring='licor'; const f=flyer('licor'); Object.assign(f,{k:1, p:1, r:118, lastR:118, glug:.1}); Object.assign(FS,{on:true, id:'licor', ft:0, fb:1}); V.wave=1.6; V.phase=2; splashFrozen(ING.licor.c); }
    if(h==='mezclar'){
      if(reduced()){ Object.assign(V.sk,{y:-44, r:-32, a:12, ph:Math.PI*.3}); V.tin.y=0; V.frost=.7; V.mix=.55; V.labelsO=0; V.gar.o=0; shaking=true; }
      else { S.mixed=true; renderLive(); shake(); }
    }
  } else { loadPreset('mango-rita'); add('margarita'); add('pink'); renderAll(); syncInstant(); if(!reduced()){ V.order=[]; V.disp={}; V.rim.o=0; V.gar.o=0; V.ice.o=0; buildPreset(); } }
  EOT.set(S.barra, -1, {persist:false, from:'mixer'});
  if(h==='barra') EOT.openQuote({step:1});
  // on a phone the glass is pinned, so show the wall right under it
  if(toWall) setTimeout(() => { const st=$('.stage'); if(getComputedStyle(st).position!=='sticky') return;
    scrollTo(0, $('.wall').getBoundingClientRect().top+scrollY-st.offsetHeight+4); kick(); }, 250);
  kick();
}
function splashFrozen(c){ const s=surfaceY(); [[-26,-22,2.6],[-12,-34,2],[14,-28,2.4],[27,-15,1.8],[4,-44,1.6]].forEach(([dx,dy,r]) => drops.push({x:G.cx+2+dx, y:s+dy, vx:0, vy:0, t:0, life:1e9, c, r})); }
applyFiesta();
initScene();
EOT.onChange((b, fresh, from) => { if(from==='mixer') return; S.barra=b; renderBarra(); renderCard(); });
window.addEventListener('hashchange', demo);
demo();
