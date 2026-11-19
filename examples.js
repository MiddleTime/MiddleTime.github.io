const services = {
  placeholder: { name: 'JSONPlaceholder', base: 'https://jsonplaceholder.typicode.com', docs: 'https://jsonplaceholder.typicode.com/guide/' },
  dummy: { name: 'DummyJSON', base: 'https://dummyjson.com', docs: 'https://dummyjson.com/docs' },
  pokemon: { name: 'PokéAPI', base: 'https://pokeapi.co/api/v2', docs: 'https://pokeapi.co/docs/v2' },
  weather: { name: 'Open-Meteo', base: 'https://api.open-meteo.com/v1', docs: 'https://open-meteo.com/en/docs' },
  geo: { name: 'Open-Meteo', base: 'https://geocoding-api.open-meteo.com/v1', docs: 'https://open-meteo.com/en/docs/geocoding-api' },
  calendar: { name: 'Nager.Date', base: 'https://date.nager.at/api/v3', docs: 'https://date.nager.at/Api' },
  dogs: { name: 'Dog API', base: 'https://dog.ceo/api', docs: 'https://dog.ceo/dog-api/documentation/' }
};

const examples = [];

function addExample(category, service, title, path, description, task, { method = 'GET', body, select, expectedStatus } = {}) {
  const { name, base, docs } = services[service];
  examples.push({ category, service: name, docs, title, url: base + path, description, task, method, body, select, expectedStatus });
}

addExample('HTTP ja postitused', 'placeholder', 'Loe üht postitust', '/posts/1',
  'Küsi postitust ID-ga 1. PowerShell jätab tulemuses alles kaks välja: id ja title.',
  'Muuda PowerShelli käsus /posts/1 väärtuseks /posts/2. Kuidas pealkiri muutub?', { select: 'id,title' });
addExample('HTTP ja postitused', 'placeholder', 'Filtreeri kasutaja postitusi', '/posts?userId=1',
  'Päringuparameeter userId valib ühe kasutaja postitused.', 'Muuda parameetri userId väärtuseks 2 ja võrdle vastuseid.');
addExample('HTTP ja postitused', 'placeholder', 'Loe postituse kommentaare', '/posts/1/comments',
  'Tee /posts/1/comments näitab, et kommentaarid kuuluvad postituse juurde.', 'Leia vastusest esimese kommentaari postId ja id. Kumma järgi postituse üles leiad?');
addExample('HTTP ja postitused', 'placeholder', 'Loo proovipostitus', '/posts',
  'Saada POST-päring koos JSON-andmetega. JSONPlaceholder matkib loomist ja tagastab ID, aga andmed ei salvestu.',
  'Kirjuta PowerShelli käsus title väljale oma pealkiri ja leia see vastusest.', { method: 'POST', body: { title: 'Minu API katse', body: 'Tere, server!', userId: 1 } });
addExample('HTTP ja postitused', 'placeholder', 'Asenda proovipostitus', '/posts/1',
  'PUT saadab terve postituse uue sisu. JSONPlaceholder matkib asendamist ja algandmed säilivad.',
  'Võrdle selle päringu keha PATCH-katse kehaga. Millised väljad lähevad PUT-iga kaasa?', { method: 'PUT', body: { id: 1, title: 'Uus pealkiri', body: 'Uus sisu', userId: 1 } });
addExample('HTTP ja postitused', 'placeholder', 'Muuda proovipostituse pealkirja', '/posts/1',
  'PATCH saadab ühe välja, mida soovid muuta. Teenus matkib muudatust ja lisab vastusesse ka teised väljad.',
  'Kontrolli, millised väljad tulid vastuses tagasi, kuigi sa neid ise ei saatnud.', { method: 'PATCH', body: { title: 'Muudetud pealkiri' } });
addExample('HTTP ja postitused', 'placeholder', 'Kustuta proovipostitus', '/posts/1',
  'DELETE palub postituse kustutada. Teenus matkib kustutamist ja vastab tavaliselt tühja objektiga.',
  'Tee pärast seda katse „Loe üht postitust“. Miks postitus alles on?', { method: 'DELETE' });
addExample('HTTP ja postitused', 'placeholder', 'Taba teadlikult viga 404', '/posts/999999',
  'Selle ID-ga postitust pole. Serveri oodatud vastus on HTTP 404.',
  'Võrdle vastust katsega „Loe üht postitust“. Kummal päringul oli õige tee ja olemasolev ID?', { expectedStatus: 404 });

addExample('Pood ja retseptid', 'dummy', 'Kuva kolm toodet', '/products?limit=3',
  'limit valib tagastatavate toodete arvu. total kirjeldab kogu valikut.', 'Muuda limit väärtuseks 1. Kumb väli muutus: limit või total?');
addExample('Pood ja retseptid', 'dummy', 'Otsi telefoni', '/products/search?q=phone&limit=5',
  'q on otsingusõna ja limit piirab tulemuste arvu. & eraldab parameetrid.', 'Asenda phone näiteks sõnaga laptop. Võrdle leitud toodete pealkirju.');
addExample('Pood ja retseptid', 'dummy', 'Jäta esimesed tooted vahele', '/products?limit=3&skip=3&select=id,title',
  'skip jätab kirjed vahele. select laseb küsida ainult kindlaid tootevälju.', 'Pane skip väärtuseks 0. Kuidas toodete ID-d muutuvad?');
addExample('Pood ja retseptid', 'dummy', 'Leia pitsaretsept', '/recipes/search?q=pizza&limit=2',
  'Retseptis on näiteks nimi, koostisosade loend ja valmistusjuhised.', 'Leia esimese retsepti ingredients ja cookTimeMinutes. Kas need on sama tüüpi väärtused?');

addExample('Mängud', 'pokemon', 'Vaata Pikachu andmeid', '/pokemon/pikachu/',
  'PokéAPI tagastab Pikachu omadused, tüübid ja pildifailide aadressid.', 'Vaata väljale types. Proovi PowerShellis nime pikachu asemel eevee.', { select: 'name,height,weight' });
addExample('Mängud', 'pokemon', 'Uuri Ditto võimeid', '/pokemon/ditto/',
  'Võime on loendis abilities. Iga kirje viitab omaette API-aadressile.', 'Leia võime nime kõrval ka selle URL. Mida saaks sealt järgmisena küsida?');
addExample('Mängud', 'pokemon', 'Jälgi arenguahelat', '/evolution-chain/1/',
  'chain kirjeldab arenguahelat. evolves_to sees on järgmised arenguvormid.', 'Otsi vastusest species ja jälgi, kelleks Bulbasaur areneb.');
addExample('Mängud', 'pokemon', 'Vaata Pokémonide lehekülge', '/pokemon/?limit=5&offset=5',
  'limit määrab lehekülje suuruse, offset ütleb, mitu kirjet algusest vahele jätta.', 'Leia vastusest next. Millist offset väärtust järgmine URL kasutab?');

addExample('Ilm ja kaardid', 'weather', 'Küsi Tallinna praegust ilma', '/forecast?latitude=59.437&longitude=24.754&current=temperature_2m,wind_speed_10m&timezone=Europe%2FTallinn',
  'Laius- ja pikkuskraad valivad koha. current küsib õhutemperatuuri ja tuule kiirust.', 'Leia vastuse current_units seest mõlema väärtuse ühikud.');
addExample('Ilm ja kaardid', 'weather', 'Uuri Tartu kolme päeva prognoosi', '/forecast?latitude=58.378&longitude=26.729&daily=temperature_2m_max&forecast_days=3&timezone=Europe%2FTallinn',
  'daily küsib iga päeva kõrgeimat õhutemperatuuri. Kuupäevad ja väärtused on samas järjekorras.', 'Muuda forecast_days väärtuseks 5. Mitu kuupäeva tuleb vastuses tagasi?');
addExample('Ilm ja kaardid', 'geo', 'Leia Narva koordinaadid', '/search?name=Narva&count=5&language=et',
  'Geokodeerimine seob kohanime asukohaga. Üks nimi võib anda mitu vastet.', 'Leia loendist Eesti Narva ning kasuta selle latitude ja longitude väärtust ilmapäringus.');

addExample('Kalender', 'calendar', 'Vaata Eesti riigipühi', '/PublicHolidays/2026/EE',
  'Tee lõpus on aasta ja riigikood. Vastuses on muu hulgas kuupäev ja kohalik nimi.', 'Asenda riigikood EE koodiga FI. Millised pühad on samal kuupäeval?');
addExample('Kalender', 'calendar', 'Leia riigikood', '/AvailableCountries',
  'Teenus tagastab riigid, mille pühi saab küsida.', 'Leia Läti riigikood ja kasuta seda eelmises katses.');

addExample('Loomad', 'dogs', 'Küsi juhuslikku koerapilti', '/breeds/image/random',
  'Vastuse message sisaldab pildi aadressi. Ava leitud URL brauseris, et pilti näha.', 'Saada päring uuesti ja võrdle kahte pildiaadressi.');
addExample('Loomad', 'dogs', 'Küsi kahte husky pilti', '/breed/husky/images/random/2',
  'URL määrab tõu ja piltide arvu. Seekord on message väärtuseks aadresside massiiv.', 'Muuda 2 väärtuseks 3. Mitu aadressi teenus nüüd saadab?');
addExample('Loomad', 'dogs', 'Leia puudli alamtõud', '/breed/poodle/list',
  'Vastuse message sisaldab puudli alamtõugude loendit.', 'Kasuta üht leitud alamtõugu teel /breed/poodle/toy/images/random, asendades toy valitud nimega.');
