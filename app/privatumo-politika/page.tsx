import type { Metadata } from 'next';

import '@/components/koma/koma.css';
import SiteHeader from '@/components/koma/SiteHeader';
import SiteFooter from '@/components/koma/SiteFooter';
import { CONTACT_EMAIL } from '@/components/koma/data';

export const metadata: Metadata = {
  title: 'Privatumo politika',
  alternates: { canonical: '/privatumo-politika' },
  description: 'KOMA Studio privatumo politika. Sužinokite, kaip renkame, naudojame ir saugome jūsų asmens duomenis.',
};

const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

export default function PrivatumoPage() {
  return (
    <div className="k-page">
      <SiteHeader />
      <main className="k-doc">
        <div className="k-shell">
          <article className="k-doc__inner">
            <span className="k-pill">Teisinė informacija</span>
            <h1 className="k-h1">Privatumo politika</h1>
            <p className="k-doc__meta">Paskutinį kartą atnaujinta: 2026 m. gegužės mėn.</p>

            <div className="k-doc__body">
              <h2>1. Bendrosios nuostatos</h2>
              <p>Ši privatumo politika taikoma svetainei <strong>koma-studio.lt</strong>, kurią valdo <strong>KOMA Studio</strong> (toliau — „mes“, „mūsų“).</p>
              <p>Naudodamiesi mūsų svetaine jūs sutinkate, kad jūsų duomenys gali būti tvarkomi šioje politikoje aprašytu būdu. Mes gerbiame jūsų privatumą ir įsipareigojame apsaugoti jūsų asmens duomenis pagal 2016 m. balandžio 27 d. Europos Parlamento ir Tarybos reglamento (ES) 2016/679 (BDAR / GDPR) reikalavimus.</p>

              <h2>2. Kokie duomenys renkami</h2>
              <p><strong>Duomenys, kuriuos pateikiate patys.</strong> Kai užpildote užklausos formą, mes renkame:</p>
              <ul>
                <li>Vardą</li>
                <li>Telefono numerį</li>
                <li>El. pašto adresą</li>
                <li>Paslaugos tipą (jūsų pasirinktą)</li>
                <li>Laisvą komentarą (jei pateikiamas)</li>
              </ul>
              <p>Šie duomenys naudojami išskirtinai siekiant susisiekti su jumis dėl jūsų užklausos.</p>
              <p><strong>Automatiškai renkami duomenys.</strong> Naudodamiesi svetaine, automatiškai renkami techniniai duomenys: IP adresas, naršyklės tipas, operacinė sistema, apsilankytų puslapių seka, laikas svetainėje. Šie duomenys renkami naudojant žemiau aprašytus trečiųjų šalių įrankius.</p>

              <h2>3. Google Analytics</h2>
              <p>Ši svetainė naudoja <strong>Google Analytics</strong> — analitikos paslaugą, kurią teikia Google LLC. Ji leidžia mums suprasti, kaip lankytojai naudojasi svetaine: kuriuos puslapius lanko, kiek laiko praleidžia, iš kur ateina.</p>
              <p><strong>Ką renka Google Analytics:</strong> anonimizuotus duomenis apie lankytojų elgseną, šaltinį, įrenginį, geografinę vietą (miesto lygiu). Duomenys siunčiami į Google serverius JAV.</p>
              <p>Google Analytics naudoja slapukus (_ga, _gid, _gat) lankytojams atpažinti. Slapukai galioja nuo 24 valandų iki 2 metų.</p>
              <p>Galite atsisakyti Google Analytics sekimo įdiegę naršyklės priedą: <a href="https://tools.google.com/dlpage/gaoptout" {...ext}>tools.google.com/dlpage/gaoptout</a></p>
              <p>Daugiau informacijos: <a href="https://policies.google.com/privacy" {...ext}>Google privatumo politika</a></p>

              <h2>4. Meta Pixel (Facebook Pixel)</h2>
              <p>Ši svetainė naudoja <strong>Meta Pixel</strong> — įrankį, kurį teikia Meta Platforms Ireland Ltd. Jis leidžia mums matuoti reklamos efektyvumą, kurti tikslines auditorijas ir rodyti aktualias reklamas Facebook bei Instagram platformose.</p>
              <p><strong>Ką renka Meta Pixel:</strong> duomenis apie lankytojo veiksmus svetainėje (puslapių peržiūros, formos pildymas), IP adresą, naršyklės informaciją. Duomenys siunčiami į Meta serverius ir gali būti naudojami reklamos tikslais.</p>
              <p>Meta Pixel naudoja slapukus ir kitas sekimo technologijas. Duomenys gali būti siejami su jūsų Facebook paskyra, jei esate prisijungę.</p>
              <p>Galite valdyti reklamos nuostatas: <a href="https://www.facebook.com/ads/preferences" {...ext}>facebook.com/ads/preferences</a></p>
              <p>Daugiau informacijos: <a href="https://www.facebook.com/privacy/policy/" {...ext}>Meta privatumo politika</a></p>

              <h2>5. Slapukai (Cookies)</h2>
              <p>Svetainė naudoja šiuos slapukų tipus:</p>
              <ul>
                <li><strong>Analitiniai slapukai</strong> — Google Analytics (_ga, _gid, _gat): renka anoniminius duomenis apie lankymąsi.</li>
                <li><strong>Reklaminiai slapukai</strong> — Meta Pixel (_fbp, _fbc): seka veiksmus reklamos tikslais.</li>
              </ul>
              <p>Galite bet kada ištrinti slapukus naršyklės nustatymuose arba naudoti inkognito režimą. Atkreipiame dėmesį, kad išjungus slapukus kai kurios svetainės funkcijos gali neveikti tinkamai.</p>

              <h2>6. Duomenų saugojimas ir apsauga</h2>
              <p>Užklausų formos duomenys (vardas, telefonas, el. paštas) saugomi saugiai ir nėra perduodami trečiosioms šalims be jūsų sutikimo, išskyrus atvejus, kai to reikalauja teisės aktai.</p>
              <p>Duomenys saugomi tol, kol reikalingi užklausos tikslui įvykdyti, tačiau ne ilgiau kaip 2 metus, nebent taikytini teisės aktai reikalauja ilgesnio saugojimo.</p>

              <h2>7. Jūsų teisės (BDAR / GDPR)</h2>
              <p>Pagal ES duomenų apsaugos teisę jūs turite šias teises:</p>
              <ul>
                <li><strong>Teisė susipažinti</strong> — galite prašyti informacijos, kokius jūsų duomenis tvarkome.</li>
                <li><strong>Teisė ištaisyti</strong> — galite prašyti ištaisyti netikslius duomenis.</li>
                <li><strong>Teisė ištrinti</strong> — galite prašyti ištrinti jūsų duomenis („teisė būti pamirštam“).</li>
                <li><strong>Teisė apriboti tvarkymą</strong> — tam tikrais atvejais galite prašyti sustabdyti duomenų tvarkymą.</li>
                <li><strong>Teisė nesutikti</strong> — galite nesutikti su duomenų tvarkymu rinkodaros tikslais.</li>
              </ul>
              <p>Norėdami pasinaudoti šiomis teisėmis, susisiekite su mumis el. paštu, nurodytu žemiau.</p>

              <h2>8. Kontaktai</h2>
              <p>Jei turite klausimų dėl šios privatumo politikos arba norite pasinaudoti savo teisėmis, susisiekite:</p>
              <p><strong>KOMA Studio</strong><br />El. paštas: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
              <p>Taip pat turite teisę pateikti skundą Valstybinei duomenų apsaugos inspekcijai (VDAI): <a href="https://vdai.lrv.lt" {...ext}>vdai.lrv.lt</a></p>

              <h2>9. Politikos pakeitimai</h2>
              <p>Pasiliekame teisę bet kada atnaujinti šią privatumo politiką. Apie esminius pakeitimus informuosime paskelbdami naują versiją šiame puslapyje su atnaujinimo data.</p>
            </div>
          </article>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
