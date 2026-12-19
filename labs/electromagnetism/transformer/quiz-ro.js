// Întrebările quizului pentru laboratorul transformatorului (română).
const QUIZ=[
 {q:"De ce, la un transformator cu miez închis, U₂/U₁ ≈ N₂/N₁?",o:["fluxul variabil din miez induce aceeași tensiune în fiecare spiră a ambelor bobine","curentul este același în cele două bobine","rezistența fiecărei bobine este proporțională cu numărul de spire"],a:0,
  e:"Fiecare spiră primește −dΦ/dt, iar fluxul este practic comun celor două bobine."},
 {q:"Ce mărime fixează amplitudinea inducției din miezul unui transformator alimentat la tensiune dată?",o:["tensiunea pe spiră a primarului, U₁/N₁","curentul din secundar","rezistența de sarcină"],a:0,
  e:"B_m = √2·U₁/(ωN₁A): fluxul este impus de tensiunea aplicată."},
 {q:"Anticipează, apoi verifică: pui jugul pe două foițe de hârtie (întrefier). Curentul de magnetizare…",o:["crește mult","rămâne practic același","scade"],a:0,
  e:"Întrefierul mărește reluctanța circuitului magnetic, deci scade inductanța primarului."},
 {q:"Anticipează, apoi verifică: încarci secundarul cu o rezistență tot mai mică. Curentul primarului…",o:["crește, aproximativ cu (N₂/N₁)·I₂","rămâne egal cu curentul de magnetizare","scade, pentru că fluxul se micșorează"],a:0,
  e:"Primarul compensează forța magnetomotoare a secundarului: N₁ΔI₁ = N₂I₂."},
 {q:`Măsoară în aplicație: cu bobinele 300/600, jugul închis, U₁ = 10 V și secundarul deschis, cât indică V₂?`,a:19.9,u:"V",tol:0.04,e:`U₂ ≈ U₁·N₂/N₁ = 20 V, puțin mai puțin din cauza căderii de tensiune pe primar și a dispersiei.`},
 {q:`Măsoară în aplicație: cu bobinele 300/150, jugul închis, U₁ = 24 V și secundarul deschis, ce putere indică wattmetrul?`,a:0.8,u:"W",tol:0.2,e:`În gol wattmetrul măsoară practic doar pierderile în fier, de ordinul a 0,8 W la inducția de aproximativ 0,9 T.`},
 {make(){const N=qr(2,12)*50,U=qr(6,24),f=50,A=qr(2,6),B=Math.SQRT2*U/(2*Math.PI*f*N*A*1e-4);return{q:`Calculează: un primar de ${N} spire este alimentat la ${U} V, 50 Hz; secțiunea miezului este ${A} cm². Ce amplitudine are inducția din miez?`,a:B,u:"T",tol:0.01,e:`B_m = √2·U/(2πfNA) = ${qf(B,3)} T.`};}},
 {make(){const U2=qr(80,240)/10,I2=qr(5,40)/10,P1=U2*I2/(qr(80,95)/100),e=100*U2*I2/P1;return{q:`Calculează: secundarul dă ${qf(U2)} V și ${qf(I2)} A pe o sarcină rezistivă, iar wattmetrul din primar indică ${qf(P1,3)} W. Cât este randamentul?`,a:e,u:"%",tol:0.01,e:`η = U₂I₂/P₁ = ${qf(e,3)} %.`};}}
];
