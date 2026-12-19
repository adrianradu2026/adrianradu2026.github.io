// Quiz questions for the dead time lab (English).
const QUIZ=[
 {q:"Because of the dead time, the counter registers…",o:["fewer pulses than the particles that reach it, the more so the higher the rate", "more pulses than the particles that reach it, the more so the higher the rate", "exactly as many pulses as particles, whatever the rate"],a:0,
  e:"For a non-paralysable counter m = n/(1 + nτ): the fraction lost, mτ, grows with the rate."},
 {q:"In the two-source method, the dead time follows from the fact that…",o:["the rate measured with A and B together is smaller than the sum of the rates measured separately", "the two sources have the same activity, so their rates must be equal", "the background doubles when two sources are placed under the counter"],a:0,
  e:"The true rates add up, the measured ones do not: τ ≈ (m<sub>A</sub> + m<sub>B</sub> − m<sub>AB</sub> − m<sub>f</sub>)/(2m<sub>A</sub>m<sub>B</sub>)."},
 {q:"Predict, then check: you add identical standard sources one by one. The measured rate…",o:["grows more slowly than in proportion to the number of sources", "grows exactly in proportion to the number of sources", "grows faster than in proportion to the number of sources"],a:0,
  e:"n = kn₀ is proportional to the number of sources, but m = n/(1 + nτ) bends towards the limit 1/τ."},
 {q:"Predict, then check: the same sources measured with tube C (longer dead time) instead of tube A give…",o:["a smaller measured rate", "a larger measured rate", "the same measured rate"],a:0,
  e:"The longer the dead time, the more particles arrive while the counter is blind."},
 {q:`Measure in the app: tube B, two-source method. What dead time do you obtain?`,a:250,u:"µs",tol:0.22,e:`τ ≈ 250 µs for tube B (accepted within 22%: it differs by up to 10% from one session to another, and the method is sensitive to counting statistics, so use long counting times).`},
 {q:`Measure in the app: tube C. What dead time do you obtain?`,a:400,u:"µs",tol:0.2,e:`τ ≈ 400 µs for tube C (accepted within 20%).`},
 {make(){const m=qr(20,200)*10,t=qr(10,40)*10,a=m/(1-m*t*1e-6);return{q:`Calculate: a counter with τ = ${t} µs registers ${m} pulses per second. What is the true rate?`,a,u:"s⁻¹",tol:0.01,e:`n = m/(1 − mτ) = ${qf(a,4)} s⁻¹.`};}},
 {make(){const n=qr(50,500)*10,t=qr(10,40)*10,a=n/(1+n*t*1e-6);return{q:`Calculate: ${n} particles per second reach a non-paralysable counter with τ = ${t} µs. What rate does it register?`,a,u:"s⁻¹",tol:0.01,e:`m = n/(1 + nτ) = ${qf(a,4)} s⁻¹.`};}}
];
