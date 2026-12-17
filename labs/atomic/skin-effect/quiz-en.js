// Quiz questions for the skin effect lab (English).
const QDL=(s,f)=>1/Math.sqrt(Math.PI*f*4e-7*Math.PI*s)*1000;   // penetration depth (mm), σ in S/m, f in Hz
const QUIZ=[
 {q:"An alternating electromagnetic field penetrates a metal only over a thin layer because…",o:["the eddy currents it induces create a field that opposes it", "the metal is magnetic and concentrates the field at its surface", "the field is absorbed by the thin oxide layer on the surface"],a:0,
  e:"The amplitude decays as e<sup>−x/δ</sup>, with δ = 1/√(πfμ₀σ)."},
 {q:"The penetration depth is smaller…",o:["at higher frequency and in a better conductor", "at lower frequency and in a better conductor", "at higher frequency and in a poorer conductor"],a:0,
  e:"δ ∝ 1/√(fσ)."},
 {q:"Predict, then check: you raise the frequency four times. The penetration depth…",o:["is halved", "becomes four times smaller", "doubles"],a:0,
  e:"δ ∝ 1/√f."},
 {q:"Predict, then check: in the plot of ln U against the total thickness of metal, the points with one or more sheets lie on…",o:["a straight line that does not pass through the no-sheet point", "a straight line that also passes through the no-sheet point", "a horizontal line, whatever the number of sheets"],a:0,
  e:"The reflection at the surface of the stack gives an extra drop, the same however many sheets there are; only the slope is used."},
 {make(){const a=QDL(5.8e7,5e4);return{q:`Measure in the app: copper, f = 50 kHz. What penetration depth do you obtain from the slope?`,a,u:"mm",tol:0.06,e:`δ = 1/√(πfμ₀σ) ≈ ${qf(a,3)} mm for σ = 5.8 × 10⁷ S/m (accepted within 6%).`};}},
 {q:`Measure in the app: copper. What conductivity do you obtain?`,a:5.8,u:"× 10⁷ S/m",tol:0.09,e:`σ = 1/(πfμ₀δ²) ≈ 5.8 × 10⁷ S/m (accepted within 9%).`},
 {make(){const s=qr(8,60)/10,f=qr(1,20)*10,a=QDL(s*1e7,f*1000);return{q:`Calculate: what is the penetration depth in a metal with σ = ${qf(s)} × 10⁷ S/m at f = ${f} kHz? (μ₀ = 4π × 10⁻⁷ H/m)`,a,u:"mm",tol:0.01,e:`δ = 1/√(πfμ₀σ) = ${qf(a,3)} mm.`};}},
 {make(){const d=qr(10,90)/100,dl=qr(15,60)/100,a=Math.exp(-d/dl);return{q:`Calculate: δ = ${qf(dl)} mm. By what factor is the field amplitude reduced within a thickness of ${qf(d)} mm of metal?`,a,u:"",tol:0.01,e:`e<sup>−d/δ</sup> = ${qf(a,3)}.`};}}
];
