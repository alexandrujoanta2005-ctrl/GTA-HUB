import {createClient} from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
import {SUPABASE_URL,SUPABASE_ANON_KEY,ADMIN_EMAIL} from './config.js';
const $=id=>document.getElementById(id);
const configured = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i.test(SUPABASE_URL) && SUPABASE_ANON_KEY && !SUPABASE_ANON_KEY.includes('YOUR_');
const db = configured ? createClient(SUPABASE_URL,SUPABASE_ANON_KEY) : null;
let user=null,adminType='games',games=[],codes=[],guides=[],vehicles=[],tips=[],favorites=[],activeCodeCategory='all',showOnlyFavorites=false;
const tables={games:'games',codes:'codes',guides:'guides',vehicles:'vehicles',tips:'tips'};
const titles={games:'Jocuri',codes:'Coduri',guides:'Ghiduri',vehicles:'Vehicule',tips:'Sfaturi'};
const toast=m=>{$('toast').textContent=m;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2500)};
const isAdmin=()=>user?.email?.toLowerCase()===ADMIN_EMAIL.toLowerCase();
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadAll(){for(const k of Object.keys(tables)){const {data,error}=await db.from(tables[k]).select('*').order('created_at',{ascending:false});if(error){console.warn(error.message);continue;}({games,codes,guides,vehicles,tips}[k]=data||[])}$('codeCount').textContent=codes.length;$('statGames').textContent=games.length;$('statCodes').textContent=codes.length;$('statGuides').textContent=guides.length;renderGames();renderCodes();renderFavorites();renderSimple('vehiclesList',vehicles);renderSimple('tipsList',tips);fillGameFilter();if(isAdmin())renderAdminRows();}
function renderGames(){ $('gamesGrid').innerHTML=games.map(g=>`<article class="game-card">${g.cover_url?`<img src="${esc(g.cover_url)}" alt="">`:`<div class="cover-placeholder">${esc(g.title)}</div>`}<h3>${esc(g.title)}</h3><p>${esc(g.release_year||'')}</p><button class="secondary-btn" data-game="${esc(g.id)}">Vezi coduri</button></article>`).join('');document.querySelectorAll('[data-game]').forEach(b=>b.onclick=()=>{showView('codes');$('gameFilter').value=b.dataset.game;renderCodes()})}
function codeCategory(c){const t=`${c.title||''} ${c.effect||''}`.toLowerCase();if(/arm|muni|exploz|glon|weapon|ammo|pistol|rifle|shotgun/.test(t))return 'weapons';if(/via|armur|sănăt|invinc|health|armor/.test(t))return 'health';if(/poli|nivel de urmăr|wanted|stea|urmăr/.test(t))return 'wanted';if(/vehicul|mașin|masin|elicopter|avion|motocic|barc|spawn|comet|buzzard|rapid gt/.test(t))return 'vehicles';return 'world'}
function renderCodes(){let q=$('codeSearch').value.toLowerCase(),gid=$('gameFilter').value,plat=$('platformFilter').value,rows=codes.filter(c=>(!gid||c.game_id==gid)&&(!plat||c.platform===plat)&&(!showOnlyFavorites||favorites.includes(c.id))&&(activeCodeCategory==='all'||codeCategory(c)===activeCodeCategory)&&(`${c.title} ${c.effect} ${c.code}`.toLowerCase().includes(q)));$('codesResultCount').textContent=`${rows.length} coduri disponibile · ${plat==='PlayStation'?'PS':plat==='Xbox'?'Xbox':plat||'Toate platformele'}`;$('codesList').innerHTML=rows.map(c=>`<article class="code-card gta-code-card"><div class="gta-card-top"><span class="gta-category-icon">${codeCategory(c)==='health'?'♡':codeCategory(c)==='weapons'?'⊕':codeCategory(c)==='vehicles'?'🚗':codeCategory(c)==='wanted'?'⬡':'✦'}</span><button class="star gta-fav" data-fav="${c.id}" title="Adaugă la favorite">${favorites.includes(c.id)?'♥':'☆'}</button></div><div class="grow"><h3>${esc(c.title)}</h3><p class="gta-effect">${esc(c.effect||'Cod disponibil pentru joc.')}</p><small class="gta-category-name">${codeCategory(c)==='health'?'Viață și armură':codeCategory(c)==='weapons'?'Arme și muniție':codeCategory(c)==='vehicles'?'Vehicule':codeCategory(c)==='wanted'?'Poliție':'Lume și abilități'}</small></div><div class="gta-code-box"><small>⌨ COD PENTRU ${esc((c.platform||'PC').toUpperCase())}</small><div><code>${esc(c.code)}</code><button class="copy-code" data-copy="${esc(c.code)}" aria-label="Copiază codul">▢</button></div></div><div class="gta-card-foot"><span>✓ Cod verificat</span><span>${esc(c.platform||'PC')}</span></div><details class="gta-details"><summary>Toate platformele și detalii</summary><p>${esc(c.effect||'')}</p><p>Platformă: ${esc(c.platform||'nespecificată')}</p></details></article>`).join('')||'<p class="muted">Nu există coduri pentru filtrele alese. Încearcă altă platformă sau categorie.</p>';document.querySelectorAll('[data-fav]').forEach(b=>b.onclick=()=>toggleFavorite(b.dataset.fav));document.querySelectorAll('[data-copy]').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);toast('Cod copiat!')}catch{toast('Selectează și copiază codul manual.')}})}
function fillGameFilter(){let val=$('gameFilter').value;$('gameFilter').innerHTML='<option value="">Toate jocurile</option>'+games.map(g=>`<option value="${g.id}">${esc(g.title)}</option>`).join('');$('gameFilter').value=val}
function renderFavorites(){$('favoritesList').innerHTML=favorites.length?favorites.map(id=>{let c=codes.find(x=>x.id==id);return c?`<article class="code-card"><div class="grow"><h3>${esc(c.title)}</h3><p>${esc(c.effect||'')}</p></div><span class="code-value">${esc(c.code)}</span></article>`:''}).join(''):'<p class="muted">Conectează-te și salvează coduri cu ☆ pentru a le vedea aici.</p>'}
async function loadFavorites(){if(!user){favorites=[];renderFavorites();return}let {data}=await db.from('favorites').select('code_id').eq('user_id',user.id);favorites=(data||[]).map(x=>x.code_id);renderFavorites()}
async function toggleFavorite(id){if(!user){toast('Conectează-te pentru favorite.');showView('account');return}if(favorites.includes(id)){await db.from('favorites').delete().eq('user_id',user.id).eq('code_id',id);favorites=favorites.filter(x=>x!=id)}else{let {error}=await db.from('favorites').insert({user_id:user.id,code_id:id});if(error)return toast(error.message);favorites.push(id)}renderFavorites();renderCodes();toast('Favorite actualizate.')}
function renderSimple(id,arr){$(id).innerHTML=arr.map(x=>`<article class="game-card"><h3>${esc(x.title)}</h3><p>${esc(x.description||x.content||'')}</p></article>`).join('')||'<p class="muted">Conținutul va apărea aici după ce administratorul îl adaugă.</p>'}
function showView(name){document.querySelectorAll('.view').forEach(v=>v.classList.add('hidden'));$(''+name+'View').classList.remove('hidden');document.querySelectorAll('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.view===name));$('sidebar').classList.add('closed');window.scrollTo(0,0)}
document.querySelectorAll('.nav-item[data-view]').forEach(b=>b.onclick=()=>showView(b.dataset.view));
$('menuBtn').onclick=()=>$('sidebar').classList.toggle('closed');$('accountBtn').onclick=()=>showView('account');
$('search')?.addEventListener('input',()=>{});$('codeSearch').oninput=renderCodes;$('gameFilter').onchange=renderCodes;$('platformFilter').onchange=renderCodes;
document.querySelectorAll('#platformTabs button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#platformTabs button').forEach(x=>x.classList.toggle('active',x===b));$('platformFilter').value=b.dataset.platform;renderCodes()});
document.querySelectorAll('#codeCategories button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#codeCategories button').forEach(x=>x.classList.toggle('active',x===b));activeCodeCategory=b.dataset.category;renderCodes()});
$('showFavoritesOnly').onclick=()=>{showOnlyFavorites=!showOnlyFavorites;$('showFavoritesOnly').classList.toggle('active',showOnlyFavorites);renderCodes()};$('copyAllCodes').onclick=async()=>{let q=$('codeSearch').value.toLowerCase(),gid=$('gameFilter').value,plat=$('platformFilter').value;let rows=codes.filter(c=>(!gid||c.game_id==gid)&&(!plat||c.platform===plat)&&(`${c.title} ${c.effect} ${c.code}`.toLowerCase().includes(q)));let text=rows.map(c=>`${c.title} — ${c.code} (${c.platform||''})`).join('\n');try{await navigator.clipboard.writeText(text);toast(`${rows.length} coduri copiate!`)}catch{toast('Nu s-a putut copia lista.')}};
async function updateAuth(){ $('accountStatus').textContent=user?`Conectat ca ${user.email}${isAdmin()?' · Administrator':''}`:'Nu ești conectat.';$('googleBtn').hidden=!!user;$('signOutBtn').classList.toggle('hidden',!user);$('adminView').classList.toggle('hidden',!isAdmin());if(user)await loadFavorites();}
$('googleBtn').onclick=async()=>{if(!db)return toast('Configurează Supabase în config.js.');const {error}=await db.auth.signInWithOAuth({provider:'google',options:{redirectTo:location.href}});if(error)toast(error.message)};
$('signOutBtn').onclick=async()=>{if(db)await db.auth.signOut();};
if(db) db.auth.onAuthStateChange(async(_e,s)=>{user=s?.user||null;await updateAuth()});
function fieldsFor(k){let f={games:[['title','Numele jocului'],['release_year','Anul lansării'],['cover_url','URL copertă'],['description','Descriere']],codes:[['title','Numele codului'],['code','Cod / combinație'],['effect','Efect'],['platform','Platformă (PC/PlayStation/Xbox)'],['game_id','ID joc']],guides:[['title','Titlu ghid'],['content','Conținut']],vehicles:[['title','Nume vehicul'],['description','Descriere'],['image_url','URL imagine']],tips:[['title','Titlu sfat'],['content','Descriere']]};return f[k]}
function renderAdminForm(k){adminType=k;$('adminFields').innerHTML=fieldsFor(k).map(([n,l])=>n==='content'||n==='description'?`<textarea name="${n}" placeholder="${l}"></textarea>`:`<input name="${n}" placeholder="${l}" ${n==='title'?'required':''}>`).join('');document.querySelectorAll('[data-admin]').forEach(b=>b.classList.toggle('active',b.dataset.admin===k));renderAdminRows()}
document.querySelectorAll('[data-admin]').forEach(b=>b.onclick=()=>renderAdminForm(b.dataset.admin));
$('adminForm').onsubmit=async e=>{e.preventDefault();if(!isAdmin())return toast('Acces interzis.');let row=Object.fromEntries(new FormData(e.target).entries());if(row.game_id==='')delete row.game_id;let {error}=await db.from(tables[adminType]).insert(row);if(error)return toast(error.message);e.target.reset();await loadAll();toast('Salvat în Supabase.')};
async function renderAdminRows(){let arr=({games,codes,guides,vehicles,tips})[adminType]||[];$('adminRows').innerHTML='<div class="code-list">'+arr.map(x=>`<div class="code-card"><span class="grow">${esc(x.title||x.name||x.code)}</span><button class="secondary-btn" data-delete="${esc(x.id)}">Șterge</button></div>`).join('')+'</div>';document.querySelectorAll('[data-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Ștergi această înregistrare?'))return;let {error}=await db.from(tables[adminType]).delete().eq('id',b.dataset.delete);if(error)return toast(error.message);await loadAll();toast('Șters.')})}
renderAdminForm('games');
$('soundBtn').onclick=()=>{let v=$('introVideo');v.muted=!v.muted;$('soundBtn').textContent=v.muted?'◖ Fără sunet':'◖ Sunet activ'};
$('videoBtn').onclick=()=>{let v=$('introVideo');if(v.paused){v.play();$('videoBtn').textContent='Ⅱ Oprește'}else{v.pause();$('videoBtn').textContent='▶ Pornește'}};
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
<key>URL</key><string>${escXml(location.origin+'/')}</string>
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
const splashStarted = Date.now();
let progress = 0;
const progressTimer = setInterval(() => {
  progress = Math.min(92, progress + (progress < 65 ? 7 : 2));
  $('progressBar').style.width = progress + '%';
  $('progressText').textContent = progress + '%';
}, 110);
async function boot(){
  if(!db){
    toast('Configurează URL-ul și cheia publică Supabase în config.js.');
    return;
  }
  try {
    const authPromise = db.auth.getSession().then(({data}) => { user=data?.session?.user||null; });
    await Promise.race([authPromise, new Promise(resolve=>setTimeout(resolve,4500))]);
    await Promise.race([loadAll(), new Promise(resolve=>setTimeout(resolve,5000))]);
    await updateAuth();
  } catch(err) {
    console.error(err);
    toast('Nu s-a putut conecta la Supabase. Verifică config.js.');
  }
}
try { await Promise.race([boot(),new Promise(resolve=>setTimeout(resolve,6500))]); }
finally {
  clearInterval(progressTimer);
  $('progressBar').style.width='100%';
  $('progressText').textContent='100%';
  const remaining=Math.max(0,1700-(Date.now()-splashStarted));
  setTimeout(()=>$('splash').classList.add('hide'),remaining+250);
}
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}));
