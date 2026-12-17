// Întrebările pentru aplicația balistică (română). Răspunsurile la „măsoară în aplicație” se calculează cu modelul aplicației (window.APP).
const rnd=(a,b,s=1)=>a+s*Math.floor(Math.random()*((b-a)/s+1)),fr=(x,p=4)=>String(+x.toPrecision(p)).replace('.',',');
const P=(mat,r,v0,deg)=>{r/=100;return{v0,a:deg*Math.PI/180,r,m:4/3*Math.PI*r**3*APP.RHO[mat],c:0.47,mach:true};};
const QUIZ=[
 {q:'O sferă de oțel și una de aluminiu, cu aceeași rază, sunt lansate cu aceleași v<sub>0</sub> și α<sub>0</sub>, în aer de densitate constantă. Care ajunge mai departe?',
  o:['Sfera de oțel','Sfera de aluminiu','Ajung la aceeași distanță, fiindcă forța de rezistență este aceeași'],a:0,
  e:'Forța de rezistență depinde de rază și de viteză, nu de material, deci la aceeași viteză ambele simt aceeași forță. Decelerația este F/m, iar sfera de oțel are o masă de circa 2,9 ori mai mare, așa că este frânată mai puțin și ajunge mai departe. Verifică în aplicație schimbând materialul.'},
 {q:'Dublezi raza unei sfere, păstrând materialul, v<sub>0</sub> și α<sub>0</sub>. În aer, bătaia…',
  o:['crește','scade','rămâne aceeași, fiindcă cresc și forța de rezistență, și masa'],a:0,
  e:'Rezistența pătratică crește cu secțiunea transversală, ca r², iar masa crește cu volumul, ca r³. Decelerația F/m scade deci ca 1/r: sferele mai mari din același material sunt frânate mai puțin și ajung mai departe.'},
 {q:'Prezice, apoi verifică în aplicație: sferă de oțel, r = 13 cm, densitate constantă. Când v<sub>0</sub> crește de la 300 m/s la 2000 m/s, unghiul optim (bătaia maximă)…',
  o:['scade sub 45°','rămâne 45°, ca în vid','crește peste 45°'],a:0,
  e:'Fără aer, unghiul optim este 45° la orice viteză. Rezistența aerului este mai mare la viteze mari, iar pe o traiectorie abruptă proiectilul stă mai mult în aer, așa că merită lansat mai jos: în aplicație unghiul optim scade de la circa 39° la 300 m/s sub 30° la 2000 m/s.'},
 {q:'Prezice, apoi verifică în aplicație: sferă de oțel, r = 13 cm, v<sub>0</sub> = 1100 m/s. Față de aerul de densitate constantă, unghiul optim în atmosfera standard (ISA) este…',
  o:['mai mare','mai mic','același'],a:0,
  e:'În ISA aerul se rarefiază cu altitudinea, deci o traiectorie mai înaltă ajunge în zone cu rezistență mult mai mică; merită lansat mai abrupt. În aplicație: circa 37,7° în ISA, față de 32,5° la densitate constantă.'},
 {make(){const p=P(2,5,500,45);return{q:'Măsoară în aplicație: oțel, r = 5 cm, v<sub>0</sub> = 500 m/s, α<sub>0</sub> = 45°, opțiunea Mach bifată. Cât este bătaia în atmosfera standard?',
  a:APP.fly(APP.isa,p).R/1e3,u:'km',tol:0.02,e:'O citești în tabel, coloana ISA, rândul Bătaia (se acceptă o abatere de 2%).'};}},
 {make(){const p=P(2,5,500,45);return{q:'Măsoară în aplicație, cu aceiași parametri ca înainte (oțel, r = 5 cm, v<sub>0</sub> = 500 m/s): cât este unghiul optim în aer de densitate constantă?',
  a:APP.best(APP.uni,p)[0],u:'°',abs:0.5,e:'Îl citești pe ultimul rând al tabelului, coloana ρ const. (se acceptă ±0,5°). Este mult sub 45°, din cauza rezistenței aerului.'};}},
 {make(){const v=rnd(10,40),al=rnd(20,70,5),R=v*v*Math.sin(2*al*Math.PI/180)/9.80665;
  return{q:`Calculează: în vid, un corp este lansat cu v<sub>0</sub> = ${v} m/s sub unghiul α<sub>0</sub> = ${al}°. Cât este bătaia? (g = 9,80665 m/s²)`,
  a:R,u:'m',tol:0.01,e:`R = v<sub>0</sub>² sin 2α<sub>0</sub> / g = ${fr(R)} m. În aplicație, o sferă grea și mare (plumb, r = 30 cm), lansată cu aceeași viteză și sub același unghi, cade foarte aproape de această valoare, fiindcă la viteză mică rezistența aerului este neglijabilă pentru ea.`};}},
 {make(){const r=rnd(1,20)/10,v=rnd(5,50,5),x=12*1.789e-5/(0.47*1.225*r/100*v)*100;
  return{q:`Calculează: o sferă cu r = ${fr(r)} cm se mișcă cu v = ${v} m/s prin aer la nivelul mării (η = 1,789 × 10⁻⁵ Pa·s, ρ = 1,225 kg/m³, c = 0,47). Cât este raportul dintre rezistența liniară (Stokes) și cea pătratică, în procente?`,
  a:x,u:'%',tol:0.02,e:`Raportul este 6πηrv / (½cρπr²v²) = 12η/(cρrv) ≈ ${fr(x,3)}%. Chiar și pentru sfere mici la viteză mică domină termenul pătratic; poți compara cele două forțe în aplicație, în tabelul „Forțele de frecare”.`};}}
];
