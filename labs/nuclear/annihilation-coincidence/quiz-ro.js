// Întrebările quizului pentru radiația de anihilare (română).
const QUIZ=[
 {q:"De ce cei doi fotoni de anihilare pleacă în sensuri opuse?",o:["impulsul total al perechii electron–pozitron în repaus este zero","fotonii se resping electric","detectoarele îi atrag"],a:0,e:"Conservarea impulsului cere ca impulsurile celor doi fotoni să se anuleze."},
 {q:"De ce fiecare foton are 511 keV?",o:["este energia de repaus a electronului, m·c²","este energia dezintegrării ²²Na","este energia de legătură a electronului"],a:0,e:"Energia de repaus 2·m·c² se împarte egal între cei doi fotoni."},
 {q:"Prezice, apoi verifică: dacă îndepărtezi detectoarele de sursă, curba coincidențelor în funcție de unghi devine…",o:["mai îngustă","mai lată","nu se schimbă"],a:0,e:"Lățimea unghiulară este proporțională cu a/r."},
 {q:"Prezice, apoi verifică: la 90°, coincidențele sunt, față de cele de la 180°…",o:["de sute de ori mai puține","la fel de multe","de două ori mai puține"],a:0,e:"Rămân doar coincidențele cu fotonul de 1275 keV și cele întâmplătoare."},
 {make(){const ra=qr(500,3000,100),rb=qr(500,3000,100),tau=[20,100,1000][qr(0,2)],r=2*tau*1e-9*ra*rb;return{q:`Calculează: viteza coincidențelor întâmplătoare pentru R<sub>A</sub> = ${ra} s⁻¹, R<sub>B</sub> = ${rb} s⁻¹ și τ = ${tau} ns (în s⁻¹).`,a:r,u:"s⁻¹",tol:0.02,e:`R = 2·τ·R<sub>A</sub>·R<sub>B</sub> = ${qf(r,3)} s⁻¹.`};}},
 {make(){const r=[100,150,200,300][qr(0,3)],f=1.616*19/r*180/Math.PI;return{q:`Calculează: lățimea la jumătate a curbei unghiulare pentru detectoare cu raza de 19 mm aflate la ${r/10} cm (în grade).`,a:f,u:"°",tol:0.02,e:`Δθ = 1,62·a/r = ${qf(f,3)}°.`};}},
 {q:"Măsoară în aplicație: maximul coincidențelor apare la o indicație a brațului…",o:["la 1°–2,5° de 180°","exact la 180,0°","la 90°"],a:0,e:"Scala brațului are o abatere de zero."},
 {q:"Măsoară în aplicație: la maximul unghiular, cu fereastra de 511 keV, raportul N<sub>c</sub>/N<sub>A</sub> este de aproximativ…",o:["0,2–0,3","0,01","0,9"],a:0,e:"Este eficiența de detecție a vârfului de 511 keV în detectorul B."}
];
