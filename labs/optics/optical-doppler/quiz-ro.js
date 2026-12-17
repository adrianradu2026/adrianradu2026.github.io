// Întrebările quizului pentru laboratorul efectul Doppler optic (română).
const STEP=0.537e-6,KV=0.95e-6/0.6;
const QUIZ=[
 {q:"O oglindă care se depărtează cu viteza v reflectă lumină a cărei frecvență scade cu…",o:["Δf = 2v/λ", "Δf = v/λ", "Δf = v/c"],a:0,
  e:"Oglinda care se depărtează se comportă ca o sursă virtuală care se depărtează cu 2v; pentru v ≪ c, deplasarea Doppler este f·2v/c = 2v/λ."},
 {q:"Deplasarea Doppler de câțiva hertzi pe o frecvență de ~5 × 10¹⁴ Hz poate fi măsurată deoarece…",o:["apare sub formă de bătăi când lumina deplasată se suprapune peste fasciculul de referință", "fotodioda urmărește direct oscilațiile undei luminoase", "laserul este destul de puternic pentru ca deplasarea să se vadă ca o schimbare de culoare"],a:0,
  e:"În intensitatea dintr-un punct rămâne doar frecvența diferență Δf: franjele trec prin fața fotodiodei cu Δf pe secundă."},
 {q:"Prezice, apoi verifică: mărești tensiunea motorului (oglinda mai rapidă). În același timp Δt, numărul de maxime ale fotodiodei…",o:["crește", "scade", "rămâne același"],a:0,
  e:"N = Δf·Δt = 2vΔt/λ crește cu viteza v."},
 {q:"Prezice, apoi verifică: pentru aceeași deplasare a oglinzii, laserul verde (532 nm) în loc de He-Ne dă…",o:["mai multe maxime", "mai puține maxime", "același număr de maxime"],a:0,
  e:"N = 2Δs/λ: lungimea de undă mai mică dă mai multe franje pentru aceeași deplasare."},
 {make(){const a=2*KV*0.6/632.8e-9;return{q:`Măsoară în aplicație: laser He-Ne, motorul la 2,0 V. Ce frecvență a bătăilor Δf = N/Δt obții?`,a,u:"Hz",tol:0.07,e:`Oglinda se mișcă cu circa 0,95 µm/s, deci Δf = 2v/λ ≈ ${qf(a,3)} Hz (se acceptă 7%, fiindcă viteza variază puțin de la o înregistrare la alta).`};}},
 {q:`Măsoară în aplicație: laserul verde. Ce lungime de undă λ = 2Δs/N obții din impulsurile și maximele numărate?`,a:532,u:"nm",tol:0.02,e:`λ ≈ 532 nm (se acceptă 2%). Numără pe un interval cât mai lung.`},
 {make(){const Z=qr(20,80),N=qr(40,200),a=2*Z*0.537/N*1000;return{q:`Calculează: s-au numărat Z = ${Z} impulsuri ale barierei (câte 0,537 µm) și N = ${N} maxime ale fotodiodei. Cât este lungimea de undă?`,a,u:"nm",tol:0.01,e:`Δs = Z × 0,537 µm, λ = 2Δs/N = ${qf(a,4)} nm.`};}},
 {make(){const v=qr(3,20)/10,l=[532,632.8][qr(0,1)],a=2*v*1e-6/(l*1e-9);return{q:`Calculează: oglinda se depărtează cu v = ${qf(v)} µm/s, lungimea de undă a laserului ${qf(l)} nm. Cât este deplasarea Doppler a luminii reflectate?`,a,u:"Hz",tol:0.01,e:`Δf = 2v/λ = ${qf(a,3)} Hz.`};}}
];
