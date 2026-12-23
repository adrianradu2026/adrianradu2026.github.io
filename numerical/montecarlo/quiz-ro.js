// Întrebările quizului pentru aplicația despre metoda Monte Carlo (română).
const QUIZ=[
 {make(){const N=qr(2,9)*1000,k=Math.round(N*Math.PI/4*(1+(Math.random()-.5)*.02));const v=4*k/N;return{q:`Din ${N} puncte aleatoare în pătratul unitate, ${k} cad în sfertul de cerc. Calculează estimarea lui π.`,a:v,u:"",tol:0.0005,e:`π ≈ 4·${k}/${N} = ${qf(v)}.`};}},
 {make(){const s=qr(5,20)/10,N=qr(1,9)*10000;const v=s/Math.sqrt(N);return{q:`O încercare are abaterea standard σ = ${qf(s)}. Calculează eroarea standard a mediei pentru N = ${N} (în unități de 10⁻³).`,a:v*1000,u:"",tol:0.002,e:`σ/√N = ${qf(s)}/√${N} = ${qf(v*1000)}·10⁻³.`};}},
 {make(){const k=qr(2,10);return{q:`De câte ori trebuie mărit numărul de puncte pentru ca eroarea Monte Carlo să scadă de ${k} ori?`,a:k*k,u:"",tol:0.001,e:`Eroarea ∝ 1/√N, deci N crește de ${k}² = ${k*k} ori.`};}},
 {make(){const d=qr(3,12);const m=Math.floor(Math.pow(1e6,1/d)+1e-9);return{q:`O grilă regulată cu cel mult 10⁶ puncte în ${d} dimensiuni: câte puncte are pe fiecare axă?`,a:m,u:"",tol:0.001,e:`m = ⌊10^(6/${d})⌋ = ${m}.`};}},
 {make(){const a=qr(11,19)/10;const v=a*a;return{q:`Prin reducerea varianței, abaterea standard a unei încercări scade de ${qf(a)} ori. De câte ori mai puține puncte sunt necesare pentru aceeași precizie?`,a:v,u:"",tol:0.002,e:`N ∝ σ², deci de ${qf(a)}² = ${qf(v)} ori.`};}},
 {q:"De ce estimarea prin valoarea medie a lui 4/(1 + x²) este mai precisă decât numărarea punctelor din sfertul de cerc?",o:["are o abatere standard mai mică pentru o încercare","folosește mai multe puncte","este exactă pentru polinoame"],a:0,e:"σ scade de la 1,64 la 0,64."},
 {q:"De ce este metoda Monte Carlo avantajoasă în multe dimensiuni?",o:["eroarea σ/√N nu depinde explicit de numărul de dimensiuni","pentru că punctele aleatoare sunt mai rapide","pentru că eroarea scade ca 1/N²"],a:0,e:"O grilă cu N puncte are doar N^(1/d) puncte pe axă."},
 {q:"Ce au special punctele Halton?",o:["umplu domeniul cât mai uniform, fără aglomerări și goluri","sunt perfect aleatoare","sunt așezate pe o grilă regulată"],a:0,e:"Sunt cvasialeatoare: au discrepanță mică."},
];
