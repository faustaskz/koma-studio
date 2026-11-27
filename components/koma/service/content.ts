import type { ServiceContent } from './types';

/* ───────────────────────── GOOGLE ADS ───────────────────────── */
export const GOOGLE_ADS: ServiceContent = {
  key: 'google',
  formService: 'Google Ads',
  eyebrow: 'Google Ads',
  h1: 'Reklama, kuri pasiekia',
  h1Soft: 'tikrus pirkėjus',
  lead: 'Valdome Google kampanijas taip, kad kiekvienas investuotas euras dirbtų už jus — ne tiesiog rodytų reklamą, bet atvestų klientus.',
  heroImage: '/scenes/google-hero.webp',
  primaryCta: 'Gauti nemokamą konsultaciją',
  secondaryCta: { label: 'Kaip dirbame', href: '#procesas' },

  problem: {
    title: 'Mokate už reklamą, bet negaunate klientų?',
    lead: 'Dažniausia problema nėra Google Ads. Problema — bloga struktūra, netikslūs raktažodžiai ir kampanijos be aiškaus tikslo.',
    items: [
      { t: 'Daug paspaudimų, mažai užklausų' },
      { t: 'Reklama leidžia pinigus be aiškaus rezultato' },
      { t: 'Neaišku, kas veikia ir kas ne' },
      { t: 'Kampanijos paleistos, bet niekas jų neoptimizuoja' },
    ],
    image: '/scenes/google-problem.webp',
    cardTitle: 'Atpažįstate bent vieną?',
    cardText: 'Peržiūrėsime jūsų kampanijas ir parodysime, kur dingsta biudžetas.',
  },

  solution: {
    title: 'Sutvarkome Google Ads taip, kad reklama turėtų aiškų tikslą',
    paragraphs: [
      'Jūsų reklama pasirodo tada, kai žmogus jau ieško to, ką siūlote. Google Ads leidžia pasiekti pirkti pasiruošusius žmones — tik reikia kampaniją sutvarkyti tinkamai.',
    ],
    points: [
      { t: 'Randame tinkamus raktažodžius' },
      { t: 'Sukuriame aiškią kampanijų struktūrą' },
      { t: 'Parašome skelbimus, kurie parduoda' },
      { t: 'Sutvarkome konversijų sekimą' },
      { t: 'Optimizuojame pagal realius rezultatus' },
      { t: 'Aiškiai parodome, kur keliauja biudžetas' },
    ],
    image: '/scenes/google-solution.webp',
    cardLabel: 'Ką darome',
    cta: 'Noriu sutvarkyti Google Ads',
  },

  explainers: [
    {
      tag: 'Tikslas',
      title: 'Kiekvienas reklamos euras turi dirbti ir grįžti atgal',
      text: [
        'Google Ads valdome taip, kad reklama ne tik generuotų paspaudimus, bet ir atvestų realias užklausas bei pardavimus.',
        'Todėl pradedame nuo konversijų sekimo: kol nematome, kas iš reklamos tampa klientu, optimizuoti nėra pagal ką.',
      ],
    },
  ],

  process: {
    title: 'Procesas paprastas',
    steps: [
      { t: 'Įvertiname situaciją', d: 'Peržiūrime jūsų svetainę, paslaugas, konkurenciją ir tikslus.' },
      { t: 'Paruošiame planą', d: 'Pasiūlome kampanijų struktūrą, biudžetą ir prioritetus.' },
      { t: 'Paleidžiame reklamą', d: 'Sukuriame kampanijas, skelbimus, raktažodžius ir sekimą.' },
      { t: 'Optimizuojame', d: 'Stebime rezultatus, testuojame ir geriname kampanijas.' },
    ],
  },

  fit: {
    title: 'Tinka verslams, kurie nori daugiau užklausų',
    items: [
      { t: 'Statybų ir remonto paslaugoms' },
      { t: 'B2B paslaugoms' },
      { t: 'E-komercijai' },
      { t: 'Grožio ir sveikatos paslaugoms' },
      { t: 'Vietiniams paslaugų verslams' },
      { t: 'Įmonėms, kurios turi svetainę, bet trūksta srauto' },
    ],
  },

  trust: {
    tag: 'Skaidrumas',
    title: 'Matysite ne pažadus, o aiškius skaičius',
    items: [
      { t: 'Konversijų sekimas', d: 'Žinote, kiek užklausų ar pardavimų atnešė reklama — ne tik kiek buvo paspaudimų.' },
      { t: 'Raktažodžių ataskaitos', d: 'Matote, kokios paieškos atveda klientus, o kurios tik eikvoja biudžetą.' },
      { t: 'Biudžeto panaudojimas', d: 'Aiškiai parodome, kur keliauja kiekvienas euras ir kokią grąžą jis duoda.' },
      { t: 'Užklausos kaina', d: 'Stebime, kiek kainuoja viena užklausa, ir siekiame ją mažinti.' },
      { t: 'Rekomendacijos, ką gerinti', d: 'Kiekvienoje ataskaitoje — konkretūs tolesni žingsniai, o ne vien skaičiai.' },
    ],
  },

  faq: [
    { q: 'Kiek reikia biudžeto Google Ads?', a: 'Priklauso nuo rinkos, bet dažniausiai testui verta turėti bent 300–500 € reklamos biudžetą per mėnesį.' },
    { q: 'Kada matosi rezultatai?', a: 'Pirmus duomenis galima matyti gana greitai, bet normaliai vertinti kampaniją verta po 2–4 savaičių.' },
    { q: 'Ar reikia turėti svetainę?', a: 'Taip, geriausia turėti aiškų puslapį arba landing page. Jei jo nėra — galime sukurti.' },
    { q: 'Ar tvarkote jau paleistas kampanijas?', a: 'Taip, galime peržiūrėti esamas kampanijas ir sutvarkyti struktūrą.' },
  ],

  final: {
    title: 'Norite, kad Google Ads pagaliau pradėtų nešti rezultatus?',
    lead: 'Parašykite — peržiūrėsime situaciją ir pasiūlysime, ką verta tvarkyti pirmiausia.',
  },
};

/* ───────────────────────── META ADS ───────────────────────── */
export const META_ADS: ServiceContent = {
  key: 'meta',
  formService: 'Meta Ads',
  eyebrow: 'Meta Ads',
  h1: 'Pasiekite savo',
  h1Soft: 'idealų klientą',
  lead: 'Facebook ir Instagram kampanijos, orientuotos į rezultatą — ne pasiekiamumą, o realias užklausas ir pardavimus.',
  heroImage: '/scenes/meta-hero.webp',
  primaryCta: 'Gauti nemokamą konsultaciją',
  secondaryCta: { label: 'Kaip dirbame', href: '#procesas' },

  problem: {
    title: 'Leidžiate reklamas, bet rezultatai nestabilūs?',
    lead: 'Dauguma Meta Ads kampanijų sudega dėl silpnos kūrybos, netikslaus auditorijų pasirinkimo arba neoptimizuojamų reklamų.',
    items: [
      { t: 'Reklama generuoja bereikalingus paspaudimus', d: 'Į svetainę ateinantys žmonės nesidomi jūsų paslaugomis ir neketina pirkti. Tai rodo netikslų targetingą arba silpną skelbimo kryptį.' },
      { t: 'Aukšta užklausos kaina', d: 'Kiekviena užklausa kainuoja per daug, nes auditorija per plati arba kūryba nepakankamai stipri, kad išskirtų jus iš konkurentų.' },
      { t: 'Kūryba nepritraukia dėmesio', d: 'Vartotojai per dieną mato šimtus reklamų. Jei vizualas ar tekstas neišsiskiria per pirmąsias sekundes — reklama tiesiog praslysta pro šalį.' },
      { t: 'Kampanijos paleistos ir pamirštos', d: 'Meta algoritmas reikalauja nuolatinio testavimo, nes auditorijos ir kainos keičiasi.' },
    ],
    image: '/scenes/meta-problem.webp',
    cardTitle: 'Atpažįstate bent vieną?',
    cardText: 'Įvertinsime jūsų reklamas ir pasiūlysime aiškų veiksmų planą.',
  },

  solution: {
    title: 'Meta Ads turi ne tik atrodyti gerai. Jos turi veikti.',
    paragraphs: [
      'Sėkmė priklauso nuo trijų dalykų: tinkamos auditorijos, stiprios kūrybos ir nuolatinės optimizacijos. Prieš paleisdami kampaniją ištiriame, kas yra jūsų klientas, kur jis leidžia laiką ir kokie pranešimai jį pasiekia.',
      'Kiekvieną kampaniją valdome aktyviai: sekame konversijas per Meta Pixel, testuojame auditorijas, lyginame vizualus A/B testais ir optimizuojame pagal realius ROAS bei CPA rodiklius — ne spėliones.',
    ],
    points: [
      { t: 'Reklamų paleidimas', d: 'Nuo struktūros ir tekstų iki auditorijų.' },
      { t: 'Meta Pixel ir konversijų sekimas', d: 'Žinome, kiek kainuoja kiekvienas pirkimas ar užklausa.' },
      { t: 'Auditorijų kūrimas ir testavimas', d: 'Interesų, lookalike ir retargeting segmentai.' },
      { t: 'Reklaminių vizualų kryptis', d: 'Kokie vizualai ir žinutės veikia jūsų auditorijai.' },
      { t: 'Optimizacija ir ataskaitos', d: 'CPA, ROAS ir reguliarūs rezultatų apžvalgos.' },
    ],
    image: '/scenes/meta-solution.webp',
    cardLabel: 'Ką gaunate',
    cta: 'Noriu Meta Ads reklamos',
  },

  explainers: [
    {
      tag: 'Kaip tai veikia',
      title: 'Jūsų reklama pasirodo ten, kur žmonės leidžia laiką',
      text: [
        'Skirtingai nei Google Ads, Meta reklama pasiekia auditoriją dar prieš jai pradedant aktyviai ieškoti. Facebook ir Instagram leidžia nukreipti reklamą pagal amžių, vietą, pomėgius, elgseną ir net panašumą į jūsų esamus klientus.',
        'Taip pasiekiate potencialius klientus ankstyvame sprendimo etape — kuriate žinomumą, susidomėjimą ir užklausas dar prieš konkurentams juos pastebint.',
      ],
    },
    {
      tag: 'Strategija',
      title: 'Kiekviena kampanija prasideda nuo aiškaus plano',
      text: [
        'Prieš paleisdami kampaniją atliekame verslo ir konkurencijos analizę: kas yra jūsų auditorija, kokie pranešimai jai rezonuoja ir kaip pozicionuojasi konkurentai.',
        'Planas apima auditorijų segmentavimą, kampanijų struktūrą, biudžeto paskirstymą ir kūrybos kryptį — kad kiekvienas euras dirbtų pagal aiškią logiką, o ne atsitiktinai.',
      ],
    },
  ],

  process: {
    title: 'Procesas paprastas',
    steps: [
      { t: 'Analizė', d: 'Peržiūrime jūsų verslą, auditoriją ir konkurenciją.' },
      { t: 'Strategija', d: 'Paruošiame reklamos kryptį ir kūrybos planą.' },
      { t: 'Paleidimas', d: 'Sukuriame ir paleidžiame kampanijas.' },
      { t: 'Optimizacija', d: 'Stebime rezultatus ir nuolat geriname reklamas.' },
    ],
  },

  trust: {
    tag: 'Skaidrumas',
    title: 'Aiškiai matysite, kas veikia',
    items: [
      { t: 'Reklamos rezultatų ataskaitos', d: 'Aiški ataskaita: kiek paspaudimų, kiek konversijų, kiek kainavo kiekviena užklausa ar pirkimas. Jokių neaiškių grafikų — tik skaičiai, kurie reiškia kažką jūsų verslui.' },
      { t: 'CPA ir ROAS stebėjimas', d: 'Sekame kiekvienos kampanijos pelningumą. Investuojame daugiau į tai, kas veikia, ir stabdome tai, kas švaisto biudžetą.' },
      { t: 'Kūrybos efektyvumo analizė', d: 'Testuojame vizualus, antraštes ir žinutes A/B formatais — kūryba nuolat gerėja ir nesensta.' },
      { t: 'Auditorijų testavimas', d: 'Lygiagrečiai testuojame interesų, demografines, lookalike ir retargeting auditorijas ir perkeliame biudžetą ten, kur grąža didžiausia.' },
    ],
  },

  faq: [
    { q: 'Kiek reikia reklamos biudžeto?', a: 'Priklauso nuo rinkos, tačiau dažniausiai verta pradėti bent nuo 300–500 € mėnesinio reklamos biudžeto.' },
    { q: 'Kada matosi rezultatai?', a: 'Pirmi duomenys matomi greitai, tačiau optimaliam vertinimui dažniausiai reikia 2–4 savaičių.' },
    { q: 'Ar kuriate reklamos vizualus?', a: 'Taip, padedame su reklamos kūryba ir kryptimi.' },
    { q: 'Ar galima optimizuoti jau veikiančias kampanijas?', a: 'Taip, galime perimti ir sutvarkyti esamas reklamas.' },
  ],

  final: {
    title: 'Norite reklamos, kuri ne tik renka „patinka“?',
    lead: 'Parašykite — įvertinsime situaciją ir pasiūlysime aiškų veiksmų planą.',
  },
};

/* ───────────────────────── SEO ───────────────────────── */
export const SEO: ServiceContent = {
  key: 'seo',
  formService: 'SEO optimizacija',
  eyebrow: 'SEO optimizacija',
  h1: 'Būkite randami',
  h1Soft: 'be reklamos kainos',
  lead: 'Optimizuojame jūsų svetainę taip, kad žmonės jus rastų Google — be nuolatinių reklamos išlaidų.',
  heroImage: '/scenes/seo-hero.webp',
  primaryCta: 'Gauti nemokamą konsultaciją',
  secondaryCta: { label: 'Kaip veikia SEO', href: '#procesas' },

  problem: {
    title: 'Jei jūsų nėra Google — klientai renkasi konkurentus',
    items: [
      { t: 'Svetainė nesimato Google paieškoje', d: 'Dauguma žmonių paslaugų ieško Google. Jei jūsų svetainės nėra pirmajame puslapyje — jos praktiškai nėra, nes didžioji dalis paspaudimų tenka pirmiesiems rezultatams.' },
      { t: 'Mažas organinis srautas', d: 'Kiekviena diena be SEO — praleista galimybė gauti lankytojų ir užklausų be reklamos išlaidų.' },
      { t: 'Konkurentai randami aukščiau', d: 'Kuo ilgiau laukiama, tuo sunkiau vėliau pasivyti konkurentus ir atsikovoti matomumą.' },
      { t: 'Svetainė neoptimizuota', d: 'Techninės klaidos, lėtas įkėlimas, prasti meta aprašymai ir nestruktūruotas turinys trukdo Google suprasti jūsų svetainę.' },
    ],
    image: '/scenes/seo-problem.webp',
    cardTitle: 'Atpažįstate bent vieną?',
    cardText: 'Įvertinsime jūsų svetainę ir pasakysime, ką verta pagerinti pirmiausia.',
  },

  solution: {
    title: 'SEO, orientuotas į realų verslo augimą',
    paragraphs: [
      'Pradedame nuo raktažodžių analizės — išsiaiškiname, kokiomis užklausomis jūsų klientai ieško paslaugų, ir kuriame strategiją, kad pasirodytumėte ten, kur svarbiausia.',
      'Sutvarkome techninius pagrindus, optimizuojame kiekvieną puslapį ir padedame verslams Vilniuje bei kituose miestuose pasirodyti vietinėse paieškose.',
    ],
    points: [
      { t: 'SEO auditas ir raktažodžių tyrimas' },
      { t: 'Techninis SEO', d: 'Greitis, mobili versija, canonical, sitemap, struktūruoti duomenys.' },
      { t: 'On-page optimizacija', d: 'Meta žymos, H1–H3 struktūra, vidinės nuorodos, turinys.' },
      { t: 'Google Search Console ir Analytics' },
      { t: 'Nuolatinis pozicijų stebėjimas' },
    ],
    image: '/scenes/seo-solution.webp',
    cardLabel: 'Kas įeina į SEO',
    cta: 'Noriu SEO optimizacijos',
  },

  explainers: [
    {
      tag: 'Augimas',
      title: 'SEO duoda rezultatus, kurie auga laikui bėgant',
      text: [
        'Skirtingai nei reklama, SEO investicija neišnyksta. Kuo ilgiau dirbama, tuo stipresnis matomumas.',
        'Reklama sustoja, kai sustoja mokėjimas. Svetainė, kuri šiandien pasiekė pirmą Google puslapį, generuoja srautą ir po metų — be papildomų išlaidų.',
      ],
    },
  ],

  process: {
    title: 'Kaip veikia SEO?',
    steps: [
      { t: 'Analizė', d: 'Peržiūrime jūsų svetainę, konkurenciją ir esamą situaciją.' },
      { t: 'Optimizacija', d: 'Sutvarkome technines ir turinio problemas.' },
      { t: 'Google supranta geriau', d: 'Padedame paieškos sistemoms aiškiau suprasti jūsų paslaugas.' },
      { t: 'Auga matomumas', d: 'Daugiau žmonių randa jūsų verslą organiškai.' },
    ],
  },

  fit: {
    title: 'Tinka verslams, kurie nori ilgalaikio srauto',
    items: [
      { t: 'Paslaugų verslams', d: 'Advokatų kontoros, statybų įmonės, grožio salonai, konsultantai — visi, kurių paslaugų žmonės ieško Google.' },
      { t: 'E-komercijai', d: 'Produktų ir kategorijų puslapiai gali generuoti nuolatinį srautą be reklamos išlaidų.' },
      { t: 'Vietiniams verslams', d: 'Vietinė SEO padeda pasirodyti miesto užklausose ir Google Maps rezultatuose.' },
      { t: 'Įmonėms, norinčioms mažesnės priklausomybės nuo reklamos', d: 'SEO dirba nuolat — net kai reklama sustabdyta.' },
    ],
  },

  trust: {
    tag: 'Skaidrumas',
    title: 'SEO rezultatai matuojami aiškiai',
    items: [
      { t: 'Raktažodžių pozicijos', d: 'Kas mėnesį matote, kuriose Google pozicijose rodomi jūsų puslapiai ir kurie raktažodžiai kyla.' },
      { t: 'Organinis srautas ir parodymai', d: 'Per Search Console ir Analytics stebime, kiek žmonių ateina iš paieškos ir kokia paspaudimų norma.' },
      { t: 'Techninių klaidų stebėjimas', d: 'Fiksuojame neindeksuojamus puslapius, sulūžusias nuorodas ar greičio problemas ir taisome jas, kol jos nepakenkė pozicijoms.' },
      { t: 'Augimo rekomendacijos', d: 'Kiekvienoje ataskaitoje — konkretūs žingsniai: ką optimizuoti ir kokie nauji raktažodžiai verti dėmesio.' },
    ],
  },

  faq: [
    { q: 'Per kiek laiko matosi SEO rezultatai?', a: 'SEO yra ilgalaikis procesas. Pirmi pokyčiai dažnai matomi po kelių savaičių, tačiau rimtesni rezultatai ateina per kelis mėnesius.' },
    { q: 'Ar SEO verta mažam verslui?', a: 'Taip, ypač jei žmonės jūsų paslaugų ieško Google.' },
    { q: 'Ar SEO geriau nei reklama?', a: 'SEO ir reklama dažniausiai veikia geriausiai kartu.' },
    { q: 'Ar galite optimizuoti jau esamą svetainę?', a: 'Taip, galime dirbti su jau veikiančia svetaine.' },
  ],

  final: {
    title: 'Norite, kad žmonės jus rastų Google?',
    lead: 'Parašykite — įvertinsime jūsų svetainę ir pasiūlysime, ką verta pagerinti pirmiausia.',
  },
};

/* ───────────────────────── SVETAINIŲ KŪRIMAS ───────────────────────── */
export const WEB: ServiceContent = {
  key: 'web',
  formService: 'Svetainių kūrimas',
  eyebrow: 'Svetainių kūrimas',
  h1: 'Svetainės, kurios',
  h1Soft: 'dirba už jus',
  lead: 'Kuriame modernias, greitas ir individualiai pritaikytas svetaines. Ne tik gražias — bet ir tokias, kurios paverčia lankytojus klientais.',
  heroImage: '/scenes/web-hero.webp',
  primaryCta: 'Aptarti projektą',
  secondaryCta: { label: 'Kas įeina', href: '#kas-ieina' },

  problem: {
    title: 'Turite pasenusią svetainę?',
    lead: 'Pirmosios 3–5 sekundės — momentas, kai lankytojas nusprendžia: pasilikti ar išeiti.',
    items: [
      { t: 'Atrodo pasenusi ir nekelia pasitikėjimo' },
      { t: 'Lėtai kraunasi, ypač telefone' },
      { t: 'Neaišku, ką darote ir kaip susisiekti' },
      { t: 'Sunku ar neįmanoma patiems keisti turinį' },
    ],
    image: '/scenes/web-problem.webp',
    cardTitle: 'Laikas atsinaujinti?',
    cardText: 'Aptarkime, kaip esamą svetainę patobulinti ar sukurti iš naujo.',
  },

  solution: {
    title: 'Svetainė turi ne tik atrodyti gerai. Ji turi veikti.',
    paragraphs: [
      'Kuriame svetaines nuo nulio — individualiai, be šablonų. Kiekvienas puslapis suprojektuotas taip, kad lankytojas intuityviai žinotų, ką daryti toliau, ir lengvai susisiektų su jumis.',
      'Kiekviena svetainė optimizuojama greičiui, mobiliems įrenginiams ir Google paieškos pagrindams — ji ne tik gerai atrodo, bet ir greitai kraunasi, gerai veikia telefone ir lengviau randama.',
    ],
    points: [
      { t: 'Individualus dizainas', d: 'Kuriama tik jums, ne pagal šabloną' },
      { t: 'Mobile-first', d: 'Sklandžiai veikia visuose įrenginiuose' },
      { t: 'Greitas veikimas', d: 'Optimizuoti puslapiai — greitas įkėlimas' },
      { t: 'SEO pagrindai', d: 'Teisingi techniniai pagrindai Google paieškai' },
      { t: 'Kontaktų formos', d: 'Integruotos ir veikiančios užklausų formos' },
      { t: 'Lengvas administravimas', d: 'Keiskite turinį patys be programavimo' },
    ],
    image: '/scenes/web-solution.webp',
    cardLabel: 'Kiekvienoje svetainėje',
    cta: 'Aptarti projektą',
  },

  included: {
    tag: 'Kas įeina',
    title: 'Kas įeina į svetainės kūrimą',
    intro: [
      'Ne tik dizainas — visas kompleksas: nuo pirmų eskizų iki paleisto, optimizuoto produkto, veikiančio serveryje.',
    ],
    items: [
      { t: 'Individualus dizainas', d: 'Kuriamas tik jums — jokių šablonų ir kompromisų. Kiekvienas sprendimas priimamas atsižvelgiant į jūsų verslą ir auditoriją.' },
      { t: 'Responsive dizainas', d: 'Tobulai veikia telefone, planšetėje ir monitoriuje. Mobile-first, nes dauguma lankytojų ateina iš telefono.' },
      { t: 'Greitas veikimas', d: 'Optimizuoti puslapiai greitai kraunasi ir gauna gerus Core Web Vitals įvertinimus.' },
      { t: 'SEO techniniai pagrindai', d: 'Teisingos meta žymos, struktūra, canonical, sitemap — svetainė paruošta Google nuo pirmos dienos.' },
      { t: 'Formos ir integracijos', d: 'Veikiančios užklausų formos, Google Analytics, Search Console, Maps — viskas sujungta ir patikrinta.' },
      { t: 'Hostingas ir paleidimas', d: 'Padedame su domenu, SSL ir technine dalimi — jums nereikia jaudintis dėl serverių.' },
    ],
  },

  process: {
    title: 'Procesas paprastas',
    steps: [
      { t: 'Aptariame projektą', d: 'Suprantame jūsų verslą, tikslus ir auditoriją.' },
      { t: 'Kuriame dizainą', d: 'Suprojektuojame aiškią ir modernią struktūrą.' },
      { t: 'Programuojame', d: 'Paverčiame dizainą greita, prisitaikančia svetaine.' },
      { t: 'Paleidžiame', d: 'Optimizuojame ir paleidžiame projektą.' },
    ],
  },

  fit: {
    title: 'Tinka verslams, kurie nori atrodyti išskirtinai',
    items: [
      { t: 'Paslaugų verslams' },
      { t: 'Statybų ir NT sektoriui' },
      { t: 'E-komercijai' },
      { t: 'Kūrybiniams prekių ženklams' },
      { t: 'Restoranams ir apgyvendinimui' },
      { t: 'Įmonėms, kurios nori daugiau užklausų' },
    ],
  },

  trust: {
    tag: 'Rezultatai',
    title: 'Svetainė turi kurti pasitikėjimą nuo pirmų sekundžių',
    lead: [
      'Profesionali svetainė nėra tik estetika — tai verslo įrankis. Kiekvienas dizaino sprendimas turi priežastį.',
    ],
    items: [
      { t: 'Aiškesnė komunikacija', d: 'Lankytojas iš karto supranta, ką darote ir kodėl verta rinktis jus. Jokio perteklinio teksto — tik tai, kas svarbu.' },
      { t: 'Geresnis pirmas įspūdis', d: 'Modernus dizainas sukuria pasitikėjimą dar prieš žmogui susisiekiant.' },
      { t: 'Daugiau užklausų', d: 'Aiškūs veiksmo raginimai, gerai sukonstruoti kontaktai ir greitas veikimas tiesiogiai lemia, kiek žmonių susisiekia.' },
      { t: 'Greitesnis veikimas', d: 'Greitas puslapis mažina atmetimų skaičių, gerina Google reitingą ir lankytojo patirtį. Lėta svetainė — prarasti klientai.' },
    ],
  },

  faq: [
    { q: 'Kiek laiko trunka svetainės kūrimas?', a: 'Priklauso nuo projekto dydžio, tačiau dažniausiai projektai trunka nuo kelių savaičių.' },
    { q: 'Ar svetainė bus pritaikyta telefonams?', a: 'Taip, visos svetainės kuriamos mobile-first principu.' },
    { q: 'Ar galėsiu pats redaguoti turinį?', a: 'Taip, priklausomai nuo projekto galime integruoti paprastą administravimo sistemą.' },
    { q: 'Ar padedate su hostingu ir paleidimu?', a: 'Taip, galime pilnai padėti su paleidimu ir technine dalimi.' },
    { q: 'Kiek kainuoja svetainė?', a: 'Kaina priklauso nuo projekto apimties — aptarkime jūsų poreikius ir pateiksime pasiūlymą.' },
  ],

  final: {
    title: 'Norite svetainės, kuri atrodo rimtai ir padeda augti?',
    lead: 'Parašykite — aptarsime projektą ir pasiūlysime geriausią sprendimą jūsų verslui.',
  },
};
