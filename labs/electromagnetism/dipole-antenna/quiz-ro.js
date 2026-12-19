// Întrebările quizului pentru antena dipol (română).
const QUIZ=[
 {q:"În ce direcție nu radiază un dipol?",o:["de-a lungul axei sale","perpendicular pe axă","radiază la fel în toate direcțiile"],a:0,e:"Sarcinile care oscilează de-a lungul axei nu produc câmp transversal în acea direcție."},
 {q:"De ce curentul detectorului scade ca 1/r² și nu ca 1/r?",o:["dioda dă un curent proporțional cu puterea, adică cu E²","câmpul electric scade ca 1/r²","aerul absoarbe unda"],a:0,e:"Câmpul scade ca 1/r, iar detecția pătratică dă un semnal proporțional cu E²."},
 {q:"Anticipează, apoi verifică: dacă rotești dipolul receptor cu 90° (ψ = 90°), semnalul…",o:["scade până la fond","rămâne același","se dublează"],a:0,e:"Dipolul este perpendicular pe câmpul electric și nu culege nimic."},
 {q:"Anticipează, apoi verifică: dacă dublezi distanța (fără placă), semnalul fără fond…",o:["scade de 4 ori","scade de 2 ori","scade de 8 ori"],a:0,e:"Intensitatea scade ca 1/r²."},
 {make(){const f=qr(400,900),l=29979/f;return{q:`Calculează: lungimea unui dipol în semiundă pentru f = ${f} MHz, cu factorul de scurtare 0,95 (în cm).`,a:0.95*l/2,u:"cm",tol:0.02,e:`L = 0,95·c/(2f) = ${qf(0.95*l/2,3)} cm.`};}},
 {make(){const d=qr(250,400)/10,n=qr(3,5),f=29979/(2*d/n*1);return{q:`Calculează: între primul și al ${n+1}-lea minim al undei staționare sunt ${qf(d,3)} cm. Frecvența (în MHz)?`,a:29979/(2*d/n),u:"MHz",tol:0.02,e:`λ = 2·${qf(d,3)}/${n} cm; f = c/λ = ${qf(29979/(2*d/n),4)} MHz.`};}},
 {q:"Măsoară în aplicație: la θ = 0° (receptorul pe axa dipolului emițător), microampermetrul arată…",o:["doar fondul, în jur de 1 µA","semnalul maxim","jumătate din maxim"],a:0,e:"Dipolul nu radiază de-a lungul axei."},
 {q:"Măsoară în aplicație: lungimea de rezonanță a dipolului receptor este între…",o:["30 și 35 cm","10 și 15 cm","50 și 60 cm"],a:0,e:"Lungimea de undă este de 64–71 cm, iar rezonanța apare la circa 0,95·λ/2."}
];
