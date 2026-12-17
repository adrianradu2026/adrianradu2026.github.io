// Întrebările quizului pentru laboratorul interferometrul Michelson (română).
const QUIZ=[
 {q:"Când oglinda mobilă se deplasează cu λ/2, în centrul figurii…",o:["apare sau dispare un inel", "figura nu se schimbă", "apare o jumătate de inel"],a:0,
  e:"Diferența de drum 2d se schimbă cu λ, deci ordinul de interferență din centru se schimbă cu o unitate."},
 {q:"Franjele de pe ecran sunt inele deoarece…",o:["punctele cu aceeași înclinare θ față de axă au aceeași diferență de drum", "cele două oglinzi sunt ușor curbate, ca suprafețele unei lentile", "fasciculul laser are secțiune circulară, reprodusă pe ecran"],a:0,
  e:"Sunt franje de egală înclinare: Δ = 2d cos θ depinde doar de θ, care este constant pe cercuri în jurul axei."},
 {q:"Prezice, apoi verifică: aceeași deplasare a șurubului, dar laserul verde (532 nm) în loc de He-Ne (632,8 nm). Numărul de inele numărate…",o:["crește", "scade", "rămâne același"],a:0,
  e:"N = 2Δd/λ: lungimea de undă mai mică dă cu circa 19% mai multe inele pentru aceeași deplasare."},
 {q:"Prezice, apoi verifică: scoți aerul din celulă. Numărul de franje care trec…",o:["este proporțional cu variația presiunii", "nu depinde de variația presiunii", "este întotdeauna exact unul"],a:0,
  e:"Pentru un gaz n − 1 ∝ p, deci drumul optic 2L(n − 1) și numărul de franje N variază liniar cu Δp."},
 {q:`Măsoară în aplicație: laser He-Ne, oglinda mobilă; rotești șurubul cu Δs = 0,50 mm (raportul pârghiei 10). Câte inele arată numărătorul?`,a:2*0.5e-3/(10*632.8e-9),u:"",abs:2,e:`N = 2Δs/(Kλ) = 2 × 0,50 mm / (10 × 632,8 nm) ≈ 158 (se acceptă ±2).`},
 {q:`Măsoară în aplicație: laser He-Ne, celula cu aer de 5 cm, vidată de la presiunea atmosferică. Câte franje trec prin centru?`,a:2*0.05*2.72e-4/632.8e-9,u:"",abs:1.5,e:`N = 2L(n − 1)/λ cu n − 1 ≈ 2,72 × 10⁻⁴: N ≈ 43 (se acceptă ±1,5; indicele aerului variază puțin).`},
 {make(){const s=qr(20,100)/100,N=qr(150,400),a=2*s*1e-3/(10*N)*1e9;return{q:`Calculează: șurubul se deplasează cu Δs = ${qf(s)} mm (raportul pârghiei K = 10) și se numără N = ${N} inele. Cât este lungimea de undă?`,a,u:"nm",tol:0.01,e:`λ = 2Δs/(KN) = ${qf(a,4)} nm.`};}},
 {make(){const L=qr(3,10),N=qr(20,80),a=N*632.8e-9/(2*L/100)*1e4;return{q:`Calculează: golirea unei celule de lungime L = ${L} cm (He-Ne, 632,8 nm) face să treacă N = ${N} franje. Cât este n − 1 al gazului, în unități de 10⁻⁴?`,a,u:"× 10⁻⁴",tol:0.01,e:`n − 1 = Nλ/(2L) = ${qf(a,3)} × 10⁻⁴.`};}}
];
