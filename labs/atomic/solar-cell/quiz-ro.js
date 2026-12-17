// Întrebările quizului pentru laboratorul celula solară (română).
const QUIZ=[
 {q:"O celulă solară debitează puterea maximă…",o:["la cotul caracteristicii, pentru o anumită rezistență de sarcină", "în scurtcircuit, unde curentul este cel mai mare", "în gol, unde tensiunea este cea mai mare"],a:0,
  e:"P = UI este zero atât în scurtcircuit (U = 0), cât și în gol (I = 0); maximul se află între ele."},
 {q:"Când iradianța crește, curentul de scurtcircuit și tensiunea în gol…",o:["curentul crește proporțional, tensiunea doar puțin", "atât curentul, cât și tensiunea cresc proporțional", "tensiunea crește proporțional, curentul rămâne același"],a:0,
  e:"I<sub>sc</sub> ∝ G, iar U<sub>oc</sub> ≈ n(kT/e)·ln(I<sub>ph</sub>/I₀)."},
 {q:"Prezice, apoi verifică: rotești celula cu 60°. Curentul de scurtcircuit…",o:["se înjumătățește", "nu se schimbă", "scade la un sfert"],a:0,
  e:"Fluxul prin celulă este proporțional cu cos θ, iar cos 60° = 0,5."},
 {q:"Prezice, apoi verifică: celulă de siliciu amorf în loc de monocristalin, aceeași iradianță. Ea dă…",o:["o tensiune în gol mai mare, dar un curent mult mai mic", "o tensiune în gol mai mare și un curent mai mare", "aceeași caracteristică: ambele celule sunt din siliciu"],a:0,
  e:"Banda interzisă mai largă ridică tensiunea, dar sunt colectați mult mai puțini dintre purtătorii creați."},
 {q:`Măsoară în aplicație: celula monocristalină, lampa la 30 cm, 0°. Ce curent de scurtcircuit citești?`,a:35*20*62.5/0.09/1000,u:"mA",tol:0.08,e:`G = 1000 W/m² × (25/30)² ≈ 694 W/m², iar I<sub>sc</sub> ≈ 35 mA/cm² × 20 cm² × 0,694 ≈ 486 mA (se acceptă 8%).`},
 {q:`Măsoară în aplicație: celula monocristalină, lampa la 25 cm. Ce tensiune în gol citești?`,a:0.60,u:"V",tol:0.04,e:`U<sub>oc</sub> ≈ 0,60 V (se acceptă 4%).`},
 {make(){const U=qr(55,62)/100,I=qr(30,70)*10,P=Math.round(qr(60,78)/100*U*I),a=P/(U*I);return{q:`Calculează: U<sub>oc</sub> = ${qf(U)} V, I<sub>sc</sub> = ${I} mA și P<sub>max</sub> = ${P} mW. Cât este factorul de umplere?`,a,u:"",tol:0.01,e:`FF = P<sub>max</sub>/(U<sub>oc</sub>I<sub>sc</sub>) = ${qf(a,3)}.`};}},
 {make(){const G=qr(3,10)*100,P=qr(40,300),a=P*1e-3/(G*20e-4)*100;return{q:`Calculează: o celulă cu aria de 20 cm² debitează P<sub>max</sub> = ${P} mW la o iradianță de ${G} W/m². Cât este randamentul ei?`,a,u:"%",tol:0.01,e:`η = P<sub>max</sub>/(G·A) = ${qf(a,3)}%.`};}}
];
