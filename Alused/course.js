const lessons = [
  {
    "id": "sissejuhatus",
    "title": "Sissejuhatus",
    "heading": "Mis on programmeerimine?",
    "symbol": "✳",
    "color": "mint",
    "blurb": "Anna arvutile esimesed juhised ja vaata, mis juhtub.",
    "lead": "Alustame ühest lihtsast mõttest. Arvuti saab sind aidata siis, kui tal on täpsed juhised.",
    "visual": [
      [
        "1",
        "Mõtle välja juhised"
      ],
      [
        "2",
        "Kirjuta need koodi"
      ],
      [
        "3",
        "Käivita ja vaata tulemust"
      ]
    ],
    "sections": [
      [
        "Igapäevasest juhisest algoritmini",
        "Kujuta ette, et sõber hoiab sinu koera. „Hoolitse Pontu eest“ jätab palju lahtiseks. „Täida veekauss, pane Pontule rihm külge ja vii ta jalutama“ annab talle juba tegevusjärjekorra.\n\n<strong>Algoritm</strong> (algorithm) on sammude jada, mille abil ülesanne lahendatakse. Algoritmi sammud võib kõigepealt eesti keeles kirja panna. Programmeerimisel (programming) paneme sammud kirja programmeerimiskeele (programming language) reeglite järgi ja saame koodi (code), mida arvuti saab täita."
      ],
      [
        "Mida alustamiseks vaja läheb?",
        "Sellel kursusel piisab brauserist (web browser). Iga koodikasti sisu saab muuta. Nupp <strong>Käivita</strong> käivitab koodi. Tulemus ilmub koodikasti all olevasse <strong>konsooli</strong> (console). Nupp <strong>Taasta algkood</strong> toob tagasi näite esialgse koodi.\n\nHiljem saad JavaScripti kirjutada ka näiteks VS Code’is. JavaScripti koodifaili laiend (file extension) on <code>.js</code>. Programmi saab käivitada brauseris või selleks loodud käituskeskkonnas (runtime environment), näiteks Node.js-is."
      ],
      [
        "Esimene käsk ja käskude järjekord",
        "Käsk (statement) <code>console.log(...)</code> kuvab sulgudes oleva väärtuse konsoolis. Jutumärgid (quotation marks) ümbritsevad teksti. JavaScript täidab need käsud ülalt alla. Vaheta read omavahel ja ennusta enne käivitamist, kumb loom saab esimesena tervituse.",
        "console.log(\"Tere, Miisu!\");\nconsole.log(\"Tere, Pontu!\");"
      ],
      [
        "Sisend, töötlus ja väljund",
        "Automaatne söötja saab sisendiks (input) ühe portsjoni massi ja portsjonite arvu. Programm korrutab need suurused. See on andmetöötlus (data processing). Kogu toidukogus on programmi väljund (output). Allolevas näites annab <code>*</code> korrutise ja <code>console.log</code> kuvab tulemuse.\n\nNäites on sisendväärtused koodi sisse kirjutatud. Päris rakendus võib saada need näiteks kasutaja sisestatud andmetest või andurilt.",
        "console.log(\"Toitu kokku grammides:\");\nconsole.log(30 * 2);"
      ],
      [
        "Koodi lugemine ja vigade parandamine",
        "Märkidega <code>//</code> algav kommentaar (comment) kestab rea lõpuni. See sobib lühikeseks märkuseks inimesele, kes koodi loeb. Semikoolon (semicolon) näitab siin käsu lõppu.\n\nKui käivitamine ebaõnnestub, loe konsoolis kuvatud teadet. Näiteks võib ununenud jutumärk põhjustada süntaksivea (syntax error). Jäta prooviks alloleva teksti lõpust jutumärk ära. Veaotsingu (debugging) käigus loed teadet ja katsetad parandust. Kui leiad vea, paranda see ja käivita kood uuesti.",
        "// Tervitame kass Miisut.\nconsole.log(\"Tere, Miisu!\");"
      ]
    ],
    "example": "console.log(\"Tere, Miisu!\");\nconsole.log(\"Tere, Pontu!\");",
    "mistakes": [
      {
        "title": "Puuduv jutumärk",
        "code": "console.log(\"Tere, Miisu!);",
        "corrected": "console.log(\"Tere, Miisu!\");",
        "explanation": "Tekst algab jutumärgiga, kuid lõpujutumärk on puudu. JavaScript annab süntaksivea (syntax error) ja käsk jääb täitmata. Lisa jutumärk enne sulge."
      },
      {
        "title": "Käsud on vales järjekorras",
        "code": "console.log(\"Vii Pontu jalutama.\");\nconsole.log(\"Pane Pontule rihm külge.\");",
        "corrected": "console.log(\"Pane Pontule rihm külge.\");\nconsole.log(\"Vii Pontu jalutama.\");",
        "explanation": "Mõlemad käsud töötavad, kuid tulemuse järjekord on vale. JavaScript täidab need käsud (statements) ülalt alla. Tõsta rihma kohta käiv juhis esimeseks."
      },
      {
        "title": "Käsk jäi kommentaari sisse",
        "code": "// console.log(\"Tere, Pontu!\");",
        "corrected": "// Tervitame Pontut.\nconsole.log(\"Tere, Pontu!\");",
        "explanation": "JavaScript jätab märkidest // kuni rea lõpuni oleva teksti vahele. Kui tahad käsku täita, pane see kommentaari (comment) järel uuele reale."
      }
    ],
    "tasks": [
      [
        "Tervita oma lemmikut",
        "Muuda looma nime. Väljundisse peab ilmuma üks tervitus sinu valitud nimega, näiteks „Tere, Muri!“.",
        "console.log(\"Tere, Miisu!\");"
      ],
      [
        "Koera hommik",
        "Kuva kahel real juhised „Täida veekauss.“ ja „Vii Pontu jalutama.“ Sõnum veekausi kohta peab olema esimesel real.",
        "// Kirjuta siia kaks käsku."
      ]
    ]
  },
  {
    "id": "muutujad",
    "title": "Andmetüübid ja muutujad",
    "heading": "Andmetüübid ja muutujad",
    "symbol": "Aa",
    "color": "peach",
    "blurb": "Anna väärtustele nimed ja õpi eristama teksti, arve ning tõeväärtusi.",
    "lead": "Nimesilt aitab riiulilt õige karbi leida. Muutuja nimi aitab programmil õige väärtuse üles leida.",
    "visual": [
      [
        "\"Miisu\"",
        "Sõne (string)"
      ],
      [
        "3",
        "Arv (number)"
      ],
      [
        "true",
        "Tõeväärtus (boolean)"
      ]
    ],
    "sections": [
      [
        "Muutuja nimi ja väärtus",
        "Muutuja (variable) nimi toimib nagu silt. Nimi <code>maiusteArv</code> ütleb, et väärtus (value) näitab alles olevate maiuste arvu. Kui nimetad asja või suurust, vali kirjeldav nimi nimetavas käändes, näiteks <code>nimi</code>, <code>toidukogus</code> või <code>maiusteArv</code>.\n\nMuutuja <strong>deklareerimisel</strong> (declaration) võtad nime kasutusele. <strong>Algväärtustamisel</strong> (initialization) määrad muutujale algväärtuse. Kui kasutad <code>let</code>-i ilma algväärtuseta, on muutuja väärtus pärast deklaratsiooni <code>undefined</code>. Väärtuse <strong>omistamine</strong> (assignment) seob muutujaga väärtuse. Hiljem saad muutuja väärtuse vajaduse korral teisega asendada.",
        "let maiusteArv;\nconsole.log(maiusteArv); // undefined\nmaiusteArv = 3;\nmaiusteArv = maiusteArv - 1;\nconsole.log(maiusteArv); // 2"
      ],
      [
        "Millal kasutada märksõnu let ja const?",
        "Kasuta märksõna (keyword) <code>let</code>, kui pead hiljem samale nimele omistama uue väärtuse. <code>const</code>-i puhul tuleb algväärtus anda kohe ning sellele nimele ei saa hiljem uut väärtust omistada. Hiljem näed, et <code>const</code>-iga seotud massiivi või objekti sisu saab siiski muuta.\n\nJavaScript eristab suur- ja väiketähti (case sensitivity). <code>nimi</code> ja <code>Nimi</code> on eri nimed. Operaator (operator) <code>typeof</code> aitab kindlaks teha väärtuse andmetüübi (data type).",
        "const nimi = \"Pontu\";\nlet vanus = 4;\nvanus = vanus + 1;\nconsole.log(nimi, vanus);\nconsole.log(typeof nimi, typeof vanus);"
      ],
      [
        "Sõne ehk tekst",
        "Sõne (<code>string</code>) saab koodis kirjutada ülakomade või jutumärkide vahele. Ka <code>\"12\"</code> on sõne. Plussmärk liidab kaks arvu või ühendab sõnesid. Sõnede ühendamist nimetatakse konkatenatsiooniks (string concatenation). <code>.length</code> annab näiteks sõne <code>\"Miisu\"</code> pikkuseks 5.\n\n<strong>Mallisõne</strong> (template literal) algab ja lõpeb märgiga <code>`</code>. Kirjutise <code>${nimi}</code> asemel ilmub sõnesse muutuja väärtus. Seda nimetatakse interpolatsiooniks (interpolation).",
        "const nimi = \"Miisu\";\nconsole.log(\"Tere, \" + nimi + \"!\");\nconsole.log(`Tere, ${nimi}!`);\nconsole.log(nimi.length);\nconsole.log(\"12\" + \"3\"); // \"123\""
      ],
      [
        "Täisarvud ja murdarvud",
        "JavaScriptis on tavaliste arvude tüüp <code>number</code>. Nii täisarv (integer) <code>4</code> kui ka kümnendmurd (decimal fraction) <code>4.5</code> kuuluvad sellesse tüüpi. Koodis eraldab täis- ja murdosa punkt. Avaldis <code>2,5</code> ei tähenda JavaScriptis arvu kaks ja pool.\n\n<code>+</code> liidab, <code>-</code> lahutab, <code>*</code> korrutab ja <code>/</code> jagab. <code>%</code> on jäägioperaator (remainder operator). Mõni kümnendmurd on arvuti mälus ligikaudne. Seepärast võib <code>0.1 + 0.2</code> anda tulemuseks <code>0.30000000000000004</code>.",
        "const pakkideArv = 3;\nconst pakiMass = 2.5;\nconsole.log(pakkideArv * pakiMass); // 7.5\nconsole.log(7 % 3);        // 1\nconsole.log(typeof pakiMass); // number"
      ],
      [
        "Tõeväärtus, null ja undefined",
        "Tõeväärtus (<code>boolean</code>) on <code>true</code> (tõene) või <code>false</code> (väär). Näiteks <code>onSöönud</code> kirjeldab, kas loom on juba söönud.\n\n<code>null</code> sobib siis, kui märgid andmetes meelega, et väärtus puudub. Näiteks võib varjupaik selle väärtusega märkida, et Miisul pole veel uut omanikku. <code>undefined</code> tekib näiteks siis, kui pärast <code>let</code>-deklaratsiooni pole muutujale väärtust omistatud. <code>null</code>, <code>undefined</code>, <code>0</code>, <code>\"\"</code> ja <code>false</code> on eri väärtused. Ajaloolisel põhjusel annab <code>typeof null</code> tulemuseks <code>\"object\"</code>. <code>null</code> kuulub siiski primitiivsete väärtuste (primitive values) hulka.",
        "const onSöönud = false;\nconst uusOmanik = null;\nlet kiibiNumber;\nconsole.log(onSöönud, uusOmanik, kiibiNumber);\nconsole.log(typeof onSöönud, typeof kiibiNumber);"
      ],
      [
        "Tüübiteisendus ja NaN",
        "Tekstiväljalt saadud <code>\"12\"</code> võib küll arvu moodi välja näha, kuid on ikkagi sõne. Tüübiteisendus (type conversion) muudab väärtuse tüüpi. <code>Number(\"12\")</code> teisendab selle arvuks ja <code>String(12)</code> teeb vastupidise teisenduse. Kui teisendus arvuks ei õnnestu, võib tulemuseks olla <code>NaN</code> („Not a Number“). Seda kontrolli käsuga <code>Number.isNaN(...)</code>.",
        "const sisestus = \"12\";\nconsole.log(sisestus + 3);         // \"123\"\nconsole.log(Number(sisestus) + 3); // 15\nconsole.log(Number.isNaN(Number(\"Miisu\"))); // true"
      ],
      [
        "Kuhu sobivad ülejäänud tüübid?",
        "JavaScriptil on seitse primitiivset andmetüüpi (primitive data types): <code>string</code>, <code>number</code>, <code>boolean</code>, <code>undefined</code>, <code>null</code>, <code>bigint</code> ja <code>symbol</code>. <code>bigint</code> võimaldab kasutada väga suuri täisarve, näiteks <code>9007199254740993n</code>. <code>Symbol(\"nimi\")</code> loob kordumatu väärtuse, mida saab näiteks kasutada omaduse võtmena (property key).\n\nObjektid (objects) koondavad omavahel seotud väärtusi. Massiiv (array) on järjestatud kogum ja samuti objekt. Neid mõlemaid vaatame eraldi õppetükkides."
      ]
    ],
    "example": "const nimi = \"Miisu\";\nlet maiusteArv = 3;\nconst onSöönud = true;\nmaiusteArv = maiusteArv - 1;\nconsole.log(nimi, maiusteArv, onSöönud);\nconsole.log(typeof maiusteArv);",
    "mistakes": [
      {
        "title": "Arv sattus jutumärkidesse",
        "code": "const maiusteArv = \"3\";\nconsole.log(maiusteArv + 2);",
        "corrected": "const maiusteArv = 3;\nconsole.log(maiusteArv + 2);",
        "explanation": "Jutumärkides „3“ on sõne (string). Pluss ühendab siin väärtused (string concatenation) tekstiks „32“. Et tulemus oleks arv 5, kirjuta algväärtus jutumärkideta."
      },
      {
        "title": "Uus väärtus const-muutujale",
        "code": "const maiusteArv = 3;\nmaiusteArv = maiusteArv - 1;\nconsole.log(maiusteArv);",
        "corrected": "let maiusteArv = 3;\nmaiusteArv = maiusteArv - 1;\nconsole.log(maiusteArv);",
        "explanation": "Märksõnaga const deklareeritud muutujale ei saa uut väärtust omistada (assignment). Maiuste arv muutub, seega sobib siin let."
      },
      {
        "title": "Muutuja väärtust loetakse liiga vara",
        "code": "let maiusteArv;\nconsole.log(maiusteArv);\nmaiusteArv = 3;",
        "corrected": "let maiusteArv;\nmaiusteArv = 3;\nconsole.log(maiusteArv);",
        "explanation": "Kui muutuja on märksõnaga let deklareeritud (declaration) ja sellele pole veel väärtust omistatud, on selle väärtus undefined. Omista arv enne selle kuvamist."
      }
    ],
    "tasks": [
      [
        "Pontu andmekaart",
        "Deklareeri kolm konstanti. Pontu nimi on „Pontu“, vanus on 4 ja jalutuskäik on veel tegemata. Kuva kõik kolm väärtust ühel real.",
        "// Kasuta nimesid: nimi, vanus, onJalutanud."
      ],
      [
        "Üks maius vähem",
        "Anna muutujale <code>maiusteArv</code> esimeseks väärtuseks 5. Lahuta sellest 1 ja salvesta tulemus samasse muutujasse. Kuva tulemus. See peab olema 4.",
        "let maiusteArv;\n// Anna algväärtus, vähenda kogust ja kuva tulemus."
      ]
    ]
  },
  {
    "id": "tingimused",
    "title": "Tingimuslaused",
    "heading": "Tingimuslaused",
    "symbol": "◇",
    "color": "lilac",
    "blurb": "Lase programmil teha valikuid, kasutades if, else ja pesastatud tingimusi.",
    "lead": "Kui õues sajab, võtad vihmavarju. Programm saab teha samasuguseid valikuid.",
    "visual": [
      [
        "Sajab?",
        "Kontrolli tingimust"
      ],
      [
        "Jah",
        "Võta vihmavari"
      ],
      [
        "Ei",
        "Mine ilma vihmavarjuta"
      ]
    ],
    "sections": [
      [
        "Esimene valik: if",
        "Kui söögikauss on tühi, täida see. Tingimuslause (conditional statement) algab märksõnaga <code>if</code>. Tingimus (condition) kirjutatakse ümarsulgudesse (parentheses) ja käsuplokk (block) looksulgudesse (curly braces). Käsk täidetakse siis, kui tingimus on tõene. Määra muutuja <code>toidukogus</code> väärtuseks 25 ja vaata, kas teade ilmub.",
        "const toidukogus = 0;\nif (toidukogus === 0) {\n  console.log(\"Täida Miisu kauss.\");\n}"
      ],
      [
        "Kaks haru: if ja else",
        "<code>else</code>-haru (else branch) täidetakse siis, kui <code>if</code>-i tingimus on väär. Näiteks saab programm anda erineva teate tühja ja mittetühja kausi kohta.\n\n<code>===</code> kontrollib ranget võrdsust (strict equality) ning <code>!==</code> ranget mittevõrdsust (strict inequality). Näiteks <code>3 === \"3\"</code> on väär, sest üks väärtus on arv ja teine sõne. <code>===</code> võrdleb, üksik <code>=</code> on omistamise (assignment) märk. Arve saad võrrelda ka võrdlusoperaatoritega (comparison operators) <code>&lt;</code>, <code>&lt;=</code>, <code>&gt;</code> ja <code>&gt;=</code>.",
        "const toidukogus = 25;\nif (toidukogus === 0) {\n  console.log(\"Täida Miisu kauss.\");\n} else {\n  console.log(\"Miisu kausis on toitu.\");\n}"
      ],
      [
        "Rohkem harusid: else if",
        "<code>else if</code> lisab järgmise tingimusharu (branch). Tingimusi kontrollitakse järjest. Esimese tõese tingimuse plokk täidetakse ja ülejäänud harud jäetakse vahele. Järjekord on oluline. Kui kontroll <code>toidukogus &gt;= 20</code> oleks eespool, piisaks 60 grammist juba esimese tingimuse täitmiseks.",
        "const toidukogus = 35;\nif (toidukogus >= 50) {\n  console.log(\"Toitu on piisavalt.\");\n} else if (toidukogus >= 20) {\n  console.log(\"Toitu on veel natuke.\");\n} else {\n  console.log(\"Lisa Pontu kaussi toitu.\");\n}"
      ],
      [
        "Tingimuste ühendamine: &&, || ja !",
        "Loogikaoperaatorid (logical operators) aitavad tingimusi ühendada. <code>&amp;&amp;</code> tähendab „ja“ (logical AND). Mõlemad tingimused peavad kehtima. <code>||</code> tähendab „või“ (logical OR). Piisab sellest, et vähemalt üks tingimus kehtib. Eitus (logical NOT) <code>!</code> pöörab tõeväärtuse ümber. Näiteks <code>!sajab</code> tähendab „ei saja“. Proovi muuta iga väärtust eraldi ja ennusta iga rea tulemust.",
        "const rihmOnKüljes = true;\nconst sajab = false;\nconst onValge = true;\nconsole.log(rihmOnKüljes && onValge);\nconsole.log(sajab || !onValge);\nconsole.log(!sajab);"
      ],
      [
        "Pesastatud tingimuslause",
        "Kui üks otsus on vajalik ainult teatud harus, kirjuta tingimuslause teise tingimuslause sisse. Nii saad pesastatud tingimuslause (nested conditional). Enne Pontuga õue minekut kontrollime, kas tal on rihm küljes. Ilma vaatame ainult siis, kui rihm on küljes. Nii tekib kolm tulemust: pane rihm külge, võta vihmavari või mine lihtsalt õue.\n\nRea alguses olevad tühikud moodustavad taande (indentation). Taane aitab eristada välimist ja sisemist plokki. Õppetüki koondnäites saad kõiki kolme olukorda proovida."
      ],
      [
        "Valik kindla väärtuse järgi: switch",
        "Valiklause (switch statement) <code>switch</code> sobib siis, kui võrdled üht väärtust mitme kindla variandiga. <code>case</code> tähistab üht haru (case clause). <code>break</code> väljub <code>switch</code>-lausest. Kui <code>break</code> puudub, liigub täitmine edasi järgmiste harude käskudesse. Seda nimetatakse läbivaks täitmiseks (fall-through). Vaikeharu (default clause) <code>default</code> käivitub juhul, kui ükski variant ei sobi.\n\nKui kontrollid arvulisi piire (näiteks seda, kas vanus on vähemalt 5) või kombineerid tingimusi, on <code>if</code> tavaliselt selgem. Proovi sisestada liigiks <code>\"koer\"</code>, seejärel mõni liik, mille jaoks haru puudub.",
        "const liik = \"kass\";\nswitch (liik) {\n  case \"kass\":\n    console.log(\"Näu!\");\n    break;\n  case \"koer\":\n    console.log(\"Auh!\");\n    break;\n  default:\n    console.log(\"Häält ei ole kirja pandud.\");\n}"
      ],
      [
        "Lühike valik: tingimusavaldis",
        "Kui on vaja valida üks kahest <em>väärtusest</em>, saad kasutada tingimusavaldist (conditional expression). Seda nimetatakse ka ternaarseks operaatoriks (ternary operator). Kirjuta see kujul <code>tingimus ? väärtusKuiTõene : väärtusKuiVäär</code>. Kasuta seda lühikese ja kergesti loetava valiku jaoks. Mitme käsu või sügavamate otsuste puhul on <code>if</code> enamasti loetavam.",
        "const onSöönud = true;\nconst teade = onSöönud ? \"Miisu kõht on täis.\" : \"Miisu ootab sööki.\";\nconsole.log(teade);"
      ]
    ],
    "example": "const rihmOnKüljes = true;\nconst sajab = false;\n\nif (rihmOnKüljes) {\n  if (sajab) {\n    console.log(\"Võta vihmavari ja mine Pontuga õue.\");\n  } else {\n    console.log(\"Mine Pontuga õue.\");\n  }\n} else {\n  console.log(\"Pane Pontule rihm külge.\");\n}",
    "mistakes": [
      {
        "title": "Võrdlemise asemel toimub omistamine",
        "code": "let toidukogus = 20;\nif (toidukogus = 0) {\n  console.log(\"Täida kauss.\");\n}\nconsole.log(toidukogus);",
        "corrected": "const toidukogus = 20;\nif (toidukogus === 0) {\n  console.log(\"Täida kauss.\");\n}\nconsole.log(toidukogus);",
        "explanation": "Üks võrdusmärk teeb omistamise (assignment) ja muudab muutuja väärtuseks nulli. Avaldise väärtus on siis 0, mida tingimuses käsitletakse väärana. Range võrdsuse operaator (strict equality operator) võrdleb väärtusi. Toidukogus jääb samaks."
      },
      {
        "title": "Laiem tingimus on eespool",
        "code": "const toidukogus = 60;\nif (toidukogus >= 20) {\n  console.log(\"Toitu on veel natuke.\");\n} else if (toidukogus >= 50) {\n  console.log(\"Toitu on piisavalt.\");\n} else {\n  console.log(\"Lisa toitu.\");\n}",
        "corrected": "const toidukogus = 60;\nif (toidukogus >= 50) {\n  console.log(\"Toitu on piisavalt.\");\n} else if (toidukogus >= 20) {\n  console.log(\"Toitu on veel natuke.\");\n} else {\n  console.log(\"Lisa toitu.\");\n}",
        "explanation": "60 grammi täidab mõlemad tingimused. Programm valib esimese tõese tingimuse haru (branch). Kontrolli esmalt rangemat piiri ehk seda, kas toitu on vähemalt 50 grammi."
      },
      {
        "title": "switch-harust puudub break",
        "code": "const liik = \"kass\";\nswitch (liik) {\n  case \"kass\":\n    console.log(\"Näu!\");\n  case \"koer\":\n    console.log(\"Auh!\");\n    break;\n}",
        "corrected": "const liik = \"kass\";\nswitch (liik) {\n  case \"kass\":\n    console.log(\"Näu!\");\n    break;\n  case \"koer\":\n    console.log(\"Auh!\");\n    break;\n}",
        "explanation": "Kui kassi harus pole käsku break, jätkub täitmine koera haru käskudega. See on läbiv täitmine (fall-through). Seetõttu ilmuvad konsooli mõlemad hääled. Lisa break kassi tervituse järele."
      }
    ],
    "tasks": [
      [
        "Miisu toidukauss",
        "Kui kausis on 0 grammi toitu, kuva „Täida kauss.“ Muul juhul kuva „Kauss pole tühi.“ Proovi väärtustega 0 ja 25.",
        "const toidukogus = 0;\n// Lisa if ja else."
      ],
      [
        "Pontu ukse taga",
        "Kui uks on suletud, kuva „Ava uks.“ Kui uks on lahti, kontrolli, kas Pontu on ukse juures. Kuva siis „Lase Pontu sisse.“ või „Kutsu Pontu.“ Katseta kõiki kolme olukorda.",
        "const uksOnLahti = true;\nconst pontuOnUkseJuures = false;\n// Kirjuta välimine ja sisemine tingimus."
      ]
    ]
  },
  {
    "id": "tsuklid",
    "title": "Tsüklid",
    "heading": "Tsüklid",
    "symbol": "⟳",
    "color": "mint",
    "blurb": "Korda sama käsku nii mitu korda, kui vaja.",
    "lead": "Kui täidad kolm koerakaussi, teed sama liigutust kolm korda. Tsükliga saad sama mõtte kirja panna ühes koodiplokis.",
    "visual": [
      [
        "i = 1",
        "Alusta loendamist"
      ],
      [
        "i ≤ 3?",
        "Kontrolli piiri"
      ],
      [
        "i++",
        "Suurenda loendurit ühe võrra"
      ]
    ],
    "sections": [
      [
        "Kordus ja peatumine",
        "Kui täidad kolm kaussi, kordub sama tegevus kolm korda. Tsükkel (loop) laseb korratava käsu kirja panna ühe korra. Enne tsükli kirjutamist mõtle läbi, milline tegevus moodustab tsükli keha (loop body) ja mille järgi tsükkel lõpeb."
      ],
      [
        "for: kui tead korduste arvu",
        "Tsükli <code>for</code> (for loop) päis <code>for (let i = 1; i &lt;= 3; i++)</code> koosneb kolmest osast. Alguses seatakse loenduri (counter) väärtuseks <code>1</code>. Enne iga kordust (iteration) kontrollitakse, kas <code>i</code> on veel kuni 3. Pärast kordust suurendab suurendamisoperaator (increment operator) <code>i++</code> loendurit ühe võrra.\n\nKui loenduri väärtus jõuab neljani, lõpeb tsükkel. Katseta, mitu rida tekib, kui asendad <code>&lt;=</code> märgiga <code>&lt;</code>.",
        "for (let i = 1; i <= 3; i++) {\n  console.log(\"Kausi number:\", i);\n}"
      ],
      [
        "while: kui lõpetamise määrab olukord",
        "Tsükkel <code>while</code> (while loop) kontrollib tingimust enne igat kordust. Kui tingimus on juba alguses väär, ei täideta tsükli keha kordagi. Allpool väheneb maiuste arv iga kord ühe võrra. Kui seda rida poleks, jääks tõene tingimus kehtima ning tekiks lõputu tsükkel (infinite loop). Proovi ka algväärtust 0.",
        "let maiusteArv = 3;\nwhile (maiusteArv > 0) {\n  console.log(\"Miisu saab maiuse. Kogus enne jagamist:\", maiusteArv);\n  maiusteArv--;\n}"
      ],
      [
        "do...while: kui esimene kordus peab toimuma",
        "Tsükkel <code>do...while</code> (do-while loop) täidab keha enne tingimuse kontrollimist. Seetõttu käivitatakse plokk vähemalt korra. Kujuta ette, et viskad Pontule kõigepealt palli ja otsustad siis, kas teha järgmine vise. Määra muutuja <code>visetePiir</code> väärtuseks 3 ja võrdle tulemusi.",
        "const visetePiir = 0;\nlet viseteArv = 0;\ndo {\n  viseteArv++;\n  console.log(\"Pontu toob palli. Vise:\", viseteArv);\n} while (viseteArv < visetePiir);"
      ],
      [
        "for...of: kui sul on väärtuste loend",
        "Tsükkel <code>for...of</code> (for…of loop) võtab järjest loendist järgmise <em>väärtuse</em>. Allpool saab <code>nimi</code> igal kordusel järgmise looma nime. Loendurit pole vaja ise muuta. Loendit kujutatakse siin nurksulgudega. Massiivide õppetükis teeme nendega rohkem tööd.\n\n<code>for...in</code> läbib omaduste võtmeid (property keys). Seda vaatame objektide juures. Kui soovid massiivi väärtusi, kasuta üldjuhul <code>for...of</code>-i.",
        "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nfor (const nimi of loomad) {\n  console.log(\"Tere,\", nimi);\n}"
      ],
      [
        "break ja continue",
        "Katkestuskäsk (break statement) <code>break</code> lõpetab selle tsükli. Seda saab kasutada näiteks otsimisel pärast sobiva väärtuse leidmist. Jätkamiskäsk (continue statement) <code>continue</code> jätab käimasoleva korduse ülejäänud käsud vahele ja läheb järgmise korduse juurde. Näites jätame tühja nime vahele ja peatume, kui oleme Pontu leidnud.",
        "const nimed = [\"Miisu\", \"\", \"Pontu\", \"Muri\"];\nfor (const nimi of nimed) {\n  if (nimi === \"\") continue;\n  console.log(\"Kontrollin:\", nimi);\n  if (nimi === \"Pontu\") break;\n}"
      ],
      [
        "Pesastatud tsüklid ja korduste arv",
        "Pesastatud tsüklites (nested loops) töötab sisemine tsükkel (inner loop) iga välimise tsükli (outer loop) korduse ajal uuesti. Kui kummalgi loomal on kolm söögiaega, saad kaks korda kolm teadet. Kasuta eri loendureid või eri nimega muutujaid, et oleks näha, kumb tsükkel mille eest vastutab.",
        "const loomad = [\"Miisu\", \"Pontu\"];\nconst ajad = [\"hommik\", \"lõuna\", \"õhtu\"];\nfor (const loom of loomad) {\n  for (const aeg of ajad) {\n    console.log(loom, aeg);\n  }\n}"
      ]
    ],
    "example": "for (let i = 1; i <= 3; i++) {\n  console.log(\"Täidan Pontu kaussi. Kord:\", i);\n}\n\nlet maiusteArv = 2;\nwhile (maiusteArv > 0) {\n  console.log(\"Miisu saab maiuse.\");\n  maiusteArv = maiusteArv - 1;\n}",
    "mistakes": [
      {
        "title": "Tsükkel teeb ühe korduse liiga vähe",
        "code": "for (let i = 1; i < 3; i++) {\n  console.log(\"Pontu ring\", i);\n}",
        "corrected": "for (let i = 1; i <= 3; i++) {\n  console.log(\"Pontu ring\", i);\n}",
        "explanation": "Loendur (counter) alustab ühest. Tingimus i < 3 lubab kordusi (iterations) ainult väärtustega 1 ja 2. Kui tahad kuvada ka kolmanda ringi, kasuta tingimust i <= 3."
      },
      {
        "title": "while-tsükli tingimus jääb tõeseks",
        "code": "let maiusteArv = 2;\nwhile (maiusteArv > 0) {\n  console.log(\"Miisu saab maiuse.\");\n}",
        "corrected": "let maiusteArv = 2;\nwhile (maiusteArv > 0) {\n  console.log(\"Miisu saab maiuse.\");\n  maiusteArv--;\n}",
        "explanation": "Maiuste arv ei vähene, seega jääb tingimus tõeseks ja tekib lõputu tsükkel (infinite loop). Õppekeskkond peatab käivituse. Vähenda muutujat iga korduse lõpus ühe võrra."
      },
      {
        "title": "for...in annab indeksid",
        "code": "const loomad = [\"Miisu\", \"Pontu\"];\nfor (const võti in loomad) {\n  console.log(võti);\n}",
        "corrected": "const loomad = [\"Miisu\", \"Pontu\"];\nfor (const loom of loomad) {\n  console.log(loom);\n}",
        "explanation": "for...in annab selle massiivi võtmed, milleks on siin indeksid (indices) 0 ja 1. Loomade nimede läbimiseks kasuta for...of-i, mis annab massiivi väärtused."
      }
    ],
    "tasks": [
      [
        "Neli ringi",
        "Kirjuta for-tsükkel, mis kuvab read „Pontu ring 1“ kuni „Pontu ring 4“. Kuva iga ringi kohta üks rida.",
        "// Kirjuta siia for-tsükkel."
      ],
      [
        "Kolm maiust Miisule",
        "Kirjuta while-tsükkel, mis kuvab kolmel järjestikusel real „Alles: 3“, „Alles: 2“ ja „Alles: 1“. Pärast tsüklit kuva „Kõik maiused on jagatud.“",
        "let maiusteArv = 3;\n// Kirjuta siia while-tsükkel."
      ]
    ]
  },
  {
    "id": "massiivid",
    "title": "Massiivid",
    "heading": "Massiivid",
    "symbol": "[ ]",
    "color": "yellow",
    "blurb": "Pane mitu väärtust ühte järjendisse ja kasuta neid järjekorras.",
    "lead": "Ostunimekirjal on mitu rida. Massiiv võimaldab hoida mitu omavahel seotud väärtust ühe nime all.",
    "visual": [
      [
        "Miisu",
        "Indeks 0"
      ],
      [
        "Pontu",
        "Indeks 1"
      ],
      [
        "Muri",
        "Indeks 2"
      ]
    ],
    "sections": [
      [
        "Mitu väärtust ühe nime all",
        "Massiiv (array) on järjestatud kogum. Näiteks varjupaiga loomade nimede loend võib olla <code>[\"Miisu\", \"Pontu\", \"Muri\"]</code>. Nurksulud (square brackets) ümbritsevad massiivi ja komad eraldavad elemente (elements). Tühi massiiv on <code>[]</code>.\n\nJavaScript lubab ühes massiivis ka eri tüüpi väärtusi. Õppimise ajal tee iga loend ühe selge eesmärgiga, näiteks hoia nimede loendis sõnesid."
      ],
      [
        "Indeksid ja massiivi pikkus",
        "Esimese elemendi indeks (index) on <code>0</code>, teise indeks <code>1</code>. Omadus <code>length</code> annab massiivi pikkuse (array length) ehk elementide arvu. Näite viimane element asub indeksil <code>loomad.length - 1</code>. Kui küsid elementi indeksiga, millele ei vasta ühtki elementi, saad väärtuse <code>undefined</code>. Proovi näites indeksit <code>3</code>.",
        "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nconsole.log(loomad[0]);\nconsole.log(loomad[1]);\nconsole.log(loomad[loomad.length - 1]);\nconsole.log(loomad[3]);"
      ],
      [
        "Muuda, lisa ja eemalda elemente",
        "<code>loomad[1] = \"Rex\"</code> asendab elemendi indeksil 1. <code>push</code> lisab lõppu ja <code>pop</code> eemaldab ning tagastab viimase elemendi. <code>unshift</code> lisab algusesse ja <code>shift</code> eemaldab ning tagastab esimese elemendi.\n\nNeed meetodid (methods) muudavad sama massiivi. Kui see on loodud <code>const</code>-iga, saab selle sisu muuta. Piirang käib muutuja enda kohta: nimele ei saa omistada uut massiivi.",
        "const loomad = [\"Miisu\", \"Pontu\"];\nloomad[1] = \"Rex\";\nloomad.push(\"Muri\");\nconsole.log(loomad.pop());\nloomad.unshift(\"Kiti\");\nconsole.log(loomad);"
      ],
      [
        "Läbi massiiv väärtuse või indeksi järgi",
        "Kui vajad ainult nime, kasuta <code>for...of</code>-tsüklit. Kui vajad ka asukohta, sobib massiivi läbimiseks (array iteration) loenduriga <code>for</code>-tsükkel. Loendur algab nullist ja tingimus on <code>i &lt; loomad.length</code>. Kui kirjutad <code>&lt;=</code>, tekib üks üleliigne kordus.",
        "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nfor (const nimi of loomad) {\n  console.log(\"Tere,\", nimi);\n}\nfor (let i = 0; i < loomad.length; i++) {\n  console.log(\"Koht nimekirjas:\", i + 1, loomad[i]);\n}"
      ],
      [
        "Otsi elemendi väärtuse järgi",
        "<code>includes</code> vastab küsimusele, kas massiiv sisaldab antud väärtust. Tulemus on <code>true</code> või <code>false</code>. <code>indexOf</code> tagastab esimese sobiva elemendi indeksi. Kui väärtust massiivis pole, tagastab meetod <code>-1</code>. Sõnede võrdlemisel loeb suur- ja väiketähtede erinevus.",
        "const loomad = [\"Miisu\", \"Pontu\", \"Miisu\"];\nconsole.log(loomad.includes(\"Pontu\"));\nconsole.log(loomad.indexOf(\"Miisu\"));\nconsole.log(loomad.indexOf(\"Muri\"));"
      ],
      [
        "Võta osa või muuda osa: slice ja splice",
        "<code>slice(0, 2)</code> loob uue massiivi alates indeksist 0 kuni indeksini 2, jättes lõpuindeksi välja. Nii saad massiivi osa (slice). Algne massiiv jääb samaks. <code>splice(1, 1, \"Rex\")</code> alustab indeksist 1, eemaldab ühe elemendi ja lisab samasse kohta uue väärtuse. <code>splice</code> muudab algset massiivi ja tagastab eemaldatud elemendid.",
        "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nconst esimesedKaks = loomad.slice(0, 2);\nconst eemaldatud = loomad.splice(1, 1, \"Rex\");\nconsole.log(esimesedKaks);\nconsole.log(eemaldatud);\nconsole.log(loomad);"
      ]
    ],
    "example": "const loomad = [\"Miisu\", \"Pontu\"];\nconsole.log(loomad[0]);\nloomad.push(\"Muri\");\nconsole.log(\"Loomi kokku:\", loomad.length);\n\nfor (const loom of loomad) {\n  console.log(\"Tere,\", loom);\n}",
    "mistakes": [
      {
        "title": "Viimane indeks on pikkusest ühe võrra väiksem",
        "code": "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nconsole.log(loomad[loomad.length]);",
        "corrected": "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nconsole.log(loomad[loomad.length - 1]);",
        "explanation": "Kolme elemendi indeksid (indices) on 0, 1 ja 2. Massiivi pikkus (array length) on 3, seega selle indeksiga elementi pole ja väljund on undefined. Viimase elemendi jaoks lahuta pikkusest üks."
      },
      {
        "title": "push tagastab pikkuse",
        "code": "const loomad = [\"Miisu\", \"Pontu\"];\nconst uusLoend = loomad.push(\"Muri\");\nconsole.log(uusLoend);",
        "corrected": "const loomad = [\"Miisu\", \"Pontu\"];\nloomad.push(\"Muri\");\nconsole.log(loomad);",
        "explanation": "push lisab elemendi olemasoleva massiivi lõppu ja annab tagastusväärtuseks (return value) massiivi uue pikkuse. Muutuja uusLoend sisaldab siin arvu 3. Nimede kuvamiseks kasuta massiivi loomad."
      },
      {
        "title": "Meetodid slice ja splice lähevad segamini",
        "code": "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nloomad.slice(1, 2);\nconsole.log(loomad);",
        "corrected": "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nloomad.splice(1, 1);\nconsole.log(loomad);",
        "explanation": "slice tagastab loendist uue osa. Algne massiiv jääb samaks. Kui tahad Pontu algsest loendist eemaldada, kasuta splice’i. Esimene argument (argument) on algusindeks ja teine eemaldatavate elementide arv."
      }
    ],
    "tasks": [
      [
        "Teine mänguasi",
        "Loo massiiv, kus on „pall“, „köis“ ja „hiir“. Kuva ainult teine ese, seejärel kuva nimekirja pikkus.",
        "// Nimeta massiiv mänguasjad."
      ],
      [
        "Uus sõber nimekirjas",
        "Lisa massiivi lõppu nimi „Muri“. Kuva iga looma nimi eraldi real, alustades sõnaga „Tere,“.",
        "const loomad = [\"Miisu\", \"Pontu\"];\n// Lisa Muri ja läbi massiiv tsükliga."
      ]
    ]
  },
  {
    "id": "funktsioonid",
    "title": "Funktsioonid",
    "heading": "Funktsioonid",
    "symbol": "ƒ",
    "color": "lilac",
    "blurb": "Kirjuta korduv tegevus ühe korra. Õpi kasutama parameetreid, tagastusväärtusi ja noolefunktsioone.",
    "lead": "Kui sama tegevust on vaja mitmes kohas, kirjelda seda funktsioonis. Seejärel kutsu funktsioon välja seal, kus seda vajad.",
    "visual": [
      [
        "\"Miisu\"",
        "Argument (argument)"
      ],
      [
        "tervita(nimi)",
        "Funktsioon (function)"
      ],
      [
        "\"Tere, Miisu!\"",
        "Tagastusväärtus (return value)"
      ]
    ],
    "sections": [
      [
        "Miks funktsiooni vaja on?",
        "Pärast iga jalutuskäiku võib Pontule öelda sama lause. Kui paned selle käsu funktsiooni (function), saad kasutada sama tegevust mitmes kohas. <strong>Funktsiooni definitsioon</strong> (function definition) kirjeldab tegevust. <strong>Funktsioonikutse</strong> (function call) käivitab selle. Mõlemas kohas on funktsiooni nime järel ümarsulud. Eemalda prooviks üks väljakutse ja jälgi väljundit.",
        "function tervitaPontut() {\n  console.log(\"Tere, Pontu!\");\n}\n\ntervitaPontut();\ntervitaPontut();"
      ],
      [
        "Parameetrid, argumendid ja vaikeväärtus",
        "<strong>Parameeter</strong> (parameter) on funktsiooni definitsioonis kasutatav nimi, näiteks <code>nimi</code>. <strong>Argument</strong> (argument) on väärtus, mille annad funktsioonile väljakutses, näiteks <code>\"Miisu\"</code>. Kui parameetreid või argumente on mitu, eralda need komadega.\n\n<code>nimi = \"sõber\"</code> määrab parameetri vaikeväärtuse (default parameter value). Kui jätad argumendi andmata või annad selle väärtuseks <code>undefined</code>, kasutatakse vaikeväärtust „sõber“.",
        "function tervita(nimi = \"sõber\", heli = \"Tere\") {\n  console.log(heli + \", \" + nimi + \"!\");\n}\n\ntervita(\"Miisu\", \"Näu\");\ntervita(\"Pontu\");\ntervita();"
      ],
      [
        "return: anna arvutatud väärtus tagasi",
        "<code>console.log</code> kuvab väärtuse konsoolis. Tagastuskäsk (return statement) <code>return</code> annab tagastusväärtuse (return value) tagasi sinna, kust funktsioon välja kutsuti. Selle väärtuse saab panna muutujasse, kuvada või kasutada järgmises arvutuses. <code>return</code> lõpetab selle funktsioonikutse kohe. Kui funktsioon väärtust ei tagasta, on väljakutse tulemuseks <code>undefined</code>.",
        "function arvutaToidukogus(portsjoniteArv, portsjoniMass) {\n  return portsjoniteArv * portsjoniMass;\n}\n\nconst pontuToit = arvutaToidukogus(3, 50);\nconsole.log(pontuToit);\nconsole.log(arvutaToidukogus(2, 30) + pontuToit);"
      ],
      [
        "Nimede kehtivusala",
        "Funktsiooni kehtivusala (function scope) määrab, kus saad kasutada selle parameetreid ja kohalikke muutujaid (local variables). Näiteks kehtib kohalik nimi <code>tervitus</code> selles funktsioonis. Väljaspool funktsiooni pole see kohalik nimi kättesaadav. Ülejäänud programm saab kasutada funktsiooni tagastatud väärtust.",
        "function looTervitus(nimi) {\n  const tervitus = \"Tere, \" + nimi + \"!\";\n  return tervitus;\n}\n\nconsole.log(looTervitus(\"Miisu\"));"
      ],
      [
        "Deklaratsioon ja funktsiooniavaldis",
        "Kuju <code>function koeraHääl() { ... }</code> on funktsioonideklaratsioon (function declaration). Funktsiooniavaldis (function expression) loob funktsiooni, mille saad siduda näiteks nimega <code>kassiHääl</code>. Seda saab kutsuda kujul <code>kassiHääl()</code>.\n\nDeklaratsioonina kirjutatud funktsiooni saab samas kehtivusalas välja kutsuda ka enne deklaratsiooni. <code>const</code>-iga seotud funktsiooniavaldise väljakutse peab toimuma pärast väärtuse määramist. Harjumus paigutada definitsioon enne esimest väljakutset teeb mõlemad variandid algajale kergemini loetavaks.",
        "function koeraHääl() {\n  return \"Auh!\";\n}\n\nconst kassiHääl = function () {\n  return \"Näu!\";\n};\n\nconsole.log(koeraHääl(), kassiHääl());"
      ],
      [
        "Noolefunktsioon",
        "Noolefunktsioon (arrow function) on funktsiooniavaldis, milles parameetritele järgneb <code>=&gt;</code>. Ühe lihtsa parameetri ümbert võib sulud ära jätta. Kahe parameetri või parameetrite puudumise korral kirjuta ümarsulud.\n\nKui noolest paremal on üks avaldis, tagastub selle väärtus automaatselt (implicit return). Kui kirjutad ploki looksulgudesse, lisa väärtuse tagastamiseks <code>return</code>. Noolefunktsioonil pole oma <code>this</code>-i. Objekti meetodite juures vaatame, miks see võib oluline olla.",
        "const tervita = nimi => \"Tere, \" + nimi + \"!\";\nconst arvutaToidukogus = (portsjoniteArv, portsjoniMass) => {\n  return portsjoniteArv * portsjoniMass;\n};\nconsole.log(tervita(\"Miisu\"));\nconsole.log(arvutaToidukogus(3, 50));"
      ],
      [
        "Funktsioon teise funktsiooni argumendina",
        "Funktsiooni saab edasi anda nagu muud väärtust. Näites anname meetodile <code>map</code> noolefunktsiooni, mille <code>map</code> kutsub iga nime jaoks eraldi välja. Sellist edasi antud funktsiooni nimetatakse <strong>tagasikutsefunktsiooniks</strong> (callback).\n\n<code>map</code> kogub tagastatud väärtused uude massiivi. <code>filter</code> jätab uude massiivi ainult elemendid, mille puhul tingimus kehtib. Mõlemas näites jääb algne loend samaks.",
        "const loomad = [\"Miisu\", \"Pontu\", \"Muri\"];\nconst tervitused = loomad.map(nimi => \"Tere, \" + nimi + \"!\");\nconst valitud = loomad.filter(nimi => nimi.length === 5);\nconsole.log(tervitused);\nconsole.log(valitud);"
      ]
    ],
    "example": "function looTervitus(nimi) {\n  return \"Tere, \" + nimi + \"!\";\n}\n\nconst looTervitusAvaldisega = function (nimi) {\n  return \"Tere, \" + nimi + \"!\";\n};\n\nconst looTervitusNoolega = nimi => \"Tere, \" + nimi + \"!\";\n\nconsole.log(looTervitus(\"Miisu\"));\nconsole.log(looTervitusAvaldisega(\"Pontu\"));\nconsole.log(looTervitusNoolega(\"Muri\"));",
    "mistakes": [
      {
        "title": "Funktsiooni nime järel puuduvad sulud",
        "code": "function tervitaPontut() {\n  console.log(\"Tere, Pontu!\");\n}\ntervitaPontut;",
        "corrected": "function tervitaPontut() {\n  console.log(\"Tere, Pontu!\");\n}\ntervitaPontut();",
        "explanation": "Nimi tervitaPontut viitab funktsioonile. Käsu täitmiseks tee funktsioonikutse (function call). Lisa nime järele ümarsulud."
      },
      {
        "title": "Looksulgudega noolefunktsioonist puudub return",
        "code": "const arvutaToidukogus = (portsjoniteArv, portsjoniMass) => {\n  portsjoniteArv * portsjoniMass;\n};\nconsole.log(arvutaToidukogus(3, 50));",
        "corrected": "const arvutaToidukogus = (portsjoniteArv, portsjoniMass) => {\n  return portsjoniteArv * portsjoniMass;\n};\nconsole.log(arvutaToidukogus(3, 50));",
        "explanation": "Avaldis arvutab korrutise, kuid looksulgudega funktsioonikeha (function body) tagastab väärtuse ainult käsuga return. Praegu on tagastusväärtus (return value) undefined. Lisa return korrutise ette."
      },
      {
        "title": "Funktsiooniavaldis kutsutakse välja liiga vara",
        "code": "tervita(\"Miisu\");\nconst tervita = function (nimi) {\n  console.log(\"Tere, \" + nimi + \"!\");\n};",
        "corrected": "const tervita = function (nimi) {\n  console.log(\"Tere, \" + nimi + \"!\");\n};\ntervita(\"Miisu\");",
        "explanation": "Esimesel real üritab programm kasutada nime tervita enne, kui const-deklaratsioon on sellele funktsiooni väärtuse omistanud. Tõsta funktsioonikutse (function call) funktsiooniavaldise (function expression) järele."
      }
    ],
    "tasks": [
      [
        "Tervita kahte looma",
        "Deklareeri funktsioon tervita(nimi), mis tagastab tervituse „Tere, …!“. Kutsu funktsioon välja kaks korda, esmalt nimega „Miisu“ ja seejärel nimega „Pontu“. Kuva kummagi väljakutse tulemus eraldi real.",
        "// Deklareeri funktsioon ja kutsu see kaks korda välja."
      ],
      [
        "Arvuta toidukogus kahel viisil",
        "Täienda funktsiooniavaldist nii, et see tagastaks portsjonite arvu ja ühe portsjoni massi korrutise. Seejärel kirjuta sama arvutus noolefunktsioonina. Kuva mõlema variandi tulemus argumentidega 3 ja 40. Mõlema väljakutse tulemus peab olema 120 grammi.",
        "const arvutaKogus = function (portsjoniteArv, portsjoniMass) {\n  // Tagasta toidukogus.\n};\n\n// Loo noolefunktsioon ja kuva mõlema variandi tulemus."
      ]
    ]
  },
  {
    "id": "objektid",
    "title": "Objektid ja klassid",
    "heading": "Objektid ja klassid",
    "symbol": "{ }",
    "color": "peach",
    "blurb": "Kirjelda lemmiklooma andmeid ja loo sama malli järgi mitu looma.",
    "lead": "Varjupaigas on igal loomal oma andmekaart. Kaartidel on samad väljad, kuid loomade nimed, liigid ja vanused võivad erineda.",
    "visual": [
      [
        "Lemmikloom",
        "Klass (class)"
      ],
      [
        "Miisu · kass",
        "Objekt (object)"
      ],
      [
        "Pontu · koer",
        "Objekt (object)"
      ]
    ],
    "sections": [
      [
        "Objekt kui ühe looma andmekaart",
        "Massiiv sobib näiteks loomade nimede loendiks. Objekt (object) sobib ühe looma andmekaardiks, kus väärtustel on eri tähendused: nimi, vanus ja liik. Looksulgude sees eraldab koolon omaduse nime (property name) väärtusest. Omadused eraldatakse komadega.",
        "const kass = { nimi: \"Miisu\", vanus: 3, liik: \"kass\" };\nconsole.log(kass.nimi);\nconsole.log(kass.vanus);"
      ],
      [
        "Loe, muuda ja lisa omadusi",
        "Punktkirjaviis (dot notation) <code>kass.nimi</code> loeb objekti <code>kass</code> omaduse <code>nimi</code> väärtust. Nurksulgudega kirjaviis (bracket notation) aitab juhul, kui omaduse nimi tuleb muutujast, näiteks <code>kass[võti]</code>. Sama kirjaviisiga saad omaduse väärtust muuta või uue omaduse lisada. Puuduva omaduse lugemine annab väärtuseks <code>undefined</code>.\n\n<code>for...in</code> annab selles näites ükshaaval objekti omaduste nimed. Omaduse väärtuse saad kätte, kui kirjutad selle nime nurksulgudesse.",
        "const kass = { nimi: \"Miisu\", vanus: 3 };\nkass.vanus = 4;\nkass.onSöönud = true;\nconst võti = \"nimi\";\nconsole.log(kass[võti]);\nfor (const omadus in kass) {\n  console.log(omadus, kass[omadus]);\n}"
      ],
      [
        "Meetod ja this",
        "Meetod (method) on objektiga seotud funktsioon. Käsk <code>kass.tervita()</code> kutsub meetodi välja. Sellise väljakutse puhul viitab meetodi sees <code>this</code> objektile <code>kass</code>. Seepärast loeb <code>this.nimi</code> parajasti selle looma nime, kelle meetodit kasutad. Kui meetod kasutab <code>this</code>-i kaudu objekti omadusi, sobib allolev meetodi lühikirjaviis (method shorthand). Noolefunktsioon käitub selles osas teisiti.",
        "const kass = {\n  nimi: \"Miisu\",\n  tervita() {\n    return \"Tere, olen \" + this.nimi + \"!\";\n  }\n};\nconsole.log(kass.tervita());"
      ],
      [
        "Klass, konstruktor ja new",
        "Varjupaigas on loomadel eri nimed, kuid andmekaartide väljad korduvad. <code>class Lemmikloom</code> kirjeldab selliste objektide ühist malli ehk klassi (class). Iga <code>new Lemmikloom(...)</code> loob eraldi objekti ehk klassi isendi (instance).\n\nLoomisel käivitatakse <code>constructor</code> ehk konstruktor (constructor). Väljend <code>this.nimi = nimi</code> salvestab parameetrina saadud väärtuse uue objekti omadusse. Vaata koondnäitest, kuidas sama klassi abil luua kass ja koer."
      ],
      [
        "Igal isendil on oma olek",
        "Isendi olek (instance state) koosneb tema hetkeandmetest. Ühe looma andmete muutmine ei muuda teise looma omadusi, kui loomad loodi eri objektidena. Allpool saab maiuse ainult Miisu. Sama objekti võib siduda ka mitme nimega. Sellisel juhul viitavad need nimed samale objektile (shared reference). Näiteks <code>const samaKass = miisu;</code> seob nime <code>samaKass</code> Miisu olemasoleva objektiga.",
        "class Lemmikloom {\n  constructor(nimi) {\n    this.nimi = nimi;\n    this.maiusteArv = 0;\n  }\n\n  annaMaius() {\n    this.maiusteArv++;\n  }\n}\n\nconst miisu = new Lemmikloom(\"Miisu\");\nconst pontu = new Lemmikloom(\"Pontu\");\nmiisu.annaMaius();\nconsole.log(miisu.nimi, miisu.maiusteArv);\nconsole.log(pontu.nimi, pontu.maiusteArv);"
      ],
      [
        "Massiiv, mille elemendid on objektid",
        "Kui vajad mitme looma kohta nii nime kui ka muid andmeid, pane need objektide massiivi (array of objects). Tsükkel võtab massiivist iga looma ja siis saad lugeda tema omadusi. Sama loendiga võib kasutada ka varem õpitud <code>filter</code>-meetodit. Näide valib koerad välja.",
        "const loomad = [\n  { nimi: \"Miisu\", liik: \"kass\" },\n  { nimi: \"Pontu\", liik: \"koer\" }\n];\nconst koerad = loomad.filter(loom => loom.liik === \"koer\");\nfor (const koer of koerad) {\n  console.log(koer.nimi);\n}"
      ],
      [
        "Edasiõppimiseks: pärimine",
        "Pärimine (inheritance) võimaldab märksõnaga <code>extends</code> luua olemasoleva klassi põhjal täpsema klassi. Näites saab <code>Koer</code> põhiklassist (base class) nime ning lisab meetodi, mida vajavad koerad. Kui kirjutad alamklassi (subclass) oma konstruktori, kutsu põhiklassi konstruktor välja käsuga <code>super(...)</code> enne <code>this</code>-i kasutamist.",
        "class Lemmikloom {\n  constructor(nimi) {\n    this.nimi = nimi;\n  }\n}\n\nclass Koer extends Lemmikloom {\n  constructor(nimi, tõug) {\n    super(nimi);\n    this.tõug = tõug;\n  }\n\n  häälitse() {\n    return this.nimi + \": auh!\";\n  }\n}\n\nconst pontu = new Koer(\"Pontu\", \"kollikoer\");\nconsole.log(pontu.tõug, pontu.häälitse());"
      ]
    ],
    "example": "class Lemmikloom {\n  constructor(nimi, liik) {\n    this.nimi = nimi;\n    this.liik = liik;\n  }\n\n  tervita() {\n    console.log(\"Tere! Olen \" + this.nimi + \" ja olen \" + this.liik + \".\");\n  }\n}\n\nconst miisu = new Lemmikloom(\"Miisu\", \"kass\");\nconst pontu = new Lemmikloom(\"Pontu\", \"koer\");\nmiisu.tervita();\npontu.tervita();",
    "mistakes": [
      {
        "title": "Muutuja väärtust oodatakse punkti järel",
        "code": "const kass = { nimi: \"Miisu\", vanus: 3 };\nconst võti = \"nimi\";\nconsole.log(kass.võti);",
        "corrected": "const kass = { nimi: \"Miisu\", vanus: 3 };\nconst võti = \"nimi\";\nconsole.log(kass[võti]);",
        "explanation": "Punktkirjaviis (dot notation) kass.võti otsib omadust nimega võti. Objektil sellist omadust pole. Nurksulgudega kirjaviisis (bracket notation) loeb JavaScript muutuja võti väärtust ja otsib omadust nimi."
      },
      {
        "title": "Klassi nime eest puudub new",
        "code": "class Lemmikloom {\n  constructor(nimi) {\n    this.nimi = nimi;\n  }\n}\nconst miisu = Lemmikloom(\"Miisu\");\nconsole.log(miisu.nimi);",
        "corrected": "class Lemmikloom {\n  constructor(nimi) {\n    this.nimi = nimi;\n  }\n}\nconst miisu = new Lemmikloom(\"Miisu\");\nconsole.log(miisu.nimi);",
        "explanation": "Klassist Lemmikloom uue objekti loomiseks kirjuta klassi nime ette new. See loob isendi (instance) ning käivitab konstruktori (constructor)."
      },
      {
        "title": "Kaks nime viitavad samale objektile",
        "code": "const miisu = { nimi: \"Miisu\", maiusteArv: 0 };\nconst pontu = miisu;\npontu.maiusteArv = 1;\nconsole.log(miisu.maiusteArv, pontu.maiusteArv);",
        "corrected": "const miisu = { nimi: \"Miisu\", maiusteArv: 0 };\nconst pontu = { nimi: \"Pontu\", maiusteArv: 0 };\npontu.maiusteArv = 1;\nconsole.log(miisu.maiusteArv, pontu.maiusteArv);",
        "explanation": "Omistamine pontu = miisu seob kaks nime sama objektiga (shared reference). Maiuste arvu muudatus on seetõttu nähtav mõlema nime kaudu. Loo Pontule eraldi objekt, et loomadel oleks eraldi andmed."
      }
    ],
    "tasks": [
      [
        "Pontu andmekaart objektina",
        "Loo objekt koer, mille nimi on „Pontu“ ja vanus on 4. Kuva nimi. Seejärel muuda vanus 5-ks ja kuva uus vanus.",
        "// Loo koera objekt looksulgudega."
      ],
      [
        "Loo kaks looma samast klassist",
        "Kasuta valmis klassi. Loo kass nimega „Kiti“ ja koer nimega „Rex“. Kutsu kummagi looma meetod tervita() välja.",
        "class Lemmikloom {\n  constructor(nimi, liik) {\n    this.nimi = nimi;\n    this.liik = liik;\n  }\n\n  tervita() {\n    console.log(\"Tere! Olen \" + this.nimi + \" ja olen \" + this.liik + \".\");\n  }\n}\n\n// Loo kaks looma ja lase kummalgi ennast tutvustada."
      ]
    ]
  }
];
