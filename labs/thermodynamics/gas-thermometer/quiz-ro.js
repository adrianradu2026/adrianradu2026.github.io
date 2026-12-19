// Întrebările quizului pentru laboratorul termometrul cu gaz (română).
const QUIZ=[
 {q:"La volum constant, presiunea unui gaz ideal este proporțională cu…",o:["temperatura absolută T","temperatura Celsius t","pătratul temperaturii absolute"],a:0,
  e:"p = (nR/V)·T; în funcție de t dependența este liniară, dar nu proporțională: p = p₀(1 + βt)."},
 {q:"De ce zeroul absolut se obține prin extrapolare, nu prin măsurare directă?",o:["gazele reale se lichefiază înainte de a ajunge acolo","termometrele nu au scale sub −200 °C","presiunea gazului devine negativă sub 0 °C"],a:0,
  e:"Legea gazului ideal descrie bine gazul doar departe de lichefiere; zeroul este punctul în care presiunea extrapolată s-ar anula."},
 {q:"Prezice, apoi verifică: umpli balonul la 1500 hPa în loc de 500 hPa. Temperatura t₀ obținută prin extrapolare…",o:["rămâne practic aceeași","este de trei ori mai mică (mai negativă)","este de trei ori mai mare"],a:0,
  e:"Pantele cresc proporțional cu umplerea, dar toate dreptele trec prin același punct p = 0."},
 {q:"Prezice, apoi verifică: raportul presiunilor în apa care fierbe și în apa cu gheață este aproximativ…",o:["1,37","100","2,73"],a:0,
  e:"p₁₀₀/p₀ = 373,15/273,15 ≈ 1,366, oricare ar fi umplerea."},
 {q:`Măsoară în aplicație: ce coeficient termic al presiunii β obții (în 10⁻³ K⁻¹)?`,a:3.66,u:"× 10⁻³ K⁻¹",tol:0.03,e:`β ≈ 1/273,15 K⁻¹ = 3,66·10⁻³ K⁻¹; spațiul mort îl micșorează cu aproape un procent.`},
 {q:`Măsoară în aplicație: ce temperatură t₀ obții extrapolând la presiune nulă?`,a:-273,u:"°C",abs:6,e:`Zeroul absolut este −273,15 °C; extrapolarea dă câteva grade mai jos, din cauza spațiului mort.`},
 {make(){const p0=qr(800,1200),T=qr(320,370),a=p0*T/273.15;return{q:`Calculează: un termometru cu gaz la volum constant indică ${p0} hPa în apa cu gheață. Ce presiune indică la ${qf(T-273.15,5)} °C (gaz ideal)?`,a,u:"hPa",tol:0.01,e:`p = p₀·T/T₀ = ${p0}·${T}/273,15 ≈ ${qf(a,4)} hPa.`};}},
 {make(){const p1=qr(900,1100),p2=Math.round(p1*qr(132,137)/100*10)/10,a=-100*p1/(p2-p1);return{q:`Calculează: presiunea unui gaz la volum constant este ${p1} hPa la 0 °C și ${qf(p2)} hPa la 100 °C. La ce temperatură t₀ s-ar anula presiunea?`,a,u:"°C",tol:0.005,e:`t₀ = −100·p₀/(p₁₀₀ − p₀) = ${qf(a,4)} °C.`};}}
];
