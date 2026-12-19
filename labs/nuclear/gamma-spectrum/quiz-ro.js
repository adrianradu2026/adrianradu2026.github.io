// Întrebările quizului pentru laboratorul spectrometria gamma (română).
const QCE=E=>{const k=2*E/511.0;return E*k/(1+k);};   // Compton edge (keV)
const QUIZ=[
 {q:"Picul de absorbție totală este produs de fotonii care…",o:["își lasă toată energia în cristal", "trec prin cristal fără să interacționeze", "sunt împrăștiați în ecranul de plumb"],a:0,
  e:"Fie prin efect fotoelectric, fie prin împrăștiere Compton urmată de absorbția fotonului împrăștiat."},
 {q:"Fondul Compton, de sub pic, apare deoarece…",o:["fotonul împrăștiat iese din cristal cu o parte din energie", "sursa emite și un spectru continuu de fotoni gamma", "fotomultiplicatorul adaugă un zgomot care depinde de energie"],a:0,
  e:"Electronul ia între zero și o energie maximă (marginea Compton), atinsă la retroîmprăștiere."},
 {q:"Prezice, apoi verifică: în spectrul lui ²²Na apare, pe lângă picul de 1274,5 keV, un pic intens la…",o:["511 keV, de la anihilarea pozitronilor", "662 keV, de la nucleul produs ¹³⁷Ba", "doar 1022 keV, de la generarea de perechi"],a:0,
  e:"²²Na este emițător β⁺; fiecare pozitron se anihilează cu un electron, dând doi fotoni de 511 keV."},
 {q:"Prezice, apoi verifică: treci amplificarea de la × 1 la × 2. Picurile…",o:["se mută la canale cam de două ori mai mari", "rămân în aceleași canale ca înainte", "se mută la canale cam de două ori mai mici"],a:0,
  e:"Canalul este proporțional cu amplitudinea impulsului; etalonarea în energie trebuie refăcută."},
 {q:`Măsoară în aplicație: ¹³⁷Cs. Cât este rezoluția R = FWHM/E a picului de 661,7 keV, în procente?`,a:1.8*Math.sqrt(661.7)/661.7*100,u:"%",tol:0.13,e:`R ≈ 7% la 662 keV, tipic pentru NaI(Tl) (se acceptă 13%, adică aproximativ între 6,1% și 7,9%).`},
 {make(){const a=QCE(661.7);return{q:`Măsoară în aplicație: ¹³⁷Cs, după etalonarea în energie. La ce energie este marginea Compton?`,a,u:"keV",tol:0.05,e:`E<sub>C</sub> = E·2α/(1 + 2α), cu α = E/(mc²) = 1,295: circa ${qf(a,3)} keV (se acceptă 5%).`};}},
 {make(){const E=qr(30,150)*10,a=QCE(E);return{q:`Calculează: la ce energie este marginea Compton pentru fotoni de ${E} keV? (mc² = 511,0 keV)`,a,u:"keV",tol:0.01,e:`E<sub>C</sub> = E·(2E/(mc²))/(1 + 2E/(mc²)) = ${qf(a,4)} keV.`};}},
 {make(){const E=qr(30,150)*10,a=E/(1+2*E/511.0);return{q:`Calculează: ce energie are un foton de ${E} keV după ce a fost împrăștiat la 180° (picul de retroîmprăștiere)?`,a,u:"keV",tol:0.01,e:`E′ = E/(1 + 2E/(mc²)) = ${qf(a,4)} keV.`};}}
];
