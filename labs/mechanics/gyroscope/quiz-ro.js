// Întrebările quizului pentru laboratorul giroscopului (română).
const QUIZ=[
 {q:"De ce masa adăugată nu răstoarnă giroscopul?",o:["cuplul ei schimbă direcția momentului cinetic în plan orizontal, nu înclinarea lui","contragreutatea anulează greutatea masei adăugate","rotorul în rotație nu mai are greutate"],a:0,e:"dL/dt = M: variația lui L este orizontală și perpendiculară pe braț, deci brațul se rotește în azimut."},
 {q:"Cum depinde perioada precesiei de turația rotorului?",o:["este proporțională cu ea","este invers proporțională cu ea","nu depinde de ea"],a:0,e:"T_p = 4π²If/(mgd)."},
 {q:"Prezice, apoi verifică: dublezi masa adăugată, la aceeași turație. Perioada precesiei…",o:["se înjumătățește","se dublează","rămâne aceeași"],a:0,e:"Cuplul se dublează, deci Ω se dublează."},
 {q:"Prezice, apoi verifică: eliberezi brațul din repaus la turația cea mai mare. Nutația este, față de turația mică…",o:["mai rapidă și mai mică","mai lentă și mai mare","la fel"],a:0,e:"ω_n = Iω/I⊥ crește, amplitudinea ∝ 1/ω² scade."},
 {q:"Măsoară în aplicație: la aceeași turație, cât este raportul T_p(50 g)/T_p(200 g), la aceeași distanță?",a:4,u:"",tol:0.05,e:"T_p este invers proporțională cu masa: raportul este 4."},
 {q:"Măsoară în aplicație: cât este raportul T_p·m·d/f pentru două măsurători cu mase și distanțe diferite (al doilea împărțit la primul)?",a:1,u:"",tol:0.03,e:"T_p·m·d/f = 4π²I/g nu depinde de masă și distanță."},
 {make(){const m=qr(50,200)/1000,d=qr(15,25)/100,f=qr(10,20),I=qr(110,140)/10000,T=4*Math.PI**2*I*f/(m*9.81*d);return{q:`Calculează: un rotor cu I = ${qf(I)} kg·m² se rotește cu ${f} Hz; masa de ${qf(m*1000)} g este la ${qf(d*100)} cm de pivot. Cât este perioada precesiei (g = 9,81 m/s²)?`,a:T,u:"s",tol:0.01,e:`T_p = 4π²If/(mgd) = ${qf(T,3)} s.`};}},
 {make(){const m=qr(50,200)/1000,d=qr(15,25)/100,f=qr(10,20),T=+(4*Math.PI**2*qr(110,140)/10000*f/(m*9.81*d)).toPrecision(3),I=T*m*9.81*d/(4*Math.PI**2*f);return{q:`Calculează: cu ${qf(m*1000)} g la ${qf(d*100)} cm și turația ${f} Hz, perioada precesiei este ${qf(T)} s. Cât este momentul de inerție al rotorului (g = 9,81 m/s²)?`,a:I,u:"kg·m²",tol:0.01,e:`I = T_p m g d/(4π²f) = ${qf(I,3)} kg·m².`};}}
];
