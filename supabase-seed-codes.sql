-- GTA HUB: catalog inițial de coduri pentru telefoane și PC.
-- Rulează DUPĂ supabase-schema.sql în Supabase SQL Editor.
-- Codurile de telefon sunt numere de apelat în telefonul personajului, nu în telefonul real.
-- Cheat-urile sunt pentru Story Mode / single-player; nu funcționează în GTA Online.

insert into public.games(title,release_year,description)
select v.title,v.year,v.description
from (values
 ('Grand Theft Auto V','2013','Coduri PC și numere de telefon în joc. Story Mode; nu funcționează în GTA Online.'),
 ('Grand Theft Auto IV','2008','Coduri introduse prin telefonul lui Niko.'),
 ('Grand Theft Auto: San Andreas','2004','Coduri clasice pentru PC.'),
 ('Grand Theft Auto: Vice City','2002','Coduri clasice pentru PC.'),
 ('Grand Theft Auto III','2001','Coduri clasice pentru PC.')
) as v(title,year,description)
where not exists(select 1 from public.games g where lower(g.title)=lower(v.title));

-- Re-rularea scriptului nu dublează înregistrările catalogului importat.
delete from public.codes c
using public.games g
where c.game_id=g.id
and g.title in ('Grand Theft Auto V','Grand Theft Auto IV','Grand Theft Auto: San Andreas','Grand Theft Auto: Vice City','Grand Theft Auto III')
and c.platform in ('Telefon (în joc)','PC');

with seed(game_title,title,code,effect,platform) as (values
-- GTA V: telefon în joc
('Grand Theft Auto V','Viață și armură maxime','1-999-887-853','Reface sănătatea și armura','Telefon (în joc)'),
('Grand Theft Auto V','Invincibilitate (5 minute)','1-999-724-654-5537','Invincibilitate temporară','Telefon (în joc)'),
('Grand Theft Auto V','Toate armele','1-999-866-587','Primești arme și muniție','Telefon (în joc)'),
('Grand Theft Auto V','Scade nivelul de urmărire','1-999-5299-3787','Scade un nivel de urmărire','Telefon (în joc)'),
('Grand Theft Auto V','Crește nivelul de urmărire','1-999-3844-8483','Crește nivelul de urmărire','Telefon (în joc)'),
('Grand Theft Auto V','Reîncarcă abilitatea specială','1-999-769-3787','Reîncarcă abilitatea personajului','Telefon (în joc)'),
('Grand Theft Auto V','Alergare rapidă','1-999-228-8463','Crește viteza de alergare','Telefon (în joc)'),
('Grand Theft Auto V','Înot rapid','1-999-468-44557','Crește viteza de înot','Telefon (în joc)'),
('Grand Theft Auto V','Parașută','1-999-759-3483','Primești o parașută','Telefon (în joc)'),
('Grand Theft Auto V','Skyfall','1-999-759-3255','Te aruncă în cădere liberă','Telefon (în joc)'),
('Grand Theft Auto V','Țintire în reluare','1-999-332-3393','Activează slow motion la țintire','Telefon (în joc)'),
('Grand Theft Auto V','Slow motion','1-999-756-966','Încetinește jocul; repetă pentru intensitate','Telefon (în joc)'),
('Grand Theft Auto V','Mod beat','1-999-547-861','Activează efectul de ebrietate','Telefon (în joc)'),
('Grand Theft Auto V','Muniție explozivă','1-999-444-439','Gloanțe explozive','Telefon (în joc)'),
('Grand Theft Auto V','Gloanțe incendiare','1-999-462-363-4279','Gloanțe care aprind țintele','Telefon (în joc)'),
('Grand Theft Auto V','Lovituri corp la corp explozive','1-999-4684-2637','Lovituri explozive','Telefon (în joc)'),
('Grand Theft Auto V','Gravitație lunară','1-999-356-2837','Gravitație redusă','Telefon (în joc)'),
('Grand Theft Auto V','Mașini alunecoase','1-999-766-9329','Vehiculele pierd aderența','Telefon (în joc)'),
('Grand Theft Auto V','Schimbă vremea','1-999-625-348-7246','Trece prin tipurile de vreme','Telefon (în joc)'),
('Grand Theft Auto V','Spawn BMX','1-999-226-348','Apare o bicicletă BMX','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Buzzard','1-999-289-9633','Apare elicopterul Buzzard','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Caddy','1-999-4653-461','Apare mașinuța de golf','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Comet','1-999-266-38','Apare mașina Comet','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Duster','1-999-359-77729','Apare avionul Duster','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Limo','1-999-846-39663','Apare limuzina','Telefon (în joc)'),
('Grand Theft Auto V','Spawn PCJ-600','1-999-762-538','Apare motocicleta PCJ-600','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Rapid GT','1-999-727-4348','Apare mașina Rapid GT','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Sanchez','1-999-633-7623','Apare motocicleta Sanchez','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Stunt Plane','1-999-2276-78676','Apare avionul de acrobație','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Trashmaster','1-999-872-7433','Apare camionul de gunoi','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Duke O’Death','1-999-332-84227','Apare Duke O’Death; necesită deblocare','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Dodo','1-999-398-4628','Apare hidroavionul Dodo; necesită deblocare','Telefon (în joc)'),
('Grand Theft Auto V','Spawn Kraken','1-999-282-2537','Apare submarinul Kraken; necesită deblocare','Telefon (în joc)'),
('Grand Theft Auto V','Mod Director','1-999-5782-5368','Deschide modul Director','Telefon (în joc)'),
('Grand Theft Auto V','Black cellphone','1-999-367-3767','Efect special de telefon','Telefon (în joc)'),
-- GTA V PC
('Grand Theft Auto V','Viață și armură maxime','TURTLE','Reface sănătatea și armura','PC'),
('Grand Theft Auto V','Invincibilitate (5 minute)','PAINKILLER','Invincibilitate temporară','PC'),
('Grand Theft Auto V','Toate armele','TOOLUP','Primești arme și muniție','PC'),
('Grand Theft Auto V','Scade nivelul de urmărire','LAWYERUP','Scade nivelul de urmărire','PC'),
('Grand Theft Auto V','Crește nivelul de urmărire','FUGITIVE','Crește nivelul de urmărire','PC'),
('Grand Theft Auto V','Reîncarcă abilitatea specială','POWERUP','Reîncarcă abilitatea specială','PC'),
('Grand Theft Auto V','Alergare rapidă','CATCHME','Alergare rapidă','PC'),
('Grand Theft Auto V','Înot rapid','GOTGILLS','Înot rapid','PC'),
('Grand Theft Auto V','Parașută','SKYDIVE','Primești o parașută','PC'),
('Grand Theft Auto V','Skyfall','SKYFALL','Cădere liberă','PC'),
('Grand Theft Auto V','Țintire în reluare','DEADEYE','Slow motion la țintire','PC'),
('Grand Theft Auto V','Slow motion','SLOWMO','Încetinește jocul','PC'),
('Grand Theft Auto V','Mod beat','LIQUOR','Efect de ebrietate','PC'),
('Grand Theft Auto V','Muniție explozivă','HIGHEX','Gloanțe explozive','PC'),
('Grand Theft Auto V','Gloanțe incendiare','INCENDIARY','Gloanțe incendiare','PC'),
('Grand Theft Auto V','Lovituri explozive','HOTHANDS','Lovituri corp la corp explozive','PC'),
('Grand Theft Auto V','Gravitație lunară','FLOATER','Gravitație redusă','PC'),
('Grand Theft Auto V','Mașini alunecoase','SNOWDAY','Aderență redusă','PC'),
('Grand Theft Auto V','Schimbă vremea','MAKEITRAIN','Schimbă vremea','PC'),
('Grand Theft Auto V','Spawn BMX','BANDIT','Apare BMX','PC'),
('Grand Theft Auto V','Spawn Buzzard','BUZZOFF','Apare Buzzard','PC'),
('Grand Theft Auto V','Spawn Comet','COMET','Apare Comet','PC'),
('Grand Theft Auto V','Spawn Rapid GT','RAPIDGT','Apare Rapid GT','PC'),
('Grand Theft Auto V','Spawn PCJ-600','ROCKET','Apare PCJ-600','PC'),
('Grand Theft Auto V','Spawn Sanchez','OFFROAD','Apare Sanchez','PC'),
('Grand Theft Auto V','Spawn Limo','VINEWOOD','Apare limuzina','PC'),
('Grand Theft Auto V','Spawn Trashmaster','TRASHED','Apare camionul de gunoi','PC'),
('Grand Theft Auto V','Spawn Caddy','HOLEIN1','Apare mașinuța de golf','PC'),
('Grand Theft Auto V','Spawn Duster','FLYSPRAY','Apare Duster','PC'),
('Grand Theft Auto V','Spawn Stunt Plane','BARNSTORM','Apare avionul de acrobație','PC'),
-- GTA IV phone cheats
('Grand Theft Auto IV','Viață și armură','362-555-0100','Reface sănătatea și armura','Telefon (în joc)'),
('Grand Theft Auto IV','Viață, armură și arme avansate','482-555-0100','Reface sănătatea, armura și oferă arme','Telefon (în joc)'),
('Grand Theft Auto IV','Set de arme avansate','486-555-0100','Primești setul avansat de arme','Telefon (în joc)'),
('Grand Theft Auto IV','Set de arme standard','486-555-0150','Primești setul standard de arme','Telefon (în joc)'),
('Grand Theft Auto IV','Șterge nivelul de urmărire','267-555-0100','Elimină nivelul de urmărire','Telefon (în joc)'),
('Grand Theft Auto IV','Crește nivelul de urmărire','267-555-0150','Crește nivelul de urmărire','Telefon (în joc)'),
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
-- San Andreas PC
('Grand Theft Auto: San Andreas','Viață, armură și bani','HESOYAM','Viață, armură și 250.000 $','PC'),
('Grand Theft Auto: San Andreas','Viață aproape infinită','BAGUVIX','Rezistență foarte mare','PC'),
('Grand Theft Auto: San Andreas','Fără poliție','AEZAKMI','Nu mai crește nivelul de urmărire','PC'),
('Grand Theft Auto: San Andreas','Arme set 1','LXGIWYL','Primul set de arme','PC'),
('Grand Theft Auto: San Andreas','Arme set 2','KJKSZPJ','Al doilea set de arme','PC'),
('Grand Theft Auto: San Andreas','Arme set 3','UZUMYMW','Al treilea set de arme','PC'),
('Grand Theft Auto: San Andreas','Muniție infinită','WANRLTW','Muniție nelimitată','PC'),
('Grand Theft Auto: San Andreas','Tanc Rhino','AIWPRTON','Apare tancul Rhino','PC'),
('Grand Theft Auto: San Andreas','Jetpack','ROCKETMAN','Primești jetpack','PC'),
('Grand Theft Auto: San Andreas','Hydra','JUMPJET','Apare avionul Hydra','PC'),
('Grand Theft Auto: San Andreas','Hunter','OHDUDE','Apare elicopterul Hunter','PC'),
('Grand Theft Auto: San Andreas','Mașini zburătoare','RIPAZHA','Mașinile pot zbura','PC'),
('Grand Theft Auto: San Andreas','Haos în oraș','STATEOFEMERGENCY','Pietonii provoacă haos','PC'),
('Grand Theft Auto: San Andreas','Vreme însorită','PLEASANTLYWARM','Vreme însorită','PC'),
('Grand Theft Auto: San Andreas','Joc mai rapid','SPEEDITUP','Accelerează jocul','PC'),
-- Vice City PC
('Grand Theft Auto: Vice City','Viață maximă','ASPIRINE','Reface sănătatea','PC'),
('Grand Theft Auto: Vice City','Armură maximă','PRECIOUSPROTECTION','Reface armura','PC'),
('Grand Theft Auto: Vice City','Șterge nivelul de urmărire','LEAVEMEALONE','Elimină nivelul de urmărire','PC'),
('Grand Theft Auto: Vice City','Crește nivelul de urmărire','YOUWONTTAKEMEALIVE','Crește nivelul de urmărire','PC'),
('Grand Theft Auto: Vice City','Tanc Rhino','PANZER','Apare tancul Rhino','PC'),
('Grand Theft Auto: Vice City','Toate armele','THUGSTOOLS','Primul set de arme','PC'),
('Grand Theft Auto: Vice City','Arme avansate','PROFESSIONALTOOLS','Set avansat de arme','PC'),
('Grand Theft Auto: Vice City','Arme grele','NUTTERTOOLS','Set de arme grele','PC'),
('Grand Theft Auto: Vice City','Mașini explozive','BIGBANG','Distruge vehiculele din apropiere','PC'),
('Grand Theft Auto: Vice City','Mașini pe apă','SEAWAYS','Mașinile pot merge pe apă','PC'),
('Grand Theft Auto: Vice City','Vreme însorită','ALOVELYDAY','Vreme însorită','PC'),
('Grand Theft Auto: Vice City','Vreme ploioasă','CATSANDDOGS','Furtună','PC'),
('Grand Theft Auto: Vice City','Trafic roz','AHAIRDRESSERSCAR','Mașinile din trafic devin roz','PC'),
('Grand Theft Auto: Vice City','Trafic agresiv','MIAMITRAFFIC','Șoferi agresivi','PC'),
-- GTA III PC
('Grand Theft Auto III','Toate armele','GUNSGUNSGUNS','Primești toate armele','PC'),
('Grand Theft Auto III','Viață maximă','GESUNDHEIT','Reface sănătatea','PC'),
('Grand Theft Auto III','Armură maximă','TORTOISE','Reface armura','PC'),
('Grand Theft Auto III','Șterge nivelul de urmărire','NOPOLICEPLEASE','Elimină nivelul de urmărire','PC'),
('Grand Theft Auto III','Crește nivelul de urmărire','MOREPOLICEPLEASE','Crește nivelul de urmărire','PC'),
('Grand Theft Auto III','Tanc Rhino','GIVEUSATANK','Apare tancul Rhino','PC'),
('Grand Theft Auto III','Distruge vehiculele','BANGBANGBANG','Distruge vehiculele din apropiere','PC'),
('Grand Theft Auto III','Mașini zburătoare','CHITTYCHITTYBB','Mașinile pot zbura','PC'),
('Grand Theft Auto III','Pietoni înarmați','WEAPONSFORALL','Pietonii au arme','PC'),
('Grand Theft Auto III','Vreme însorită','SKINCANCERFORME','Vreme însorită','PC')
)
insert into public.codes(game_id,title,code,effect,platform)
select g.id,s.title,s.code,s.effect,s.platform
from seed s join public.games g on g.title=s.game_title;

