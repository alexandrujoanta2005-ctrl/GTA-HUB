ACTUALIZARE COPERTE GTA

In aceasta arhiva, fiecare dintre cele 19 titluri GTA din catalog are o imagine de coperta asociata in aplicatie. Coperta este folosita automat daca randul din Supabase nu are deja cover_url.

OPTIONAL: Pentru a salva si adresele copertelor in baza de date Supabase:
1. Deschide Supabase > SQL Editor.
2. Deschide fisierul supabase-gta-cover-images.sql.
3. Ruleaza scriptul.

Scriptul actualizeaza doar cover_url pentru titlurile recunoscute; nu sterge si nu insereaza jocuri.

Imaginile sunt gazduite de GTABase (https://www.gtabase.com/gallery/). Este necesara conexiune la internet pentru afisarea lor. Unele titluri istorice/expansiuni folosesc artwork reprezentativ al seriei sau al jocului de baza.


REPARARE DUPLICATE GTA V / GTA VI
1. In Supabase SQL Editor ruleaza supabase-remove-duplicate-games.sql din aceasta arhiva.
2. Scriptul pastreaza cate o singura inregistrare pentru fiecare titlu normalizat si muta codurile asociate pe inregistrarea pastrata.
3. Aplicatia elimina si vizual duplicatele cu numele echivalente GTA 5/GTA V si GTA 6/GTA VI.

Nu rula un DELETE manual asupra tabelului games.
