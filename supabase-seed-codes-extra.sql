-- Extensie catalog GTA HUB: coduri telefon GTA V, GTA IV și episoade + coduri PC clasice.
-- Rulează după supabase-seed-codes.sql. Codurile telefonice sunt apelate pe telefonul PERSONAJULUI din joc.
-- GTA Online nu acceptă cheat codes.

insert into public.games(title,release_year,description)
select v.title,v.year,v.description
from (values
 ('Grand Theft Auto: The Lost and Damned','2009','Coduri telefonice pentru episodul GTA IV: The Lost and Damned.'),
 ('Grand Theft Auto: The Ballad of Gay Tony','2009','Coduri telefonice pentru episodul GTA IV: The Ballad of Gay Tony.')
) v(title,year,description)
where not exists(select 1 from public.games g where lower(g.title)=lower(v.title));

with seed(game_title,title,code,effect,platform) as (values
-- GTA V additional / corrected phone vehicle cheats
('Grand Theft Auto V','Spawn Duke O’Death','1-999-332-8427','Apare Duke O’Death; după deblocarea evenimentului Duel','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Dodo','1-999-398-4628','Apare hidroavionul Dodo; după deblocare','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Kraken','1-999-282-2537','Apare submarinul Kraken; după deblocare','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Stunt Plane','1-999-227-678-676','Apare avionul de acrobație','Telefon (în joc)'),
-- GTA IV core phone cheats (full list)
('Grand Theft Auto IV','Viață și armură + repară vehiculul','362-555-0100','Reface sănătatea și armura; repară vehiculul','Telefon (în joc)'),
('Grand Theft Auto IV','Viață, armură și arme avansate','482-555-0100','Reface sănătatea și oferă arme avansate','Telefon (în joc)'),
('Grand Theft Auto IV','Set arme avansate','486-555-0100','Primești setul avansat de arme','Telefon (în joc)'),
('Grand Theft Auto IV','Set arme standard','486-555-0150','Primești setul standard de arme','Telefon (în joc)'),
('Grand Theft Auto IV','Elimină nivelul de urmărire','267-555-0100','Șterge nivelul de urmărire','Telefon (în joc)'),
('Grand Theft Auto IV','Crește nivelul de urmărire','267-555-0150','Adaugă nivel de urmărire','Telefon (în joc)'),
('Grand Theft Auto IV','Schimbă vremea','468-555-0100','Schimbă vremea','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn Annihilator','359-555-0100','Apare elicopterul Annihilator','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn Cognoscenti','227-555-0142','Apare Cognoscenti','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn Comet','227-555-0175','Apare Comet','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn FIB Buffalo','227-555-0100','Apare FIB Buffalo','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn Jetmax','938-555-0100','Apare barca Jetmax','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn NRG-900','625-555-0100','Apare motocicleta NRG-900','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn Sanchez','625-555-0150','Apare motocicleta Sanchez','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn Super GT','227-555-0168','Apare Super GT','Telefon (în joc)'),
('Grand Theft Auto IV','Spawn Turismo','227-555-0147','Apare Turismo','Telefon (în joc)'),
-- The Lost and Damned
('Grand Theft Auto: The Lost and Damned','Spawn Innovation','245-555-0100','Apare motocicleta Innovation','Telefon (în joc)'),
('Grand Theft Auto: The Lost and Damned','Spawn Double T','245-555-0125','Apare motocicleta Double T','Telefon (în joc)'),
('Grand Theft Auto: The Lost and Damned','Spawn Hexer','245-555-0150','Apare motocicleta Hexer','Telefon (în joc)'),
('Grand Theft Auto: The Lost and Damned','Spawn Hakuchou','245-555-0199','Apare motocicleta Hakuchou','Telefon (în joc)'),
('Grand Theft Auto: The Lost and Damned','Spawn Slamvan','826-555-0100','Apare Slamvan','Telefon (în joc)'),
-- The Ballad of Gay Tony
('Grand Theft Auto: The Ballad of Gay Tony','Explosive melee','276-555-2666','Lovituri corp la corp explozive','Telefon (în joc)'),
('Grand Theft Auto: The Ballad of Gay Tony','Explosive sniper rounds','486-555-2526','Muniție explozivă pentru lunetist','Telefon (în joc)'),
('Grand Theft Auto: The Ballad of Gay Tony','Parașută','359-555-7272','Primești parașută','Telefon (în joc)'),
('Grand Theft Auto: The Ballad of Gay Tony','Spawn Buzzard','359-555-2899','Apare elicopterul Buzzard','Telefon (în joc)'),
('Grand Theft Auto: The Ballad of Gay Tony','Spawn APC','272-555-8265','Apare tancul APC','Telefon (în joc)'),
('Grand Theft Auto: The Ballad of Gay Tony','Spawn Akuma','625-555-0200','Apare motocicleta Akuma','Telefon (în joc)'),
('Grand Theft Auto: The Ballad of Gay Tony','Spawn Vader','625-555-3273','Apare motocicleta Vader','Telefon (în joc)'),
('Grand Theft Auto: The Ballad of Gay Tony','Spawn Floater','930-555-0150','Apare barca Floater','Telefon (în joc)'),
-- More San Andreas PC
('Grand Theft Auto: San Andreas','Muniție infinită','FULLCLIP','Muniție infinită fără reîncărcare','PC'),
('Grand Theft Auto: San Andreas','Jetpack','YECGAA','Primești jetpack (variantă alternativă)','PC'),
('Grand Theft Auto: San Andreas','Mașini cu nitro','SPEEDFREAK','Toate mașinile au nitro','PC'),
('Grand Theft Auto: San Andreas','Manipulare perfectă','STICKLIKEGLUE','Manevrabilitate maximă','PC'),
('Grand Theft Auto: San Andreas','Pietonii te atacă','BAGOWPG','Pietonii devin ostili','PC'),
('Grand Theft Auto: San Andreas','Pietoni înarmați','FOOOXFT','Pietonii au arme','PC'),
('Grand Theft Auto: San Andreas','Sinucidere','GOODBYECRUELWORLD','Personajul se sinucide','PC'),
('Grand Theft Auto: San Andreas','Vreme foarte însorită','TOODAMNHOT','Vreme foarte caldă','PC'),
('Grand Theft Auto: San Andreas','Vreme înnorată','ALNSFMZO','Vreme înnorată','PC'),
('Grand Theft Auto: San Andreas','Vreme ploioasă','AUIFRVQS','Ploaie','PC'),
('Grand Theft Auto: San Andreas','Vreme cu ceață','CFVFGMJ','Ceață','PC'),
('Grand Theft Auto: San Andreas','Noapte permanentă','NIGHTPROWLER','Păstrează noaptea','PC'),
('Grand Theft Auto: San Andreas','Trafic cu mașini sport','EVERYONEISRICH','Trafic cu mașini rapide','PC'),
('Grand Theft Auto: San Andreas','Trafic rural','BMTPWHR','Vehicule și pietoni rurali','PC'),
-- More Vice City PC
('Grand Theft Auto: Vice City','Sinucidere','ICANTTAKEITANYMORE','Personajul se sinucide','PC'),
('Grand Theft Auto: Vice City','Mașini zburătoare','COMEFLYWITHME','Mașinile pot zbura','PC'),
('Grand Theft Auto: Vice City','Mașini pe apă','SEAWAYS','Mașinile pot merge pe apă','PC'),
('Grand Theft Auto: Vice City','Mașini invizibile','WHEELSAREALLINEED','Rămân vizibile doar roțile','PC'),
('Grand Theft Auto: Vice City','Agresivitate pietoni','FIGHTFIGHTFIGHT','Pietonii se luptă între ei','PC'),
('Grand Theft Auto: Vice City','Pietonii te atacă','NOBODYLIKESME','Pietonii te atacă','PC'),
('Grand Theft Auto: Vice City','Pietonii au arme','OURGODGIVENRIGHTTOBEARARMS','Pietonii au arme','PC'),
('Grand Theft Auto: Vice City','Vreme foarte însorită','APLEASANTDAY','Vreme însorită','PC'),
('Grand Theft Auto: Vice City','Vreme înnorată','ABITDRIEG','Vreme înnorată','PC'),
('Grand Theft Auto: Vice City','Vreme cu ceață','CANTSEEATHING','Ceață','PC'),
-- GTA III additional PC
('Grand Theft Auto III','Vreme înnorată','ILIKESCOTLAND','Vreme înnorată','PC'),
('Grand Theft Auto III','Vreme ploioasă','ILOVESCOTLAND','Vreme ploioasă','PC'),
('Grand Theft Auto III','Vreme cu ceață','PEASOUP','Ceață','PC'),
('Grand Theft Auto III','Joc mai rapid','TIMEFLIESWHENYOU','Accelerează jocul','PC'),
('Grand Theft Auto III','Pietoni nebuni','ITSALLGOINGMAAAD','Pietonii devin agitați','PC')
)
insert into public.codes(game_id,title,code,effect,platform)
select g.id,s.title,s.code,s.effect,s.platform
from seed s join public.games g on g.title=s.game_title
where not exists (
 select 1 from public.codes c
 where c.game_id=g.id and c.title=s.title and c.code=s.code and c.platform=s.platform
);

/*
 * GTA V: setul de 36 de coduri cerut pentru afișarea în filtrul PC.
 * Numerele marcate „telefon în joc” se introduc pe telefonul personajului,
 * dar sunt disponibile în versiunea PC a jocului.
 * Script idempotent: nu creează duplicate la reexecutare.
 */
with seed(game_title,title,code,effect,platform) as (values
 ('Grand Theft Auto V','Invincibilitate (5 minute)','PAINKILLER','Devii invincibil timp de 5 minute.','PC'),
 ('Grand Theft Auto V','Viață și armură','TURTLE','Reface sănătatea și armura la maximum.','PC'),
 ('Grand Theft Auto V','Crește nivelul de urmărire','FUGITIVE','Adaugă un nivel de urmărire al poliției.','PC'),
 ('Grand Theft Auto V','Scade nivelul de urmărire','LAWYERUP','Reduce nivelul de urmărire al poliției.','PC'),
 ('Grand Theft Auto V','Reîncarcă abilitatea specială','POWERUP','Reîncarcă abilitatea specială a personajului.','PC'),
 ('Grand Theft Auto V','Toate armele','TOOLUP','Primești arme și muniție.','PC'),
 ('Grand Theft Auto V','Muniție explozivă','HIGHEX','Gloanțele provoacă explozii.','PC'),
 ('Grand Theft Auto V','Gloanțe incendiare','INCENDIARY','Gloanțele aprind țintele.','PC'),
 ('Grand Theft Auto V','Lovituri corp la corp explozive','HOTHANDS','Loviturile corp la corp provoacă explozii.','PC'),
 ('Grand Theft Auto V','Alergare rapidă','CATCHME','Alergi mai repede.','PC'),
 ('Grand Theft Auto V','Înot rapid','GOTGILLS','Înoți mai repede.','PC'),
 ('Grand Theft Auto V','Săritură foarte înaltă','HOPTOIT','Poți sări mult mai sus.','PC'),
 ('Grand Theft Auto V','Parașută','SKYDIVE','Primești o parașută.','PC'),
 ('Grand Theft Auto V','Skyfall','SKYFALL','Te aruncă în cădere liberă de la înălțime.','PC'),
 ('Grand Theft Auto V','Mod beat','LIQUOR','Activează efectul de ebrietate.','PC'),
 ('Grand Theft Auto V','Slow motion','SLOWMO','Încetinește timpul; repetă pentru intensitate.','PC'),
 ('Grand Theft Auto V','Țintire în slow motion','DEADEYE','Încetinește țintirea.','PC'),
 ('Grand Theft Auto V','Gravitație lunară','FLOATER','Reduce gravitația.','PC'),
 ('Grand Theft Auto V','Mașini alunecoase','SNOWDAY','Vehiculele pierd aderența.','PC'),
 ('Grand Theft Auto V','Schimbă vremea','MAKEITRAIN','Schimbă tipul vremii.','PC'),
 ('Grand Theft Auto V','Spawn BMX','BANDIT','Apare o bicicletă BMX.','PC'),
 ('Grand Theft Auto V','Spawn Buzzard','BUZZOFF','Apare elicopterul Buzzard.','PC'),
 ('Grand Theft Auto V','Spawn Caddy','HOLEIN1','Apare mașinuța de golf Caddy.','PC'),
 ('Grand Theft Auto V','Spawn Comet','COMET','Apare mașina sport Comet.','PC'),
 ('Grand Theft Auto V','Spawn Duster','FLYSPRAY','Apare avionul Duster.','PC'),
 ('Grand Theft Auto V','Spawn Limo','VINEWOOD','Apare o limuzină.','PC'),
 ('Grand Theft Auto V','Spawn PCJ-600','ROCKET','Apare motocicleta PCJ-600.','PC'),
 ('Grand Theft Auto V','Spawn Rapid GT','RAPIDGT','Apare mașina Rapid GT.','PC'),
 ('Grand Theft Auto V','Spawn Sanchez','OFFROAD','Apare motocicleta Sanchez.','PC'),
 ('Grand Theft Auto V','Spawn Stunt Plane','BARNSTORM','Apare avionul acrobatic Mallard.','PC'),
 ('Grand Theft Auto V','Spawn Trashmaster','TRASHED','Apare camionul de gunoi.','PC'),
 ('Grand Theft Auto V','Spawn Dodo (telefon în joc)','1-999-398-4628','Apare hidroavionul Dodo; necesită deblocare. Introdu numărul în telefonul personajului.','PC'),
 ('Grand Theft Auto V','Spawn Duke O’Death (telefon în joc)','1-999-332-8427','Apare Duke O’Death; necesită deblocare. Introdu numărul în telefonul personajului.','PC'),
 ('Grand Theft Auto V','Spawn Kraken (telefon în joc)','1-999-282-2537','Apare submarinul Kraken; necesită deblocare. Introdu numărul în telefonul personajului.','PC'),
 ('Grand Theft Auto V','Director Mode (telefon în joc)','1-999-578-25368','Deschide Director Mode prin telefonul personajului.','PC'),
 ('Grand Theft Auto V','Black Cellphone (telefon în joc)','1-999-367-3767','Activează efectul Black Cellphone prin telefonul personajului.','PC')
)
insert into public.codes(game_id,title,code,effect,platform)
select g.id,s.title,s.code,s.effect,s.platform
from seed s
join public.games g on lower(g.title)=lower(s.game_title)
where not exists (
 select 1 from public.codes c
 where c.game_id=g.id and c.code=s.code and c.platform=s.platform
);
