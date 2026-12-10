/* Elixir on Tap · shared bar data: the pantry, the classics and the colour maths.
   Used by the home page and by Arma tu Barra. Everything here is a stand-in until
   Elixir sends its own: src 'post' = named in Elixir's posts, 'foto' = seen in their
   photos, 'supuesto' = our guess. One part is 15 ml; 10 parts fill a 150 ml drink. */

const ING = {
  tequila:   {n:'Tequila', en:'Tequila', c:'#E9DDB0', g:'licor', alc:1, d:0, a:0, src:'post', sh:'agave'},
  mezcal:    {n:'Mezcal', en:'Mezcal', c:'#D9CFAE', g:'licor', alc:1, d:0, a:0, src:'supuesto', sh:'agave'},
  vodka:     {n:'Vodka', en:'Vodka', c:'#E4EBEE', g:'licor', alc:1, d:0, a:0, src:'post', sh:'tall'},
  ronblanco: {n:'Ron blanco', en:'White rum', c:'#ECEFE8', g:'licor', alc:1, d:0, a:0, src:'supuesto', sh:'tall'},
  ronanejo:  {n:'Ron añejo', en:'Aged rum', c:'#B8732E', g:'licor', alc:1, d:1, a:0, src:'supuesto', sh:'round'},
  seco:      {n:'Seco', en:'Seco', c:'#E9EEEB', g:'licor', alc:1, d:0, a:0, src:'supuesto', sh:'tall'},
  ginebra:   {n:'Ginebra', en:'Gin', c:'#E3ECF1', g:'licor', alc:1, d:0, a:0, src:'supuesto', sh:'square'},
  vino:      {n:'Vino tinto', en:'Red wine', c:'#6B1A2B', g:'licor', alc:1, d:1, a:1, src:'post', sh:'wine'},
  vinoblanco:{n:'Vino blanco', en:'White wine', c:'#EADB93', g:'licor', alc:1, d:1, a:1, src:'supuesto', sh:'wine'},
  espumante: {n:'Espumante', en:'Sparkling wine', c:'#F1E4AA', g:'licor', alc:1, d:1, a:1, src:'supuesto', sh:'sparkling', fizz:1},
  /* Liqueurs and aperitivos: every one keeps in a keg for days. Cream liqueurs stay out: dairy curdles on tap */
  licor:     {n:'Licor de naranja', en:'Orange liqueur', c:'#F3B04A', g:'aperitivo', alc:1, d:2, a:0, src:'supuesto', sh:'round'},
  curacao:   {n:'Curaçao azul', en:'Blue curaçao', c:'#1F7AE0', g:'aperitivo', alc:1, d:3, a:0, src:'supuesto', sh:'tall'},
  cafe:      {n:'Licor de café', en:'Coffee liqueur', c:'#3A2418', g:'aperitivo', alc:1, d:3, a:0, src:'supuesto', sh:'round'},
  amaretto:  {n:'Amaretto', en:'Amaretto', c:'#A8541C', g:'aperitivo', alc:1, d:3, a:0, src:'supuesto', sh:'square'},
  durazno:   {n:'Licor de durazno', en:'Peach liqueur', c:'#F7C59F', g:'aperitivo', alc:1, d:3, a:0, src:'supuesto', sh:'round'},
  sauco:     {n:'Licor de saúco', en:'Elderflower liqueur', c:'#EDE3B0', g:'aperitivo', alc:1, d:3, a:0, src:'supuesto', sh:'square'},
  aperitivo: {n:'Aperitivo amargo', en:'Bitter aperitivo', c:'#E4572E', g:'aperitivo', alc:1, d:2, a:1, src:'supuesto', sh:'tall'},
  vermutrojo:{n:'Vermut rojo', en:'Sweet vermouth', c:'#8A3A1E', g:'aperitivo', alc:1, d:2, a:1, src:'supuesto', sh:'wine'},
  vermutseco:{n:'Vermut seco', en:'Dry vermouth', c:'#E6DFB8', g:'aperitivo', alc:1, d:0, a:1, src:'supuesto', sh:'wine'},
  soda:      {n:'Soda', en:'Soda', c:'#D8ECF2', g:'mezcla', alc:0, d:0, a:0, src:'post', sh:'soda', fizz:1},
  tonica:    {n:'Agua tónica', en:'Tonic', c:'#E1F0F0', g:'mezcla', alc:0, d:1, a:0, src:'supuesto', sh:'soda', fizz:1},
  toronja:   {n:'Soda de toronja', en:'Grapefruit soda', c:'#F5B3A1', g:'mezcla', alc:0, d:1, a:1, src:'supuesto', sh:'soda', fizz:1},
  ginger:    {n:'Ginger beer', en:'Ginger beer', c:'#E0BF7A', g:'mezcla', alc:0, d:1, a:0, src:'supuesto', sh:'stubby', fizz:1},
  coco:      {n:'Agua de coco', en:'Coconut water', c:'#EFEBDF', g:'mezcla', alc:0, d:1, a:0, src:'supuesto', sh:'stubby'},
  mango:     {n:'Mango', en:'Mango', c:'#F2A93B', g:'fruta', alc:0, d:2, a:0, src:'post', sh:'jug'},
  limon:     {n:'Limón', en:'Lime', c:'#CFE07A', g:'fruta', alc:0, d:0, a:3, src:'post', sh:'carafe'},
  maracuya:  {n:'Maracuyá', en:'Passion fruit', c:'#F2C230', g:'fruta', alc:0, d:1, a:2, src:'supuesto', sh:'jug'},
  sandia:    {n:'Sandía', en:'Watermelon', c:'#F06A7A', g:'fruta', alc:0, d:2, a:0, src:'post', sh:'carafe'},
  cereza:    {n:'Cereza', en:'Cherry', c:'#B3143B', g:'fruta', alc:0, d:2, a:1, src:'post', sh:'jug'},
  jamaica:   {n:'Jamaica', en:'Hibiscus', c:'#9B1B4A', g:'fruta', alc:0, d:1, a:2, src:'post', sh:'carafe'},
  tropical:  {n:'Frutos tropicales', en:'Tropical fruit', s:'Tropical', sen:'Tropical', c:'#F7A35C', g:'fruta', alc:0, d:2, a:1, src:'post', sh:'jug'},
  pina:      {n:'Piña', en:'Pineapple', c:'#F4D35E', g:'fruta', alc:0, d:2, a:1, src:'foto', sh:'carafe'},
  fresa:     {n:'Fresa', en:'Strawberry', c:'#E5484D', g:'fruta', alc:0, d:2, a:1, src:'foto', sh:'jug'},
  naranja:   {n:'Naranja', en:'Orange', c:'#F59E2C', g:'fruta', alc:0, d:1, a:1, src:'foto', sh:'carafe'},
  manzana:   {n:'Manzana', en:'Apple', c:'#E8D28A', g:'fruta', alc:0, d:2, a:1, src:'supuesto', sh:'jug'},
  miel:      {n:'Miel', en:'Honey', c:'#E3B34A', g:'dulce', alc:0, d:3, a:0, src:'post', sh:'syrup'},
  agave:     {n:'Agave', en:'Agave', c:'#E9C46A', g:'dulce', alc:0, d:3, a:0, src:'supuesto', sh:'syrup'},
  vainilla:  {n:'Vainilla', en:'Vanilla', c:'#F3E7C9', g:'dulce', alc:0, d:2, a:0, src:'post', sh:'syrup'},
  sirope:    {n:'Sirope simple', en:'Simple syrup', s:'Sirope', c:'#F4F1EA', g:'dulce', alc:0, d:3, a:0, src:'supuesto', sh:'syrup'},
  raspadura: {n:'Raspadura', en:'Raspadura', c:'#9A5B24', g:'dulce', alc:0, d:3, a:0, src:'supuesto', sh:'syrup'},
  granadina: {n:'Granadina', en:'Grenadine', c:'#C8102E', g:'dulce', alc:0, d:3, a:1, src:'supuesto', sh:'syrup'},
  hinojo:    {n:'Hinojo', en:'Fennel', c:'#C8D8A0', g:'toque', alc:0, d:0, a:0, src:'post', sh:'dropper'},
  albahaca:  {n:'Albahaca', en:'Basil', c:'#7FB069', g:'toque', alc:0, d:0, a:0, src:'post', sh:'dropper'},
  mar:       {n:'Esencia de mar', en:'Sea-salt essence', c:'#BFE3E8', g:'toque', alc:0, d:0, a:0, src:'post', sh:'dropper'},
  canela:    {n:'Canela', en:'Cinnamon', c:'#A0612E', g:'toque', alc:0, d:1, a:0, src:'supuesto', sh:'dropper'},
  menta:     {n:'Hierbabuena', en:'Mint', s:'Hierba&shy;buena', c:'#5E9E5A', g:'toque', alc:0, d:0, a:0, src:'foto', sh:'dropper'},
  jengibre:  {n:'Jengibre', en:'Ginger', c:'#E8C872', g:'toque', alc:0, d:0, a:0, src:'supuesto', sh:'dropper'},
  jalapeno:  {n:'Jalapeño', en:'Jalapeño', c:'#6FA83A', g:'toque', alc:0, d:0, a:0, src:'supuesto', sh:'dropper'},
  angostura: {n:'Angostura', en:'Angostura', c:'#7A2E1E', g:'toque', alc:0, d:0, a:0, src:'supuesto', sh:'dropper'}
};
const GROUPS = [['licor','Destilados y vinos'],['aperitivo','Licores y aperitivos'],['mezcla','Mezcladores'],['fruta','Frutas y jugos'],['dulce','Para endulzar'],['toque','Toques']];
const RIMS = {sal:{n:'Sal', en:'Salt', c:'#FFFFFF', src:'post'}, tajin:{n:'Tajín', en:'Tajín', c:'#C2452D', src:'supuesto'}, azucar:{n:'Azúcar', en:'Sugar', c:'#F6F1E4', src:'supuesto'}, no:{n:'Sin escarchado', en:'No rim', s:'Ninguno', sen:'None'}};
const GARNISH = {limon:{n:'Rueda de limón', en:'Lime wheel', s:'Limón', sen:'Lime', src:'foto'}, naranja:{n:'Naranja seca', en:'Dried orange', s:'Naranja', sen:'Orange', src:'foto'}, pina:{n:'Gajo de piña', en:'Pineapple wedge', s:'Piña', sen:'Pineapple', src:'supuesto'}, fresa:{n:'Fresa', en:'Strawberry', src:'supuesto'}, cereza:{n:'Cereza', en:'Cherry', src:'supuesto'}, menta:{n:'Hierbabuena', en:'Mint sprig', sen:'Mint', src:'foto'}, romero:{n:'Romero', en:'Rosemary', src:'supuesto'}, pepino:{n:'Pepino', en:'Cucumber', src:'supuesto'}, no:{n:'Sin decoración', en:'No garnish', s:'Ninguna', sen:'None'}};

/* Our rules until the owner sets them: the spirits each type takes, and the most alcohol in it (of 10 parts).
   n/s/art are the Spanish name, chip and article; en/enl/arten the English ones. */
const KINDS = {
  margarita:{n:'Margarita', en:'Margarita', enl:'Margarita', arten:'a margarita', base:'tequila', spirits:['tequila','mezcal'], alcMax:4, rim:true, art:'una margarita'},
  sangria:  {n:'Sangría', en:'Sangría', enl:'Sangría', arten:'a sangría', base:'vino', spirits:['vino','vinoblanco','espumante'], alcMax:6, rim:false, art:'una sangría'},
  vodka:    {n:'Con vodka', en:'Vodka', enl:'Vodka cocktail', arten:'a vodka cocktail', s:'Vodka', base:'vodka', spirits:['vodka','espumante'], alcMax:3, rim:true, art:'un coctel con vodka'},
  ron:      {n:'Con ron', en:'Rum', enl:'Rum cocktail', arten:'a rum cocktail', s:'Ron', base:'ronblanco', spirits:['ronblanco','ronanejo','seco'], alcMax:3, rim:true, art:'un coctel con ron'},
  ginebra:  {n:'Con ginebra', en:'Gin', enl:'Gin cocktail', arten:'a gin cocktail', s:'Ginebra', base:'ginebra', spirits:['ginebra','espumante'], alcMax:3, rim:false, art:'un coctel con ginebra'},
  soda:     {n:'Sin alcohol', en:'Alcohol-free', enl:'Alcohol-free', arten:'an alcohol-free drink', base:'soda', spirits:[], alcMax:0, rim:true, art:'un coctel sin alcohol'}
};
/* Liqueurs and aperitivos go in every type with alcohol, and count toward its limit */
const LIQUEURS = Object.keys(ING).filter(id => ING[id].g === 'aperitivo');
Object.values(KINDS).forEach(k => { if(k.alcMax) k.spirits.push(...LIQUEURS); });
const MAX = 10, MAX_FLAVORS = 4, RATE = 2, PART_ML = 15;

/* The menu. Names and descriptions are Elixir's; the parts are our guess. */
const PRESETS = [
  {id:'mango-rita', n:'Mango-Rita', kind:'margarita', d:'Tequila, mango, limón y sal', den:'Tequila, mango, lime and salt', parts:[['tequila',3],['mango',5],['limon',2]], rim:'sal', gar:'limon'},
  {id:'margarita', n:'Margarita', kind:'margarita', d:'La de la barra de bienvenida', den:'The welcome-bar classic', parts:[['tequila',3],['licor',1],['limon',4],['agave',2]], rim:'sal', gar:'limon'},
  {id:'baby-rita', n:'Baby-Rita', kind:'soda', d:'La Mango-Rita, sin alcohol', den:'The Mango-Rita, alcohol-free', parts:[['mango',6],['limon',3],['soda',1]], rim:'sal', gar:'limon'},
  {id:'spooky', n:'Spooky Sangría', kind:'sangria', d:'Sangría tinta de temporada', den:'A seasonal red sangría', parts:[['vino',6],['naranja',2],['manzana',1.5],['canela',.5]], rim:'no', gar:'naranja'},
  {id:'sea-salt', n:'Sea-Salt Ice Cream', kind:'vodka', d:'Vodka, frutos tropicales, vainilla y esencia de mar', den:'Vodka, tropical fruit, vanilla and sea-salt essence', parts:[['vodka',3],['tropical',4],['vainilla',2],['mar',1]], rim:'no', gar:'no'},
  {id:'pink', n:'Pink Elephants', kind:'soda', d:'Soda de sandía, hinojo, albahaca y miel', den:'Watermelon soda with fennel, basil and honey', parts:[['soda',4],['sandia',4],['hinojo',.5],['albahaca',.5],['miel',1]], rim:'no', gar:'menta'},
  {id:'cherry', n:'Cherry & Jamaica', kind:'soda', d:'Soda artesanal de cereza y flor de jamaica', den:'Craft cherry and hibiscus soda', parts:[['soda',4],['jamaica',3],['cereza',3]], rim:'no', gar:'cereza'}
];

/* Colour: drinks mix in linear light, so a red and a yellow make a believable orange */
function hex2lin(h){ return [1,3,5].map(i => { const v=parseInt(h.slice(i,i+2),16)/255; return v<=.04045 ? v/12.92 : Math.pow((v+.055)/1.055,2.4); }); }
function lin2hex(c){ return '#'+c.map(v => { v = v<=.0031308 ? v*12.92 : 1.055*Math.pow(v,1/2.4)-.055; return Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0'); }).join(''); }
const LIN = Object.fromEntries(Object.entries(ING).map(([id,x]) => [id, hex2lin(x.c)]));
function mixLin(parts){ const t=parts.reduce((a,[,v])=>a+v,0); const acc=[0,0,0]; if(!t) return [1,1,1]; parts.forEach(([id,v]) => LIN[id].forEach((x,i) => acc[i]+=x*v/t)); return acc; }
const mixColor = parts => lin2hex(mixLin(parts));
const isDry = parts => !parts.some(([id]) => ING[id].alc);
const preset = id => PRESETS.find(p => p.id===id);
