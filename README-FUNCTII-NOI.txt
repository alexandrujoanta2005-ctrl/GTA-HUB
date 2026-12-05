ACTUALIZARE GTA HUB – ADĂUGARE ȘI MEDIA PER JOC

1. În Supabase deschide SQL Editor și rulează integral fișierul:
   supabase-game-media.sql
   Acesta creează tabela game_media și politicile RLS pentru galeria fiecărui joc.

2. Publică fișierele din folderul GTA-HUB-main pe GitHub Pages, înlocuind fișierele vechi.

FUNCȚII:
- Panoul Admin are butoane rapide + pentru joc GTA, cod, ghid, vehicul și sfat.
- Pe fiecare card GTA, administratorul are + pentru adăugarea unui cod asociat direct jocului respectiv.
- În pagina fiecărui GTA apare galeria separată de fotografii și videoclipuri.
- Administratorul poate încărca imagini/video, poate adăuga titlu și poate șterge materiale.
- Playerul video are controale native și volum; la ieșirea din pagina jocului videoclipurile sunt oprite și resetate.
- Fișierele media se încarcă în bucket-ul Supabase Storage existent gta-media.

NOTĂ AUDIO:
Browser-ele mobile pot bloca redarea automată cu sunet. Utilizatorul pornește videoclipul prin atingerea playerului și poate regla volumul din comenzile video.
