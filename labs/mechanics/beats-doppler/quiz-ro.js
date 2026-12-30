// Întrebările quizului pentru laboratorul bătăilor și efectului Doppler (română).
const QUIZ=[
 {q:"Ce frecvență au bătăile dintre două sunete de 440 Hz și 443 Hz?",o:["3 Hz","441,5 Hz","883 Hz"],a:0,e:"f<sub>b</sub> = |f₂ − f₁|."},
 {q:"Cum afli dacă diapazonul necunoscut are frecvența peste sau sub cea de referință?",o:["îi scazi puțin frecvența (cu un călăreț) și vezi dacă bătăile se răresc sau se îndesesc","măsori mai precis frecvența bătăilor","îl lovești mai tare"],a:0,e:"Dacă f₂ > f₁, scăderea lui f₂ micșorează diferența, deci bătăile se răresc."},
 {q:"Prezice, apoi verifică: dublezi viteza căruciorului care se apropie. Deplasarea Doppler…",o:["se dublează (aproape exact)","se înjumătățește","nu se schimbă"],a:0,e:"f′ − f₀ ≈ f₀v/c."},
 {q:"Prezice, apoi verifică: la aceeași viteză, schimbi sursa mobilă cu receptorul mobil. Deplasarea…",o:["rămâne practic aceeași","își schimbă semnul","se dublează"],a:0,e:"Diferența apare doar la ordinul (v/c)²."},
  {q:"Măsoară în aplicație: cât este raportul deplasărilor Doppler la treapta 4 și la treapta 2 (același sens)?",a:2,u:"",tol:0.1,e:"Deplasarea este proporțională cu viteza, iar treptele 4 și 2 dau viteze în raport de aproximativ 2."},
 {q:"Măsoară în aplicație: cât este raportul deplasărilor Doppler la apropiere și la depărtare (în valoare absolută), la aceeași treaptă de viteză?",a:1,u:"",tol:0.03,e:"|f′ − f₀| este practic același în cele două sensuri."},
 {make(){const N=qr(3,12),t=qr(15,60)/10,f=N/t;return{q:`Calculează: între două minime ale anvelopei, la ${qf(t)} s distanță, sunt ${N} bătăi. Cât este frecvența bătăilor?`,a:f,u:"Hz",tol:0.01,e:`f<sub>b</sub> = N/Δt = ${qf(f,3)} Hz.`};}},
 {make(){const v=qr(30,120)/100,c=qr(340,348),f0=2000,df=f0*v/c;return{q:`Calculează: un difuzor de ${f0} Hz se apropie cu ${qf(v)} m/s de un microfon; viteza sunetului este ${c} m/s. Cu cât crește frecvența recepționată (în aproximația v ≪ c)?`,a:df,u:"Hz",tol:0.01,e:`Δf ≈ f₀v/c = ${qf(df,3)} Hz.`};}}
];
