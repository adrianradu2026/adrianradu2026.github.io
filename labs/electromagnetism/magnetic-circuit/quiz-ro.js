// Întrebările quizului pentru laboratorul legea circuitului magnetic (română).
const QUIZ=[
 {q:"Legea circuitului magnetic afirmă că circulația lui H pe un contur închis este egală cu…",o:["curentul total care străbate o suprafață mărginită de contur", "fluxul magnetic printr-o suprafață mărginită de contur", "zero pentru orice contur închis, indiferent ce înconjoară"],a:0,
  e:"∮H·dl = I<sub>tot</sub>, curenții de sensuri opuse fiind luați cu semne opuse."},
 {q:"Când acul din mica bobină de măsură stă perpendicular pe segment, înseamnă că…",o:["câmpul bobinei de măsură compensează componenta tangențială a câmpului", "câmpul bobinei mari este nul la mijlocul acelui segment", "bobina de măsură a anulat câmpul magnetic terestru"],a:0,
  e:"În bobina de măsură rămâne doar componenta normală, deci acul se așază de-a curmezișul segmentului; este o metodă de zero."},
 {q:"Anticipează, apoi verifică: pentru elipsa care înconjoară ambele laturi ale bobinei, suma Σ H<sub>t</sub>Δl este…",o:["aproximativ zero", "aproximativ 2NI", "aproximativ NI"],a:0,
  e:"Curentul total înlănțuit este NI − NI = 0, deși câmpul nu este nul pe niciun segment."},
 {q:"Anticipează, apoi verifică: un contur neregulat în jurul unei laturi, față de cercul din jurul aceleiași laturi, dă o sumă…",o:["egală, deși termenii sunt distribuiți diferit", "mai mică, deoarece conturul este mai lung", "mai mare, deoarece conturul este mai lung"],a:0,
  e:"Circulația depinde doar de curentul înlănțuit, nu de forma conturului."},
 {q:`Măsoară în aplicație: cerc în jurul unei laturi a bobinei, N = 100, I = 1 A. Ce sumă Σ H<sub>t</sub>Δl obții pe cele 12 segmente?`,a:100,u:"A",tol:0.08,e:`NI = 100 A (se acceptă 8%: suma pe 12 segmente și constanta bobinei de măsură contribuie fiecare cu câteva procente).`},
 {q:`Măsoară în aplicație: cerc care nu înlănțuie nimic, N = 100, I = 1 A. Ce sumă obții?`,a:0,u:"A",abs:6,e:`Zero, în limita erorilor de măsură (se acceptă ±6 A); termenii pozitivi și negativi se compensează.`},
 {make(){const N=[50,100,200][qr(0,2)],I=qr(2,30)/10,a=N*I;return{q:`Calculează: o bobină cu N = ${N} spire este parcursă de I = ${qf(I)} A. Cât este circulația lui H pe un contur care înconjoară o dată una dintre laturile ei?`,a,u:"A",tol:0.01,e:`∮H·dl = NI = ${qf(a,3)} A.`};}},
 {make(){const i=qr(20,450),a=2000*i/1000;return{q:`Calculează: bobina de măsură are 2000 de spire pe metru. Acul este perpendicular pe segment la i = ${i} mA. Cât este H<sub>t</sub>?`,a,u:"A/m",tol:0.01,e:`H<sub>t</sub> = n·i = ${qf(a,3)} A/m.`};}}
];
