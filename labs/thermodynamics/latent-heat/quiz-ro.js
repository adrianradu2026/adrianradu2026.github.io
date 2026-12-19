// Întrebările quizului pentru laboratorul de căldură latentă (română).
const QUIZ=[
 {q:"În timpul topirii, gheața primește căldură, dar temperatura ei rămâne 0 °C. Unde se duce energia?",o:["în ruperea legăturilor dintre molecule (energia potențială crește)","în creșterea vitezei medii a moleculelor","se pierde integral în mediul înconjurător"],a:0,
  e:"Temperatura măsoară energia cinetică medie; la tranziția de fază crește energia potențială de interacțiune."},
 {q:"De ce căldura de vaporizare a apei este mult mai mare decât cea de topire?",o:["la vaporizare moleculele se separă complet și vaporii fac lucru mecanic împotriva atmosferei","pentru că apa fierbe la o temperatură mai mare decât cea de topire","pentru că vaporii au căldură specifică mai mare decât gheața"],a:0,
  e:"La topire se rupe doar o parte din legăturile de hidrogen; la vaporizare toate, plus lucrul pΔV."},
 {q:"Prezice, apoi verifică: aceeași apă caldă, de două ori mai multă gheață. Temperatura finală…",o:["scade mai mult, aproape dublu","scade la fel de mult","scade mai puțin"],a:0,
  e:"Gheața absoarbe căldura de topire și pe cea de încălzire a apei rezultate; dublarea masei aproape dublează scăderea, câtă vreme rămâne destulă căldură pentru topire."},
 {q:"Prezice, apoi verifică: treci fierbătorul la o treaptă de putere de două ori mai mare. Viteza de evaporare…",o:["crește de mai mult de două ori","crește exact de două ori","rămâne aceeași, apa fierbe tot la 100 °C"],a:0,
  e:"r = (P − P<sub>p</sub>)/λ<sub>v</sub>: pierderile rămân aceleași, deci partea folosită pentru evaporare crește de mai mult de două ori."},
 {q:`Măsoară în aplicație: ce căldură latentă de topire obții?`,a:334,u:"kJ/kg",tol:0.05,e:`Valoarea tabelară este 334 kJ/kg; se acceptă 5%.`},
 {q:`Măsoară în aplicație: ce căldură latentă de vaporizare obții din dreapta r(P)?`,a:2257,u:"kJ/kg",tol:0.05,e:`λ<sub>v</sub> = 1/pantă ≈ 2257 kJ/kg la 100 °C; se acceptă 5%.`},
 {make(){const m1=qr(150,250,10),K=qr(35,60),T1=qr(340,420)/10,mg=qr(20,45),Tf=Math.round(((m1/1000*4180+K)*T1-mg/1000*334000)/(m1/1000*4180+K+mg/1000*4180)*100)/100,a=((m1/1000*4180+K)*(T1-Tf)-mg/1000*4180*Tf)/(mg/1000)/1000;
   return{q:`Calculează: ${m1} g de apă la T₁ = ${qf(T1)} °C, calorimetru cu K = ${K} J/K; se adaugă ${mg} g de gheață la 0 °C; T<sub>f</sub> = ${qf(Tf)} °C. Cât este căldura latentă de topire (c = 4180 J/(kg·K))?`,a,u:"kJ/kg",tol:0.01,e:`λ<sub>t</sub> = [(m₁c + K)(T₁ − T<sub>f</sub>) − m<sub>g</sub>cT<sub>f</sub>]/m<sub>g</sub> = ${qf(a,3)} kJ/kg.`};}},
 {make(){const P1=qr(30,45)*10,P2=P1+qr(20,35)*10,Pl=qr(30,60),r1=Math.round((P1-Pl)/2257*10000)/10000,r2=Math.round((P2-Pl)/2257*10000)/10000,a=(P2-P1)/(r2-r1);
   return{q:`Calculează: la P₁ = ${P1} W apa se evaporă cu r₁ = ${qf(r1)} g/s, iar la P₂ = ${P2} W cu r₂ = ${qf(r2)} g/s. Cât este căldura latentă de vaporizare?`,a,u:"kJ/kg",tol:0.02,e:`λ<sub>v</sub> = (P₂ − P₁)/(r₂ − r₁) = ${qf(a,3)} J/g = ${qf(a,3)} kJ/kg; pierderile se elimină prin diferență.`};}}
];
