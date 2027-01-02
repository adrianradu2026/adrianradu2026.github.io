// Întrebările quizului pentru laboratorul câmpul magnetic terestru (română).
const KH=Math.pow(0.8,1.5)*4e-7*Math.PI*154/0.2*1000;   // mT/A
const QUIZ=[
 {q:"Cu axa bobinelor perpendiculară pe direcția nord–sud (φ = 90°), deviația α a acului satisface…",o:["tg α = B<sub>H</sub>/B<sub>Po</sub>", "sin α = B<sub>H</sub>/B<sub>Po</sub>", "α = B<sub>H</sub>/B<sub>Po</sub>"],a:0,
  e:"Acul se așază după rezultanta a două câmpuri perpendiculare: componenta orizontală a câmpului terestru B<sub>Po</sub> și câmpul bobinelor B<sub>H</sub>."},
 {q:"Înclinația θ este…",o:["unghiul dintre câmpul total și orizontală", "unghiul dintre nordul magnetic și cel geografic", "deviația produsă de bobine"],a:0,
  e:"B<sub>Pv</sub> = B<sub>Po</sub> tg θ și B<sub>P</sub> = B<sub>Po</sub>/cos θ; unghiul dintre nordul magnetic și cel geografic este declinația."},
 {q:"Anticipează, apoi verifică: φ = 90°. Când acul este deviat cu exact 45°, câmpul bobinelor este…",o:["egal cu componenta orizontală a câmpului terestru", "dublul componentei orizontale a câmpului terestru", "jumătate din componenta orizontală a câmpului terestru"],a:0,
  e:"tg 45° = 1, deci B<sub>H</sub> = B<sub>Po</sub>: curentul de la 45° dă direct B<sub>Po</sub> = kI."},
 {q:"Anticipează, apoi verifică: la latitudinea noastră, componenta verticală a câmpului terestru, față de cea orizontală, este…",o:["mai mare (înclinație de circa 60°)", "mai mică (înclinație de circa 30°)", "egală (înclinație de 45°)"],a:0,
  e:"tg 60° ≈ 1,7: câmpul intră abrupt în pământ, deci câmpul total este cam dublul componentei orizontale."},
 {q:`Măsoară în aplicație: etalonează bobinele Helmholtz cu teslametrul. Ce constantă k a bobinelor obții?`,a:KH,u:"mT/A",tol:0.05,e:`Teorie: k = (4/5)<sup>3/2</sup>μ₀N/R ≈ ${qf(KH,3)} mT/A pentru N = 154 și R = 20 cm (se acceptă 5%).`},
 {q:`Măsoară în aplicație: acul în plan orizontal, φ = 90°. Ce componentă orizontală B<sub>Po</sub> a câmpului terestru obții?`,a:22.8,u:"µT",abs:2,e:`În zona Bucureștiului B<sub>Po</sub> ≈ 22,9 µT; în aplicație este între 21,8 și 23,8 µT (se acceptă 22,8 ± 2 µT). Panta graficului din aplicație este chiar B<sub>Po</sub>; dacă reprezinți tg α în funcție de I, panta este k/B<sub>Po</sub>.`},
 {make(){const I=qr(10,80),al=qr(20,70),a=KH*I/Math.tan(al*Math.PI/180);return{q:`Calculează: cu k = ${qf(KH,4)} mT/A și φ = 90°, un curent de ${I} mA deviază acul cu ${al}°. Cât este B<sub>Po</sub>?`,a,u:"µT",tol:0.01,e:`B<sub>Po</sub> = kI/tg α = ${qf(a,3)} µT.`};}},
 {make(){const Bo=qr(180,260)/10,th=qr(50,70),a=Bo/Math.cos(th*Math.PI/180);return{q:`Calculează: componenta orizontală ${qf(Bo)} µT, înclinația ${th}°. Cât este câmpul total?`,a,u:"µT",tol:0.01,e:`B<sub>P</sub> = B<sub>Po</sub>/cos θ = ${qf(a,3)} µT.`};}}
];
