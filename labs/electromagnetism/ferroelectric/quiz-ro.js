// Întrebările quizului pentru laboratorul histerezisul feroelectric (română).
const SH=t=>{const q=(t+18)*(24-t);return q>0?Math.sqrt(q)/21:0;};
const QUIZ=[
 {q:"Polarizarea spontană P<sub>s</sub> a unui feroelectric este…",o:["partea independentă de câmp a polarizării la saturație", "polarizarea indusă de un câmp slab în regiunea liniară", "sarcina înmagazinată pe condensatorul de compensare"],a:0,
  e:"În fiecare domeniu dipolii sunt aliniați spontan; un câmp intens doar aliniază domeniile între ele."},
 {q:"De ce trebuie compensate capacitatea liniară și conducția probei?",o:["ele adaugă buclei o înclinare și o lărgire care nu sunt feroelectrice", "ele încălzesc cristalul și îl scot din domeniul feroelectric", "ele schimbă cele două temperaturi Curie ale sării Seignette"],a:0,
  e:"Sarcina de pe C₀ conține și C<sub>x</sub>U (care înclină bucla) și ∫U dt/R<sub>x</sub> (care o îngroașă); ramura a doua, cu C<sub>V</sub> și R₁, le scade."},
 {q:"Anticipează, apoi verifică: alegi temperatura de 30 °C. Bucla de histerezis…",o:["dispare: peste 24 °C sarea Seignette este paraelectrică", "devine mai mare: polarizarea crește cu temperatura", "nu se schimbă: depinde doar de tensiunea aplicată"],a:0,
  e:"Sarea Seignette este feroelectrică doar între −18 °C și 24 °C; în afara acestui interval urma compensată este o linie orizontală."},
 {q:"Anticipează, apoi verifică: în domeniul feroelectric, P<sub>s</sub> este maximă…",o:["spre mijlocul intervalului, în jur de 0–5 °C", "la capătul de sus al intervalului, chiar sub 24 °C", "la capătul de jos al intervalului, chiar peste −18 °C"],a:0,
  e:"P<sub>s</sub> se anulează în ambele puncte Curie și are maximul între ele."},
 {make(){const a=2.5*SH(0);return{q:`Măsoară în aplicație: 0 °C, amplitudinea 100 V, după compensare. Ce polarizare spontană P<sub>s</sub> citești?`,a,u:"mC/m²",tol:0.1,e:`Spre mijlocul intervalului P<sub>s</sub> ≈ ${qf(a,3)} mC/m² (se acceptă 10%). Transformă deviația verticală cu P = C₀U<sub>y</sub>/A.`};}},
 {make(){const a=20*Math.pow(SH(0),1.3);return{q:`Măsoară în aplicație: 0 °C, amplitudinea 100 V, după compensare. Cât este câmpul coercitiv E<sub>c</sub>?`,a,u:"kV/m",tol:0.13,e:`E<sub>c</sub> ≈ ${qf(a,3)} kV/m (se acceptă 13%). Axa orizontală arată U/100, iar E = U/d cu d = 1 mm.`};}},
 {make(){const U=qr(5,60)/100,a=1e-6*U/1e-4*1000;return{q:`Calculează: C₀ = 1 µF, aria electrozilor A = 1 cm². Bucla compensată se saturează la o tensiune de ${qf(U)} V pe C₀. Cât este polarizarea?`,a,u:"mC/m²",tol:0.01,e:`P = C₀U/A = ${qf(a,3)} mC/m².`};}},
 {make(){const U=qr(5,100),a=U/1e-3/1000;return{q:`Calculează: proba are grosimea d = 1 mm. Ce câmp corespunde unei tensiuni de ${U} V pe ea?`,a,u:"kV/m",tol:0.01,e:`E = U/d = ${qf(a,3)} kV/m.`};}}
];
