// Quiz questions for the thermal waves lab (English).
const QUIZ=[
 {q:"A periodic heating applied at one end of a metal rod propagates along it as…",o:["a strongly damped temperature wave, delayed more and more with distance", "an undamped wave that travels at the speed of sound in the metal", "an instantaneous temperature change along the whole rod"],a:0,
  e:"The solution of the heat equation is T ∝ e<sup>−x/δ</sup>·sin(2πt/P − x/δ), with δ = √(DP/π)."},
 {q:"The thermal diffusivity is obtained from…",o:["the slope of the delay against the distance", "the amplitude measured at the first sensor", "the mean temperature of the whole rod"],a:0,
  e:"The delay over a distance L is Δt = L√(P/(4πD))."},
 {q:"Predict, then check: iron instead of copper, same distance and period. The delay between the two crests…",o:["is larger", "is smaller", "is the same"],a:0,
  e:"Δt ∝ 1/√D: about 23 mm²/s for iron against about 111 mm²/s for copper."},
 {q:"Predict, then check: a longer period (180 s instead of 60 s). The wave is…",o:["slower, but less damped over the same distance", "faster, but more damped over the same distance", "unchanged: only the amplitude at the source differs"],a:0,
  e:"The phase velocity is √(4πD/P), and the damping length √(DP/π) grows with the period."},
 {q:`Measure in the app: copper, L = 25 mm, P = 120 s. What is the delay between the crests of the two sensors?`,a:25*Math.sqrt(120/(4*Math.PI*111)),u:"s",tol:0.07,e:`Δt = L√(P/(4πD)) with D ≈ 111 mm²/s: about 7.3 s (accepted within 7%).`},
 {q:`Measure in the app: iron. What diffusivity do you obtain from the slope of the delay against L?`,a:23,u:"mm²/s",tol:0.07,e:`D ≈ 23 mm²/s for iron (accepted within 7%).`},
 {make(){const D=[111,92,23,165,12.5,44][qr(0,5)],P=[60,90,120,180][qr(0,3)],a=Math.sqrt(4*Math.PI*D/P);return{q:`Calculate: D = ${qf(D)} mm²/s and P = ${P} s. What is the phase velocity of the thermal wave?`,a,u:"mm/s",tol:0.01,e:`v = √(4πD/P) = ${qf(a,3)} mm/s.`};}},
 {make(){const P=[60,90,120,180][qr(0,3)],D0=[111,92,23,165,34,68][qr(0,5)],k=Math.round(Math.sqrt(P/(4*Math.PI*D0))*1000)/1000,a=P/(4*Math.PI*k*k);return{q:`Calculate: at P = ${P} s the delay grows with distance with slope ${qf(k,4)} s/mm. What is the diffusivity?`,a,u:"mm²/s",tol:0.01,e:`D = P/(4π·slope²) = ${qf(a,3)} mm²/s.`};}}
];
