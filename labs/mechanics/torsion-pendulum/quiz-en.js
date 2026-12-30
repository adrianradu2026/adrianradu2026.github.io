// Quiz questions for the torsion pendulum lab (English).
const W0=2*Math.PI/1.9,DL=I=>0.05+2*I*I,TD=I=>2*Math.PI/Math.sqrt(W0*W0-DL(I)**2);
const QUIZ=[
 {q:"The relaxation time τ = 1/δ is the time in which the amplitude of the free oscillations…",o:["drops by a factor of e ≈ 2.72", "drops practically to zero", "drops to half its value"],a:0,
  e:"A = A<sub>0</sub>e<sup>−δt</sup>, so after τ = 1/δ the amplitude is A<sub>0</sub>/e ≈ 0.37A<sub>0</sub>."},
 {q:"With critical damping (δ = ω<sub>0</sub>), the pendulum released from a deflection…",o:["returns to equilibrium fastest, without overshooting", "oscillates many times, with a very long period", "never returns to equilibrium, however long you wait"],a:0,
  e:"At δ = ω<sub>0</sub> the motion becomes aperiodic and the return is the fastest possible without crossing zero; with even stronger damping (overdamping) the return becomes slower again."},
 {q:"Predict, then check: you increase the brake current from 0.2 A to 0.6 A. The resonance curve…",o:["becomes lower and wider", "becomes higher and narrower", "shifts to much higher frequencies"],a:0,
  e:"The damping grows as δ = δ<sub>0</sub> + cI²; A<sub>max</sub> ≈ A<sub>e</sub>ω<sub>0</sub>/(2δ) decreases and the width Δω ≈ 2δ increases. The resonance angular frequency Ω<sub>r</sub> = √(ω<sub>0</sub>² − 2δ²) moves only slightly lower."},
 {q:"Predict, then check: you drive the pendulum at a frequency well above resonance. The phase lag between the exciter and the wheel approaches…",o:["180°", "90°", "0°"],a:0,
  e:"tan φ<sub>0</sub> = 2δΩ/(ω<sub>0</sub>² − Ω²): for Ω ≫ ω<sub>0</sub> the lag tends to π, the wheel moves in antiphase with the exciter, with a small amplitude."},
 {make(){const a=TD(0.2);return{q:`Measure in the app: brake current 0.20 A, free oscillations. What is the period of the oscillations?`,a,u:"s",tol:0.02,e:`T = 2π/√(ω<sub>0</sub>² − δ²) ≈ ${qf(a,3)} s, almost the natural period of 1.9 s, since the damping is small (accepted within 2%: the natural frequency of the instrument may differ by 1%). Use the mean spacing of many maxima.`};}},
 {make(){const a=DL(0.4)*TD(0.4);return{q:`Measure in the app: brake current 0.40 A, free oscillations. What is the logarithmic decrement Λ = ln(A<sub>n</sub>/A<sub>n+1</sub>)?`,a,u:"",tol:0.06,e:`Λ = δT ≈ ${qf(a,3)} (accepted within 6%). Take it from the slope of ln A versus t (−δ) multiplied by the period, rather than from a single pair of maxima.`};}},
 {make(){const L=qr(5,80)/100,T=qr(180,200)/100,a=T/L;return{q:`Calculate: the logarithmic decrement is Λ = ${qf(L)} and the period T = ${qf(T)} s. What is the relaxation time τ = 1/δ?`,a,u:"s",tol:0.01,e:`δ = Λ/T, so τ = T/Λ = ${qf(a,3)} s.`};}},
 {make(){const d=qr(5,30)/100,a=0.5*W0/(2*d);return{q:`Calculate: natural period 1.9 s (ω<sub>0</sub> = ${qf(W0,4)} rad/s), exciter amplitude 0.5 div, damping coefficient δ = ${qf(d)} s⁻¹. What is the amplitude at resonance (small damping), in divisions?`,a,u:"div",tol:0.01,e:`A<sub>max</sub> ≈ A<sub>e</sub>ω<sub>0</sub>/(2δ) = Q·A<sub>e</sub> = ${qf(a,3)} div. Above about 20 div the wheel would hit the stops of the scale.`};}}
];
