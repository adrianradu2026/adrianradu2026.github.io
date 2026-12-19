// Întrebările quizului pentru laboratorul etalonarea termocuplului (română).
const QUIZ=[
 {q:"Tensiunea unui termocuplu depinde de…",o:["diferența de temperatură dintre cele două joncțiuni și de perechea de metale", "doar temperatura joncțiunii calde, oricare ar fi referința", "lungimea și grosimea celor două fire"],a:0,
  e:"U ≈ S(T − T₀), cu S coeficientul Seebeck al perechii; de aceea joncțiunea de referință se ține la o temperatură cunoscută."},
 {q:"De ce se face întâi citirea cu ambele băi la aceeași temperatură?",o:["pentru a afla decalajul aparatului, care nu este o tensiune termoelectrică", "pentru a încălzi termocuplul înaintea măsurătorilor propriu-zise", "pentru a măsura direct coeficientul Seebeck, dintr-o singură citire"],a:0,
  e:"Cu T = T₀ tensiunea termoelectrică este zero; ce arată aparatul este decalajul lui. Folosirea pantei dreptei de etalonare îl elimină."},
 {q:"Prezice, apoi verifică: mărești temperatura de referință T₀ de la 0 °C la 20 °C, cu aceeași temperatură măsurată. Tensiunea…",o:["scade cu aproximativ S × 20 K", "crește cu aproximativ S × 20 K", "nu se schimbă deloc"],a:0,
  e:"Contează doar diferența de temperatură."},
 {q:"Prezice, apoi verifică: tipul J (Fe/CuNi) în loc de tipul K (NiCr/NiAl), aceleași temperaturi. Tensiunea este…",o:["mai mare", "mai mică", "aceeași"],a:0,
  e:"Circa 53 µV/K pentru tipul J față de circa 41 µV/K pentru tipul K."},
 {q:`Măsoară în aplicație: termocuplul K. Ce sensibilitate obții din panta dreptei de etalonare?`,a:41,u:"µV/K",tol:0.04,e:`S ≈ 41 µV/K pentru tipul K (se acceptă 4%).`},
 {q:`Măsoară în aplicație: termocuplul J. Ce sensibilitate obții?`,a:53,u:"µV/K",tol:0.04,e:`S ≈ 53 µV/K pentru tipul J (se acceptă 4%).`},
 {make(){const S=[41,43,53][qr(0,2)],T0=[0,20,40][qr(0,2)],T=T0+qr(4,16)*5,a=S*(T-T0)/1000;return{q:`Calculează: termocuplu cu S = ${S} µV/K, joncțiunea de referință la ${T0} °C, joncțiunea de măsură la ${T} °C. Ce tensiune dă?`,a,u:"mV",tol:0.01,e:`U = S(T − T₀)/1000 = ${qf(a,3)} mV.`};}},
 {make(){const S=[41,43,53][qr(0,2)],T0=[0,20,40][qr(0,2)],U=qr(50,400)/100,a=T0+U*1000/S;return{q:`Calculează: termocuplu cu S = ${S} µV/K, joncțiunea de referință la ${T0} °C; tensiunea este ${qf(U)} mV. Cât este temperatura joncțiunii de măsură?`,a,u:"°C",tol:0.01,e:`T = T₀ + 1000·U/S = ${qf(a,4)} °C.`};}}
];
