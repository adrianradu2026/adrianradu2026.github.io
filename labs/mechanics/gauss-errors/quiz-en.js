// Quiz questions for the normal distribution of errors lab (English).
const QUIZ=[
 {q:"For a normal distribution, what fraction of the results lies between x̄ − 2σ and x̄ + 2σ?",o:["about 95%", "about 68%", "about 99.7%"],a:0,
  e:"The areas under the Gaussian curve are 68.3% within ±σ, 95.4% within ±2σ and 99.7% within ±3σ."},
 {q:"The means of samples of n measurements each scatter with the standard deviation…",o:["σ/√n", "σ", "σ/n"],a:0,
  e:"Averaging n independent results reduces the scatter by √n: the mean is much more reliable than a single measurement, and the result is written x̄ ± σ/√n."},
 {q:"Predict, then check: you measure the diameter (σ ≈ 0.02 mm) with the 1/10 mm vernier calliper. The histogram…",o:["collapses into very few bins, and the real distribution can no longer be seen", "shows the Gaussian curve very clearly", "becomes much wider than with the micrometer, with the same shape"],a:0,
  e:"The instrument resolution (0.1 mm) is several times larger than the scatter to be studied: almost all readings fall on one or two values. The instrument must be much finer than σ."},
 {q:"A systematic error, such as a wrong zero of the instrument, when you average many measurements…",o:["is not reduced: it shifts the whole curve", "decreases as 1/√n, like random errors", "widens the Gaussian curve without shifting it"],a:0,
  e:"Averaging only reduces random errors, which have both signs; a constant offset is the same in every reading, so the mean is shifted by exactly that offset."},
 {q:`Measure in the app: build a population of a few hundred values (your readings plus colleagues’ samples). What percentage of the results lies within ±σ of the mean?`,a:68.3,u:"%",abs:4,e:`For a normal distribution it must be close to 68.3% (accepted within ±4 percentage points, because of the finite population and of the bin width).`},
 {q:`Measure in the app: length of the parts, micrometer, a population of a few hundred values. What is the standard deviation σ of the population?`,a:0.06,u:"mm",abs:0.012,e:`The parts are made with a scatter of about 0.06 mm in length; the micrometer adds very little, so σ ≈ 0.06 mm (accepted within ±0.012 mm).`},
 {make(){const s=qr(5,80)/1000,a=2*Math.sqrt(2*Math.log(2))*s;return{q:`Calculate: a Gaussian distribution has σ = ${qf(s,2)} mm. What is its full width at half maximum?`,a,u:"mm",tol:0.01,e:`FWHM = 2σ√(2 ln 2) ≈ 2.355σ = ${qf(a,3)} mm.`};}},
 {make(){const s=qr(10,90)/1000,n=[10,20,25,50,100][qr(0,4)],a=s/Math.sqrt(n);return{q:`Calculate: single measurements scatter with σ = ${qf(s,2)} mm. What is the standard deviation of the mean of n = ${n} measurements?`,a,u:"mm",tol:0.01,e:`σ<sub>m</sub> = σ/√n = ${qf(a,3)} mm.`};}}
];
