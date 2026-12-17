// Quiz questions for the Poisson distribution lab (English).
const QUIZ=[
 {q:"For the Poisson distribution, the variance of the number of counts is…",o:["equal to the mean", "equal to the square of the mean", "independent of the mean"],a:0,
  e:"σ² = m, so σ = √m: a single count of N pulses has the uncertainty √N."},
 {q:"The relative fluctuation of the number of pulses counted in an interval…",o:["decreases as 1/√m when the mean number grows", "does not depend on the mean number of pulses", "increases as √m when the mean number grows"],a:0,
  e:"σ/m = 1/√m: this is why long counting times give precise results."},
 {q:"Predict, then check: source far away, 1 s intervals. The histogram is…",o:["strongly asymmetric, with 0 and 1 the most frequent values", "symmetric and bell-shaped, centered on the mean", "flat, with all the values equally frequent"],a:0,
  e:"For m below 1 the Poisson distribution decreases from k = 0 or has its maximum at the very beginning."},
 {q:"Predict, then check: source near, 10 s intervals. The histogram…",o:["is almost symmetric, close to a Gauss curve", "is strongly asymmetric, with a long tail", "has two maxima, on either side of the mean"],a:0,
  e:"For a large mean the Poisson distribution approaches the normal distribution with σ = √m."},
 {q:`Measure in the app: a series of 500 intervals. What is the ratio s²/m between the variance and the mean?`,a:1,u:"",tol:0.2,e:`For a Poisson distribution s²/m = 1 (accepted within 20%; with 500 intervals the ratio fluctuates by about 6%).`},
 {q:`Measure in the app: source near, 10 s intervals. What is the mean number of pulses per interval?`,a:95,u:"",tol:0.2,e:`The mean rate in the near position is between 8 and 11 s⁻¹, so m is between 80 and 110 (accepted 95 ± 20%).`},
 {make(){const m=qr(5,40)/10,a=Math.exp(-m);return{q:`Calculate: the mean number of pulses per interval is m = ${qf(m)}. What is the probability of an interval with no pulse?`,a,u:"",tol:0.01,e:`P(0) = e<sup>−m</sup> = ${qf(a,3)}.`};}},
 {make(){const m=qr(10,200)/10,N=[50,100,200,500][qr(0,3)],a=Math.sqrt(m/N);return{q:`Calculate: in a series of ${N} intervals the mean is m = ${qf(m)}. What is the standard deviation of the mean?`,a,u:"",tol:0.01,e:`σ<sub>m</sub> = √(m/N) = ${qf(a,3)}.`};}}
];
