// Întrebările quizului pentru laboratorul efectul pelicular (română).
const QDL=(s,f)=>1/Math.sqrt(Math.PI*f*4e-7*Math.PI*s)*1000;   // penetration depth (mm), σ in S/m, f in Hz
const QUIZ=[
 {q:"Un câmp electromagnetic alternativ pătrunde într-un metal doar pe un strat subțire deoarece…",o:["curenții turbionari pe care îi induce creează un câmp care i se opune", "metalul este magnetic și concentrează câmpul la suprafața lui", "câmpul este absorbit de stratul subțire de oxid de la suprafață"],a:0,
  e:"Amplitudinea scade ca e<sup>−x/δ</sup>, cu δ = 1/√(πfμ₀σ)."},
 {q:"Adâncimea de pătrundere este mai mică…",o:["la frecvență mai mare și într-un conductor mai bun", "la frecvență mai mică și într-un conductor mai bun", "la frecvență mai mare și într-un conductor mai slab"],a:0,
  e:"δ ∝ 1/√(fσ)."},
 {q:"Prezice, apoi verifică: mărești frecvența de patru ori. Adâncimea de pătrundere…",o:["se înjumătățește", "devine de patru ori mai mică", "se dublează"],a:0,
  e:"δ ∝ 1/√f."},
 {q:"Prezice, apoi verifică: în graficul lui ln U în funcție de grosimea totală de metal, punctele cu una sau mai multe foi se așază pe…",o:["o dreaptă care nu trece prin punctul fără foi", "o dreaptă care trece și prin punctul fără foi", "o dreaptă orizontală, oricare ar fi numărul de foi"],a:0,
  e:"Reflexia la suprafața pachetului dă o scădere suplimentară, aceeași oricâte foi ar fi; se folosește doar panta."},
 {make(){const a=QDL(5.8e7,5e4);return{q:`Măsoară în aplicație: cupru, f = 50 kHz. Ce adâncime de pătrundere obții din pantă?`,a,u:"mm",tol:0.06,e:`δ = 1/√(πfμ₀σ) ≈ ${qf(a,3)} mm pentru σ = 5,8 × 10⁷ S/m (se acceptă 6%).`};}},
 {q:`Măsoară în aplicație: cupru. Ce conductivitate obții?`,a:5.8,u:"× 10⁷ S/m",tol:0.09,e:`σ = 1/(πfμ₀δ²) ≈ 5,8 × 10⁷ S/m (se acceptă 9%).`},
 {make(){const s=qr(8,60)/10,f=qr(1,20)*10,a=QDL(s*1e7,f*1000);return{q:`Calculează: cât este adâncimea de pătrundere într-un metal cu σ = ${qf(s)} × 10⁷ S/m la f = ${f} kHz? (μ₀ = 4π × 10⁻⁷ H/m)`,a,u:"mm",tol:0.01,e:`δ = 1/√(πfμ₀σ) = ${qf(a,3)} mm.`};}},
 {make(){const d=qr(10,90)/100,dl=qr(15,60)/100,a=Math.exp(-d/dl);return{q:`Calculează: δ = ${qf(dl)} mm. De câte ori (ca factor) se reduce amplitudinea câmpului într-o grosime de ${qf(d)} mm de metal?`,a,u:"",tol:0.01,e:`e<sup>−d/δ</sup> = ${qf(a,3)}.`};}}
];
