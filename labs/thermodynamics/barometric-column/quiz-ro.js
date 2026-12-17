// Întrebările quizului pentru laboratorul distribuția barometrică (română).
const QUIZ=[
 {q:"La echilibru termic, numărul de particule pe unitatea de înălțime scade cu înălțimea ca…",o:["e<sup>−mgh/(kT)</sup>", "1/h", "o dreaptă care coboară la zero"],a:0,
  e:"Distribuția Boltzmann: probabilitatea unei stări de energie mgh este proporțională cu e<sup>−mgh/(kT)</sup>."},
 {q:"Înălțimea caracteristică H = kT/(mg) este înălțimea…",o:["pe care densitatea scade de e ori", "la care nu mai sunt particule", "celei mai înalte particule"],a:0,
  e:"Ea compară energia termică kT cu greutatea mg a unei particule."},
 {q:"Prezice, apoi verifică: agitație mai puternică (III în loc de I). Bilele…",o:["se întind mai sus: H crește", "se strâng mai aproape de bază", "se distribuie la fel"],a:0,
  e:"Agitația joacă rolul temperaturii: H ∝ T."},
 {q:"Prezice, apoi verifică: în graficul lui ln N<sub>h</sub> în funcție de h, punctele se așază pe…",o:["o dreaptă de pantă −1/H", "o dreaptă orizontală", "o parabolă cu un maxim"],a:0,
  e:"N<sub>h</sub> ∝ e<sup>−h/H</sup>; numărătorile fluctuează, deci trebuie mediate mai multe cadre."},
 {q:`Măsoară în aplicație: agitația II. Ce înălțime caracteristică H obții?`,a:4.4,u:"cm",tol:0.25,e:`Circa 4,4 cm; diferă cu până la 15% de la o sesiune la alta, iar numărătorile fluctuează (se acceptă 25%).`},
 {q:`Măsoară în aplicație: cât este raportul dintre înălțimile caracteristice la agitația III și la agitația I?`,a:7.2/2.6,u:"",tol:0.25,e:`Circa 7,2/2,6 ≈ 2,8 (se acceptă 25%: mediază pe multe cadre).`},
 {make(){const H=qr(25,80)/10,dh=qr(2,12),a=Math.exp(-dh/H);return{q:`Calculează: H = ${qf(H)} cm. Cât este raportul dintre numerele de particule din două benzi de aceeași grosime, a doua fiind cu ${dh} cm mai sus?`,a,u:"",tol:0.01,e:`N₂/N₁ = e<sup>−Δh/H</sup> = ${qf(a,3)}.`};}},
 {make(){const T=qr(22,30)*10,M=[28.97,28.014,31.998,4.003][qr(0,3)],a=8.31446*T/(M/1000*9.81)/1000;return{q:`Calculează: cât este înălțimea de scară H = RT/(Mg) a unei atmosfere izoterme dintr-un gaz cu M = ${qf(M,4)} g/mol la T = ${T} K? (g = 9,81 m/s²)`,a,u:"km",tol:0.01,e:`H = RT/(Mg) = ${qf(a,3)} km.`};}}
];
