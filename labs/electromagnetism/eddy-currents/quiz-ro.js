// Întrebările quizului pentru curenții turbionari (română).
const QUIZ=[
 {q:"De ce cade încet un magnet printr-un tub de cupru?",o:["curenții induși în perete îl frânează (legea lui Lenz)","cuprul atrage magnetul","aerul din tub îl frânează"],a:0,e:"Fluxul variabil induce curenți al căror câmp se opune mișcării."},
 {q:"De ce viteza devine constantă?",o:["forța de frânare crește proporțional cu viteza până egalează greutatea","magnetul se demagnetizează","tubul se încălzește"],a:0,e:"F = kv; la v = mg/k accelerația este nulă."},
 {q:"Anticipează, apoi verifică: un cilindru de aluminiu nemagnetic, prin tubul de cupru, cade…",o:["liber, în circa 0,45 s","la fel de încet ca magnetul","și mai încet"],a:0,e:"Fără câmp magnetic nu există flux variabil și nici curenți induși."},
 {q:"Anticipează, apoi verifică: dacă răcești tubul de cupru în azot lichid, magnetul cade…",o:["mult mai încet","mai repede","la fel"],a:0,e:"Conductivitatea cuprului crește de câteva ori, deci și k."},
 {q:"Măsoară în aplicație: cu un magnet, tubul de cupru de 16 mm cu perete de 1,5 mm, care este viteza limită (cm/s)? (aproximativ)",a:6.6,u:"cm/s",tol:0.1,e:"v = 0,6 m/Δt ≈ 6–7 cm/s."},
 {q:"Măsoară în aplicație: viteza limită cu trei magneți lipiți, față de un singur magnet, în același tub, este…",o:["mai mare","mai mică","aceeași"],a:0,e:"k crește mai încet decât greutatea: frânarea vine din zonele polilor."},
 {make(){const m=qr(8,30),t=qr(50,250)/10,v=1/t,k=m/1000*9.81/v;return{q:`Calculează: un magnet de ${m} g străbate un tub de 1 m în ${qf(t,3)} s, cu viteză constantă. Cât este coeficientul de frânare k (N·s/m)?`,a:k,u:"N·s/m",tol:0.02,e:`v = L/t = ${qf(v,3)} m/s; k = mg/v = ${qf(k,3)} N·s/m.`};}},
 {make(){const kc=qr(10,30)/10,kx=qr(4,25)/10,s=5.8*kx/kc;return{q:`Calculează: în aceeași geometrie, k = ${qf(kc,2)} N·s/m pentru cupru (σ = 5,8·10⁷ S/m) și k = ${qf(kx,2)} N·s/m pentru un aliaj. Cât este σ al aliajului (în 10⁷ S/m)?`,a:s,u:"·10⁷ S/m",tol:0.02,e:`σ_X = σ_Cu·k_X/k_Cu = ${qf(s,3)}·10⁷ S/m.`};}}
];
