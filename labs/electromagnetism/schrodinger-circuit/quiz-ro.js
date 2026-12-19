// Întrebările quizului pentru laboratorul ecuația Schrödinger pe un circuit (română).
const QUIZ=[
 {q:"În analogia dintre lanțul LC și ecuația Schrödinger, energiei particulei îi corespunde…",o:["pătratul frecvenței, (ω/ω₀)²", "tensiunea generatorului, U", "rezistența de alimentare, R"],a:0,
  e:"Ecuația nodurilor U<sub>k+1</sub> − 2U<sub>k</sub> + U<sub>k−1</sub> + (ω²L<sub>s</sub>C<sub>p</sub> − L<sub>s</sub>/L<sub>p</sub>)U<sub>k</sub> = 0 este forma cu diferențe finite a ecuației Schrödinger, cu E ↔ (ω/ω₀)² și V ↔ L<sub>s</sub>/L<sub>p</sub>."},
 {q:"Funcția de undă a nivelului n din groapă are…",o:["n − 1 noduri în interiorul gropii", "n noduri în interiorul gropii", "niciun nod, oricare ar fi n"],a:0,
  e:"Starea fundamentală nu are niciun nod; fiecare nivel superior mai adaugă unul."},
 {q:"Anticipează, apoi verifică: trecând de la groapa infinită la cea finită, frecvențele nivelurilor…",o:["scad puțin: funcția de undă se întinde în bariere", "cresc puțin: funcția de undă este strânsă de bariere", "nu se schimbă: depind doar de lățimea gropii"],a:0,
  e:"Pătrunderea în barieră face groapa efectiv mai lată, ceea ce coboară energiile."},
 {q:"Anticipează, apoi verifică: groapa finită, tensiunea în punctele din afara gropii, îndepărtându-ne de ea…",o:["scade cu același factor de la un nod la altul (exponențial)", "oscilează cu aceeași amplitudine ca în interiorul gropii", "este exact zero în fiecare nod din afara gropii"],a:0,
  e:"În regiunea interzisă clasic Ψ ∝ e<sup>−κx</sup>; în groapa infinită, scurtcircuitele o fac zero."},
 {q:`Măsoară în aplicație: groapa infinită, primul minim al curentului generatorului. Ce valoare obții pentru (f/f₀)²? (f₀ = 1/(2π√(L<sub>s</sub>C<sub>p</sub>)) pentru condensatoarele afișate.)`,a:4*Math.sin(Math.PI/20)**2,u:"",tol:0.04,e:`Pentru lanțul cu 10 celule, (f₁/f₀)² = 4 sin²(π/20) ≈ 0,0979 (se acceptă 4%); groapa continuă ar da (π/10)² ≈ 0,0987.`},
 {q:`Măsoară în aplicație: groapa infinită. Cât este raportul f₂/f₁ al frecvențelor primelor două niveluri?`,a:Math.sin(Math.PI/10)/Math.sin(Math.PI/20),u:"",tol:0.015,e:`Pentru o groapă continuă E ∝ n², deci f₂/f₁ = 2; lanțul cu 10 celule dă sin(π/10)/sin(π/20) ≈ 1,975 (se acceptă 1,5%).`},
 {make(){const C=[4.7,6.8,8.2,10,12,15,22][qr(0,6)],L=[4.7,10,22][qr(0,2)],a=1/(2*Math.PI*Math.sqrt(L*1e-3*C*1e-9))/1000;return{q:`Calculează: L<sub>s</sub> = ${qf(L)} mH și C<sub>p</sub> = ${qf(C)} nF. Cât este f₀ = 1/(2π√(L<sub>s</sub>C<sub>p</sub>))?`,a,u:"kHz",tol:0.01,e:`f₀ = ${qf(a,4)} kHz.`};}},
 {make(){const n=qr(2,6),E1=qr(5,60)/10,a=E1*n*n;return{q:`Calculează: într-o groapă infinită nivelul fundamental este E₁ = ${qf(E1)} meV. Cât este energia nivelului n = ${n}?`,a,u:"meV",tol:0.01,e:`E<sub>n</sub> = n²E₁ = ${qf(a,4)} meV.`};}}
];
