/* Textele în limba română. Celelalte limbi au aceleași chei. */
(function (global) {
  'use strict';
  const de = (n, word) => `${n} ${n % 100 === 0 || n % 100 >= 20 ? 'de ' : ''}${word}`; // 7 puncte, 20 de puncte
  const degrees = n => n === 1 ? '1 grad' : de(n, 'grade');

  const err = {
    range: 'Valorile diferite de zero trebuie să fie, în modul, între 10⁻⁵⁰ și 10⁵⁰. Folosește o unitate mai potrivită.',
    offset: name => `Valorile ${name} diferă între ele abia la a zecea cifră, iar calculele ar pierde precizia. Scade din toate aceeași valoare de referință.`,
    header: (i, t) => `Rândul ${i} („${t}”) a fost considerat cap de tabel.`,
    twoColumns: i => `Rândul ${i}: sunt necesare exact două coloane, ambele completate.`,
    notNumbers: (i, t) => `Rândul ${i}: „${t}” nu conține două numere.`,
    lonePair: (i, t) => `Rândul ${i}: „${t}” poate fi un singur număr cu virgulă zecimală sau o pereche. Desparte cele două valori ca în celelalte rânduri.`,
    commaPairs: (t, r) => `Virgula fără spațiu a fost citită ca separator între coloane: „${t}” înseamnă ${r[0]} și ${r[1]}. Dacă este virgulă zecimală, lipsește a doua coloană.`,
    thousands: 'Virgula a fost citită ca separator zecimal (1,250 înseamnă 1.25). Dacă separă miile, șterge-o.',
    more: n => `Alte observații de același fel: ${n}.`,
    fewPoints: n => `Sunt necesare cel puțin ${n === 4 ? 'patru' : 'trei'} puncte, altfel împrăștierea lor nu poate fi estimată.`,
    fewInterp: n => n === 2 ? 'Pentru interpolarea liniară sunt necesare cel puțin două puncte.' : 'Pentru interpolarea spline sunt necesare cel puțin trei puncte. Cu două, alege metoda liniară.',
    manyPoints: 'Tabelul poate avea cel mult 200 de puncte.',
    repeatedX: 'Pentru interpolare, fiecare valoare x trebuie să apară o singură dată.',
    sameX: 'Valorile x sunt toate egale: panta nu este definită.',
    threeX: 'Pentru o parabolă sunt necesare cel puțin trei valori x diferite.',
    sameY: 'Valorile y sunt toate egale: nu există o dependență de studiat.',
    fewValues: 'Pentru o histogramă sunt necesare cel puțin cinci valori.',
    sameValues: 'Valorile sunt toate egale. Abaterea standard este zero, deci nu se poate construi o distribuție.',
    mixedCommas: 'Virgula pare folosită și ca separator zecimal, și ca separator între valori. Desparte valorile prin spații sau prin punct și virgulă.',
    notNumber: t => `„${t}” nu este un număr.`,
    skipped: t => `Textul „${t}” de la început a fost ignorat.`,
    csv: 'Virgula a fost citită peste tot ca separator între valori, nu ca virgulă zecimală.',
    twoInList: 'Fiecare rând are două valori. Dacă datele sunt un tabel cu valori și frecvențe, șterge-le, schimbă „Forma datelor” și lipește-le din nou.',
    longList: n => `Lista poate avea cel mult ${n} de valori. Pentru mai multe, folosește un tabel cu valori și frecvențe.`,
    badFrequency: 'Frecvențele din coloana a doua trebuie să fie numere întregi, cel puțin zero.',
    manyRows: 'Tabelul de frecvențe poate avea cel mult 300 de rânduri.',
    manyMeasurements: 'Numărul total de măsurători poate fi cel mult 100 000.',
    cluster: 'Valorile x sunt prea grupate: practic există numai două valori diferite, iar o parabolă cere cel puțin trei. Adaugă puncte la distanțe mai mari.',
    badStep: 'Nu toate valorile se potrivesc cu acest pas. Lasă rubrica goală ca pasul să fie estimat din date.',
    badWidth: (r, h, guessed) => `Pasul citirilor este ${r}${guessed ? ' (estimat din date)' : ''}, deci lățimea intervalului trebuie să fie un multiplu al lui, de exemplu ${h}. Altfel, unele intervale ar cuprinde mai multe valori posibile decât altele.`,
    manyBins: 'Lățimea intervalului este prea mică: ar rezulta peste 300 de intervale.',
    tinyU: 'Incertitudinea este mai mică decât precizia calculelor. Verifică valoarea sau scrie 0.',
    farA: 'Valorile x sunt atât de departe de zero, încât A nu poate fi calculat. Scade din x o valoare de referință, de exemplu prima.',
    numeric: 'Rezultatul depășește precizia calculelor. Folosește unități mai potrivite.',
    empty: 'Lipește sau scrie datele tale în tabel.',
    uncertainty: name => `Incertitudinea lui ${name} trebuie să fie un număr pozitiv sau zero.`,
    width: h => `Lățimea intervalului trebuie să fie un număr pozitiv, de exemplu ${h}.`,
    step: 'Pasul citirilor trebuie să fie un număr pozitiv. Lasă rubrica goală ca să fie estimat din date.',
    poissonCounts: 'Distribuția Poisson descrie numărări: toate valorile trebuie să fie întregi și nenegative. Alege Gauss pentru mărimi continue.',
    poissonWide: 'Valorile sunt prea împrăștiate pentru reprezentarea distribuției Poisson. Alege Gauss.',
    logY: 'Logaritmul cere valori y strict pozitive.',
    powX: 'O lege de putere cere valori x strict pozitive.',
    x0missing: (a, b) => `Scrie valoarea x la care cauți y, între ${a} și ${b}.`,
    x0outside: (a, b) => `Valoarea x căutată trebuie să fie între ${a} și ${b}. În afara intervalului măsurat ar fi extrapolare.`
  };

  const formulas = {
    linie: { panta: 'panta însăși', minus: '−panta (rezistența internă)', pendul: '4π² / panta (pendul)' },
    parabola: { a: 'coeficientul a', dublu: '2a (accelerația)' },
    exp: { minus: '−panta (coeficient de atenuare, rată de scădere)', plus: 'panta (rată de creștere)', tau: '−1 / panta (constantă de timp)', half: '−ln 2 / panta (înjumătățire)' },
    pow: { panta: 'panta (exponentul)' }
  };
  const symbols = { acc: 'accelerația', a: 'coeficientul a' };
  const labels = { slope: 'panta', intercept: 'ordonata', mean: 'media', deviation: 'abaterea standard', ratio: 's^2/media', residuals: 'Reziduuri', frequency: 'Frecvența', result: 'rezultat' };

  /* Textele din program. Numele și comentariile din șabloane sunt deja românești. */
  const code = {
    names: {}, comments: {}, png: 'grafic.png', png2: 'reziduuri.png',
    text: { positive: 'Logaritmul cere valori strict pozitive.', zeroSlope: 'Panta este zero: marimea nu se poate calcula.', outside: 'Atentie: x0 este in afara intervalului masurat.',
      data: 'Date experimentale', mean: 'media', spline: 'Interpolare spline', linear: 'Interpolare liniară', interpolated: 'Valoarea interpolată' },
    heads: { start: 'Pregatire', data: 'Datele masurate', fit: 'Dreapta de regresie', unc: 'Incertitudini', result: 'Marimea fizica', print: 'Afisarea rezultatelor', plot: 'Graficul',
      style: 'Etichete, aspect si salvare', resid: 'Graficul reziduurilor', save: 'Afisarea graficelor', test: 'Testul chi patrat', func: 'Functia pentru testul chi patrat',
      'parabola.fit': 'Parabola de regresie', 'log.fit': 'Regresia dupa logaritmare', 'interp.fit': 'Ordonarea punctelor', 'interp.result': 'Valoarea interpolata',
      'hist.fit': 'Intervale si frecvente', 'hist.unc': 'Media si imprastierea', 'hist.result': 'Distributia teoretica' },
    files: { linie: 'regresie_liniara', parabola: 'ajustare_patratica', log: 'ajustare_logaritmica', interp: 'interpolare', hist: 'histograma' },
    simulated: 'Date simulate, nu masuratori reale'
  };

  const examples = {
    pendulum: { name: 'Pendulul simplu', context: 'Tabelul conține pătratul perioadei, T², după cronometrarea și medierea a zece oscilații. Din panta lui T² în funcție de lungime rezultă g.' },
    ohm: { name: 'Legea lui Ohm', context: 'Determină rezistența unui conductor din măsurători ale intensității și tensiunii.' },
    source: { name: 'Sursă reală de tensiune', context: 'Măsoară tensiunea la borne în funcție de curent. Din caracteristica descrescătoare estimează tensiunea electromotoare și rezistența internă.' },
    hooke: { name: 'Legea lui Hooke', context: 'Alungirea unui resort este măsurată pentru mai multe forțe. Panta forței în funcție de alungire este constanta elastică.' },
    cart: { name: 'Mișcare uniform accelerată', context: 'Poziția unui cărucior pe un plan înclinat, la diferite momente.' },
    gamma: { name: 'Atenuarea radiației gama', context: 'Rata de numărare, după scăderea fondului, pentru diferite grosimi ale absorbantului. Simularea presupune aceeași incertitudine pentru toate ratele; la măsurători reale, ea se calculează din numărul brut de impulsuri.' },
    cooling: { name: 'Răcirea unui corp', context: 'Mărimea măsurată este excesul temperaturii față de mediul ambiant, ΔT, care scade exponențial.' },
    power: { name: 'Legea distanței', context: 'Iradianța unei surse mici, măsurată la diferite distanțe. Graficul dublu logaritmic permite determinarea exponentului.' },
    thermistor: { name: 'Etalonarea unui termistor', title: 'Curba de etalonare a termistorului', context: 'Rezistența unui termistor la câteva temperaturi, calculată fără erori întâmplătoare. Valoarea exactă la 25 °C este 10 kΩ.' },
    rutherford: { name: 'Particule alfa, Rutherford și Geiger', title: 'Numărarea particulelor alfa (1910)', xs: 'Particule într-un interval', ys: 'Numărul de intervale',
      origin: 'Date reale: Rutherford si Geiger, Phil. Mag. 20, 698 (1910)',
      context: 'Scintilațiile produse de particulele alfa ale unei surse de poloniu, numărate în 2608 intervale de câte 7,5 s. Autorii indică scintilațiile scăpate din vedere drept principala sursă de eroare.',
      source: 'E. Rutherford, H. Geiger, H. Bateman, Philosophical Magazine 20 (1910), p. 698–707, tabelul de la p. 701' },
    michelson: { name: 'Viteza luminii, Michelson', title: 'Viteza luminii, Michelson (1879)', xs: 'c − 299 000', ys: 'Frecvența',
      origin: 'Date reale: A. A. Michelson, viteza luminii in aer (1879)',
      context: 'O sută de determinări ale vitezei luminii în aer, din 1879, din care s-au scăzut 299 000 km/s. Pe această scară, valoarea de referință folosită de Stigler este 734,5 km/s. Media o depășește cu 118 km/s, deși incertitudinea ei statistică este de numai 8 km/s: histograma nu arată erorile sistematice. Cele cinci serii de câte 20 de valori (rândurile tabelului) au mediile 909, 856, 845, 820,5 și 831,5 km/s, deci nici ele nu sunt perfect comparabile.',
      source: 'A. A. Michelson, Astronomical Papers 1 (1882), p. 109–145, după S. M. Stigler, The Annals of Statistics 5 (1977), p. 1055–1098, tabelul 6' }
  };

  const purpose = {
    linie: 'Pentru două mărimi legate liniar. Panta dreptei dă de obicei mărimea fizică.',
    parabola: 'Pentru o dependență de gradul al doilea, y = ax² + bx + c.',
    log: 'Pentru legi care devin drepte după logaritmare: atenuare, dezintegrare, răcire, legi de putere.',
    interp: 'Pentru a citi o valoare între punctele unei curbe de etalonare. Nu determină o lege și nu dă o pantă.',
    hist: 'Pentru aceeași mărime măsurată de multe ori: numărări de impulsuri sau măsurători repetate.'
  };

  /* Fiecare explicație: [ce face, ce poți modifica]. Cheile mai specifice au prioritate: „rețetă.bloc.variantă”, „bloc.variantă”, „rețetă.bloc”, „bloc”.
     Variante: .w regresie ponderată, .rel formulă cu împărțire la pantă, .lin axe liniare, .g Gauss, .p Poisson. */
  const POISSON_UNC = { t: 'Media și împrăștierea', all: ['Abaterea standard s descrie împrăștierea unei singure măsurători. Media are aici două incertitudini: <code>u_media</code> = s/√N vine din împrăștierea observată, iar <code>u_lambda</code> = √(media/N) este valabilă numai dacă datele sunt Poisson. La o distribuție Poisson, varianța s² este egală cu media, deci raportul dintre ele trebuie să fie apropiat de 1.', 'Incertitudinea raportului, √(2/(N−1)), este aproximativă și presupune numărări independente. Dacă raportul diferă de 1 cu mult mai mult, folosește <code>u_media</code>, nu <code>u_lambda</code>. Cauze posibile sunt o sursă instabilă sau timpul mort al detectorului.'] };
  const P_VALUE = 'Valoarea p răspunde la întrebarea: dacă distribuția presupusă este cea corectă, cât de des apare o abatere cel puțin la fel de mare? Aici p este aproximativ, fiindcă media și s se calculează din aceleași date: o distribuție Gauss corectă dă p sub 0,05 în circa 6–8 % din cazuri, nu în 5 %. Nu trage concluzii ferme lângă prag. O valoare mare nu dovedește distribuția, arată doar că datele nu o contrazic.';
  const PARABOLA_TIP = 'Nu mări gradul doar ca să apropii curba de puncte: ajustezi astfel erorile de măsurare, nu legea fizică.';
  const LIST_U = { python: 'Dacă fiecare punct are altă incertitudine, scrie un șir cu tot atâtea valori câte puncte sunt: <code>uy = np.array([0.04, 0.05, …])</code>.', matlab: 'Dacă fiecare punct are altă incertitudine, scrie un șir pe un singur rând, cu tot atâtea valori câte puncte sunt: <code>uy = [0.04, 0.05, …];</code>.' };
  const both = f => ({ python: f('python'), matlab: f('matlab') });
  const explain = {
    start: { t: 'Pregătirea',
      python: ['Încarcă bibliotecile: NumPy pentru calcule, Matplotlib pentru grafice și, la unele rețete, funcții din SciPy. Numele scurte <code>np</code> și <code>plt</code> sunt convenții folosite aproape peste tot.', 'Dacă apare <code>ModuleNotFoundError</code>, instalează bibliotecile cu comanda de sub program, scrisă în terminal, nu în Python. Apoi rulează din nou.'],
      matlab: ['Șterge toate variabilele din spațiul de lucru, închide figurile și curăță fereastra de comenzi, ca rezultatele să nu depindă de ce ai rulat înainte.', 'Dacă ai variabile sau grafice de care mai ai nevoie, salvează-le înainte de Run sau șterge acest rând.'] },
    data: { t: 'Datele măsurate', all: ['Valorile x și y stau în două șiruri de aceeași lungime. Fiecărei valori x îi corespunde valoarea y de pe aceeași poziție.', 'Înlocuiește numerele cu ale tale. În program se folosește punctul ca separator zecimal: <code>0.21</code>, nu <code>0,21</code>. Dacă schimbi unitatea, schimbă și valorile: eticheta nu le convertește.'] },
    'interp.data': { t: 'Datele măsurate', all: ['Punctele de etalonare stau în două șiruri de aceeași lungime, iar <code>x0</code> este valoarea x la care cauți y.', 'Pentru citirea inversă, de exemplu temperatura T care corespunde unei rezistențe R, pune R în coloana x și T în coloana y.'] },
    'hist.data': { t: 'Datele măsurate', all: ['Valorile măsurate stau într-un singur șir, în orice ordine. Dacă ai introdus un tabel de frecvențe, șirul se obține repetând fiecare valoare de câte ori a apărut. Variabila <code>h</code> este lățimea unui interval (a unei coloane), iar <code>pas</code> este cea mai mică diferență posibilă dintre două valori citite.', 'Pasul este estimat din cifrele folosite. Dacă instrumentul are altă rezoluție, scrie-o la „Pasul citirilor”. Încearcă mai multe lățimi, dar numai multipli ai pasului: la citiri din 0,01 în 0,01, de exemplu 0,02, 0,03 sau 0,05. Altfel, unele intervale ar cuprinde mai multe valori posibile decât altele și ar apărea vârfuri false.'] },
    fit: { t: 'Dreapta de regresie', all: ['<code>polyfit</code> găsește dreapta pentru care suma pătratelor abaterilor pe verticală este minimă. Cifra 1 este gradul polinomului. Dreapta trece <em>printre</em> puncte, nu prin fiecare punct: aceasta este regresie, nu interpolare.', 'Dacă punctele se abat sistematic de la dreaptă, verifică întâi instrumentul și condițiile de măsurare. Dacă sunt în ordine, legea poate să nu fie liniară: încearcă rețeta cu parabolă sau pe cea cu axe logaritmice.'] },
    'fit.w': { t: 'Regresia ponderată', ...both(l => ['Fiecare punct are ponderea 1/u², deci punctele mai precise contează mai mult. Dacă ai introdus și incertitudinea lui x, ea este trecută pe y prin înmulțire cu o primă estimare a pantei. Procedeul este aproximativ și presupune erori independente. Când toate punctele au aceleași incertitudini, ponderile sunt egale: panta rămâne aceeași și se schimbă numai incertitudinea ei.', LIST_U[l] + ' Dacă incertitudinea lui x este mare față de distanțele dintre puncte, este nevoie de o metodă specială, de exemplu regresia Deming.']) },
    'parabola.fit': { t: 'Parabola de regresie',
      python: ['Gradul 2 cere o parabolă. Coeficienții vin în ordinea a, b, c, de la puterea cea mai mare. Cu <code>cov=True</code> primești și matricea de covarianță, din care se obțin incertitudinile.', PARABOLA_TIP],
      matlab: ['Gradul 2 cere o parabolă. Coeficienții vin în ordinea a, b, c, de la puterea cea mai mare. Structura <code>S</code> conține datele necesare pentru matricea de covarianță, din care se obțin incertitudinile.', PARABOLA_TIP] },
    'parabola.fit.w': { t: 'Parabola ponderată', ...both(l => ['Abaterea fiecărui punct este împărțită la incertitudinea lui, deci punctele mai precise contează mai mult. Dacă ai introdus și incertitudinea lui x, ea este trecută pe y prin panta parabolei, 2ax + b, diferită de la punct la punct.', LIST_U[l]]) },
    'log.fit': { t: 'Regresia după logaritmare',
      exp: ['Din y = A·exp(b·x) rezultă ln y = ln A + b·x, adică o dreaptă. Regresia se face pe ln y, panta este b, iar A = exp(ordonata).', 'În ambele limbaje <code>log</code> este logaritmul <em>natural</em>. Nu îl înlocui cu <code>log10</code> doar aici: ar trebui schimbate și panta (înmulțită cu ln 10), și A (10 la puterea ordonatei), și curba din grafic.'],
      pow: ['Din y = A·xⁿ rezultă ln y = ln A + n·ln x, adică o dreaptă în coordonate dublu logaritmice. Panta este chiar exponentul n.', 'În ambele limbaje <code>log</code> este logaritmul <em>natural</em>. Cu <code>log10</code> în ambele rânduri exponentul rămâne același, dar ar trebui schimbate A (10 la puterea ordonatei) și curba din grafic.'] },
    'log.fit.w': { t: 'Regresia ponderată după logaritmare',
      exp: ['Regresia se face pe ln y, iar incertitudinea unui punct devine u(ln y) ≈ uy/y, aproximație bună cât timp uy este mult mai mic decât y. Punctele cu y mic primesc deci o pondere mică. Incertitudinea lui x se adaugă prin pantă.', 'Verifică valoarea <code>uy</code>. Dacă y este un număr <em>brut</em> de impulsuri, incertitudinea lui este √y. Dacă y este o rată din care s-a scăzut fondul, u² = N/t² + N_fond/t_fond², unde N și N_fond sunt numerele brute de impulsuri. Când incertitudinea diferă de la punct la punct, scrie un șir cu tot atâtea valori câte puncte sunt.'],
      pow: ['Regresia leagă ln y de ln x, iar incertitudinile devin relative: uy/y și ux/x. A doua se trece pe y prin înmulțire cu panta. Aproximația este bună cât timp incertitudinile sunt mult mai mici decât valorile.', 'Dacă incertitudinile tale sunt procentuale, scrie fracția corespunzătoare în locul raportului dintre <code>uy</code> și <code>y</code>: pentru 2 %, <code>0.02</code>.'] },
    'interp.fit': { t: 'Ordonarea punctelor', all: ['Interpolarea cere valori x crescătoare. Punctele sunt ordonate după x, iar y este rearanjat la fel, ca perechile să nu se amestece.', 'Nu ordona separat x și y: ai strica perechile fără să apară vreo eroare.'] },
    'hist.fit': { t: 'Intervale și frecvențe', ...both(l => ['Domeniul valorilor este împărțit în intervale de lățime h, apoi se numără câte măsurători cad în fiecare. Limitele sunt puse la jumătatea distanței dintre două valori posibile (de exemplu 6,5 la numere întregi sau 1,255 la citiri din 0,01 în 0,01), ca nicio valoare să nu cadă pe o margine.',
      `Ca verificare, adaugă la sfârșitul blocului <code>${l === 'python' ? 'print(np.sum(frecvente), len(x))' : 'disp([sum(frecvente) numel(x)])'}</code>. Cele două numere trebuie să fie egale.`]) },
    unc: { t: 'Incertitudinile', all: ['Reziduurile arată cât de departe este fiecare punct de dreaptă. Din împrăștierea lor se estimează incertitudinea standard a pantei și a ordonatei la origine. Se împarte la n − 2 deoarece doi parametri au fost deja determinați din date.', 'Incertitudinile introduse de tine apar pe grafic, dar intră în calcul numai dacă bifezi regresia ponderată. Cu numai trei sau patru puncte, împrăștierea este estimată grosier. Un R² apropiat de 1 nu dovedește singur că modelul este corect: privește și reziduurile.'] },
    'unc.w': { t: 'Incertitudinile', all: ['Incertitudinile rezultatelor vin acum din incertitudinile introduse, nu din împrăștierea punctelor. Mărimea <code>chi2</code> compară cele două: χ² = Σ(r/u)², unde r este reziduul unui punct, iar u incertitudinea lui.', 'Dacă incertitudinile sunt corecte și erorile independente, <code>chi2</code> este apropiat de <code>nu</code>, numărul gradelor de libertate, cu o împrăștiere de aproximativ √(2·nu). O valoare mult mai mare arată incertitudini subestimate sau un model nepotrivit. Una mult mai mică poate însemna incertitudini supraestimate, erori corelate sau valori prelucrate. La unul sau două grade de libertate, comparația spune puțin.'] },
    'parabola.unc': { t: 'Incertitudinile', all: ['Pe diagonala matricei de covarianță stau pătratele incertitudinilor standard ale coeficienților. Ele se estimează din împrăștierea punctelor față de parabolă.', 'Incertitudinile introduse de tine intră în calcul numai dacă bifezi regresia ponderată. Dacă incertitudinea lui a este comparabilă cu a, datele nu justifică o parabolă.'] },
    'log.unc': { t: 'Incertitudinile', all: ['Calculul este cel de la dreaptă, aplicat valorilor logaritmate. R² se referă tot la valorile logaritmate.', 'Toate punctele au aici aceeași pondere în ln y. Dacă valorile mici sunt mult mai puțin precise, cum se întâmplă la numărări puține, ele influențează prea mult rezultatul. Bifează atunci regresia ponderată.'] },
    'hist.unc': { t: 'Media și împrăștierea', all: ['Abaterea standard s descrie împrăștierea unei singure măsurători. Dacă măsurătorile sunt independente și făcute în aceleași condiții, incertitudinea mediei este de √N ori mai mică, deoarece erorile întâmplătoare se compensează parțial.', 'Mai multe măsurători micșorează incertitudinea mediei, dar nu și pe s. Nici erorile sistematice, de exemplu un cronometru decalat, nu scad astfel.'] },
    'hist.unc.p': POISSON_UNC, 'hist.unc.g.p': POISSON_UNC,
    result: { t: 'Mărimea fizică', all: ['Mărimea căutată se calculează din coeficienții ajustării, iar incertitudinea ei din incertitudinea coeficientului folosit.', 'Pentru alt experiment, schimbă formula și odată cu ea incertitudinea. Dacă rezultatul este k·panta, incertitudinea este |k|·u_panta. Dacă folosești mai mulți coeficienți, contează și covarianța dintre ei.'] },
    'result.rel': { t: 'Mărimea fizică', all: ['Mărimea se obține împărțind la pantă, deci incertitudinea ei <em>relativă</em> este egală cu cea a pantei. O pantă zero nu se poate inversa: programul verifică acest lucru înainte de calcul.', 'Formula incertitudinii este o aproximație bună numai când incertitudinea pantei este mult mai mică decât panta. Dacă schimbi numai constanta din formulă, incertitudinea se actualizează singură.'] },
    'interp.result': { t: 'Valoarea interpolată',
      spline: ['Curba spline unește punctele prin polinoame de gradul trei, racordate neted; cu trei puncte se reduce la o parabolă. Este potrivită când mărimea variază lin și punctele sunt precise.', 'Programul nu calculează incertitudinea lui y0. Ea depinde de incertitudinile punctelor, de poziția lui x0 și de cât de bine descrie curba variația reală. Diferența față de interpolarea liniară arată cât contează metoda, dar nu este o incertitudine. Nu folosi curba în afara intervalului măsurat.'],
      linear: ['Între două puncte vecine se presupune o variație liniară. Este metoda folosită la citirea tabelelor.', 'Programul nu calculează incertitudinea lui y0. La mijlocul dintre două puncte cu erori independente și egale u, ea este u/√2; se adaugă abaterea curbei reale de la dreaptă. În afara intervalului măsurat, <code>np.interp</code> întoarce valoarea de la capăt, iar <code>interp1</code> întoarce <code>NaN</code>.'] },
    'hist.result.g': { t: 'Distribuția Gauss', all: ['Curba folosește media și abaterea standard calculate din date, deci nu mai este nevoie de o ajustare separată. Densitatea de probabilitate este înmulțită cu N·h, ca să poată fi comparată cu frecvențele.', 'Comparația directă cu înălțimea coloanelor este bună numai dacă h este mai mic decât s. Dacă histograma este vizibil asimetrică sau are două vârfuri, media și s nu mai sunt suficiente ca să o descrie.'] },
    'hist.result.p': { t: 'Distribuția Poisson', all: ['Distribuția are un singur parametru, media lambda, calculată din date. Funcția <code>gammaincc</code> (în MATLAB, <code>gammainc</code>) dă probabilitatea de a număra cel mult k evenimente. Diferența dintre două limite, înmulțită cu N, este frecvența așteptată în acel interval.', 'Poisson descrie numărări brute, făcute în intervale de timp egale: valori întregi, fără fond scăzut și fără împărțire la timp. Când media depășește aproximativ 20, ea este bine aproximată de o distribuție Gauss cu s = √media.'] },
    'hist.result.g.p': { t: 'Distribuțiile Gauss și Poisson', all: ['Gauss folosește media și abaterea standard din date, iar Poisson numai media. Curba Gauss este densitatea înmulțită cu N·h, iar punctele Poisson sunt frecvențele așteptate în fiecare interval.', 'Compară lățimile: la Poisson împrăștierea este obligatoriu √media, pe când la Gauss este cea măsurată. Când media depășește aproximativ 20 și datele sunt Poisson, cele două aproape coincid.'] },
    test: { t: 'Testul χ²',
      python: ['Compară frecvențele măsurate O cu cele așteptate E: χ² = Σ(O − E)²/E. Intervalele vecine cu mai puțin de 5 evenimente așteptate sunt grupate, altfel testul nu este de încredere. Numărul gradelor de libertate este numărul grupurilor minus 1, minus numărul parametrilor calculați din date: unul la Poisson, doi la Gauss.', P_VALUE],
      matlab: ['Compară frecvențele măsurate O cu cele așteptate E: χ² = Σ(O − E)²/E. Calculul este făcut de funcția <code>test_chi2</code>, scrisă la sfârșitul programului. Ultimul argument este numărul parametrilor calculați din date: unul la Poisson, doi la Gauss.', P_VALUE] },
    func: { t: 'Funcția pentru testul χ²', all: ['Grupează intervalele vecine până când fiecare grup are cel puțin 5 evenimente așteptate, apoi calculează χ², numărul gradelor de libertate și valoarea p. <code>gammainc</code> face parte din MATLAB, deci nu ai nevoie de un toolbox.', 'Păstrează funcția la sfârșitul fișierului: în versiunile mai vechi decât R2024a, acesta este singurul loc permis într-un script.'] },
    print: { t: 'Afișarea rezultatelor', all: ['Codul <code>.6g</code> înseamnă șase cifre semnificative, iar <code>.2g</code> înseamnă două. Zerourile de la sfârșit nu se afișează: 9.800 apare ca 9.8.', 'În referat, rotunjește rezultatul la aceeași zecimală ca incertitudinea lui, ca în rândul de sub grafic.'] },
    'interp.print': { t: 'Afișarea rezultatului', all: ['Codul <code>.6g</code> înseamnă cel mult șase cifre semnificative, iar <code>.12g</code> păstrează toate cifrele lui x0.', 'Nu toate cifrele afișate sunt semnificative fizic. În referat păstrează atâtea zecimale câte au punctele de etalonare.'] },
    'hist.print': { t: 'Afișarea rezultatelor', all: ['Codul <code>.6g</code> înseamnă șase cifre semnificative; incertitudinile au două, p are trei, iar χ² patru. Zerourile de la sfârșit nu se afișează.', 'În referat, rotunjește media la aceeași zecimală ca incertitudinea ei, ca în rândul de sub grafic.'] },
    'log.print': { t: 'Afișarea rezultatelor',
      exp: ['Codul <code>.6g</code> înseamnă șase cifre semnificative, iar <code>.2g</code> înseamnă două. Zerourile de la sfârșit nu se afișează: 9.800 apare ca 9.8.', 'În referat, rotunjește rezultatul la aceeași zecimală ca incertitudinea lui, ca în rândul de sub grafic.'],
      pow: ['Codul <code>.6g</code> înseamnă șase cifre semnificative, iar <code>.2g</code> înseamnă două. Unitatea lui A nu este afișată, deoarece depinde de exponent: este unitatea lui y împărțită la unitatea lui x la puterea n.', 'În referat, rotunjește exponentul la aceeași zecimală ca incertitudinea lui și compară-l cu valoarea teoretică.'] },
    plot: { t: 'Graficul', all: ['Datele se reprezintă ca puncte separate, iar modelul ca linie continuă. Linia este desenată doar pe intervalul măsurat.', 'Înlocuiește <code>"o"</code> cu <code>"s"</code> pentru pătrate sau cu <code>"^"</code> pentru triunghiuri. În MATLAB se folosesc apostrofuri.'] },
    'interp.plot': { t: 'Graficul', all: ['Punctele măsurate și curba de interpolare, care trece prin fiecare dintre ele. Rombul negru este valoarea căutată.', 'Privește curba între puncte: dacă face ondulații pe care datele nu le justifică, alege interpolarea liniară sau măsoară mai multe puncte.'] },
    'log.plot': { t: 'Graficul',
      exp: ['Pe grafic apar valorile măsurate, nu logaritmii lor. Axa y logaritmică transformă exponențiala într-o dreaptă.', 'Șterge rândul care conține <code>log</code> de la sfârșitul blocului și vei vedea curba pe axe liniare.'],
      pow: ['Pe grafic apar valorile măsurate, nu logaritmii lor. Când ambele axe sunt logaritmice, o lege de putere devine o dreaptă.', 'Șterge cele două rânduri care conțin <code>log</code> de la sfârșitul blocului și vei vedea curba pe axe liniare.'] },
    'log.plot.lin': { t: 'Graficul', all: ['Pe grafic apar valorile măsurate și curba obținută din regresia logaritmică, pe axe liniare.', 'Bifează „Folosește axe logaritmice” ca să vezi dacă punctele se așază pe o dreaptă. Este cea mai simplă verificare a legii.'] },
    'hist.plot': { t: 'Graficul', all: ['Coloanele se ating, fiindcă intervalele sunt alăturate. Dacă alegi barele de incertitudine, ele au lungimea √n, o estimare potrivită când frecvența n este mică față de total.', 'Dacă o coloană cuprinde o parte mare din cele N măsurători, bara este prea lungă: incertitudinea este √(n(1 − n/N)). La o coloană goală bara lipsește, dar asta nu înseamnă că frecvența este exact zero. Numărul <code>0.5</code> stabilește transparența coloanelor.'] },
    style: { t: 'Etichete, aspect și salvare', all: ['Fiecare axă are nevoie de simbolul mărimii și de unitatea ei, dacă are una. Graficul este salvat ca <code>grafic.png</code> în folderul de lucru, la 300 dpi, suficient pentru un referat tipărit. La fiecare rulare fișierul este suprascris.', 'Limitele unei axe se fixează cu <code>ax.set_xlim(0, 1)</code> în Python sau cu <code>xlim([0 1])</code> în MATLAB. Pe o axă logaritmică, ambele limite trebuie să fie pozitive.'] },
    resid: { t: 'Graficul reziduurilor', all: ['Reziduul este diferența dintre valoarea măsurată și cea dată de model. Dacă modelul este potrivit, punctele sunt împrăștiate la întâmplare de o parte și de alta a liniei zero.', 'Caută o formă regulată: un arc sugerează că legea nu este cea presupusă, iar un singur punct foarte depărtat poate fi o greșeală de citire. Graficul este salvat ca <code>reziduuri.png</code> și este suprascris la fiecare rulare.'] },
    'log.resid': { t: 'Graficul reziduurilor', all: ['Reziduurile sunt calculate pentru ln y, fiindcă acolo s-a făcut regresia. Un reziduu de 0,02 înseamnă o abatere de aproximativ 2 % a lui y.', 'Dacă reziduurile cresc spre valorile mici ale lui y, acelea sunt mai puțin precise. Folosește regresia ponderată. Graficul este salvat ca <code>reziduuri.png</code>.'] },
    save: { t: 'Afișarea graficelor', all: ['<code>plt.show()</code> deschide ferestrele cu grafice, iar programul așteaptă până le închizi. Într-un notebook, graficele apar direct sub celulă.', 'Păstrează acest rând ultimul: ce este scris după el se execută abia după închiderea ferestrelor.'] }
  };

  const quiz = {
    linie: [
      { q: 'Găsește eroarea. Pentru pendul, programul rulează, dar g iese mult prea mare. De ce?', code: { python: 'panta, ordonata = np.polyfit(y, x, 1)', matlab: 'p = polyfit(y, x, 1);' },
        a: ['x și y sunt inversate', 'Gradul trebuie să fie 2', 'Sunt prea puține puncte'], ok: 0,
        e: 'Primul argument este variabila independentă, x. Inversate, dau panta lui l în funcție de T², iar calculatorul nu semnalează nimic.' },
      { q: 'În tabel ai scris perioada T în coloana y, nu T². Ce rând adaugi înainte de regresie?', a: { python: ['y = y**2', 'y = y^2', 'y = 2*y'], matlab: ['y = y.^2;', 'y = y^2;', 'y = 2*y;'] }, ok: 0,
        e: { python: 'În Python puterea se scrie **. Semnul ^ este o operație pe biți, care nu există pentru numere zecimale, deci apare o eroare. Schimbă și eticheta axei, iar incertitudinea devine u(T²) = 2T·u(T).', matlab: 'Punctul din .^ ridică la pătrat fiecare element. Fără punct, MATLAB încearcă o putere de matrice și dă eroare. Schimbă și eticheta axei, iar incertitudinea devine u(T²) = 2T·u(T).' } },
      { q: 'De unde iei panta pentru calculul lui g?', a: ['Din primul și ultimul punct măsurat', 'Dintr-o curbă spline prin toate punctele', 'Din dreapta de regresie'], ok: 2,
        e: 'Regresia folosește toate măsurătorile și atenuează erorile întâmplătoare. O curbă spline trece prin fiecare punct, deci le urmează și erorile.' }
    ],
    parabola: [
      { q: 'Pentru s = s₀ + v₀t + (acc/2)·t², cum obții accelerația din coeficientul a al lui t²?', a: ['acc = a', 'acc = 2a', 'acc = a/2'], ok: 1, e: 'Coeficientul lui t² este jumătate din accelerație.' },
      { q: 'Un polinom de gradul 9 trece exact prin cele 10 puncte. Este un model mai bun?', a: ['Da, reziduurile sunt nule', 'Nu, urmează și erorile de măsurare'], ok: 1, e: 'Prin orice zece puncte cu valori x diferite trece un polinom de grad cel mult nouă. Potrivirea exactă nu verifică deci nimic.' }
    ],
    log: [
      { q: 'Vrei coeficientul de atenuare μ din n = n₀·exp(−μd). Care rând este corect?', a: { python: ['Y = np.log(y)', 'Y = np.log10(y)', 'Y = np.exp(y)'], matlab: ['Y = log(y);', 'Y = log10(y);', 'Y = exp(y);'] }, ok: 0, e: 'Cu logaritmul natural, panta este chiar −μ. Cu log10 ar mai trebui înmulțită cu ln 10.' },
      { q: 'După scăderea fondului, o rată a ieșit −3 ± 10. Ce faci?', a: ['Șterg punctul și păstrez restul', 'Opresc seria la o grosime aleasă dinainte, înainte ca semnalul să se piardă în fond'], ok: 1, e: 'Logaritmul unei valori negative nu este un număr real. Aici valoarea este compatibilă cu zero, fiindcă incertitudinea ei este mai mare decât 3; un rezultat de −3 ± 0,1 ar arăta în schimb un fond greșit. Dacă ștergi numai valorile negative, le păstrezi pe cele prea mari și panta iese greșit. Alege limita seriei după un criteriu stabilit dinainte sau ajustează direct o exponențială plus fond.' },
      { q: 'Toate punctele au aceeași incertitudine uy. După logaritmare, care punct este cel mai puțin precis?', a: ['Cel cu y mare', 'Cel cu y mic', 'Toate sunt la fel'], ok: 1, e: 'u(ln y) ≈ uy/y, deci crește când y scade. De aceea regresia ponderată dă valorilor mici o pondere mai mică.' }
    ],
    interp: [
      { q: 'Punctele tale au erori de măsurare vizibile și cauți o lege fizică. Ce alegi?', a: ['Interpolare spline', 'Regresie'], ok: 1, e: 'Curba spline trece prin fiecare punct, deci și prin erori. Pentru o lege, folosește regresia.' },
      { q: 'Termistorul a fost etalonat între 0 și 60 °C. Poți citi din aceeași curbă rezistența la 90 °C?', a: ['Da, curba se prelungește', 'Nu, ar fi extrapolare'], ok: 1, e: 'În afara intervalului măsurat nimic nu mai constrânge curba, iar eroarea poate crește foarte repede.' }
    ],
    hist: [
      { q: 'Ai înregistrat 100 de impulsuri într-un minut. Care este incertitudinea statistică a numărării?', a: ['1', '10', '100'], ok: 1, e: 'Pentru numărări Poisson, incertitudinea se estimează prin √n = √100 = 10, deci 10 %. Regula se aplică numărului brut de impulsuri, nu ratei și nici rezultatului după scăderea fondului.' },
      { q: 'Repeți măsurarea de 400 de ori în loc de 100, în aceleași condiții. Cum se schimbă s și incertitudinea mediei?', a: ['Ambele scad la jumătate', 's rămâne aproximativ la fel, iar incertitudinea mediei scade la jumătate', 'Ambele rămân la fel'], ok: 1, e: 'Abaterea standard s descrie o singură măsurătoare. Incertitudinea mediei este s/√N, dacă măsurătorile sunt independente.' },
      { q: 'Testul χ² pentru Poisson dă p = 0,40. Ce poți spune?', a: ['Datele urmează sigur o distribuție Poisson', 'Datele sunt compatibile cu o distribuție Poisson', 'Probabilitatea ca distribuția să fie Poisson este 40 %'], ok: 1, e: 'Testul poate respinge o distribuție, dar nu o poate dovedi. Valoarea p se referă la abaterile întâmplătoare, nu la probabilitatea ipotezei.' },
      { q: 'Ce distribuție se potrivește de obicei unui timp cronometrat manual de 80 de ori?', a: ['Poisson', 'Gauss'], ok: 1, e: 'Timpul este o mărime continuă, afectată de multe erori mici și independente, deci distribuția Gauss este de obicei o aproximație bună. Poisson descrie numărări.' }
    ]
  };

  const ui = {
    real: 'Date reale', simulated: 'Date simulate', source: 'Sursa', forReport: 'Pentru referat', meanOf: s => `media lui ${s}`,
    renamed: 'Ai schimbat o unitate sau o incertitudine, dar valorile sunt tot cele din exemplu: schimbarea unității nu le convertește.',
    leftovers: list => `Datele sunt ale tale, dar au rămas din exemplu: ${list}. Verifică dacă se potrivesc.`,
    left: { title: 'titlul', symbols: 'simbolurile', units: 'unitățile', uncertainties: 'incertitudinile', formula: 'formula mărimii căutate' },
    shared: 'Tabelul tău trece și la celelalte rețete de ajustare și la interpolare. Este păstrat numai cât timp pagina rămâne deschisă.',
    undo: 'Anulează înlocuirea', recover: 'Recuperează tabelul anterior',
    ysHist: 'Eticheta axei y', ys: 'Mărimea y',
    table: 'Tabelul: x și y, câte o pereche pe rând (poți lipi din Excel)', tableFreq: 'Tabelul: valoarea și de câte ori a apărut, câte o pereche pe rând', tableList: 'Lista valorilor măsurate, separate prin spații sau pe rânduri',
    readRows: (r, n) => `${de(r, 'rânduri')}, în total ${de(n, 'măsurători')}`, readValues: (n, a) => `${de(n, 'valori')}, prima fiind ${a}`, readPairs: (n, a) => `${de(n, 'perechi')}, prima fiind ${a}`, read: t => `Am citit ${t}.`,
    stale: 'Datele introduse au o eroare. Graficul și programul sunt cele dinainte de ea.',
    weightedOff: 'Regresia ponderată nu este aplicată: cere o incertitudine a lui y sau a lui x diferită de zero.', weightedOffParabola: 'Regresia ponderată nu este aplicată: la parabolă cere incertitudinea lui y.', weightedZero: 'Regresia ponderată nu este aplicată: unele puncte ar avea incertitudine zero. Completează incertitudinea lui y.',
    estimated: r => `estimat: ${r}`,
    aboutHist: (n, k) => `Histogramă cu ${de(n, 'valori')} în ${de(k, 'intervale')}`, aboutPoints: n => `Grafic cu ${de(n, 'puncte')}`,
    aboutAxis: (name, label, a, b) => `Axa ${name}: ${label}, de la ${a} la ${b}.`, aboutMost: (label, n) => `Axa y: ${label}, cel mult ${n}.`, bothLog: 'Ambele axe sunt logaritmice.', yLog: 'Axa y este logaritmică.',
    aboutResiduals: (n, r) => `Graficul reziduurilor pentru ${de(n, 'puncte')}. Cel mai mare reziduu, în modul: ${r}. Toate valorile sunt în tabelul de sub grafic.`,
    model: 'modelul', residual: 'reziduul', interval: 'intervalul', counted: 'frecvența', expected: 'frecvența așteptată', to: 'până la',
    exact: 'Punctele se află exact pe curbă. În locul lui zero, programul poate afișa numere foarte mici, de ordinul 10⁻¹⁵, care provin din rotunjiri.',
    emf: b => `Ordonata la origine este tensiunea la curent nul, adică tensiunea electromotoare: ${b}.`,
    throughZero: b => `Ordonata la origine, ${b}, este compatibilă cu zero.`,
    notZero: b => `Ordonata la origine, ${b}, diferă de zero cu peste două incertitudini. Dacă legea cere o dreaptă prin origine, caută o eroare sistematică, de exemplu un aparat neadus la zero.`,
    chi: (x, n) => `Regresie ponderată: χ² = ${x} la ${degrees(n)} de libertate.`,
    chiBig: 'Abaterile sunt mai mari decât permit incertitudinile introduse: fie acestea sunt subestimate, fie modelul nu este potrivit.',
    chiSmall: 'Abaterile sunt neobișnuit de mici față de incertitudinile introduse. Acestea pot fi supraestimate, iar erorile pot fi corelate.', chiGood: 'Abaterile se potrivesc cu incertitudinile introduse.', chiFew: 'Sunt prea puține puncte pentru o verificare a incertitudinilor.',
    weightedWould: (a, b) => `Aici incertitudinea vine numai din împrăștierea punctelor. Cu incertitudinile introduse și regresie ponderată, incertitudinea pantei ar fi ${a} în loc de ${b}.`,
    chiTest: (x, n, p) => `χ² = ${x} la ${degrees(n)} de libertate, p ≈ ${p}`,
    impossible: name => `Testul χ² pentru ${name} nu se poate face: după gruparea intervalelor cu sub 5 evenimente așteptate rămân prea puține grupuri. Sunt necesare mai multe măsurători; dacă ai deja multe, încearcă intervale mai înguste.`,
    spread: (r, u, level) => `Poisson, împrăștierea: varianța împărțită la medie este ${r} ± ${u}, ${['compatibilă cu', 'la limită față de', 'diferită de'][level]} valoarea teoretică 1.`,
    shape: t => `Poisson, forma: ${t}.`,
    poissonGood: 'Datele sunt compatibile cu o distribuție Poisson.', poissonBad: 'Datele nu se potrivesc cu o distribuție Poisson. Folosește media cu incertitudinea s/√N.',
    poissonSpread: 'Forma este acceptabilă, dar împrăștierea nu. Raportul dintre varianță și medie este mai sensibil la o împrăștiere greșită, deci distribuția Poisson nu este potrivită.',
    poissonShape: 'Împrăștierea este cea așteptată, dar forma nu. Caută pe grafic valori izolate sau două vârfuri.',
    poissonEdge: 'Rezultatul este la limită. Mai multe măsurători ar putea lămuri dacă distribuția este Poisson.',
    gauss: ['Datele sunt compatibile cu o distribuție Gauss.', 'Rezultatul este la limită, iar testul este aproximativ: nu confirmă și nu exclude o distribuție Gauss.', 'Datele se potrivesc slab cu o distribuție Gauss.'],
    fewValues: n => `Cu numai ${de(n, 'valori')}, testul observă doar abaterile mari.`,
    tooGood: 'Un acord atât de bun este neobișnuit. Verifică dacă măsurătorile sunt independente.',
    otherMethod: (spline, y) => `Prin interpolare ${spline ? 'liniară' : 'spline'} ai obține ${y}. Diferența arată cât contează metoda, dar nu este o incertitudine. Programul nu calculează incertitudinea valorii interpolate.`,
    zeroSlope: 'Panta este zero, deci mărimea obținută prin împărțire la pantă nu se poate calcula. În locul pantei zero, programul poate afișa un număr foarte mic, din rotunjiri.',
    wideSlope: 'Panta este compatibilă cu zero, deci mărimea obținută prin împărțire la pantă este practic nedeterminată. Nu o trece în referat.',
    signs: { minus: 'Panta este pozitivă, deci rezistența internă ar ieși negativă. Verifică semnele și ordinea coloanelor.', pendul: 'Panta este negativă, deci formula pendulului nu are sens pentru aceste date.',
      grows: 'Panta este pozitivă: datele cresc exponențial. La „Mărimea căutată” alege „panta (rată de creștere)”.', falls: 'Panta este negativă: datele scad exponențial. La „Mărimea căutată” alege o formulă cu semnul minus.' },
    pendulumY: u => `Formula 4π²/panta cere T² pe axa y, în s². Unitatea lui y este acum „${u || 'necompletată'}”.`,
    pendulumX: u => `Formula 4π²/panta cere lungimea pe axa x. Cu unitatea „${u || 'necompletată'}”, g nu iese în m/s².`,
    farLine: 'Valorile x sunt departe de zero, deci ordonata la origine este extrapolată și are o incertitudine mare. Panta nu este afectată.',
    farExp: 'Valorile x sunt departe de zero, iar A este valoarea extrapolată la x = 0. Scade din x o valoare de referință, de exemplu prima.',
    farParabola: 'Valorile x sunt departe de zero, deci b și c sunt extrapolate și au incertitudini mari. Scade din x o valoare de referință, de exemplu prima.',
    wideX: 'Incertitudinea lui x este mare față de domeniul măsurat. Regresia obișnuită subestimează atunci panta, chiar dacă este ponderată.',
    wideLog: 'Unele incertitudini depășesc 30 % din valoare. După logaritmare, calculul incertitudinilor este doar orientativ.',
    poissonUnit: u => `Ai scris unitatea „${u}”. Distribuția Poisson se aplică numai numărărilor brute, făcute în intervale egale, nu mărimilor cu unități sau ratelor.`,
    wideBins: 'Intervalele sunt mai late decât abaterea standard. Curba Gauss nu mai poate fi comparată direct cu înălțimea coloanelor; testul χ² rămâne valabil.',
    wavy: 'Între puncte, curba spline iese mult în afara valorilor măsurate. Alege interpolarea liniară sau măsoară mai multe puncte.',
    paleColor: 'Una dintre culorile alese se vede greu pe fond alb.',
    badlyConditioned: 'La valori x atât de mari sau de mici, MATLAB poate afișa avertismentul „badly conditioned”. Îl eviți dacă exprimi x într-un multiplu al unității, de exemplu THz în loc de Hz.',
    change: 'Ce poți modifica sau verifica.', changed: 'modificat',
    howtoPython: (file, scipy) => `Salvează programul ca <code>${file}.py</code>. Deschide un terminal în folderul în care l-ai salvat și rulează <code>python ${file}.py</code>. Prima dată instalează bibliotecile, în același terminal, cu <code>python -m pip install numpy matplotlib${scipy ? ' scipy' : ''}</code>.`,
    howtoMatlab: file => `Salvează programul ca <code>${file}.m</code>, deschide-l în MATLAB și apasă Run. Numele fișierului nu poate conține spații sau cratime. Programul începe prin a șterge variabilele și a închide figurile deschise.`,
    right: 'Corect.', wrong: 'Nu, mai încearcă.', copied: 'Copiat.', blocked: 'Browserul a blocat copierea. Folosește Descarcă.',
    feedback: 'Trimite o părere', rate: 'Notează aplicația', thanks: 'Mulțumesc!', rateFailed: 'Nota nu a putut fi trimisă. Încearcă mai târziu sau oprește blocarea de conținut.'
  };

  global.LabText = { lang: 'ro', comma: true, err, formulas, symbols, labels, code, examples, purpose, explain, quiz, ui };
})(globalThis);
