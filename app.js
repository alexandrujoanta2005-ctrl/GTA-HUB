import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import {SUPABASE_URL,SUPABASE_ANON_KEY,ADMIN_EMAIL} from './config.js';
const $=id=>document.getElementById(id);
// Pe telefoane, meniul lateral pornește închis; utilizatorul îl deschide din butonul ☰.
if (window.matchMedia('(max-width: 850px)').matches) { $('sidebar')?.classList.add('closed'); document.body.classList.remove('menu-open'); }
const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL) && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes('YOUR_');
const db = configured ? createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
let user=null,adminType='games',games=[],codes=[],guides=[],vehicles=[],tips=[],gameMedia=[],pcControls=[{key:'WASD',action:'deplasare / condus'},{key:'Space',action:'frână de mână'},{key:'F',action:'intră/ieși din vehicul'},{key:'V',action:'schimbă perspectiva camerei'},{key:'Tab',action:'roata armelor'}],favorites=(()=>{try{return JSON.parse(localStorage.getItem('gtaHubLocalFavorites')||'[]')}catch{return []}})(),activeCodeCategory='all',showOnlyFavorites=false,editingRowId=null;
const localGtaVCodes = [
{id:'local-gta5-01',game_id:'local-gta5',title:"Invincibilitate (5 minute)",code:"PAINKILLER",effect:"Devii invincibil timp de 5 minute.",platform:'PC'},
{id:'local-gta5-02',game_id:'local-gta5',title:"Viață și armură",code:"TURTLE",effect:"Reface sănătatea și armura la maximum.",platform:'PC'},
{id:'local-gta5-03',game_id:'local-gta5',title:"Crește nivelul de urmărire",code:"FUGITIVE",effect:"Adaugă un nivel de urmărire al poliției.",platform:'PC'},
{id:'local-gta5-04',game_id:'local-gta5',title:"Scade nivelul de urmărire",code:"LAWYERUP",effect:"Reduce nivelul de urmărire al poliției.",platform:'PC'},
{id:'local-gta5-05',game_id:'local-gta5',title:"Reîncarcă abilitatea specială",code:"POWERUP",effect:"Reîncarcă abilitatea specială a personajului.",platform:'PC'},
{id:'local-gta5-06',game_id:'local-gta5',title:"Toate armele",code:"TOOLUP",effect:"Primești arme și muniție.",platform:'PC'},
{id:'local-gta5-07',game_id:'local-gta5',title:"Muniție explozivă",code:"HIGHEX",effect:"Gloanțele provoacă explozii.",platform:'PC'},
{id:'local-gta5-08',game_id:'local-gta5',title:"Gloanțe incendiare",code:"INCENDIARY",effect:"Gloanțele aprind țintele.",platform:'PC'},
{id:'local-gta5-09',game_id:'local-gta5',title:"Lovituri corp la corp explozive",code:"HOTHANDS",effect:"Loviturile corp la corp provoacă explozii.",platform:'PC'},
{id:'local-gta5-10',game_id:'local-gta5',title:"Alergare rapidă",code:"CATCHME",effect:"Alergi mai repede.",platform:'PC'},
{id:'local-gta5-11',game_id:'local-gta5',title:"Înot rapid",code:"GOTGILLS",effect:"Înoți mai repede.",platform:'PC'},
{id:'local-gta5-12',game_id:'local-gta5',title:"Săritură foarte înaltă",code:"HOPTOIT",effect:"Poți sări mult mai sus.",platform:'PC'},
{id:'local-gta5-13',game_id:'local-gta5',title:"Parașută",code:"SKYDIVE",effect:"Primești o parașută.",platform:'PC'},
{id:'local-gta5-14',game_id:'local-gta5',title:"Skyfall",code:"SKYFALL",effect:"Te aruncă în cădere liberă de la înălțime.",platform:'PC'},
{id:'local-gta5-15',game_id:'local-gta5',title:"Mod beat",code:"LIQUOR",effect:"Activează efectul de ebrietate.",platform:'PC'},
{id:'local-gta5-16',game_id:'local-gta5',title:"Slow motion",code:"SLOWMO",effect:"Încetinește timpul; repetă pentru intensitate.",platform:'PC'},
{id:'local-gta5-17',game_id:'local-gta5',title:"Țintire în slow motion",code:"DEADEYE",effect:"Încetinește țintirea.",platform:'PC'},
{id:'local-gta5-18',game_id:'local-gta5',title:"Gravitație lunară",code:"FLOATER",effect:"Reduce gravitația.",platform:'PC'},
{id:'local-gta5-19',game_id:'local-gta5',title:"Mașini alunecoase",code:"SNOWDAY",effect:"Vehiculele pierd aderența.",platform:'PC'},
{id:'local-gta5-20',game_id:'local-gta5',title:"Schimbă vremea",code:"MAKEITRAIN",effect:"Schimbă tipul vremii.",platform:'PC'},
{id:'local-gta5-21',game_id:'local-gta5',title:"Spawn BMX",code:"BANDIT",effect:"Apare o bicicletă BMX.",platform:'PC'},
{id:'local-gta5-22',game_id:'local-gta5',title:"Spawn Buzzard",code:"BUZZOFF",effect:"Apare elicopterul Buzzard.",platform:'PC'},
{id:'local-gta5-23',game_id:'local-gta5',title:"Spawn Caddy",code:"HOLEIN1",effect:"Apare mașinuța de golf Caddy.",platform:'PC'},
{id:'local-gta5-24',game_id:'local-gta5',title:"Spawn Comet",code:"COMET",effect:"Apare mașina sport Comet.",platform:'PC'},
{id:'local-gta5-25',game_id:'local-gta5',title:"Spawn Duster",code:"FLYSPRAY",effect:"Apare avionul Duster.",platform:'PC'},
{id:'local-gta5-26',game_id:'local-gta5',title:"Spawn Limo",code:"VINEWOOD",effect:"Apare o limuzină.",platform:'PC'},
{id:'local-gta5-27',game_id:'local-gta5',title:"Spawn PCJ-600",code:"ROCKET",effect:"Apare motocicleta PCJ-600.",platform:'PC'},
{id:'local-gta5-28',game_id:'local-gta5',title:"Spawn Rapid GT",code:"RAPIDGT",effect:"Apare mașina Rapid GT.",platform:'PC'},
{id:'local-gta5-29',game_id:'local-gta5',title:"Spawn Sanchez",code:"OFFROAD",effect:"Apare motocicleta Sanchez.",platform:'PC'},
{id:'local-gta5-30',game_id:'local-gta5',title:"Spawn Stunt Plane",code:"BARNSTORM",effect:"Apare avionul acrobatic Mallard.",platform:'PC'},
{id:'local-gta5-31',game_id:'local-gta5',title:"Spawn Trashmaster",code:"TRASHED",effect:"Apare camionul de gunoi.",platform:'PC'},
{id:'local-gta5-32',game_id:'local-gta5',title:"Spawn Dodo (telefon în joc)",code:"1-999-398-4628",effect:"Apare hidroavionul Dodo; necesită deblocare. Introdu numărul în telefonul personajului.",platform:'PC'},
{id:'local-gta5-33',game_id:'local-gta5',title:"Spawn Duke O’Death (telefon în joc)",code:"1-999-332-8427",effect:"Apare Duke O’Death; necesită deblocare. Introdu numărul în telefonul personajului.",platform:'PC'},
{id:'local-gta5-34',game_id:'local-gta5',title:"Spawn Kraken (telefon în joc)",code:"1-999-282-2537",effect:"Apare submarinul Kraken; necesită deblocare. Introdu numărul în telefonul personajului.",platform:'PC'},
{id:'local-gta5-35',game_id:'local-gta5',title:"Director Mode (telefon în joc)",code:"1-999-578-25368",effect:"Deschide Director Mode prin telefonul personajului.",platform:'PC'},
{id:'local-gta5-36',game_id:'local-gta5',title:"Black Cellphone (telefon în joc)",code:"1-999-367-3767",effect:"Activează efectul Black Cellphone prin telefonul personajului.",platform:'PC'}
];
const rockstarGamesCatalog = [
{title:"Grand Theft Auto",year:"1997",genre:"Grand Theft Auto",platforms:""},
{title:"Grand Theft Auto 2",year:"1999",genre:"Grand Theft Auto",platforms:""},
{title:"Wild Metal",year:"2000",genre:"Acțiune / vehicule",platforms:""},
{title:"Grand Theft Auto III",year:"2001",genre:"Grand Theft Auto",platforms:""},
{title:"Grand Theft Auto: Vice City",year:"2002",genre:"Grand Theft Auto",platforms:""},
{title:"Midnight Club II",year:"2003",genre:"Curse",platforms:""},
{title:"Manhunt",year:"2003",genre:"Acțiune / stealth",platforms:""},
{title:"Red Dead Revolver",year:"2004",genre:"Western",platforms:""},
{title:"Grand Theft Auto: San Andreas",year:"2004",genre:"Grand Theft Auto",platforms:""},
{title:"Midnight Club 3: DUB Edition",year:"2005",genre:"Curse",platforms:""},
{title:"The Warriors",year:"2005",genre:"Acțiune",platforms:""},
{title:"Grand Theft Auto: Liberty City Stories",year:"2005",genre:"Grand Theft Auto",platforms:""},
{title:"Rockstar Games Presents Table Tennis",year:"2006",genre:"Sport",platforms:""},
{title:"Bully",year:"2006",genre:"Acțiune / aventură",platforms:""},
{title:"Grand Theft Auto: Vice City Stories",year:"2006",genre:"Grand Theft Auto",platforms:""},
{title:"Manhunt 2",year:"2007",genre:"Acțiune / stealth",platforms:""},
{title:"Grand Theft Auto IV",year:"2008",genre:"Grand Theft Auto",platforms:""},
{title:"Midnight Club: Los Angeles",year:"2008",genre:"Curse",platforms:""},
{title:"Grand Theft Auto: Chinatown Wars",year:"2009",genre:"Grand Theft Auto",platforms:""},
{title:"Beaterator",year:"2009",genre:"Muzică",platforms:""},
{title:"Red Dead Redemption",year:"2010",genre:"Western",platforms:""},
{title:"L.A. Noire",year:"2011",genre:"Investigație / aventură",platforms:""},
{title:"Max Payne 3",year:"2012",genre:"Acțiune",platforms:""},
{title:"Grand Theft Auto V",year:"2013",genre:"Grand Theft Auto",platforms:""},
{title:"Red Dead Redemption 2",year:"2018",genre:"Western",platforms:""},
{title:"Grand Theft Auto VI",year:"2026",genre:"Grand Theft Auto",platforms:"Lansat pentru PlayStation 5 și Xbox Series X|S"}
];
const tables={games:'games',codes:'codes',guides:'guides',vehicles:'vehicles',tips:'tips'};
const titles={games:'Jocuri',codes:'Coduri',guides:'Ghiduri',vehicles:'Vehicule',tips:'Sfaturi'};
const toast=m=>{$('toast').textContent=m;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),4500)};
const isAdmin=()=>user?.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadAll(){
 if(db){
  const pcSetting=await db.from('site_settings').select('value').eq('key','pc_controls_json').maybeSingle();
  const rockSetting=await db.from('site_settings').select('value').eq('key','rockstar_catalog_json').maybeSingle();if(!rockSetting.error&&rockSetting.data?.value){try{const parsed=JSON.parse(rockSetting.data.value);if(Array.isArray(parsed))rockstarGamesCatalog.splice(0,rockstarGamesCatalog.length,...parsed)}catch(e){console.warn('Catalog Rockstar invalid',e)}}
  if(!pcSetting.error && pcSetting.data?.value){try{const parsed=JSON.parse(pcSetting.data.value);if(Array.isArray(parsed))pcControls=parsed;}catch(e){console.warn('Setări Comenzi PC invalide',e)}}
  const mediaResult=await db.from('game_media').select('*').order('created_at',{ascending:false});
  if(!mediaResult.error)gameMedia=mediaResult.data||[];
  for(const k of Object.keys(tables)){
   const {data,error}=await db.from(tables[k]).select('*').order('created_at',{ascending:false});
   if(error){console.warn(error.message);continue;}
   const rows=data||[];
   if(k==='games')games=rows;
   else if(k==='codes')codes=rows;
   else if(k==='guides')guides=rows;
   else if(k==='vehicles')vehicles=rows;
   else if(k==='tips')tips=rows;
  }
 }
 // GTA V local informational catalog is always included, regardless of Supabase state.
 const gtaGame=games.find(g=>String(g.title||'').toLowerCase()==='grand theft auto v');
 const gtaGameId=gtaGame?.id || 'local-gta5';
 if(!gtaGame){
  games.unshift({id:'local-gta5',title:'Grand Theft Auto V',release_year:'2013',description:'Coduri Story Mode pentru PC.'});
 }
 const localRows=localGtaVCodes.map((c,i)=>({...c,id:`a7a50000-0000-4000-8000-${String(i+1).padStart(12,'0')}`,game_id:gtaGame?.id||null,local_game_id:'local-gta5'}));
 const localCodes=localRows.map(c=>c.code);
 codes=codes.filter(c=>!(String(c.game_id)===String(gtaGameId)&&c.platform==='PC') && !(c.platform==='PC'&&localCodes.includes(c.code)));
 codes=[...codes,...localRows];
 $('codeCount').textContent=codes.length;$('statGames').textContent=games.length;$('statCodes').textContent=codes.length;$('statGuides').textContent=guides.length;
 renderGames();renderRockstarGames();renderCodes();renderFavorites();renderPcControls();renderVehicles();renderSimple('tipsList',tips);fillGameFilter();
 if(isAdmin()&&tables[adminType])renderAdminRows();
}
const pcCategoryRo={
 'General':'Generale','Movement':'Mișcare','Combat':'Luptă','Weapons Select':'Selectarea armelor',
 'Vehicle General':'Comenzi generale vehicul','Cars / Bikes / Boats':'Mașini / Motociclete / Bărci',
 'Aircraft':'Aeronave','Submersibles':'Submersibile','Parachute':'Parașută',
 'Cellphone':'Telefon','GTA Online':'GTA Online','GTA Online Vehicles':'Vehicule GTA Online'
};
const pcActionRo={
 'Pause':'Pauză','Cycle Camera':'Schimbă perspectiva camerei','Radar Zoom / Multiplayer Information':'Zoom radar / informații multiplayer',
 'Toggle Special Ability':'Activează/dezactivează abilitatea specială','Character Selector':'Selector personaje',
 'Switch to Michael':'Schimbă la Michael','Switch to Franklin':'Schimbă la Franklin','Switch to Trevor':'Schimbă la Trevor',
 'Switch to GTA Online':'Intră în GTA Online','Interaction Menu':'Meniu de interacțiune','Start / Stop Recording':'Pornește/oprește înregistrarea',
 'Start / Stop Action Replay Recording':'Pornește/oprește reluarea acțiunii','Cancel Recording':'Anulează înregistrarea',
 'Rockstar Games Overlay':'Suprapunere Rockstar Games','Context Action':'Acțiune contextuală',
 'Move Forward':'Deplasare înainte','Move Back':'Deplasare înapoi','Move Left':'Deplasare la stânga','Move Right':'Deplasare la dreapta',
 'Sprint':'Alergare','Jump':'Săritură','Enter Vehicle':'Intră în vehicul','Stealth Mode':'Mod furișare','Look Behind (On Foot)':'Privește înapoi (pe jos)',
 'Aim Weapon / Lock-on':'Țintește arma / fixează ținta','Take Cover':'Adăpostește-te','Throw Grenade / Detonate Sticky Bombs':'Aruncă grenada / detonează bombele lipicioase',
 'Light Melee Attack':'Atac corp la corp ușor','Heavy Melee Attack':'Atac corp la corp puternic','Melee Dodge':'Evită atacul corp la corp',
 'Fire Weapon':'Trage cu arma','Reload':'Reîncarcă','Toggle Weapon Accessory':'Activează/dezactivează accesoriul armei',
 'Sniper / Camera Zoom In':'Mărește zoom-ul lunetei / camerei','Sniper / Camera Zoom Out':'Micșorează zoom-ul lunetei / camerei',
 'Accelerate':'Accelerează','Brake':'Frânează','Steer Left':'Virează la stânga','Steer Right':'Virează la dreapta',
 'Lean / Tilt Forward':'Înclină înainte','Lean / Tilt Backward':'Înclină înapoi','Fire Drive-by Weapon':'Trage cu arma din vehicul',
 'Aim Drive-by Weapon':'Țintește din vehicul','Handbrake':'Frână de mână','Horn':'Claxon','Bicycle Sprint':'Pedalează rapid',
 'Bicycle Front Brake':'Frâna din față a bicicletei','Override Driving Mouse Control (Hold)':'Preia controlul direcției cu mouse-ul (ține apăsat)',
 'Aircraft Throttle Up':'Accelerează aeronava','Aircraft Throttle Down':'Redu accelerația aeronavei','Aircraft Yaw Left':'Rotește aeronava la stânga',
 'Aircraft Yaw Right':'Rotește aeronava la dreapta','Aircraft Roll Left':'Înclină aeronava la stânga','Aircraft Roll Right':'Înclină aeronava la dreapta',
 'Aircraft Pitch Forward':'Înclină botul aeronavei în jos','Aircraft Pitch Back':'Ridică botul aeronavei','Aircraft Fire':'Trage cu arma aeronavei',
 'Aircraft Target Left':'Schimbă ținta la stânga','Aircraft Target Right':'Schimbă ținta la dreapta',
 'Landing Gear / VTOL Mode (Hold)':'Tren de aterizare / mod VTOL (ține apăsat)','Aircraft Grapple':'Cârligul aeronavei',
 'Toggle Aircraft Weapon Camera':'Schimbă camera armelor aeronavei','Override Aircraft Mouse Control (Hold)':'Preia controlul aeronavei cu mouse-ul (ține apăsat)',
 'Sub Throttle Up':'Accelerează submarinul','Sub Throttle Down':'Redu accelerația submarinului','Sub Hard Turn Left':'Viraj brusc la stânga',
 'Sub Hard Turn Right':'Viraj brusc la dreapta','Sub Turn Left':'Virează submarinul la stânga','Sub Turn Right':'Virează submarinul la dreapta',
 'Sub Pitch Forward':'Înclină submarinul înainte','Sub Pitch Back':'Înclină submarinul înapoi','Sub Ascend':'Urcă','Sub Descend':'Coboară',
 'Override Submersible Mouse Control (Hold)':'Preia controlul submarinului cu mouse-ul (ține apăsat)',
 'Parachute Pitch Forward':'Înclină parașuta înainte','Parachute Pitch Back':'Înclină parașuta înapoi','Parachute Turn Left':'Virează parașuta la stânga',
 'Parachute Turn Right':'Virează parașuta la dreapta','Parachute Deploy':'Deschide parașuta','Parachute Detach':'Detașează parașuta',
 'Parachute Brake Left':'Frânează la stânga','Parachute Brake Right':'Frânează la dreapta','Parachute Precision Control':'Control precis al parașutei',
 'Parachute Smoke':'Fum parașută','Use Phone':'Folosește telefonul','Phone Up':'Telefon: sus','Phone Down':'Telefon: jos',
 'Phone Left':'Telefon: stânga','Phone Right':'Telefon: dreapta','Phone Select':'Selectează','Phone Cancel':'Anulează',
 'Phone Option':'Opțiune telefon','Phone Special Option':'Opțiune specială telefon','Phone Scroll Forward':'Derulează înainte',
 'Phone Scroll Back':'Derulează înapoi','Change Mode (Camera)':'Schimbă modul camerei','Change Expression (Camera)':'Schimbă expresia (cameră)',
 'Toggle Grid (Camera)':'Afișează/ascunde grila camerei','Adjust Depth of Field (Camera)':'Reglează profunzimea câmpului',
 'Push to Talk':'Apasă pentru a vorbi','Point At':'Arată cu degetul','Drop Weapon':'Aruncă arma','Drop Ammunition':'Aruncă muniția',
 'Toggle Helmet Visor':'Deschide/închide viziera căștii','Eat Snack (In Weapon Wheel)':'Mănâncă o gustare (din roata armelor)',
 'Use Armor (In Weapon Wheel)':'Folosește armura (din roata armelor)',
 'Exit Vehicle':'Ieși din vehicul','Next Vehicle Weapon':'Următoarea armă a vehiculului','Previous Vehicle Weapon':'Arma precedentă a vehiculului',
 'Look Behind (In Vehicle)':'Privește înapoi (în vehicul)','Next Radio Station':'Postul radio următor','Previous Radio Station':'Postul radio precedent',
 'Next Custom Radio Track':'Piesa personalizată următoare','Previous Custom Radio Track':'Piesa personalizată precedentă',
 'Cinematic Camera':'Cameră cinematică','Radio Wheel':'Roata posturilor radio','Cinematic Slowmo':'Cameră lentă cinematică',
 'Duck':'Apleacă-te','Stunt Jump Slow Motion Speed Up':'Mărește viteza reluării în slow motion','Stunt Jump Slow Motion Speed Down':'Micșorează viteza reluării în slow motion',
 'Headlights / Seat / Special':'Faruri / scaun / funcție specială','Weapon Wheel':'Roata armelor','Next Weapon':'Arma următoare',
 'Previous Weapon':'Arma precedentă','Next Weapon in Slot':'Următoarea armă din categorie','Previous Weapon in Slot':'Arma precedentă din categorie',
 'Select Unarmed':'Selectează pumnii','Select Melee':'Selectează arma corp la corp','Select Shotgun':'Selectează pușca',
 'Select Heavy Weapon':'Selectează arma grea','Select Special Weapon':'Selectează arma specială','Select Pistol':'Selectează pistolul',
 'Select SMG':'Selectează pistolul-mitralieră','Select Assault Rifle':'Selectează pușca de asalt','Select Sniper Rifle':'Selectează pușca cu lunetă',
 'Lowrider Hydraulics Toggle':'Activează/dezactivează hidraulica Lowrider','Bike Melee Mode (Hold)':'Mod luptă pe motocicletă (ține apăsat)',
 'Bike Melee Hit Left':'Lovește spre stânga de pe motocicletă','Bike Melee Hit Right':'Lovește spre dreapta de pe motocicletă',
 'Deploy Special Bike Wings':'Deschide aripile motocicletei speciale','Special Vehicle Transform':'Transformă vehiculul special',
 'Deploy Special Car Parachute':'Deschide parașuta mașinii speciale','Special Car Jump':'Saltul mașinii speciale',
 'Special Car Rocket Boost':'Propulsie turbo a mașinii speciale','Shift Gear Up':'Schimbă într-o treaptă superioară',
 'Shift Gear Down':'Schimbă într-o treaptă inferioară','Special Aircraft Rocket Boost':'Propulsie turbo a aeronavei speciale',
 'Toggle Aircraft Bombing Mode':'Activează/dezactivează modul de bombardament','Deploy Aircraft Countermeasures':'Lansează contramăsurile aeronavei'
};
function renderPcControls(){
 const host=$('pcControlsList');if(!host)return;
 if(!pcControls.length){host.innerHTML='<p class="muted">Nu există comenzi PC publicate momentan.</p>';return;}
 const categories=[...new Set(pcControls.map(c=>c.category||'General'))];
 host.innerHTML=`<div class="pc-controls-toolbar"><input id="pcControlsSearch" type="search" placeholder="🔎 Caută o comandă sau o tastă..."><span id="pcControlsCount">${pcControls.length} comenzi</span></div><div class="pc-controls-tabs" id="pcControlsTabs"><button class="active" data-cat="all">Toate</button>${categories.map(c=>`<button data-cat="${esc(c)}">${esc(pcCategoryRo[c]||c)}</button>`).join('')}</div><div class="pc-controls-grid" id="pcControlsGrid"></div><p class="muted pc-controls-note">Tastele afișate sunt comenzile implicite pentru GTA V pe PC. Le poți modifica din setările jocului.</p>`;
 const search=$('pcControlsSearch'),grid=$('pcControlsGrid'),count=$('pcControlsCount'),tabs=$('pcControlsTabs');let active='all';
 function paint(){const q=search.value.trim().toLocaleLowerCase('ro');const rows=pcControls.filter(c=>(active==='all'||c.category===active)&&`${pcActionRo[c.action]||c.action} ${c.action} ${c.key} ${c.secondary||''} ${pcCategoryRo[c.category]||c.category}`.toLocaleLowerCase('ro').includes(q));count.textContent=`${rows.length} din ${pcControls.length} comenzi`;grid.innerHTML=rows.map(c=>`<article class="pc-control-card"><div class="pc-control-card-top"><span>${esc(pcCategoryRo[c.category]||c.category||'Generale')}</span><span class="pc-control-key">${esc(c.key||'—')}</span></div><h3>${esc(pcActionRo[c.action]||c.action)}</h3>${c.secondary?`<p>Tastă secundară: <b class="pc-control-secondary">${esc(c.secondary)}</b></p>`:''}</article>`).join('')||'<p class="muted">Nu am găsit comenzi. Încearcă alt termen.</p>';}
 search.addEventListener('input',paint);tabs.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{active=b.dataset.cat;tabs.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));paint();}));paint();
}

function adminPencil(type,id){return isAdmin()?`<button type="button" class="card-edit-pencil" title="Editează" aria-label="Editează" data-card-edit="${type}" data-card-id="${esc(id)}">✎</button>`:''}
function bindCardPencils(){document.querySelectorAll('[data-card-edit]').forEach(b=>b.onclick=()=>{const type=b.dataset.cardEdit,id=b.dataset.cardId;if(!isAdmin())return toast('Doar administratorul poate edita.');showView('admin');if(type==='rockstar'){window.__rockstarPencilId=id;renderAdminForm('rockstar');return;}window.__cardPencilTarget={type,id};renderAdminForm(type);});}

function renderGames(){
 const q=($('gamesSearch')?.value||'').toLowerCase();
 const normalizedGameTitle=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const canonicalGameTitle=v=>{const n=normalizedGameTitle(v);if(['grandtheftauto5','gta5','grandtheftautov'].includes(n))return 'grandtheftautov';if(['grandtheftauto6','gta6','grandtheftautovi'].includes(n))return 'grandtheftautovi';return n;};
 const uniqueGames=new Map();
 games.forEach(g=>{const k=canonicalGameTitle(g.title);const prev=uniqueGames.get(k);if(!prev||(!prev.cover_url&&g.cover_url)||(!prev.description&&g.description))uniqueGames.set(k,g);});
 const rows=[...uniqueGames.values()].filter(g=>`${g.title} ${g.release_year||''} ${g.description||''}`.toLowerCase().includes(q));
 const sortMode=$('gamesSort')?.value||'year-desc';
 const yearOf=g=>{const m=String(g.release_year||'').match(/(?:19|20)\d{2}/);return m?Number(m[0]):0};
 rows.sort((a,b)=>sortMode==='name-asc'?String(a.title).localeCompare(String(b.title),'ro'):sortMode==='name-desc'?String(b.title).localeCompare(String(a.title),'ro'):sortMode==='year-asc'?(yearOf(a)-yearOf(b))||String(a.title).localeCompare(String(b.title),'ro'):(yearOf(b)-yearOf(a))||String(a.title).localeCompare(String(b.title),'ro'));
 $('gamesCountLabel').textContent=`${rows.length} titluri și ediții`;
 const normalizedTitle=v=>String(v||'').toLowerCase().replace(/[^a-z0-9]/g,'');
 const gtaCoverByTitle={
  'grandtheftauto':'https://www.grandtheftwiki.com/Special:Redirect/file/GTA1-Boxart.jpg',
  'grandtheftautolondon1969':'https://www.grandtheftwiki.com/Special:Redirect/file/GTA_London_1969_Box_Art.jpg',
  'grandtheftautolondon1961':'https://www.grandtheftwiki.com/Special:Redirect/file/GTA_London_1969_Box_Art.jpg',
  'grandtheftauto2':'https://www.grandtheftwiki.com/Special:Redirect/file/GTA2-Boxart.jpg',
  'grandtheftautoiii':'https://www.grandtheftwiki.com/Special:Redirect/file/GTAIII-Boxart.jpg',
  'grandtheftautovicecity':'https://www.grandtheftwiki.com/Special:Redirect/file/GTAVC-Boxart.jpg',
  'grandtheftautosanandreas':'https://www.grandtheftwiki.com/Special:Redirect/file/GTASA-Boxart.jpg',
  'grandtheftautoadvance':'https://www.grandtheftwiki.com/Special:Redirect/file/GTAA-Boxart.jpg',
  'grandtheftautolibertycitystories':'https://www.grandtheftwiki.com/Special:Redirect/file/GTALCS-Boxart.jpg',
  'grandtheftautovicecitystories':'https://www.grandtheftwiki.com/Special:Redirect/file/GTAVCS-Boxart.jpg',
  'grandtheftautoiv':'https://www.grandtheftwiki.com/Special:Redirect/file/GTAIV-Boxart.jpg',
  'grandtheftautoivthelostanddamned':'https://www.grandtheftwiki.com/Special:Redirect/file/Tlad_boxart.JPG',
  'grandtheftautochinatownwars':'https://www.grandtheftwiki.com/Special:Redirect/file/GTACW-Boxart.png',
  'grandtheftautotheballadofgaytony':'https://www.grandtheftwiki.com/Special:Redirect/file/TBOGT-Boxart.jpg',
  'grandtheftautoepisodesfromlibertycity':'https://www.grandtheftwiki.com/Special:Redirect/file/GTA-Complete-Edition.jpg',
  'grandtheftautov':'https://www.gtabase.com/igallery/501-600/GTA_V_Official_Cover_Art-524-1920.jpg',
  'grandtheftautoonline':'https://www.grandtheftwiki.com/Special:Redirect/file/GTAO-Boxart.jpg',
  'grandtheftautothetrilogythedefinitiveedition':'https://www.grandtheftwiki.com/Special:Redirect/file/GTA_trilogy_mac.jpg',
  'grandtheftautovi':'https://www.grandtheftwiki.com/Special:Redirect/file/GTAVI-Boxart.jpg'
 };;
 const getCover=g=>g.cover_url||games.find(x=>normalizedTitle(x.title)===normalizedTitle(g.title)&&x.cover_url)?.cover_url||gtaCoverByTitle[normalizedTitle(g.title)]||'';
 const isVideo=u=>/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(String(u||''))||/\/video\//i.test(String(u||''));
 $('gamesGrid').innerHTML=rows.map(g=>{const cover=getCover(g);const media=cover?(isVideo(cover)?`<video class="gta-game-cover gta-game-cover-video" src="${esc(cover)}" autoplay muted loop playsinline preload="metadata"></video>`:`<img class="gta-game-cover" src="${esc(cover)}" alt="Copertă ${esc(g.title)}" loading="eager" onerror="this.classList.add('cover-load-failed')">`):'';return `<article class="game-card gta-game-tile admin-editable-card">${adminPencil("games",g.id)}${isAdmin()?`<button type="button" class="game-add-code" data-add-code="${esc(g.id)}" title="Adaugă cod">＋</button>`:''}<div class="gta-game-art gta-art-gta ${cover?'has-game-cover':''}">${media}<span>${esc(g.release_year||'GTA')}</span><b>${esc(g.title.replace(/^Grand Theft Auto:?\s*/i,'GTA '))}</b></div><div class="gta-game-info"><small>GRAND THEFT AUTO</small><h3>${esc(g.title)}</h3><p>${esc(g.description||'Explorează jocul, platformele și ghidurile disponibile.')}</p><div class="gta-game-bottom"><span>${esc(g.release_year||'')}</span><button class="game-open" data-game="${esc(g.id)}">Vezi detalii <b>→</b></button></div></div></article>`}).join('')||'<p class="muted">Nu am găsit jocuri pentru căutarea ta.</p>';
 document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>openGameDetail(b.dataset.game));document.querySelectorAll('[data-add-code]').forEach(b=>b.onclick=()=>{if(!isAdmin())return;showView('admin');renderAdminForm('codes');const sel=$('adminFields').querySelector('[name=game_id]');if(sel)sel.value=b.dataset.addCode;});bindCardPencils();
}
let selectedDetailGame=null, detailMode='story';
const gtaVPhoneByCode={
 PAINKILLER:'1-999-724-654-5537',TURTLE:'1-999-887-853',TOOLUP:'1-999-866-587',
 LAWYERUP:'1-999-529-93787',FUGITIVE:'1-999-3844-8483',POWERUP:'1-999-769-3787',
 CATCHME:'1-999-228-2463',GOTGILLS:'1-999-468-44557',HOPTOIT:'1-999-467-8648',
 SKYDIVE:'1-999-759-3483',SKYFALL:'1-999-759-3255',DEADEYE:'1-999-332-3393',
 SLOWMO:'1-999-756-966',LIQUOR:'1-999-547-861',HIGHEX:'1-999-444-439',
 INCENDIARY:'1-999-462-363-4279',HOTHANDS:'1-999-4684-2637',FLOATER:'1-999-356-2837',
 SNOWDAY:'1-999-766-9329',MAKEITRAIN:'1-999-625-348-7246',BANDIT:'1-999-226-348',
 BUZZOFF:'1-999-289-9633',HOLEIN1:'1-999-4653-461',COMET:'1-999-266-38',
 FLYSPRAY:'1-999-359-77729',VINEWOOD:'1-999-846-39663',ROCKET:'1-999-762-538',
 RAPIDGT:'1-999-727-4348',OFFROAD:'1-999-633-7623',BARNSTORM:'1-999-227-678-676',
 TRASHED:'1-999-872-7433'
};
function openGameDetail(id){
 selectedDetailGame=games.find(g=>String(g.id)===String(id))||games.find(g=>g.id==='local-gta5');
 if(!selectedDetailGame)return;
 const title=selectedDetailGame.title||'Joc GTA';
 $('detailTitle').textContent=title.toUpperCase();
 $('detailEyebrow').textContent=title.toUpperCase();
 $('detailDescription').textContent=selectedDetailGame.description||'Selectează modul și copiază codurile disponibile pentru acest joc.';
 const platforms=title.toLowerCase().includes('grand theft auto v')?['PC','PlayStation 5','PlayStation 4','Xbox Series X|S','Xbox One','Xbox 360']:['PC','PlayStation','Xbox'];
 $('detailPlatforms').innerHTML=platforms.map(x=>`<span>${esc(x)}</span>`).join('');
 detailMode='story';setDetailMode();
 renderGameDetailCodes();
 renderGameMedia();
 showView('gameDetail');
}
function renderGameMedia(){
 const host=$('detailMediaGallery');if(!host||!selectedDetailGame)return;
 const rows=gameMedia.filter(m=>String(m.game_id)===String(selectedDetailGame.id));
 host.innerHTML=`<div class="detail-media-head"><h2>Fotografii și videoclipuri</h2>${isAdmin()?'<button type="button" class="primary-btn" id="addGameMediaBtn">＋ Adaugă poză / video</button>':''}</div><div class="detail-media-grid">${rows.map(m=>{const video=m.media_type==='video'||/\.(mp4|webm|mov|m4v)(\?.*)?$/i.test(m.media_url||'');return `<article class="detail-media-item">${video?`<video class="detail-game-video" src="${esc(m.media_url)}" controls playsinline preload="metadata"></video>`:`<img src="${esc(m.media_url)}" alt="${esc(m.title||selectedDetailGame.title)}" loading="lazy">`}<b>${esc(m.title||'Media '+(video?'video':'foto'))}</b>${isAdmin()?`<button type="button" class="secondary-btn" data-delete-game-media="${esc(m.id)}">Șterge</button>`:''}</article>`}).join('')||'<p class="muted">Nu există încă fotografii sau videoclipuri pentru acest joc.</p>'}</div>`;
 $('addGameMediaBtn')?.addEventListener('click',()=>openGameMediaUpload());
 host.querySelectorAll('[data-delete-game-media]').forEach(b=>b.onclick=async()=>{if(!confirm('Ștergi acest material?'))return;const {error}=await db.from('game_media').delete().eq('id',b.dataset.deleteGameMedia);if(error)return toast(error.message);await loadAll();renderGameMedia();toast('Material șters.')});
}
function openGameMediaUpload(){if(!isAdmin()||!db)return toast('Conectează-te cu contul administrator.');const wrap=$('detailMediaUpload');wrap.classList.remove('hidden');wrap.innerHTML=`<label>Titlu<input id="gameMediaTitle" placeholder="Ex. Trailer oficial"></label><label>Fotografie sau videoclip<input id="gameMediaFile" type="file" accept="image/*,video/*" required></label><button type="button" class="primary-btn" id="saveGameMedia">Încarcă și salvează</button><button type="button" class="secondary-btn" id="cancelGameMedia">Anulează</button><p id="gameMediaStatus" class="muted"></p>`;
 $('cancelGameMedia').onclick=()=>wrap.classList.add('hidden');$('saveGameMedia').onclick=async()=>{const f=$('gameMediaFile').files?.[0];if(!f)return toast('Alege o fotografie sau un videoclip.');if(f.size>100*1024*1024)return toast('Fișierul trebuie să aibă maximum 100 MB.');try{$('gameMediaStatus').textContent='Se încarcă...';const url=await uploadToMedia(f,'game-media');const {error}=await db.from('game_media').insert({game_id:selectedDetailGame.id,title:$('gameMediaTitle').value.trim(),media_url:url,media_type:f.type.startsWith('video/')?'video':'image'});if(error)throw error;await loadAll();wrap.classList.add('hidden');renderGameMedia();toast('Media a fost salvată.');}catch(e){$('gameMediaStatus').textContent=e.message;toast(e.message)}};
}
function setDetailMode(){
 $('storyModeTab').classList.toggle('active',detailMode==='story');
 $('onlineModeTab').classList.toggle('active',detailMode==='online');
 $('detailStoryContent').classList.toggle('hidden',detailMode!=='story');
 $('detailOnlineContent').classList.toggle('hidden',detailMode!=='online');
}
function renderGameDetailCodes(){
 if(!selectedDetailGame)return;
 const title=selectedDetailGame.title||'';
 const isGtaV=/grand theft auto v/i.test(title);
 let rows=codes.filter(c=>String(c.game_id)===String(selectedDetailGame.id));
 if(isGtaV)rows=localGtaVCodes;
 if(!rows.length){
  $('detailCodesList').innerHTML='<div class="info-panel">Nu există încă cheat code-uri în catalog pentru acest joc.</div>';return;
 }
 $('detailCodesList').innerHTML=rows.map(c=>{
  const phone=isGtaV?gtaVPhoneByCode[c.code]:(codes.find(x=>x.game_id===selectedDetailGame.id&&x.platform==='Telefon (în joc)'&&x.title===c.title)?.code||'');
  const chat=c.code.match(/^1-999-/)?'':c.code;
  return `<article class="detail-code-card"><h3>${esc(c.title)}</h3>${chat?`<button class="detail-code-row" data-copy-detail="${esc(chat)}"><span>⌨ CHAT CODE</span><b>${esc(chat)}</b><i>▢</i></button>`:''}${phone?`<button class="detail-code-row" data-copy-detail="${esc(phone)}"><span>▯ TELEFON</span><b>${esc(phone)}</b><i>▢</i></button>`:''}<p class="detail-effect">${esc(c.effect||'')}</p></article>`;
 }).join('');
 document.querySelectorAll('[data-copy-detail]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copyDetail);toast('Cod copiat!')}catch{toast('Nu s-a putut copia codul.')}});
}
function renderRockstarGames(){
 const q=($('rockstarSearch')?.value||'').toLowerCase();
 const rows=rockstarGamesCatalog.filter(g=>`${g.title} ${g.year} ${g.genre} ${g.platforms}`.toLowerCase().includes(q));
 $('rockstarCountLabel').textContent=`${rows.length} jocuri în catalog`;
 $('rockstarGrid').innerHTML=rows.map(g=>`<article class="game-card gta-game-tile admin-editable-card">${adminPencil("rockstar",g.id||g.title)}<div class="gta-game-art gta-art-rockstar">${g.image_url?`<img src="${esc(g.image_url)}" alt="${esc(g.title)}" loading="lazy">`:`<span>${g.year}</span><b>${esc(g.title)}</b>`}</div><div class="gta-game-info"><small>ROCKSTAR GAMES</small><h3>${esc(g.title)}</h3><p>${esc(g.genre)}${g.platforms?' · '+esc(g.platforms):''}</p><div class="gta-game-bottom"><span>${g.year}</span><span class="rockstar-mark">R★</span></div></div></article>`).join('');
}
function codeCategory(c){const t=`${c.title||''} ${c.effect||''}`.toLowerCase();if(/arm|muni|exploz|glon|weapon|ammo|pistol|rifle|shotgun/.test(t))return 'weapons';if(/via|armur|sănăt|invinc|health|armor/.test(t))return 'health';if(/poli|nivel de urmăr|wanted|stea|urmăr/.test(t))return 'wanted';if(/vehicul|mașin|masin|elicopter|avion|motocic|barc|spawn|comet|buzzard|rapid gt/.test(t))return 'vehicles';return 'world'}
function renderCodes(){let q=$('codeSearch').value.toLowerCase(),gid=$('gameFilter').value,plat=$('platformFilter').value,rows=codes.filter(c=>(!gid||c.game_id==gid||(gid==='local-gta5'&&c.local_game_id==='local-gta5'))&&(!plat||c.platform===plat)&&(!showOnlyFavorites||favorites.includes(c.id))&&(activeCodeCategory==='all'||codeCategory(c)===activeCodeCategory)&&(`${c.title} ${c.effect} ${c.code}`.toLowerCase().includes(q)));$('codesResultCount').textContent=`${rows.length} coduri disponibile · ${plat==='PlayStation'?'PS':plat==='Xbox'?'Xbox':plat||'Toate platformele'}`;$('codesList').innerHTML=rows.map(c=>`<article class="code-card gta-code-card"><div class="gta-card-top"><span class="gta-category-icon">${codeCategory(c)==='health'?'♡':codeCategory(c)==='weapons'?'⊕':codeCategory(c)==='vehicles'?'🚗':codeCategory(c)==='wanted'?'⬡':'✦'}</span><button class="star gta-fav" data-fav="${c.id}" title="Adaugă la favorite">${favorites.includes(c.id)?'♥':'☆'}</button></div><div class="grow"><h3>${esc(c.title)}</h3><p class="gta-effect">${esc(c.effect||'Cod disponibil pentru joc.')}</p><small class="gta-category-name">${codeCategory(c)==='health'?'Viață și armură':codeCategory(c)==='weapons'?'Arme și muniție':codeCategory(c)==='vehicles'?'Vehicule':codeCategory(c)==='wanted'?'Poliție':'Lume și abilități'}</small></div><div class="gta-code-box"><small>⌨ COD PENTRU ${esc((c.platform||'PC').toUpperCase())}</small><div><code>${esc(c.code)}</code><button class="copy-code" data-copy="${esc(c.code)}" aria-label="Copiază codul">▢</button></div></div><div class="gta-card-foot"><span>✓ Cod verificat</span><span>${esc(c.platform||'PC')}</span></div><details class="gta-details"><summary>Toate platformele și detalii</summary><p>${esc(c.effect||'')}</p><p>Platformă: ${esc(c.platform||'nespecificată')}</p></details></article>`).join('')||'<p class="muted">Nu există coduri pentru filtrele alese. Încearcă altă platformă sau categorie.</p>';document.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>toggleFavorite(b.dataset.fav));document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);toast('Cod copiat!')}catch{toast('Selectează și copiază codul manual.')}})}
function fillGameFilter(){let val=$('gameFilter').value;$('gameFilter').innerHTML='<option value="">Toate jocurile</option>'+games.map(g=>`<option value="${g.id}">${esc(g.title)}</option>`).join('');$('gameFilter').value=val}
function renderFavorites(){$('favoritesList').innerHTML=favorites.length?favorites.map(id=>{let c=codes.find(x=>x.id==id);return c?`<article class="code-card"><div class="grow"><h3>${esc(c.title)}</h3><p>${esc(c.effect||'')}</p></div><span class="code-value">${esc(c.code)}</span></article>`:''}).join(''):'<p class="muted">Conectează-te și salvează coduri cu ☆ pentru a le vedea aici.</p>'}
async function loadFavorites(){if(!user){favorites=[];renderFavorites();return}let {data}=await db.from('favorites').select('code_id').eq('user_id',user.id);favorites=(data||[]).map(x=>x.code_id);renderFavorites()}
async function toggleFavorite(id){const localCode=codes.find(c=>String(c.id)===String(id)&&c.local_game_id);if(localCode){favorites.includes(id)?favorites=favorites.filter(x=>x!==id):favorites.push(id);try{localStorage.setItem('gtaHubLocalFavorites',JSON.stringify(favorites.filter(fid=>codes.some(c=>String(c.id)===String(fid)&&c.local_game_id))))}catch{}renderFavorites();renderCodes();toast('Cod salvat la favorite pe acest dispozitiv.');return}if(!db||!user){favorites.includes(id)?favorites=favorites.filter(x=>x!=id):favorites.push(id);renderFavorites();renderCodes();toast('Favorite actualizate local.');return}if(favorites.includes(id)){await db.from('favorites').delete().eq('user_id',user.id).eq('code_id',id);favorites=favorites.filter(x=>x!=id)}else{let {error}=await db.from('favorites').insert({user_id:user.id,code_id:id});if(error)return toast(error.message);favorites.push(id)}renderFavorites();renderCodes();toast('Favorite actualizate.')}
function renderSimple(id,arr){const type=id==="tipsList"?"tips":id==="guidesList"?"guides":"codes";$(id).innerHTML=arr.map(x=>`<article class="game-card admin-editable-card">${adminPencil(type,x.id)}<h3>${esc(x.title)}</h3><p>${esc(x.description||x.content||'')}</p></article>`).join('')||'<p class="muted">Conținutul va apărea aici după ce administratorul îl adaugă.</p>'}
function renderVehicles(){
 const list=$('vehiclesList');
 if(!list)return;
 list.innerHTML=vehicles.map(v=>`<article class="game-card vehicle-card admin-editable-card">${adminPencil("vehicles",v.id)}
  ${v.image_url?`<img class="vehicle-image" src="${esc(v.image_url)}" alt="${esc(v.title)}" loading="lazy" onerror="this.style.display='none'">`:''}
  <h3>${esc(v.title)}</h3>
  <p>${esc(v.description||'')}</p>
 </article>`).join('')||'<p class="muted">Nu există vehicule disponibile momentan.</p>';bindCardPencils();
}

function showView(name){if(name!=='gameDetail')document.querySelectorAll('#detailMediaGallery video').forEach(v=>{v.pause();v.currentTime=0;});const target=$(name+'View');if(!target){toast('Secțiunea nu este disponibilă momentan.');return;}document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));target.classList.remove('hidden');document.querySelectorAll('.nav-item,.mobile-nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('sidebar')?.classList.add('closed');window.scrollTo(0,0)}
document.querySelectorAll('.nav-item[data-view],.mobile-nav-item[data-view]').forEach(b=>b.onclick=()=>{const target=b.dataset.view;if(!$(target+'View')){toast('Secțiunea nu este disponibilă momentan.');return;}showView(target);document.querySelectorAll('.mobile-nav-item').forEach(x=>x.classList.toggle('active',x.dataset.view===target));});

$('gamesSearch')?.addEventListener('input',renderGames);$('gamesSort')?.addEventListener('change',renderGames);$('rockstarSearch')?.addEventListener('input',renderRockstarGames);
$('backToGames')?.addEventListener('click',()=>showView('games'));
$('storyModeTab')?.addEventListener('click',()=>{detailMode='story';setDetailMode()});
$('onlineModeTab')?.addEventListener('click',()=>{detailMode='online';setDetailMode()});
$('menuBtn').onclick=()=> $('sidebar').classList.toggle('closed');
document.addEventListener('click',e=>{if(window.matchMedia('(max-width: 850px)').matches&&!$('sidebar').classList.contains('closed')&&!$('sidebar').contains(e.target)&&!$('menuBtn').contains(e.target))$('sidebar').classList.add('closed')});
document.addEventListener('keydown',e=>{if(e.key==='Escape')$('sidebar').classList.add('closed')});
$('accountBtn')?.addEventListener('click',()=>showView('account'));$('accountFavoritesBtn')?.addEventListener('click',()=>showView('favorites'));$('adminDashboardBtn')?.addEventListener('click',()=>{if(!isAdmin())return toast('Acces doar pentru administrator.');showView('admin')});
$('search')?.addEventListener('input',()=>{});$('codeSearch').oninput=renderCodes;$('gameFilter').onchange=renderCodes;$('platformFilter').onchange=renderCodes;
document.querySelectorAll('#platformTabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#platformTabs button').forEach(x=>x.classList.toggle('active',x===b));$('platformFilter').value=b.dataset.platform;renderCodes()});
document.querySelectorAll('#codeCategories button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#codeCategories button').forEach(x=>x.classList.toggle('active',x===b));activeCodeCategory=b.dataset.category;renderCodes()});
$('showFavoritesOnly').onclick=()=>{showOnlyFavorites=!showOnlyFavorites;$('showFavoritesOnly').classList.toggle('active',showOnlyFavorites);renderCodes()};$('copyAllCodes').onclick=async()=>{let q=$('codeSearch').value.toLowerCase(),gid=$('gameFilter').value,plat=$('platformFilter').value;let rows=codes.filter(c=>(!gid||c.game_id==gid||(gid==='local-gta5'&&c.local_game_id==='local-gta5'))&&(!plat||c.platform===plat)&&(`${c.title} ${c.effect} ${c.code}`.toLowerCase().includes(q)));let text=rows.map(c=>`${c.title} — ${c.code} (${c.platform||''})`).join('\n');try{await navigator.clipboard.writeText(text);toast(`${rows.length} coduri copiate!`)}catch{toast('Nu s-a putut copia lista.')}};
async function updateAuth(){ const admin=isAdmin();$('accountStatus').textContent=user?user.email:'Conectează-te cu Google pentru a-ți sincroniza favoritele.';$('accountName').textContent=user?.user_metadata?.full_name||user?.email?.split('@')[0]||'Vizitator';$('accountRole').textContent=admin?'ADMINISTRATOR':'MEMBRU GTA HUB';$('accountRole').classList.toggle('admin',admin);$('googleBtn').hidden=!!user;$('signOutBtn').classList.toggle('hidden',!user);$('adminView').classList.toggle('hidden',!admin);$('addVehicleQuickBtn')?.classList.toggle('hidden',!admin);$('adminDashboardBtn')?.classList.toggle('hidden',!admin);$('editHomeVideoBtn')?.classList.toggle('hidden',!admin);
 const avatar=user?.user_metadata?.avatar_url||user?.user_metadata?.picture||user?.identities?.[0]?.identity_data?.avatar_url||user?.identities?.[0]?.identity_data?.picture||'';const setAvatar=(el,cls)=>{if(!el)return;el.innerHTML=avatar?`<img src="${esc(avatar)}" alt="Fotografia profilului" referrerpolicy="no-referrer">`:'<span class="avatar-fallback">♙</span>';el.classList.toggle('has-photo',!!avatar)};setAvatar($('topAccountAvatar'),'top');setAvatar($('profileAvatar'),'profile');if(user)await loadFavorites();}
$('googleBtn').onclick=async()=>{if(!db)return toast('Configurează Supabase în config.js.');const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href}});if(error)toast(error.message)};
$('signOutBtn').onclick=async()=>{if(db)await db.auth.signOut();};
if(db){db.auth.onAuthStateChange(async(_e,s)=>{user=s?.user||null;await updateAuth()});loadHomeVideo().catch(()=>{});}
async function bindGtaAi(){
 const ask=$('gtaAiSearch');if(!ask)return;
 const status=$('gtaAiStatus'),draft=$('gtaAiDraft');
 const parseTitle=(text)=>{let s=text.trim().replace(/[.!?]+$/,'');s=s.replace(/^(te rog\s+)?(adaugă|adauga|creează|creaza|introdu)\s+(un\s+)?(joc( nou)?\s+)?/i,'');s=s.replace(/\s+(la|în|in)\s+(secțiunea|sectiunea)?\s*(jocuri\s+gta|jocuri gta|gta hub).*$/i,'');return s.trim()};
 ask.onclick=()=>{
  const prompt=$('gtaAiPrompt').value.trim();if(!prompt)return toast('Scrie comanda, de exemplu: Adaugă un joc GTA Vice City la Jocuri GTA.');
  if(!isAdmin())return toast('Doar administratorul poate folosi comenzile de modificare.');
  const title=parseTitle(prompt);
  if(!title||/^(un joc|jocuri gta|gta)$/i.test(title)){status.textContent='Nu am identificat numele jocului. Scrie: Adaugă jocul GTA Vice City';return}
  $('gtaAiTitle').value=title;
  $('gtaAiYear').value='';
  $('gtaAiPlatforms').value='';
  $('gtaAiDescription').value='Joc din seria Grand Theft Auto.';
  $('gtaAiCover').value='';
  $('gtaAiSources').textContent='Comandă recunoscută local. Completează anul, platformele și fotografia dacă dorești.';
  if(!$('gtaAiImageFile')){const label=document.createElement('label');label.innerHTML='Fotografie joc<input id="gtaAiImageFile" type="file" accept="image/*"><img id="gtaAiImagePreview" class="admin-cover-preview hidden" alt="Previzualizare copertă">';draft.insertBefore(label,$('gtaAiSave'))}
  $('gtaAiImageFile').onchange=()=>{const f=$('gtaAiImageFile').files?.[0];if(f){$('gtaAiImagePreview').src=URL.createObjectURL(f);$('gtaAiImagePreview').classList.remove('hidden')}};
  draft.classList.remove('hidden');status.textContent='Am pregătit jocul. Verifică informațiile și apasă „Adaugă jocul în GTA HUB”.';
 };
 $('gtaAiSave').onclick=async()=>{
  if(!isAdmin())return toast('Doar administratorul poate adăuga jocuri.');
  if(!db)return toast('Supabase nu este configurat.');
  const row={title:$('gtaAiTitle').value.trim(),release_year:$('gtaAiYear').value.trim()||null,description:$('gtaAiDescription').value.trim(),cover_url:$('gtaAiCover').value.trim()||null};
  if(!row.title)return toast('Numele jocului este obligatoriu.');
  if(!confirm(`Adaugi „${row.title}” în Jocuri GTA?`))return;
  const file=$('gtaAiImageFile')?.files?.[0];
  if(file){try{row.cover_url=await uploadToMedia(file,'game-covers')}catch(e){return toast('Nu am putut încărca fotografia: '+e.message)}}
  const {error}=await db.from('games').insert(row);if(error)return toast(error.message);
  toast('Jocul a fost adăugat!');await loadAll();renderGames();draft.classList.add('hidden');status.textContent='Joc adăugat cu succes.';
 };
}
function fieldsFor(k){let f={games:[['title','Numele jocului'],['release_year','Anul lansării'],['cover_url','URL copertă'],['description','Descriere']],codes:[['title','Numele codului'],['code','Cod / combinație'],['effect','Efect'],['platform','Platformă (PC/PlayStation/Xbox)'],['game_id','ID joc']],guides:[['title','Titlu ghid'],['content','Conținut']],vehicles:[['title','Nume vehicul'],['description','Descriere'],['image_url','URL imagine']],tips:[['title','Titlu sfat'],['content','Descriere']]};return f[k]||[]}
function adminFieldMarkup(k,row={}){return fieldsFor(k).map(([n,l])=>{const val=row[n]??'';if(k==='codes'&&n==='game_id'){const realGames=games.filter(g=>/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(String(g.id)));return `<label><span>${l}</span><select name="game_id"><option value="">Fără joc asociat</option>${realGames.map(g=>`<option value="${esc(g.id)}" ${String(val)===String(g.id)?'selected':''}>${esc(g.title)}</option>`).join('')}</select><small>Jocurile locale demonstrative nu pot fi folosite ca ID în baza de date.</small></label>`}if(k==='vehicles'&&n==='image_url')return `<label class="admin-image-field"><span>${l}</span><input name="image_url" id="vehicleImageUrl" type="url" placeholder="Link imagine (opțional)" value="${esc(val)}"><small>Alege o fotografie din telefon sau lipește un link.</small><input id="vehicleImageFile" type="file" accept="image/*"><div class="image-search-tools"><input id="vehicleImageSearchQuery" placeholder="Caută fotografie pe internet"><button type="button" class="secondary-btn" id="vehicleImageSearchBtn">Caută imagini</button></div><div id="vehicleImageSearchResults" class="image-search-results"></div><div id="vehicleImageStatus" class="muted"></div><img id="vehicleImagePreview" class="admin-cover-preview ${val?'':'hidden'}" src="${esc(val)}" alt="Previzualizare vehicul"></label>`;if(k==='games'&&n==='cover_url')return `<label class="admin-image-field"><span>${l}</span><input name="cover_url" id="gameCoverUrl" type="url" placeholder="Lipește linkul imaginii sau videoclipului aici" value="${esc(val)}"><input type="hidden" id="gameCoverType" value="${esc(row.cover_type||'image')}"><small>Alege o fotografie sau un videoclip din galerie. Media va apărea pe cardul jocului după salvare.</small><input id="gameCoverFile" type="file" accept="image/*,video/*"><div class="image-search-tools"><input id="gameCoverSearchQuery" placeholder="Caută fotografie pe internet"><button type="button" class="secondary-btn" id="gameCoverSearchBtn">Caută imagini</button></div><div id="gameCoverSearchResults" class="image-search-results"></div><div id="gameCoverStatus" class="muted"></div><img id="gameCoverPreview" class="admin-cover-preview ${val&&row.cover_type!=='video'?'':'hidden'}" src="${esc(val)}" alt="Previzualizare copertă"><video id="gameCoverVideoPreview" class="admin-cover-preview ${val&&row.cover_type==='video'?'':'hidden'}" src="${esc(val)}" controls muted playsinline></video></label>`;if(n==='content'||n==='description')return `<textarea name="${n}" placeholder="${l}">${esc(val)}</textarea>`;return `<input name="${n}" placeholder="${l}" value="${esc(val)}" ${n==='title'?'required':''}>`}).join('')}
async function searchCommonsImages(query,resultsId,onChoose){
 const box=$(resultsId);if(!box)return;const q=(query||'').trim();if(!q){box.innerHTML='<p>Scrie numele jocului sau vehiculului pentru a căuta imagini.</p>';return}
 box.innerHTML='<p>Se caută imagini...</p>';
 try{
  const params=new URLSearchParams({action:'query',generator:'search',gsrsearch:q+' filetype:bitmap',gsrnamespace:'6',gsrlimit:'12',prop:'imageinfo',iiprop:'url|extmetadata',iiurlwidth:'480',iiextmetadatafilter:'LicenseShortName|Artist',format:'json',origin:'*'});
  const data=await fetch('https://commons.wikimedia.org/w/api.php?'+params).then(r=>{if(!r.ok)throw new Error('Căutarea nu este disponibilă.');return r.json()});
  const rows=Object.values(data.query?.pages||{}).map(p=>({title:p.title,thumb:p.imageinfo?.[0]?.thumburl||p.imageinfo?.[0]?.url,page:p.imageinfo?.[0]?.descriptionurl,license:p.imageinfo?.[0]?.extmetadata?.LicenseShortName?.value||'Licență neverificată',artist:p.imageinfo?.[0]?.extmetadata?.Artist?.value||''})).filter(x=>x.thumb);
  if(!rows.length){box.innerHTML='<p>Nu am găsit imagini. Încearcă altă formulare sau încarcă o fotografie din telefon.</p>';return}
  box.innerHTML=rows.map((x,i)=>`<button type="button" class="image-search-result" data-image-result="${i}"><img src="${esc(x.thumb)}" alt=""><span>${esc(x.title.replace('File:',''))}</span><small>${esc(x.license)}</small></button>`).join('');
  box.querySelectorAll('[data-image-result]').forEach(b=>b.onclick=()=>{const x=rows[Number(b.dataset.imageResult)];onChoose(x.thumb);box.querySelectorAll('.image-search-result').forEach(n=>n.classList.remove('selected'));b.classList.add('selected');box.insertAdjacentHTML('beforeend',`<p class="image-credit">Sursă: <a href="${esc(x.page)}" target="_blank" rel="noopener">Wikimedia Commons</a> · ${esc(x.license)} ${x.artist?`· ${esc(x.artist)}`:''}</p>`)});
 }catch(e){box.innerHTML='<p>Nu s-a putut căuta acum. Verifică internetul sau încarcă o fotografie.</p>'}
}
function bindGameCoverField(){const url=$('gameCoverUrl'),file=$('gameCoverFile'),preview=$('gameCoverPreview'),video=$('gameCoverVideoPreview'),kind=$('gameCoverType'),status=$('gameCoverStatus');if(!url)return;const show=()=>{const v=url.value.trim();if(!v)return;const isVideo=kind?.value==='video'||/\\.(mp4|webm|mov)(\\?|$)/i.test(v);if(isVideo){video.src=v;video.classList.remove('hidden');preview.classList.add('hidden')}else{preview.src=v;preview.classList.remove('hidden');video.classList.add('hidden')}};url.addEventListener('input',()=>{if(kind)kind.value=/\\.(mp4|webm|mov)(\\?|$)/i.test(url.value)?'video':'image';show()});$('gameCoverSearchBtn')?.addEventListener('click',()=>searchCommonsImages($('gameCoverSearchQuery').value||$('title')?.value||'Grand Theft Auto','gameCoverSearchResults',u=>{url.value=u;if(kind)kind.value='image';show()}));file?.addEventListener('change',()=>{const f=file.files?.[0];if(!f)return;const u=URL.createObjectURL(f);if(f.type.startsWith('video/')){if(kind)kind.value='video';video.src=u;video.classList.remove('hidden');preview.classList.add('hidden')}else if(f.type.startsWith('image/')){if(kind)kind.value='image';preview.src=u;preview.classList.remove('hidden');video.classList.add('hidden')}else return toast('Alege o fotografie sau un videoclip.');if(status)status.textContent='Fișier selectat. Va fi încărcat când salvezi jocul.'});url.addEventListener('paste',async e=>{const items=[...(e.clipboardData?.items||[])];const item=items.find(x=>x.type.startsWith('image/'));if(!item)return;e.preventDefault();const f=item.getAsFile();if(!f)return;try{if(status)status.textContent='Se încarcă imaginea lipită...';const uploaded=await uploadToMedia(f,'game-covers');url.value=uploaded;if(kind)kind.value='image';show();if(status)status.textContent='Imagine încărcată.'}catch(err){toast(err.message)}});if(url.value)show()}
function bindVehicleImageField(){const url=$('vehicleImageUrl'),file=$('vehicleImageFile'),preview=$('vehicleImagePreview'),status=$('vehicleImageStatus');if(!url)return;const show=()=>{if(url.value.trim()){preview.src=url.value.trim();preview.classList.remove('hidden')}else preview.classList.add('hidden')};url.addEventListener('input',show);$('vehicleImageSearchBtn')?.addEventListener('click',()=>searchCommonsImages($('vehicleImageSearchQuery').value||$('title')?.value||'Grand Theft Auto vehicle','vehicleImageSearchResults',u=>{url.value=u;show()}));file?.addEventListener('change',()=>{const f=file.files?.[0];if(!f)return;if(!f.type.startsWith('image/'))return toast('Alege un fișier imagine.');preview.src=URL.createObjectURL(f);preview.classList.remove('hidden');if(status)status.textContent='Fotografie selectată; se încarcă la salvare.'});}
function renderAdminForm(k){adminType=k;editingRowId=null;$('adminFields').innerHTML='';$('adminForm').classList.toggle('hidden',k==='media'||k==='import');$('adminRows').innerHTML='';$('addVehicleQuickBtn')?.addEventListener('click',()=>{if(!isAdmin())return toast('Conectează-te cu contul administrator.');showView('admin');renderAdminForm('vehicles');$('adminForm').scrollIntoView({behavior:'smooth',block:'start'});});document.querySelectorAll('[data-admin]').forEach(b=>b.classList.toggle('active',b.dataset.admin===k));$('adminCancelEdit').classList.add('hidden');if(k==='ai'){$('adminRows').innerHTML=`<div class="admin-tool-card gta-ai-panel"><h2>🤖 GTA AI – Asistentul administratorului</h2><p>Scrie ce joc vrei să adaugi. GTA AI caută informații online și pregătește o fișă pentru verificarea ta.</p><textarea id="gtaAiPrompt" rows="3" placeholder="Ex.: Adaugă GTA 6 în secțiunea Jocuri GTA"></textarea><button class="primary-btn" id="gtaAiSearch">Caută și pregătește jocul</button><div id="gtaAiStatus" class="muted" aria-live="polite"></div><div id="gtaAiDraft" class="gta-ai-draft hidden"><label>Numele jocului<input id="gtaAiTitle"></label><label>Anul lansării<input id="gtaAiYear"></label><label>Platforme<input id="gtaAiPlatforms"></label><label>Descriere<textarea id="gtaAiDescription" rows="4"></textarea></label><label>Link copertă<input id="gtaAiCover" type="url" placeholder="https://..."></label><div id="gtaAiSources" class="muted"></div><button class="primary-btn" id="gtaAiSave">Adaugă jocul în GTA HUB</button></div><p class="muted">AI-ul nu publică singur. Verifici informațiile și confirmi înainte de salvare.</p></div>`;bindGtaAi();return;}if(k==='rockstar'){$('adminRows').innerHTML=`<div class="admin-tool-card"><h2>Jocuri Rockstar Games</h2><p>Adaugă, editează sau șterge jocuri și adaugă câte o fotografie pentru fiecare. Modificările sunt salvate în Supabase.</p><div id="rockstarAdminEditor"><label>Numele jocului<input id="rockTitle" placeholder="Numele jocului"></label><label>Anul lansării<input id="rockYear" placeholder="An"></label><label>Gen<input id="rockGenre" placeholder="Gen"></label><label>Platforme<input id="rockPlatforms" placeholder="Platforme"></label><label>Link fotografie<input id="rockImageUrl" type="url" placeholder="https://..."></label><input id="rockImageFile" type="file" accept="image/*"><div class="image-search-tools"><input id="rockImageSearchQuery" placeholder="Caută fotografie pe internet"><button type="button" class="secondary-btn" id="rockImageSearchBtn">Caută imagini</button></div><div id="rockImageSearchResults" class="image-search-results"></div><img id="rockImagePreview" class="admin-cover-preview hidden" alt="Previzualizare"><button class="primary-btn" id="rockSave">Adaugă joc</button><button class="secondary-btn hidden" id="rockCancel">Anulează editarea</button><div id="rockStatus" class="muted"></div></div><div id="rockRows" class="code-list"></div></div>`;let editIndex=-1;const reset=()=>{editIndex=-1;['rockTitle','rockYear','rockGenre','rockPlatforms','rockImageUrl'].forEach(id=>$(id).value='');$('rockImageFile').value='';$('rockImagePreview').classList.add('hidden');$('rockSave').textContent='Adaugă joc';$('rockCancel').classList.add('hidden')};const save=async()=>{if(!isAdmin()||!db)return toast('Acces administrator necesar.');const item={title:$('rockTitle').value.trim(),year:$('rockYear').value.trim(),genre:$('rockGenre').value.trim(),platforms:$('rockPlatforms').value.trim(),image_url:$('rockImageUrl').value.trim()};if(!item.title)return toast('Introdu numele jocului.');const file=$('rockImageFile').files?.[0];if(file){try{item.image_url=await uploadToMedia(file,'rockstar-covers')}catch(e){return toast(e.message)}}if(editIndex>=0){item.id=rockstarGamesCatalog[editIndex].id;rockstarGamesCatalog[editIndex]=item}else{item.id='rock-'+Date.now();rockstarGamesCatalog.push(item)}const {error}=await db.from('site_settings').upsert({key:'rockstar_catalog_json',value:JSON.stringify(rockstarGamesCatalog),updated_at:new Date().toISOString()},{onConflict:'key'});if(error){if(editIndex>=0)rockstarGamesCatalog[editIndex]=item;return toast(error.message)}renderRockstarGames();renderRockRows();reset();$('rockStatus').textContent='Catalog salvat.'};const renderRockRows=()=>{$('rockRows').innerHTML=rockstarGamesCatalog.map((g,i)=>`<div class="code-card"><span class="grow">${esc(g.title)}</span><button class="secondary-btn" data-rock-edit="${i}">Editează</button><button class="secondary-btn" data-rock-del="${i}">Șterge</button></div>`).join('');document.querySelectorAll('[data-rock-edit]').forEach(b=>b.onclick=()=>{editIndex=Number(b.dataset.rockEdit);const g=rockstarGamesCatalog[editIndex];$('rockTitle').value=g.title||'';$('rockYear').value=g.year||'';$('rockGenre').value=g.genre||'';$('rockPlatforms').value=g.platforms||'';$('rockImageUrl').value=g.image_url||'';$('rockSave').textContent='Salvează modificările';$('rockCancel').classList.remove('hidden')});document.querySelectorAll('[data-rock-del]').forEach(b=>b.onclick=async()=>{const i=Number(b.dataset.rockDel);if(!confirm('Ștergi jocul din catalog?'))return;rockstarGamesCatalog.splice(i,1);const {error}=await db.from('site_settings').upsert({key:'rockstar_catalog_json',value:JSON.stringify(rockstarGamesCatalog),updated_at:new Date().toISOString()},{onConflict:'key'});if(error)return toast(error.message);renderRockRows();renderRockstarGames()})};$('rockSave').onclick=save;$('rockCancel').onclick=reset;$('rockImageFile').onchange=()=>{const f=$('rockImageFile').files?.[0];if(f){$('rockImagePreview').src=URL.createObjectURL(f);$('rockImagePreview').classList.remove('hidden')}};renderRockRows();$('rockImageSearchBtn').onclick=()=>searchCommonsImages($('rockImageSearchQuery').value||$('rockTitle').value,'rockImageSearchResults',url=>{$('rockImageUrl').value=url;$('rockImagePreview').src=url;$('rockImagePreview').classList.remove('hidden')});const pencilId=window.__rockstarPencilId;window.__rockstarPencilId=null;if(pencilId){const ix=rockstarGamesCatalog.findIndex(g=>String(g.id||g.title)===String(pencilId));if(ix>=0)$(`[data-rock-edit="${ix}"]`)?.click()}return;}if(k==='pc-controls'){$('adminRows').innerHTML=`<div class="admin-tool-card"><h2>⌨️ Gestionare Comenzi PC</h2><p>Aici poți goli complet secțiunea publică „Comenzi PC”. Acțiunea nu șterge codurile cheat din tabela Coduri și nu afectează alte jocuri.</p><button class="secondary-btn" id="clearPcControlsBtn" type="button">Golește complet secțiunea Comenzi PC</button><div id="pcControlsAdminStatus" class="muted" aria-live="polite"></div><p class="muted">Comenzi afișate acum: ${pcControls.length}</p></div>`;$('clearPcControlsBtn').onclick=async()=>{if(!isAdmin()||!db)return toast('Acces administrator necesar.');if(!confirm('Ștergi TOATE comenzile din secțiunea Comenzi PC? Această acțiune nu poate fi anulată.'))return;const status=$('pcControlsAdminStatus');status.textContent='Se golește secțiunea...';const {error}=await db.from('site_settings').upsert({key:'pc_controls_json',value:'[]',updated_at:new Date().toISOString()},{onConflict:'key'});if(error){status.textContent=error.message;return toast(error.message)}pcControls=[];renderPcControls();status.textContent='Secțiunea Comenzi PC a fost golită.';toast('Toate comenzile PC au fost șterse din secțiune.');renderAdminForm('pc-controls')};return;}if(k==='media'){$('adminRows').innerHTML=`<div class="admin-tool-card"><h2>▶️ Videoclip YouTube pentru ecranul principal</h2><p>Doar administratorul poate schimba videoclipul. Introdu linkul YouTube și apasă publică.</p><input id="youtubeVideoUrl" type="url" placeholder="https://www.youtube.com/watch?v=..." style="width:100%;margin:10px 0"><button class="primary-btn" id="saveYoutubeVideo">Salvează și publică videoclipul</button><div id="youtubeVideoStatus" class="muted"></div><p class="muted">Videoclipul pornește automat fără sunet (limitare iPhone/YouTube). Vizitatorul poate activa sunetul din playerul YouTube.</p></div><div class="admin-tool-card"><h2>🎬 Alternativă: încarcă un fișier video</h2><p>Încarcă un MP4. Fișierul va fi salvat în Supabase Storage.</p><input id="homeVideoFile" type="file" accept="video/mp4,video/webm,video/quicktime"><button class="primary-btn" id="uploadHomeVideo">Încarcă și publică video</button><p class="muted">Recomandat: MP4, maximum 50 MB.</p><div id="videoUploadStatus"></div></div><div class="admin-tool-card"><h2>🖼️ Încarcă imagini</h2><p>Imaginile încărcate primesc un link public pe care îl poți folosi la coperți și vehicule.</p><input id="mediaFile" type="file" accept="image/*"><button class="secondary-btn" id="uploadMedia">Încarcă imagine</button><input id="uploadedMediaUrl" readonly placeholder="Linkul imaginii va apărea aici"></div>`;bindMediaTools();Promise.all([db?.from('site_settings').select('value').eq('key','home_youtube_url').maybeSingle(),db?.from('site_settings').select('value').eq('key','home_video_url').maybeSingle()]).then(([yt,mp4])=>{if(yt?.data?.value&&$('youtubeVideoUrl'))$('youtubeVideoUrl').value=yt.data.value;if(mp4?.data?.value&&$('videoUploadStatus'))$('videoUploadStatus').textContent='Videoclip MP4 activ: '+mp4.data.value}).catch(()=>{});return}if(k==='import'){$('adminRows').innerHTML=`<div class="admin-tool-card"><h2>📦 Importă o arhivă ZIP</h2><p>Importă conținut GTA HUB dintr-un ZIP care conține <b>gta-hub.json</b> sau <b>data.json</b>. Fișierul JSON trebuie să aibă liste precum games, codes, guides, vehicles și tips. Fișierele media din arhivă vor fi încărcate în Storage.</p><input id="zipImportFile" type="file" accept=".zip,application/zip"><button class="primary-btn" id="runZipImport">Analizează și importă ZIP</button><div id="zipImportStatus" class="muted"></div></div>`;bindZipImport();return} $('adminFields').innerHTML=adminFieldMarkup(k);if(k==='games')bindGameCoverField();if(k==='vehicles')bindVehicleImageField();renderAdminRows();const target=window.__cardPencilTarget;if(target&&target.type===k){window.__cardPencilTarget=null;const b=[...document.querySelectorAll('[data-edit]')].find(x=>x.dataset.edit===String(target.id));b?.click()}}
document.querySelectorAll('[data-admin]').forEach(b=>b.onclick=()=>renderAdminForm(b.dataset.admin));
$('quickAddGame')?.addEventListener('click',()=>renderAdminForm('games'));$('quickAddCode')?.addEventListener('click',()=>renderAdminForm('codes'));$('quickAddGuide')?.addEventListener('click',()=>renderAdminForm('guides'));$('quickAddVehicle')?.addEventListener('click',()=>renderAdminForm('vehicles'));$('quickAddTip')?.addEventListener('click',()=>renderAdminForm('tips'));
$('adminCancelEdit').onclick=()=>renderAdminForm(adminType);
$('adminForm').onsubmit=async e=>{e.preventDefault();if(!isAdmin()||!db)return toast('Acces administrator necesar.');let row=Object.fromEntries(new FormData(e.target).entries());if(adminType==='vehicles'){const imageFile=$('vehicleImageFile')?.files?.[0];if(imageFile){try{row.image_url=await uploadToMedia(imageFile,'vehicle-photos')}catch(err){return toast('Nu am putut încărca fotografia: '+err.message)}}}if(adminType==='games'){const mediaFile=$('gameCoverFile')?.files?.[0];if(mediaFile){if(!mediaFile.type.startsWith('image/')&&!mediaFile.type.startsWith('video/'))return toast('Alege o fotografie sau un videoclip.');try{row.cover_url=await uploadToMedia(mediaFile,'game-covers')}catch(err){return toast('Nu am putut încărca fotografia/videoclipul: '+err.message)}}}if(row.game_id==='')delete row.game_id;const editingIdIsUuid=typeof editingRowId==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(editingRowId);let query=editingRowId&&editingIdIsUuid?db.from(tables[adminType]).update(row).eq('id',editingRowId):db.from(tables[adminType]).insert(row);let {error}=await query;if(error)return toast(error.message);e.target.reset();editingRowId=null;$('adminCancelEdit').classList.add('hidden');await loadAll();renderGames();renderAdminRows();toast(adminType==='games'?'Jocul și coperta au fost salvate și publicate în Jocuri GTA.':'Modificările au fost salvate.')};
async function renderAdminRows(){let arr=({games,codes,guides,vehicles,tips})[adminType]||[];$('adminRows').innerHTML='<div class="code-list">'+arr.map(x=>`<div class="code-card"><span class="grow">${esc(x.title||x.name||x.code)}</span><button class="secondary-btn" data-edit="${esc(x.id)}">Editează</button><button class="secondary-btn" data-delete="${esc(x.id)}">Șterge</button></div>`).join('')+'</div>';document.querySelectorAll('[data-edit]').forEach(b=>b.onclick=()=>{let row=arr.find(x=>String(x.id)===b.dataset.edit);if(!row)return;editingRowId=row.id;$('adminFields').innerHTML=adminFieldMarkup(adminType,row);if(adminType==='games')bindGameCoverField();if(adminType==='vehicles')bindVehicleImageField();$('adminCancelEdit').classList.remove('hidden');$('adminSaveBtn').textContent='Salvează modificările';window.scrollTo({top:$('adminForm').getBoundingClientRect().top+window.scrollY-90,behavior:'smooth'})});document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Ștergi această înregistrare?'))return;let {error}=await db.from(tables[adminType]).delete().eq('id',b.dataset.delete);if(error)return toast(error.message);await loadAll();renderAdminRows();toast('Șters.')})}
async function uploadToMedia(file,folder='uploads'){if(!db||!isAdmin())throw new Error('Conectează-te cu contul administrator.');let safe=file.name.replace(/[^a-zA-Z0-9._-]/g,'-');let path=`${folder}/${Date.now()}-${safe}`;let {error}=await db.storage.from('gta-media').upload(path,file,{upsert:true,contentType:file.type||'application/octet-stream'});if(error)throw error;return db.storage.from('gta-media').getPublicUrl(path).data.publicUrl}
function youtubeEmbedUrl(raw){try{const u=new URL(raw);let id='';if(u.hostname.includes('youtu.be'))id=u.pathname.split('/').filter(Boolean)[0]||'';else if(u.hostname.includes('youtube.com')){id=u.searchParams.get('v')||u.pathname.match(/\/(?:embed|shorts|live)\/([^/?]+)/)?.[1]||'';}if(!/^[A-Za-z0-9_-]{11}$/.test(id))return null;return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&playsinline=1&controls=0&disablekb=1&rel=0&iv_load_policy=3`; }catch{return null}}
function bindMediaTools(){$('saveYoutubeVideo')?.addEventListener('click',async()=>{const raw=$('youtubeVideoUrl').value.trim();const embed=youtubeEmbedUrl(raw);if(!embed)return toast('Link YouTube invalid. Copiază linkul unui videoclip.');try{$('youtubeVideoStatus').textContent='Se salvează...';let {error}=await db.from('site_settings').upsert({key:'home_youtube_url',value:raw,updated_at:new Date().toISOString()},{onConflict:'key'});if(error)throw error;let cleared=await db.from('site_settings').delete().eq('key','home_video_url');if(cleared.error)throw cleared.error;applyYoutubeVideo(raw);$('youtubeVideoStatus').textContent='Link YouTube salvat și publicat.';toast('Videoclipul principal a fost schimbat.')}catch(e){$('youtubeVideoStatus').textContent=e.message;toast(e.message)}});$('uploadHomeVideo')?.addEventListener('click',async()=>{let f=$('homeVideoFile').files[0];if(!f)return toast('Alege un fișier video.');if(f.size>50*1024*1024)return toast('Video-ul trebuie să aibă maximum 50 MB.');try{$('videoUploadStatus').textContent='Se încarcă...';let url=await uploadToMedia(f,'home');let {error}=await db.from('site_settings').upsert({key:'home_video_url',value:url,updated_at:new Date().toISOString()},{onConflict:'key'});if(error)throw error;let cleared=await db.from('site_settings').delete().eq('key','home_youtube_url');if(cleared.error)throw cleared.error;applyHomeVideo(url);$('videoUploadStatus').textContent='Video publicat cu succes.';toast('Video-ul de pe ecranul principal a fost schimbat.')}catch(e){$('videoUploadStatus').textContent=e.message;toast(e.message)}});$('uploadMedia')?.addEventListener('click',async()=>{let f=$('mediaFile').files[0];if(!f)return toast('Alege o imagine.');try{$('uploadedMediaUrl').value='Se încarcă...';$('uploadedMediaUrl').value=await uploadToMedia(f,'images');toast('Imagine încărcată.')}catch(e){$('uploadedMediaUrl').value='';toast(e.message)}})}
function youtubeCommand(command){const frame=$('homeYoutubeFrame');if(!frame?.contentWindow)return;frame.contentWindow.postMessage(JSON.stringify({event:'command',func:command,args:[]}), '*')}
function setVideoSound(enabled){try{localStorage.setItem('gtaHubVideoSound',enabled?'on':'off')}catch{}const frame=$('homeYoutubeFrame'),video=$('introVideo');if(frame&&!frame.classList.contains('hidden'))youtubeCommand(enabled?'unMute':'mute');if(video){video.muted=!enabled;video.play().catch(()=>{})}const on=$('soundOnBtn'),off=$('soundOffBtn');on?.classList.toggle('active',enabled);off?.classList.toggle('active',!enabled)}
function fitYoutubeFrame(){const wrap=document.querySelector('.video-wrap.cinematic-video'),frame=$('homeYoutubeFrame');if(!wrap||!frame||frame.classList.contains('hidden'))return;const r=wrap.getBoundingClientRect();if(!r.width||!r.height)return;const w=r.width,h=r.height;frame.style.width=`${w}px`;frame.style.height=`${h}px`;frame.style.left='0px';frame.style.top='0px';frame.style.right='auto';frame.style.bottom='auto';}
window.addEventListener('resize',fitYoutubeFrame,{passive:true});window.addEventListener('orientationchange',()=>setTimeout(fitYoutubeFrame,180));
function applyYoutubeVideo(raw){const frame=$('homeYoutubeFrame'),video=$('introVideo');const embed=youtubeEmbedUrl(raw);if(!frame||!embed){console.warn('Link YouTube invalid sau playerul lipsește');return}frame.onload=()=>{frame.dataset.loaded='1'};frame.onerror=()=>{const status=$('youtubePlaybackNotice');if(status)status.textContent='Videoclipul nu poate fi încărcat. Verifică dacă permite încorporarea pe alte site-uri.'};frame.src=embed.replace('controls=0','controls=0&enablejsapi=1&origin='+encodeURIComponent(location.origin));frame.classList.remove('hidden');video?.classList.add('hidden');requestAnimationFrame(fitYoutubeFrame);setTimeout(fitYoutubeFrame,250);document.querySelector('.video-controls')?.classList.add('hidden');document.querySelector('.video-sound-controls')?.classList.remove('hidden');document.querySelector('.video-fallback')?.classList.add('hidden');setVideoSound(false);let notice=$('youtubePlaybackNotice');if(!notice){notice=document.createElement('div');notice.id='youtubePlaybackNotice';notice.className='youtube-playback-notice';frame.parentElement?.appendChild(notice)}notice.textContent='';notice.classList.remove('visible')}
function applyHomeVideo(url){let v=$('introVideo'),frame=$('homeYoutubeFrame');if(!v||!url)return;frame?.classList.add('hidden');if(frame)frame.src='';v.classList.remove('hidden');document.querySelector('.video-controls')?.classList.add('hidden');document.querySelector('.video-sound-controls')?.classList.remove('hidden');v.src=url;v.muted=true;v.load();v.play().catch(()=>{});document.querySelector('.video-fallback')?.classList.add('hidden');setVideoSound(false)}
async function loadHomeVideo(){if(!db)return;let {data:yt}=await db.from('site_settings').select('value').eq('key','home_youtube_url').maybeSingle();if(yt?.value){applyYoutubeVideo(yt.value);return}let {data}=await db.from('site_settings').select('value').eq('key','home_video_url').maybeSingle();if(data?.value)applyHomeVideo(data.value)}
$('editHomeVideoBtn')?.addEventListener('click',()=>{if(!isAdmin())return;showView('admin');renderAdminForm('media')});

async function bindZipImport(){ $('runZipImport')?.addEventListener('click',async()=>{let file=$('zipImportFile').files[0];if(!file)return toast('Alege un fișier ZIP.');try{$('zipImportStatus').textContent='Se citește arhiva...';let JSZip=(await import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/+esm')).default;let zip=await JSZip.loadAsync(file);let jsonEntry=Object.values(zip.files).find(x=>!x.dir&&/(^|\/)(gta-hub|data)\.json$/i.test(x.name));if(!jsonEntry)throw new Error('ZIP-ul trebuie să conțină gta-hub.json sau data.json.');let payload=JSON.parse(await jsonEntry.async('string'));let counts=[];if(Array.isArray(payload.pc_controls)){const settingValue=JSON.stringify(payload.pc_controls);const {error:pcError}=await db.from('site_settings').upsert({key:'pc_controls_json',value:settingValue,updated_at:new Date().toISOString()},{onConflict:'key'});if(pcError)throw new Error(`Comenzi PC: ${pcError.message}`);pcControls=payload.pc_controls;renderPcControls();counts.push(`${payload.pc_controls.length} comenzi PC`);}for(let key of ['games','codes','guides','vehicles','tips']){let rows=Array.isArray(payload[key])?payload[key]:[];for(let r of rows){let clean={...r};delete clean.id;delete clean.created_at;if(key==='codes'&&clean.game_title){const {data:matchedGame,error:lookupError}=await db.from('games').select('id').ilike('title',clean.game_title).limit(1).maybeSingle();if(lookupError)throw new Error(`Nu pot identifica jocul ${clean.game_title}: ${lookupError.message}`);if(!matchedGame)throw new Error(`Jocul ${clean.game_title} nu există încă în secțiunea Jocuri. Adaugă jocul înainte de coduri.`);clean.game_id=matchedGame.id;delete clean.game_title;}let {error}=await db.from(tables[key]).insert(clean);if(error)throw new Error(`${key}: ${error.message}`)}if(rows.length)counts.push(`${rows.length} ${key}`)}let mediaFiles=Object.values(zip.files).filter(x=>!x.dir&&/\.(png|jpe?g|webp|gif|mp4|webm)$/i.test(x.name));let uploaded=0;for(let entry of mediaFiles){let blob=await entry.async('blob');let fileObj=new File([blob],entry.name.split('/').pop(),{type:blob.type||'application/octet-stream'});await uploadToMedia(fileObj,'imports');uploaded++}await loadAll();$('zipImportStatus').textContent=`Import finalizat: ${counts.join(', ')||'fără înregistrări'}; ${uploaded} fișiere media încărcate.`;toast('Import ZIP finalizat.')}catch(e){$('zipImportStatus').textContent=e.message;toast(e.message)}})}
renderAdminForm('games');

$('soundOnBtn')?.addEventListener('click',()=>setVideoSound(true));$('soundOffBtn')?.addEventListener('click',()=>setVideoSound(false));
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;});
window.addEventListener('appinstalled',()=>toast('GTA HUB a fost instalată!'));
$('androidInstallBtn').onclick=async()=>{
 if(deferredInstall){await deferredInstall.prompt();const choice=await deferredInstall.userChoice;toast(choice.outcome==='accepted'?'Instalarea a fost acceptată.':'Instalarea a fost anulată.');deferredInstall=null;}
 else toast('Deschide meniul Chrome ⋮ și alege „Instalează aplicația” sau „Add to Home screen”.');
};
$('webClipBtn').onclick=async()=>{
 try{
  const response=await fetch('./assets/pwa-512.png');
  if(!response.ok)throw new Error('Nu am putut încărca pictograma GTA HUB.');
  const bytes=new Uint8Array(await response.arrayBuffer());
  let binary='';for(let i=0;i<bytes.length;i++)binary+=String.fromCharCode(bytes[i]);
  const iconBase64=btoa(binary);
  const escXml=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  const profile=`<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>PayloadContent</key><array><dict>
<key>FullScreen</key><true/><key>IsRemovable</key><true/><key>Precomposed</key><true/>
<key>Icon</key><data>${iconBase64}</data><key>Label</key><string>GTA HUB</string>
<key>URL</key><string>${escXml((location.origin + location.pathname.replace(/[^/]*$/, '')))}</string>
<key>PayloadType</key><string>com.apple.webClip.managed</string><key>PayloadVersion</key><integer>1</integer>
<key>PayloadIdentifier</key><string>ro.gtahub.webclip</string><key>PayloadUUID</key><string>7B1E3C2A-5D4F-4A8B-9C6E-1F2A3B4C5D6E</string>
<key>PayloadDisplayName</key><string>GTA HUB</string>
</dict></array>
<key>PayloadDisplayName</key><string>GTA HUB</string><key>PayloadDescription</key><string>Adaugă GTA HUB pe ecranul principal.</string>
<key>PayloadIdentifier</key><string>ro.gtahub.webclip.profile</string><key>PayloadOrganization</key><string>GTA HUB</string>
<key>PayloadRemovalDisallowed</key><false/><key>PayloadType</key><string>Configuration</string>
<key>PayloadUUID</key><string>2C9D8E7F-6A5B-4C3D-8E1F-0A9B8C7D6E5F</string><key>PayloadVersion</key><integer>1</integer>
</dict></plist>`;
  const blob=new Blob([profile],{type:'application/x-apple-aspen-config'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='GTA-HUB-Web-Clip.mobileconfig';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
  toast('Profilul Web Clip a fost descărcat. Deschide-l din Configurări → Profil descărcat.');
 }catch(err){console.error(err);toast(err.message||'Nu am putut genera profilul Web Clip.');}
};
// Keep the app shell responsive even if Supabase is slow or not configured yet.
const splashFailsafe=setTimeout(()=>{$('splash')?.classList.add('hide')},9000);
const splashStarted = Date.now();
let progress = 0;
const progressTimer = setInterval(() => {
  progress = Math.min(92, progress + (progress < 65 ? 7 : 2));
  $('progressBar').style.width = progress + '%';
  $('progressText').textContent = progress + '%';
}, 110);
async function boot(){
  if(!db){
    await loadAll();
    $('accountStatus').textContent='Mod informativ: codurile GTA 5 sunt disponibile fără conectare.';
    toast('Catalog local încărcat: 36 de coduri GTA 5.');
    return;
  }
  try {
    const authPromise = db.auth.getSession().then(({data}) => { user=data?.session?.user||null; });
    await Promise.race([authPromise, new Promise(resolve=>setTimeout(resolve,4500))]);
    await Promise.race([loadAll(), new Promise(resolve=>setTimeout(resolve,5000))]);
    await updateAuth();
    await loadHomeVideo();
  } catch(err) {
    console.error(err);
    toast('Nu s-a putut conecta la Supabase. Verifică config.js.');
  }
}
try { await Promise.race([boot(),new Promise(resolve=>setTimeout(resolve,6500))]); }
finally {
  clearInterval(progressTimer);clearTimeout(splashFailsafe);
  $('progressBar').style.width='100%';
  $('progressText').textContent='100%';
  const remaining=Math.max(0,1700-(Date.now()-splashStarted));
  setTimeout(()=>$('splash').classList.add('hide'),remaining+250);
}
// PWA update flow: notify when a new worker is waiting, then activate on user action.
if ('serviceWorker' in navigator) {
  let waitingWorker = null;
  let refreshing = false;
  const notice = document.getElementById('pwaUpdateNotice');
  const updateButton = document.getElementById('pwaUpdateNow');
  const laterButton = document.getElementById('pwaUpdateLater');

  function showUpdate(worker) {
    waitingWorker = worker;
    if (notice) notice.style.display = 'flex';
  }
  function watchInstalling(worker) {
    if (!worker) return;
    worker.addEventListener('statechange', () => {
      if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdate(worker);
    });
  }

  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js', {scope: './'});
      if (registration.waiting && navigator.serviceWorker.controller) showUpdate(registration.waiting);
      if (registration.installing) watchInstalling(registration.installing);
      registration.addEventListener('updatefound', () => watchInstalling(registration.installing));
      // Ask the browser to check GitHub Pages for a newly published version.
      registration.update().catch(() => {});
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
          registration.update().catch(() => {});
          checkPublishedFiles();
        }
      });
      // GitHub Pages may publish app.js/styles.css without changing the service worker.
      // Compare published assets periodically so an open PWA can still show an update notice.
      let publishedBaseline = null;
      async function readPublishedFingerprint() {
        const paths = ['./index.html', './app.js', './styles.css'];
        const parts = await Promise.all(paths.map(async path => {
          const response = await fetch(path + '?_gta_check=' + Date.now(), {cache: 'no-store'});
          if (!response.ok) throw new Error('Asset check failed');
          return await response.text();
        }));
        return parts.join('\n--GTA-ASSET--\n');
      }
      async function checkPublishedFiles() {
        try {
          const current = await readPublishedFingerprint();
          if (publishedBaseline === null) publishedBaseline = current;
          else if (current !== publishedBaseline) {
            if (notice) {
              notice.style.display = 'flex';
              const message = notice.querySelector('[data-update-message]');
              if (message) message.textContent = 'GTA HUB are o versiune nouă. Actualizează aplicația.';
            }
          }
        } catch (error) { /* Offline: keep the current app usable. */ }
      }
      await checkPublishedFiles();
      setInterval(() => {
        if (document.visibilityState === 'visible') checkPublishedFiles();
      }, 60000);
    } catch (error) {
      console.warn('PWA update check failed:', error);
    }
  });

  updateButton?.addEventListener('click', () => {
    if (waitingWorker) waitingWorker.postMessage({type: 'SKIP_WAITING'});
    else window.location.reload();
  });
  laterButton?.addEventListener('click', () => { if (notice) notice.style.display = 'none'; });
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (refreshing) return;
    refreshing = true;
    window.location.reload();
  });
}

function applySavedAppearance(){
 try{
  const font=localStorage.getItem('gtaHubFont')||'system';
  const fonts={system:'system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',arial:'Arial,sans-serif',verdana:'Verdana,sans-serif',trebuchet:'"Trebuchet MS",sans-serif',georgia:'Georgia,serif',mono:'ui-monospace,SFMono-Regular,monospace'};
  document.documentElement.style.setProperty('--gta-user-font',fonts[font]||fonts.system);
  const bg=localStorage.getItem('gtaHubBackground')||localStorage.getItem('gtaHubThemeWallpaper');if(bg)document.body.classList.add('has-custom-background');else document.body.classList.remove('has-custom-background');
  document.documentElement.style.setProperty('--gta-user-background',bg&&localStorage.getItem('gtaHubBackgroundKind')!=='video'?`url("${bg}")`:'none');
  document.documentElement.style.setProperty('--gta-user-bg-visible',bg?'1':'0');
  let bgVideo=document.getElementById('gtaGlobalBackgroundVideo');if(localStorage.getItem('gtaHubBackgroundKind')==='video'&&bg){if(!bgVideo){bgVideo=document.createElement('video');bgVideo.id='gtaGlobalBackgroundVideo';bgVideo.muted=true;bgVideo.loop=true;bgVideo.autoplay=true;bgVideo.playsInline=true;document.body.prepend(bgVideo)}bgVideo.src=bg;bgVideo.play().catch(()=>{});bgVideo.classList.add('active');bgVideo.style.opacity='.32'}else if(bgVideo){bgVideo.pause();bgVideo.remove()}
  const hero=localStorage.getItem('gtaHubHomeHero');if(hero){const wrap=$('homeView')?.querySelector('.video-wrap');if(wrap){wrap.style.backgroundImage=`linear-gradient(90deg,rgba(5,9,18,.30),rgba(5,9,18,.10)),url("${hero}")`;wrap.style.backgroundSize='cover';wrap.style.backgroundPosition='center';const video=$('introVideo');if(video)video.style.opacity='0';const fallback=wrap.querySelector('.video-fallback');if(fallback)fallback.style.display='none';}}
  const sel=$('appFontSelect');if(sel)sel.value=font;
 }catch(e){console.warn('Setări vizuale indisponibile',e)}
}
function imageToCompactData(file){
 return new Promise((resolve,reject)=>{if(!file||!file.type.startsWith('image/'))return reject(new Error('Alege un fișier imagine.'));const reader=new FileReader();reader.onerror=()=>reject(new Error('Nu am putut citi fotografia.'));reader.onload=()=>{const img=new Image();img.onerror=()=>reject(new Error('Fotografia nu poate fi deschisă.'));img.onload=()=>{const scale=Math.min(1,1600/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.78))};img.src=reader.result};reader.readAsDataURL(file)});
}
function bindSettings(){
 $('openSettingsBtn')?.addEventListener('click',()=>{showView('settings');applySavedAppearance()});
 $('appFontSelect')?.addEventListener('change',e=>{localStorage.setItem('gtaHubFont',e.target.value);applySavedAppearance();toast('Fontul a fost schimbat.')});
 $('appBackgroundFile')?.addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;try{const u=URL.createObjectURL(f);if(f.type.startsWith('video/')){const v=$('appBackgroundVideoPreview');v.src=u;v.classList.remove('hidden');$('appBackgroundPreview').classList.add('hidden')}else{$('appBackgroundPreview').src=u;$('appBackgroundPreview').classList.remove('hidden');$('appBackgroundVideoPreview').classList.add('hidden')}}catch(err){toast(err.message)}});
 $('applyBackgroundBtn')?.addEventListener('click',async()=>{const f=$('appBackgroundFile')?.files?.[0];if(!f)return toast('Alege o fotografie sau un videoclip din galerie.');try{const oldPath=localStorage.getItem('gtaHubBackgroundPath');const path=`app-backgrounds/${Date.now()}-${f.name.replace(/[^a-zA-Z0-9._-]/g,'-')}`;if(!db)throw new Error('Supabase nu este conectat.');if(!isAdmin())throw new Error('Conectează-te cu contul de administrator pentru a încărca fundalul.');const {error}=await db.storage.from('gta-media').upload(path,f,{upsert:true,contentType:f.type||'application/octet-stream'});if(error)throw error;const url=db.storage.from('gta-media').getPublicUrl(path).data.publicUrl;localStorage.setItem('gtaHubBackground',url);localStorage.setItem('gtaHubBackgroundPath',path);localStorage.setItem('gtaHubBackgroundKind',f.type.startsWith('video/')?'video':'image');localStorage.removeItem('gtaHubThemeWallpaper');applySavedAppearance();if(oldPath&&oldPath!==path){const removed=await db.storage.from('gta-media').remove([oldPath]);if(removed.error)console.warn('Fundalul vechi nu a putut fi șters:',removed.error.message)}$('appBackgroundFile').value='';toast('✓ SALVAT! Fundalul tău este activ și va rămâne salvat. Îl poți șterge oricând cu Resetează.')}catch(e){toast('Nu am putut salva fundalul: '+e.message)}});
 $('removeBackgroundBtn')?.addEventListener('click',async()=>{const path=localStorage.getItem('gtaHubBackgroundPath');if(path&&db){const {error}=await db.storage.from('gta-media').remove([path]);if(error){toast('Nu am putut șterge fișierul din Storage: '+error.message);return}}['gtaHubBackground','gtaHubBackgroundKind','gtaHubBackgroundPath','gtaHubThemeWallpaper'].forEach(k=>localStorage.removeItem(k));$('appBackgroundPreview')?.classList.add('hidden');$('appBackgroundVideoPreview')?.classList.add('hidden');$('appBackgroundFile').value='';applySavedAppearance();toast('Fotografia/videoclipul de fundal a fost șters.')});
 $('homeHeroFile')?.addEventListener('change',async e=>{const f=e.target.files?.[0];if(!f)return;try{$('homeHeroPreview').src=await imageToCompactData(f);$('homeHeroPreview').classList.remove('hidden')}catch(err){toast(err.message)}});
 $('applyHomeHeroBtn')?.addEventListener('click',async()=>{const f=$('homeHeroFile')?.files?.[0];if(!f)return toast('Alege o fotografie pentru prima pagină.');try{localStorage.setItem('gtaHubHomeHero',await imageToCompactData(f));applySavedAppearance();toast('Fotografia primei pagini a fost schimbată.')}catch(e){toast(e.message)}});
 $('removeHomeHeroBtn')?.addEventListener('click',()=>{localStorage.removeItem('gtaHubHomeHero');const wrap=$('homeView')?.querySelector('.video-wrap');if(wrap){wrap.style.backgroundImage='';const v=$('introVideo');if(v)v.style.opacity='';const fb=wrap.querySelector('.video-fallback');if(fb)fb.style.display=''}applySavedAppearance();toast('Fotografia principală a fost resetată.')});
 $('resetAppearanceBtn')?.addEventListener('click',()=>{['gtaHubFont','gtaHubBackground','gtaHubBackgroundKind','gtaHubThemeWallpaper','gtaHubHomeHero'].forEach(k=>localStorage.removeItem(k));applySavedAppearance();toast('Setările vizuale au fost resetate.')});
 applySavedAppearance();
}


async function saveMediaSetting(file,bucket){if(!file)return null;return await uploadToMedia(file,bucket)}
function applyThemeSettings(){
 const theme=localStorage.getItem('gtaHubTheme')||'dark',accent=localStorage.getItem('gtaHubAccent')||'lime';
 document.body.dataset.theme=theme;document.body.dataset.accent=accent;
 const colors={lime:'#a5f000',blue:'#38a5ff',red:'#ff4d5d',purple:'#b18cff',orange:'#ff9c35'};
 document.documentElement.style.setProperty('--gta-accent',colors[accent]||colors.lime);
 document.body.classList.toggle('no-animations',localStorage.getItem('gtaHubAnimations')==='off');
 document.body.classList.toggle('custom-cursor',localStorage.getItem('gtaHubCursor')==='on');
}
function applyHomeHeroMedia(){
 const url=localStorage.getItem('gtaHubHomeHeroUrl'),kind=localStorage.getItem('gtaHubHomeHeroKind'),wrap=$('homeView')?.querySelector('.video-wrap');if(!wrap||!url)return;
 const existing=$('customHomeHeroMedia');existing?.remove();
 if(kind==='video'){const v=document.createElement('video');v.id='customHomeHeroMedia';v.src=url;v.autoplay=true;v.muted=true;v.loop=true;v.playsInline=true;v.className='custom-home-hero-media';wrap.prepend(v);if($('introVideo'))$('introVideo').style.display='none'}
 else{wrap.style.backgroundImage=`linear-gradient(90deg,rgba(5,9,18,.30),rgba(5,9,18,.16)),url("${url}")`;wrap.style.backgroundSize='cover';wrap.style.backgroundPosition='center';if($('introVideo'))$('introVideo').style.display='none'}
 const fallback=wrap.querySelector('.video-fallback');if(fallback)fallback.style.display='none';
}
function showCustomSplash(){
 const url=localStorage.getItem('gtaHubSplashUrl'),kind=localStorage.getItem('gtaHubSplashKind'),screen=$('customSplashScreen'),media=$('customSplashMedia');if(!url||!screen||!media||sessionStorage.getItem('gtaHubSplashSeen'))return;
 media.innerHTML=kind==='video'?`<video src="${url}" autoplay muted loop playsinline></video>`:`<img src="${url}" alt="Fundal GTA HUB">`;
 screen.classList.remove('hidden');sessionStorage.setItem('gtaHubSplashSeen','1');
}
function bindAdvancedSettings(){
 document.querySelectorAll('.theme-wallpaper').forEach(btn=>btn.addEventListener('click',()=>{localStorage.setItem('gtaHubThemeWallpaper',btn.dataset.themeBg);localStorage.removeItem('gtaHubBackground');localStorage.removeItem('gtaHubBackgroundKind');applySavedAppearance();document.querySelectorAll('.theme-wallpaper').forEach(x=>x.classList.toggle('selected',x===btn));toast('Fundalul '+btn.innerText.trim()+' a fost aplicat.')}));

 const $id=id=>document.getElementById(id);
 $id('appThemeSelect').value=localStorage.getItem('gtaHubTheme')||'dark';$id('appAccentSelect').value=localStorage.getItem('gtaHubAccent')||'lime';
 $id('appThemeSelect').onchange=e=>{localStorage.setItem('gtaHubTheme',e.target.value);applyThemeSettings()};
 $id('appAccentSelect').onchange=e=>{localStorage.setItem('gtaHubAccent',e.target.value);applyThemeSettings()};
 const bindPreview=(inputId,imgId,videoId)=>{$id(inputId)?.addEventListener('change',e=>{const f=e.target.files?.[0];if(!f)return;const url=URL.createObjectURL(f);if(f.type.startsWith('video/')){$id(imgId)?.classList.add('hidden');if($id(videoId)){$id(videoId).src=url;$id(videoId).classList.remove('hidden')}}else{if($id(videoId))$id(videoId).classList.add('hidden');if($id(imgId)){$id(imgId).src=url;$id(imgId).classList.remove('hidden')}}})};
 bindPreview('homeHeroMediaFile','homeHeroPreview','homeHeroVideoPreview');bindPreview('splashMediaFile','splashPreview','splashVideoPreview');
 $id('applyHomeHeroBtn').onclick=async()=>{const f=$id('homeHeroMediaFile').files?.[0];if(!f)return toast('Alege o fotografie sau un videoclip.');try{const path=`app-backgrounds/${Date.now()}-${f.name.replace(/[^a-zA-Z0-9._-]/g,'-')}`;const {error}=await db.storage.from('gta-media').upload(path,f,{upsert:true,contentType:f.type||'application/octet-stream'});if(error)throw error;const url=db.storage.from('gta-media').getPublicUrl(path).data.publicUrl;localStorage.setItem('gtaHubHomeHeroPath',path);localStorage.setItem('gtaHubHomeHeroUrl',url);localStorage.setItem('gtaHubHomeHeroKind',f.type.startsWith('video/')?'video':'image');applyHomeHeroMedia();toast('Fundalul Acasă a fost salvat.')}catch(e){toast('Nu am putut încărca media: '+e.message)}};
 $id('removeHomeHeroBtn').onclick=async()=>{const p=localStorage.getItem('gtaHubHomeHeroPath');if(p&&db){const {error}=await db.storage.from('gta-media').remove([p]);if(error)return toast('Nu am putut șterge fișierul: '+error.message)}['gtaHubHomeHeroUrl','gtaHubHomeHeroKind','gtaHubHomeHeroPath'].forEach(k=>localStorage.removeItem(k));location.reload()};
 $id('applySplashBtn').onclick=async()=>{const f=$id('splashMediaFile').files?.[0];if(!f)return toast('Alege o fotografie sau un videoclip pentru primul ecran.');try{const path=`app-backgrounds/${Date.now()}-${f.name.replace(/[^a-zA-Z0-9._-]/g,'-')}`;const {error}=await db.storage.from('gta-media').upload(path,f,{upsert:true,contentType:f.type||'application/octet-stream'});if(error)throw error;const url=db.storage.from('gta-media').getPublicUrl(path).data.publicUrl;localStorage.setItem('gtaHubSplashPath',path);localStorage.setItem('gtaHubSplashUrl',url);localStorage.setItem('gtaHubSplashKind',f.type.startsWith('video/')?'video':'image');toast('Primul ecran a fost salvat. Se va afișa la următoarea deschidere.')}catch(e){toast('Nu am putut încărca media: '+e.message)}};
 $id('removeSplashBtn').onclick=async()=>{const p=localStorage.getItem('gtaHubSplashPath');if(p&&db){const {error}=await db.storage.from('gta-media').remove([p]);if(error)return toast('Nu am putut șterge fișierul: '+error.message)}['gtaHubSplashUrl','gtaHubSplashKind','gtaHubSplashPath'].forEach(k=>localStorage.removeItem(k));toast('Fotografia/videoclipul primului ecran a fost șters.')};
 $id('enterAppBtn')?.addEventListener('click',()=>$id('customSplashScreen').classList.add('hidden'));
 $id('applyBrandingBtn').onclick=async()=>{try{const logo=$id('customLogoFile').files?.[0],cover=$id('profileCoverFile').files?.[0];if(logo){const url=await saveMediaSetting(logo,'app-backgrounds');localStorage.setItem('gtaHubCustomLogo',url)}if(cover){const url=await saveMediaSetting(cover,'app-backgrounds');localStorage.setItem('gtaHubProfileCover',url)}toast('Imaginile au fost salvate.')}catch(e){toast(e.message)}};
 const toggles={animationsToggle:'gtaHubAnimations',soundsToggle:'gtaHubSounds',cursorToggle:'gtaHubCursor',notificationsToggle:'gtaHubNotifications',historyToggle:'gtaHubHistory',deviceSyncToggle:'gtaHubDeviceOnly',categoryToggle:'gtaHubCategories',galleryToggle:'gtaHubGallery',globalSearchToggle:'gtaHubGlobalSearch'};
 Object.entries(toggles).forEach(([id,key])=>{const el=$id(id);if(!el)return;el.checked=localStorage.getItem(key)==='on';el.onchange=()=>{localStorage.setItem(key,el.checked?'on':'off');applyThemeSettings();if(key==='gtaHubNotifications'&&el.checked&&'Notification'in window)Notification.requestPermission().then(p=>toast(p==='granted'?'Notificările sunt activate.':'Browserul nu a permis notificările.'));}});
 $id('exportSettingsBtn').onclick=()=>{const data={};for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith('gtaHub'))data[k]=localStorage.getItem(k)}const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='gta-hub-backup.json';a.click();URL.revokeObjectURL(a.href)};
 $id('importSettingsFile').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;try{const data=JSON.parse(await f.text());Object.entries(data).forEach(([k,v])=>{if(k.startsWith('gtaHub'))localStorage.setItem(k,String(v))});applySavedAppearance();applyThemeSettings();applyHomeHeroMedia();toast('Backup restaurat.')}catch(err){toast('Fișier backup invalid.')}};
 $id('adminStatsBtn').onclick=()=>{if(!isAdmin())return toast('Acces doar pentru administrator.');showView('admin');toast('Statisticile sunt disponibile în panoul Admin.')};
 applyThemeSettings();applyHomeHeroMedia();
}

bindAdvancedSettings();
applySavedAppearance();
bindSettings();

setTimeout(showCustomSplash,350);
