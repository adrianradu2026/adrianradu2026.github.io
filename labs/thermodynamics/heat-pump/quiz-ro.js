// Întrebările quizului pentru laboratorul pompei de căldură (română).
const QUIZ=[
 {q:"De ce poate COP-ul unei pompe de căldură să fie mai mare decât 1?",o:["pentru că mută căldura luată de la sursa rece, iar puterea electrică doar o transportă","pentru că încalcă principiul întâi","pentru că rezistența compresorului produce multă căldură"],a:0,e:"Q̇_h = Q̇_c + Ẇ: majoritatea căldurii livrate vine de la sursa rece."},
 {q:"Ce transformare suferă agentul frigorific în ventilul de laminare?",o:["o destindere la entalpie constantă","o compresie adiabatică","o condensare la presiune constantă"],a:0,e:"În diagrama p–h, laminarea este o dreaptă verticală."},
 {q:"Prezice, apoi verifică: pe măsură ce apa din vasul cald se încălzește, COP_h…",o:["scade","crește","rămâne constant"],a:0,e:"Crește diferența dintre temperaturile de condensare și de vaporizare."},
 {q:"Prezice, apoi verifică: dacă sursa rece este aerul camerei, la aceeași temperatură a vasului cald COP_h este, față de cazul cu vasul rece aflat la câteva grade…",o:["mai mare","mai mic","același"],a:0,e:"Aerul camerei rămâne cald, deci temperatura de vaporizare este mai mare."},
 {q:"Măsoară în aplicație: cu câte grade este temperatura de condensare (din presiunea înaltă) peste temperatura apei calde, în mijlocul încălzirii? (aproximativ)",a:8,u:"K",abs:4,e:"Diferența, de câteva grade, este necesară ca să treacă prin serpentină câteva sute de wați."},
 {q:"Măsoară în aplicație: cât este COP_h la începutul încălzirii, cu vasele de 4 kg? (aproximativ)",a:5.5,u:"",abs:1.5,e:"La început diferența de temperatură este mică și COP_h este mare, în jur de 4–6."},
 {make(){const th=qr(30,55),tc=qr(0,15);const e=(th+273.15)/(th-tc);return{q:`Calculează: COP-ul ideal la încălzire al unei pompe de căldură între ${tc} °C și ${th} °C.`,a:e,u:"",tol:0.02,e:`COP = T_h/(T_h − T_c) = ${qf(e,3)}.`};}},
 {make(){const h1=qr(400,412),h2=qr(430,448),h3=qr(240,265),e=(h2-h3)/(h2-h1);return{q:`Calculează: într-un ciclu, h₁ = ${h1} kJ/kg, h₂ = ${h2} kJ/kg, h₃ = ${h3} kJ/kg. Cât este COP-ul ciclului la încălzire?`,a:e,u:"",tol:0.02,e:`COP = (h₂ − h₃)/(h₂ − h₁) = ${qf(e,3)}.`};}}
];
