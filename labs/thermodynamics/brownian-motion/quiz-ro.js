// Întrebările quizului pentru mișcarea browniană (română).
const QUIZ=[
 {q:"Cum crește deplasarea pătratică medie a unei particule browniene cu timpul?",o:["liniar","cu pătratul timpului","exponențial"],a:0,e:"MSD = 4Dτ în plan."},
 {q:"De ce nu trece dreapta MSD(τ) exact prin origine?",o:["din cauza erorilor de poziționare a particulei pe imagine","din cauza gravitației","pentru că particula are o viteză inițială"],a:0,e:"Erorile adaugă o constantă 4σ²."},
 {q:"Prezice, apoi verifică: cu bile de 2 µm în loc de 1 µm, în același lichid, panta MSD(τ)…",o:["se înjumătățește","se dublează","rămâne aceeași"],a:0,e:"D ∝ 1/r."},
 {q:"Prezice, apoi verifică: încălzind apa de la 15 °C la 35 °C, coeficientul de difuzie…",o:["crește cu mult mai mult decât raportul temperaturilor absolute","crește exact în raportul temperaturilor absolute","scade"],a:0,e:"Și vâscozitatea scade, de la 1,14 la 0,72 mPa·s."},
 {q:"Măsoară în aplicație: câți µm înseamnă un pixel la obiectivul 40×? (aproximativ)",a:0.18,u:"µm",tol:0.05,e:"Lama micrometrică dă circa 0,18 µm/px."},
 {q:"Măsoară în aplicație: de câte ori este mai mic D în glicerina 40 % decât în apă, la 20 °C? (aproximativ)",a:3.7,u:"",abs:0.8,e:"D ∝ 1/η, iar glicerina 40 % are η de circa 3,7 ori mai mare."},
 {make(){const d=qr(5,20)/10,T=qr(15,35,5),eta=[1.138,1.002,0.890,0.797,0.719][(T-15)/5],D=1.380649e-23*(T+273.15)/(3*Math.PI*eta*1e-3*d*1e-6)*1e12;return{q:`Calculează: coeficientul de difuzie (µm²/s) al unei bile cu diametrul ${qf(d,2)} µm în apă la ${T} °C (η = ${qf(eta,4)} mPa·s).`,a:D,u:"µm²/s",tol:0.02,e:`D = k_B·T/(3πηd) = ${qf(D,3)} µm²/s.`};}},
 {make(){const D=qr(20,60)/100,dt=qr(1,4)*0.5,m=4*D*dt;return{q:`Calculează: pentru D = ${qf(D,2)} µm²/s, cât este deplasarea pătratică medie în plan după ${qf(dt,2)} s?`,a:m,u:"µm²",tol:0.02,e:`MSD = 4Dτ = ${qf(m,3)} µm².`};}}
];
