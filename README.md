# GTA HUB — Supabase Edition

Versiune extinsă, inspirată de capturile trimise: meniu lateral, antet compact, video/hero, carduri GTA, secțiuni coduri și ghiduri, mod Story Mode, PWA și panou de administrator. Interfața este responsive pentru telefon și desktop.

## 1. Configurează Supabase
1. Creează un proiect la https://supabase.com/.
2. În Authentication → Providers activează Google și configurează OAuth în Google Cloud.
3. În Authentication → URL Configuration adaugă URL-ul GitHub Pages la Site URL și Redirect URLs.
4. În SQL Editor rulează tot fișierul `supabase-schema.sql`.
5. În `config.js` înlocuiește `SUPABASE_URL` și `SUPABASE_ANON_KEY` cu Project URL și anon/public key din Project Settings → API.
6. Emailul de administrator este `alexandrujoanta6@gmail.com`. Conectează-te cu acel cont Google.
7. Nu publica niciodată cheia `service_role`.

## 2. Publică pe GitHub Pages
Încarcă toate fișierele în repository, apoi Settings → Pages → Deploy from a branch → main → /(root).

## 3. Conținut
Panoul Admin permite adăugare și ștergere pentru jocuri, coduri, ghiduri, vehicule și sfaturi. Coperțile/imagini se pot stoca în bucket-ul `gta-media`; introdu momentan URL-urile publice în câmpurile de imagine. Favoritele se salvează pe utilizator.

## 4. Video introductiv
În `index.html`, înlocuiește `src=""` de la `introVideo` cu URL-ul public al videoclipului tău (ideal MP4 optimizat). Autoplay cu sunet este blocat de multe browsere; pornește muted și utilizatorul poate activa sunetul.

## Notă importantă
Aplicația se conectează direct la Supabase și nu folosește date locale ca bază de date. Înainte de configurarea `config.js` va afișa erori de conectare. Catalogul inițial trebuie populat din Panoul Admin după conectare. GTA HUB este un proiect fan-made, neafiliat Rockstar Games.


## Ecran de încărcare și pornire
Ecranul de pornire folosește iconița GTA HUB, numele creatorului și bara de progres inspirate de referința trimisă. Progresul este animat, iar ecranul dispare chiar dacă Supabase nu răspunde, astfel încât pagina să nu rămână blocată la încărcare. Dacă Supabase nu este configurat, aplicația afișează un mesaj de configurare; datele nu sunt salvate local.


## Instalare PWA pe telefon
- În meniul lateral există acum pagina „Descarcă aplicația”.
- iPhone/iPad: recomandat Safari → Partajează → Adaugă pe ecranul principal.
- iPhone Web Clip: butonul generează un profil `.mobileconfig` cu pictograma GTA HUB și domeniul curent al site-ului; profilul se instalează manual din Configurări → Profil descărcat. Profilul nu este semnat, iar iOS poate afișa avertismentul „Neverificat”.
- Android: butonul folosește promptul nativ Chrome dacă browserul îl oferă; altfel sunt afișați pașii pentru meniul Chrome.
- Manifestul folosește pictogramele PNG 192/512 furnizate, iar service worker-ul cache-uiește doar shell-ul și resursele statice, nu datele Supabase.
- Publică aplicația pe HTTPS pentru ca PWA și service worker-ul să funcționeze.


## Catalog inițial de cheat codes
După `supabase-schema.sql`, rulează și `supabase-seed-codes.sql`. Acesta adaugă catalog inițial pentru GTA V (coduri PC și numere de telefon în joc), GTA IV (telefon), San Andreas, Vice City și GTA III (PC). Scriptul poate fi rulat din nou fără să dubleze rândurile pe care le gestionează.
- Pentru GTA V și GTA IV, numerele „Telefon (în joc)” se introduc în telefonul personajului din joc, nu pe telefonul real.
- În pagina Coduri poți filtra după joc și platformă, căuta, copia un cod sau copia lista filtrată.
- Interfața este adaptată pentru telefon.
- GTA Online nu acceptă aceste cheat codes; sunt destinate modurilor single-player / Story Mode.
- Catalogul este o selecție inițială utilă, nu pretinde că include absolut fiecare cod din fiecare ediție, port și extensie GTA. Codurile diferă uneori între ediții.


## Extensie catalog (telefon + coduri clasice)
După `supabase-schema.sql` și `supabase-seed-codes.sql`, rulează `supabase-seed-codes-extra.sql`.
Această extensie completează GTA IV, The Lost and Damned și The Ballad of Gay Tony cu numerele de telefon, adaugă numere/vehicule GTA V și extinde listele PC San Andreas, Vice City și GTA III. Inserarea suplimentară evită dublurile.
Referințe de verificare: GTADex (catalog multi-joc), GTA Map (GTA V), ToGame (GTA V și GTA IV/DLC), Six Stars Wanted (jocuri clasice).


## GitHub Pages și Web Clip (iPhone)
Pentru un repository numit `GTA-HUB`, GitHub Pages trebuie publicat din repository-ul corect și adresa proiectului este de forma `https://UTILIZATOR.github.io/GTA-HUB/` (nu domeniul rădăcină fără `/GTA-HUB/`).
În GitHub: **Settings → Pages**, selectează sursa de publicare corectă (de exemplu `Deploy from a branch`, branch `main`, folder `/ (root)`) și salvează. Așteaptă finalizarea publicării.
Butonul de generare Web Clip folosește acum calea proiectului curent, inclusiv `/GTA-HUB/`, nu domeniul rădăcină.
Dacă Web Clip-ul vechi deschide pagina 404, șterge scurtătura veche de pe ecranul principal și generează/instalează din nou profilul după ce GitHub Pages afișează site-ul.


Catalogul Rockstar este separat de biblioteca GTA și include jocuri dezvoltate/co-dezvoltate de studiourile Rockstar; nu amestecă automat toate jocurile doar publicate de companie. Referințe: Rockstar Store – View All Games și lista istorică a jocurilor dezvoltate de studiourile Rockstar.

## Upgrade administrare PRO (video, media și import ZIP)

1. În Supabase → SQL Editor, rulează fișierul `supabase-admin-upgrade.sql` o singură dată. Acesta creează tabela `site_settings`, folosită pentru păstrarea adresei videoclipului principal.
2. Autentifică-te în GTA HUB cu contul administrator `alexandrujoanta6@gmail.com`.
3. Deschide Contul meu → Deschide panoul ADMIN → Media & video pentru a încărca un MP4 (maximum 50 MB) sau o imagine în bucket-ul `gta-media`.
4. Pentru import ZIP, arhiva trebuie să includă `gta-hub.json` sau `data.json`, cu obiecte JSON și liste `games`, `codes`, `guides`, `vehicles`, `tips`. Un model se găsește în `gta-hub-import-template.json`.
5. Fișierele imagine/video din arhivă sunt încărcate în Storage. Înregistrările de conținut se importă în tabelele corespunzătoare. Leagă manual URL-urile media în câmpurile de copertă/imagine, dacă arhiva nu conține deja URL-uri publice.

Notă: importul ZIP adaugă înregistrări noi; nu șterge și nu suprascrie automat datele existente. Verifică arhiva înainte de import.


## Actualizări automate PWA
Service Worker-ul verifică o versiune nouă când aplicația este deschisă și când revine în prim-plan. Dacă există o versiune nouă, afișează butonul „Actualizează”. La apăsare, activează noul Service Worker și reîncarcă pagina. Nu este necesară dezinstalarea pictogramei PWA.
După fiecare publicare, înlocuiește fișierele din repository cu cele din arhiva nouă. Pe iPhone, comportamentul actualizărilor poate depinde de iOS și de modul în care este instalată aplicația web.


### Copertă joc din panoul ADMIN
La adăugarea/editarea unui joc poți selecta o imagine din galerie prin câmpul de fișier sau poți lipi URL-ul imaginii în câmpul „URL copertă”. Imaginea aleasă se încarcă în bucket-ul Supabase Storage `gta-media` (folder `game-covers`), iar URL-ul public se salvează în `games.cover_url`. În browserele care permit clipboard image paste, poți lipi direct imaginea copiată în câmpul URL.


### Reparare permisiuni YouTube / site_settings
Rulează `supabase-site-settings-fix.sql` în Supabase SQL Editor. Scriptul acordă citire publică pentru setările site-ului și permite modificări doar contului administrator `alexandrujoanta6@gmail.com` prin RLS.


### Player cinematic și favorite locale GTA V
Playerul principal folosește redare automată mută, controale proprii doar pentru pornirea/oprirea sunetului și ascunde comenzile de pauză din interfața aplicației. Browserele și YouTube pot totuși afișa controale native sau pot bloca autoplay cu sunet. Codurile GTA V incluse local folosesc identificatori UUID compatibili și favoritele lor sunt păstrate local, fără inserare într-un rând Supabase inexistent. Meniul mobil pornește închis.


## GTA AI (asistentul administratorului)
1. Deployează funcția `supabase/functions/gta-ai/index.ts` în proiectul Supabase cu numele `gta-ai`.
2. Adaugă secretul `OPENAI_API_KEY` în Supabase Edge Functions → Secrets. Nu pune cheia în `config.js` și nu o trimite în chat.
3. Funcția verifică sesiunea și permite utilizarea numai contului `alexandrujoanta6@gmail.com`.
4. În GTA HUB → Panou ADMIN → GTA AI, scrie ce joc vrei să adaugi. Verifică sursele și fișa propusă, apoi apasă „Adaugă jocul în GTA HUB”.
5. Câmpul `platforms` este doar pentru afișare în propunere; schema actuală `games` salvează titlul, anul, descrierea și coperta. Platformele pot fi trecute în descriere până când adaugi o coloană dedicată.

GTA AI folosește căutare web prin OpenAI și necesită un API key cu acces și buget configurat. AI-ul nu publică fără confirmarea administratorului.

### Golire secțiune Comenzi PC din ADMIN
În ADMIN există acum fila „Comenzi PC”. Butonul „Golește complet secțiunea Comenzi PC” salvează lista goală în `site_settings` sub cheia `pc_controls_json`, iar pagina publică nu mai afișează comenzile. Operația NU șterge tabela `codes` și nu șterge cheat-urile sau alte date. Este necesar ca tabela `site_settings` să fie instalată și administratorul să aibă drept de scriere (configurația din `supabase-admin-upgrade.sql`).
