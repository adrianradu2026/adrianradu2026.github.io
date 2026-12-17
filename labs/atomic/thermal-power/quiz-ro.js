// Întrebările quizului pentru laboratorul legea Stefan–Boltzmann (română).
const QUIZ=[
 {q:"Conform legii Stefan–Boltzmann, puterea radiată de un corp fierbinte este proporțională cu…",o:["puterea a patra a temperaturii lui absolute", "temperatura lui absolută", "pătratul temperaturii lui absolute"],a:0,
  e:"P = εσST⁴."},
 {q:"Cum se află temperatura filamentului în acest experiment?",o:["din rezistența lui, care crește cu temperatura după o lege cunoscută", "cu un termometru lipit de sticla becului", "din culoarea luminii, comparată cu o scară de culori"],a:0,
  e:"R(t) = R₀(1 + αt + βt²) pentru wolfram; de aceea rezistența filamentului rece trebuie măsurată cu grijă la început."},
 {q:"Prezice, apoi verifică: muți termopila de la 10 cm la 20 cm. Semnalul ei…",o:["scade la un sfert", "scade la jumătate", "rămâne același"],a:0,
  e:"Fluxul primit de la o sursă mică scade ca 1/d²."},
 {q:"Prezice, apoi verifică: în reprezentare dublu logaritmică a semnalului termopilei în funcție de T, punctele se așază pe o dreaptă de pantă…",o:["aproximativ 4", "aproximativ 1", "aproximativ 2"],a:0,
  e:"ln U = const + 4 ln T; micile abateri vin de la emisivitatea wolframului, care se schimbă puțin cu temperatura."},
 {q:`Măsoară în aplicație: ce exponent n obții din dreapta ln U<sub>th</sub> în funcție de ln T?`,a:4,u:"",tol:0.12,e:`n ≈ 4 (se acceptă între circa 3,5 și 4,5).`},
 {q:`Măsoară în aplicație: becul de 6 V la tensiunea nominală (6 V). Ce temperatură a filamentului obții din rezistența lui?`,a:2700,u:"K",tol:0.07,e:`Circa 2700 K (se acceptă 7%).`},
 {make(){const k=qr(40,150)/10,t=(-4.82e-3+Math.sqrt(4.82e-3**2+4*6.76e-7*(k-1)))/(2*6.76e-7),a=t+273.15;return{q:`Calculează: rezistența unui filament de wolfram este de ${qf(k)} ori mai mare decât rezistența lui la 0 °C. Cât este temperatura lui? (R = R₀(1 + αt + βt²), α = 4,82 × 10⁻³ °C⁻¹, β = 6,76 × 10⁻⁷ °C⁻²)`,a,u:"K",tol:0.01,e:`t = [−α + √(α² + 4β(R/R₀ − 1))]/(2β) și T = t + 273,15 = ${qf(a,4)} K.`};}},
 {make(){const S=qr(10,40),T=qr(15,27)*100,a=0.3*5.6704e-8*S*1e-6*T**4;return{q:`Calculează: un filament cu suprafața de ${S} mm² și emisivitatea 0,30 se află la ${T} K. Ce putere radiază? (σ = 5,670 × 10⁻⁸ W·m⁻²·K⁻⁴)`,a,u:"W",tol:0.01,e:`P = εσST⁴ = ${qf(a,3)} W.`};}}
];
