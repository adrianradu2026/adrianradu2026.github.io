// Întrebările quizului pentru laboratorul de calorimetrie (română).
const QUIZ=[
 {q:"De ce se extrapolează dreptele de drift la momentul amestecului, în loc să se citească maximul curbei?",o:["pentru a corecta căldura schimbată cu camera în timpul amestecului","pentru a elimina întârzierea termometrului, care altfel ar dubla eroarea","pentru că apa se evaporă puternic imediat după amestec"],a:0,
  e:"Calorimetrul pierde (sau primește) căldură tot timpul; extrapolarea dă temperaturile pe care le-am fi avut dacă amestecul ar fi fost instantaneu și fără pierderi."},
 {q:"Legea Dulong–Petit afirmă că, la temperatura camerei,…",o:["capacitatea calorică molară a multor solide este aproximativ 3R ≈ 25 J/(mol·K)","căldura specifică a tuturor metalelor este aproximativ aceeași","căldura specifică a unui metal crește proporțional cu masa lui molară"],a:0,
  e:"Fiecare atom are trei grade de libertate de oscilație, fiecare cu energia medie k<sub>B</sub>T, deci U<sub>m</sub> = 3RT și C<sub>m</sub> = 3R."},
 {q:"Prezice, apoi verifică: aceeași apă, proba de plumb (400 g) în loc de cea de cupru (200 g). Creșterea de temperatură a apei…",o:["este mai mică, deși proba de plumb e de două ori mai grea","este mai mare, pentru că proba de plumb e mai grea","este aceeași: contează doar temperatura băii"],a:0,
  e:"Contează capacitatea calorică m·c: 400 g × 129 J/(kg·K) ≈ 52 J/K, față de 200 g × 385 J/(kg·K) ≈ 77 J/K."},
 {q:"Prezice, apoi verifică: aceeași probă, dar masa de apă din calorimetru dublată. Creșterea de temperatură a apei…",o:["scade aproape la jumătate","rămâne aceeași","se dublează"],a:0,
  e:"Căldura cedată de probă se împarte la o capacitate calorică aproape dublă (m₁c + K), deci ΔT scade aproape la jumătate."},
 {q:`Măsoară în aplicație: ce căldură specifică obții pentru aluminiu?`,a:897,u:"J/(kg·K)",tol:0.06,e:`Valoarea tabelară este 897 J/(kg·K); se acceptă 6%.`},
 {q:`Măsoară în aplicație: ce capacitate calorică molară c·M obții pentru cupru?`,a:24.5,u:"J/(mol·K)",tol:0.06,e:`c·M = 385 J/(kg·K) × 0,06355 kg/mol ≈ 24,5 J/(mol·K), aproape de 3R = 24,9 J/(mol·K).`},
 {make(){const m1=qr(150,250,10),K=qr(35,60),T1=qr(180,230)/10,m=qr(100,300,10),Tb=qr(985,999)/10,c=[897,385,449,129][qr(0,3)],Tf=Math.round(((m1/1000*4180+K)*T1+m/1000*c*Tb)/(m1/1000*4180+K+m/1000*c)*100)/100,a=(m1/1000*4180+K)*(Tf-T1)/(m/1000*(Tb-Tf));
   return{q:`Calculează: m₁ = ${m1} g de apă la T₁ = ${qf(T1)} °C, K = ${K} J/K; se introduce o probă de ${m} g adusă la ${qf(Tb)} °C; T<sub>f</sub> = ${qf(Tf)} °C. Cât este căldura specifică a probei (c<sub>apă</sub> = 4180 J/(kg·K))?`,a,u:"J/(kg·K)",tol:0.01,e:`c = (m₁c<sub>apă</sub> + K)(T<sub>f</sub> − T₁)/[m(T<sub>b</sub> − T<sub>f</sub>)] = ${qf(a,3)} J/(kg·K).`};}},
 {make(){const U=qr(115,125)/10,I=qr(250,300)/100,t=qr(120,180,10),m1=qr(150,250,10),K=qr(35,60),dT=Math.round(U*I*t/(m1/1000*4180+K)*100)/100,a=U*I*t/dT-m1/1000*4180;
   return{q:`Calculează: un rezistor alimentat la U = ${qf(U)} V, I = ${qf(I)} A timp de ${t} s încălzește ${m1} g de apă din calorimetru cu ΔT = ${qf(dT)} K (după corecția de drift). Cât este echivalentul în apă K (c<sub>apă</sub> = 4180 J/(kg·K))?`,a,u:"J/K",tol:0.03,e:`K = UIt/ΔT − m₁c<sub>apă</sub> = ${qf(a,3)} J/K. Observă cât de sensibil este K la rotunjirea lui ΔT.`};}}
];
