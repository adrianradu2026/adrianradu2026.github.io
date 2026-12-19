// Întrebările quizului pentru laboratorul dioda tunel (română).
const QUIZ=[
 {q:"Între vârf și vale, curentul unei diode tunel scade când tensiunea crește deoarece…",o:["tot mai puține stări ocupate dintr-o parte se află în dreptul unor stări libere din cealaltă", "dioda se încălzește, iar rezistența ei crește cu temperatura ca la un metal", "bariera devine tot mai groasă pe măsură ce tensiunea aplicată crește"],a:0,
  e:"Dincolo de vârf benzile nu mai sunt aliniate și curentul tunel scade; mai departe preia curentul obișnuit de difuzie."},
 {q:"De ce pot electronii să tuneleze prin joncțiunea acestei diode?",o:["doparea foarte puternică face bariera extrem de subțire", "bariera este foarte joasă, mai mică decât energia termică kT", "dioda lucrează la o temperatură foarte joasă"],a:0,
  e:"Transmisia unei bariere scade exponențial cu grosimea ei; un strat sărăcit de câțiva nanometri este destul de subțire."},
 {q:"Prezice, apoi verifică: diodă cu germaniu, rezistență serie de 50 Ω, tensiunea sursei mărită lent. Aproape de vârf, punctul de funcționare…",o:["sare brusc pe ramura de difuzie", "se deplasează lin pe toată caracteristica", "se oprește la vârf, oricare ar fi tensiunea sursei"],a:0,
  e:"Dreapta de sarcină taie caracteristica în trei puncte; circuitul rămâne pe ramura lui până când aceasta dispare. Cu 2 Ω se poate măsura toată curba."},
 {q:"Prezice, apoi verifică: diodă cu arseniură de galiu în loc de germaniu. Vârful se află…",o:["la o tensiune mai mare (circa 120 mV)", "la o tensiune mai mică (circa 30 mV)", "la aceeași tensiune (circa 65 mV)"],a:0,
  e:"Tensiunea de vârf depinde de dopare și de material; și valea și ramura de difuzie sunt deplasate spre tensiuni mai mari."},
 {q:`Măsoară în aplicație: dioda cu germaniu, rezistență serie de 2 Ω. Cât este curentul de vârf?`,a:10,u:"mA",tol:0.08,e:`I<sub>p</sub> ≈ 10 mA (se acceptă 8%).`},
 {q:`Măsoară în aplicație: dioda cu germaniu. La ce tensiune este vârful?`,a:65,u:"mV",tol:0.12,e:`U<sub>p</sub> ≈ 65 mV (se acceptă 12%: maximul este plat, deci tensiunea se localizează mai greu decât curentul).`},
 {make(){const Up=qr(50,130),a=1000/Up;return{q:`Calculează: curentul tunel este descris de i = C·U·e<sup>−αU</sup>. Dacă vârful este la U<sub>p</sub> = ${Up} mV, cât este α?`,a,u:"V⁻¹",tol:0.01,e:`Maximul lui U·e<sup>−αU</sup> este la U = 1/α, deci α = 1/U<sub>p</sub> = ${qf(a,3)} V⁻¹.`};}},
 {make(){const Up=qr(50,130),Ip=qr(30,120)/10,a=Ip*Math.E/(Up/1000);return{q:`Calculează: vârf la U<sub>p</sub> = ${Up} mV cu I<sub>p</sub> = ${qf(Ip)} mA. Cât este constanta C din i = C·U·e<sup>−αU</sup>?`,a,u:"mA/V",tol:0.01,e:`I<sub>p</sub> = C·U<sub>p</sub>/e, deci C = e·I<sub>p</sub>/U<sub>p</sub> = ${qf(a,3)} mA/V (e = 2,718).`};}}
];
