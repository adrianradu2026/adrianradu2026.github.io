// Quiz questions for the gamma counting app (English).
const PO=(l,k)=>{let p=Math.exp(-l);for(let i=1;i<=k;i++)p*=l/i;return p;};
const QUIZ=[
 {q:"For counts that follow the Poisson distribution with mean λ, the variance is…",o:["equal to the mean λ, so σ = √λ", "equal to λ², so σ = λ", "independent of λ, so σ is constant"],a:0,
  e:"For independent random events the number of counts in a window obeys P(k) = λ<sup>k</sup>e<sup>−λ</sup>/k!, with variance equal to the mean. Hence the relative error √λ/λ = 1/√λ decreases as more pulses are counted."},
 {q:"Far from the detector, you double the distance between the source and the detector. The count rate due to the source…",o:["falls to about a quarter", "falls to about a half", "does not change"],a:0,
  e:"Far away Ω/4π ≈ d²/(16r²): the solid angle of the window, and hence the rate R<sub>s</sub>, falls as 1/r² (the inverse-square law). Close to the detector the decrease is slower."},
 {q:"Predict, then check: you choose a small mean count per window (λ ≈ 2, for example a short window and a weak source). The histogram is…",o:["asymmetric, and the Gauss curve describes it poorly", "symmetric and well described by the Gauss curve", "exactly flat"],a:0,
  e:"At small λ the Poisson distribution is skewed (it cannot go below k = 0), so a symmetric Gauss curve fits it badly; for λ ≳ 20 the two practically coincide."},
 {q:"Predict, then check: high rate (10 MBq at 1–2 cm) and dead time τ = 300 µs. The ratio s²/⟨k⟩ of the counts becomes…",o:["smaller than 1: the counts are less dispersed than Poisson", "larger than 1: the counts are more dispersed than Poisson", "exactly 1, as for any Poisson process, with or without dead time"],a:0,
  e:"After each pulse the counter is blind for τ, so the pulses are spaced more regularly than random events: the variance/mean ratio tends to (1 − mτ)², below 1, and the histogram becomes narrower than the Poisson curve."},
 {q:`Measure in the app: window d = 28 mm, distance r = 10 cm. What is the geometric fraction Ω/4π, in %?`,a:100*(1-0.1/Math.sqrt(0.01+0.014**2))/2,u:"%",tol:0.01,e:`Ω/4π = [1 − r/(r² + d²/4)<sup>1/2</sup>]/2 ≈ 0.483% (accepted within 1%); far away it would be ≈ d²/(16r²) = 0.490%.`},
 {q:`Measure in the app: ¹³⁷Cs, A = 37.2 kBq, efficiency ε = 2%, window 28 mm, distance 10 cm. What is the expected source rate R<sub>s</sub>?`,a:3.054,u:"s⁻¹",tol:0.015,e:`R<sub>s</sub> = yAε Ω/4π = 0.851 × 37.2 kBq × 0.02 × 0.00483 ≈ 3.06 s⁻¹ with the rounded values; the app shows 3.054 s⁻¹ (accepted within 1.5%).`},
 {make(){const l=qr(5,60)/10,k=Math.max(0,Math.round(l)+qr(-2,2)),a=PO(l,k);return{q:`Calculate: the counts follow a Poisson distribution with mean λ = ${qf(l)}. What is the probability of exactly k = ${k} ${k===1?"count":"counts"} in a window?`,a,u:"",tol:0.01,e:`P(k) = λ<sup>k</sup>e<sup>−λ</sup>/k! = ${qf(a,3)}.`};}},
 {make(){const m=qr(50,2000),t=qr(5,30)*10,a=m/(1-m*t*1e-6);return{q:`Calculate: a Geiger–Müller counter with dead time τ = ${t} µs measures m = ${m} s⁻¹. What is the true rate n (non-paralysable model)?`,a,u:"s⁻¹",tol:0.01,e:`n = m/(1 − mτ) = ${qf(a)} s⁻¹; the losses are ${qf((a-m)/a*100,2)}%.`};}}
];
