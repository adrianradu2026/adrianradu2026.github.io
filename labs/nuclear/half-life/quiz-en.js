// Quiz questions for the half-life lab (English).
const QUIZ=[
 {q:"What stays constant during the decay of a radioactive sample?",o:["the fraction of nuclei that decay in each equal time interval","the number of nuclei that decay each second","the activity of the sample"],a:0,
  e:"The decay probability per unit time, λ, does not depend on the age of the nucleus."},
 {q:"Why must the background be subtracted before plotting ln N against t?",o:["otherwise the points at the end tend to a constant and the line curves","the background grows with time","because the Geiger–Müller tube does not count the background"],a:0,
  e:"Only the net count falls exponentially; the background is constant."},
 {q:"Predict, then check: you irradiate the silver for 1 minute instead of 20 minutes. What changes?",o:["the weight of the short component relative to the long one grows","the half-lives change","the short component disappears"],a:0,
  e:"The short component saturates quickly; the long one needs a long time."},
 {q:"Predict, then check: what does the graph of ln(N − N<sub>f</sub>) look like for silver?",o:["curved at first, then a straight line","a single straight line","a parabola with a maximum"],a:0,
  e:"Two exponentials with different constants: at the end only the long one remains."},
 {q:`Measure in the app: the half-life of barium-137m.`,a:153,u:"s",tol:0.04,e:`About 153 s (2.55 min).`},
 {q:`Measure in the app: the half-life of the short component of silver.`,a:24.6,u:"s",tol:0.08,e:`About 24.6 s (Ag-110).`},
 {make(){const T=qr(20,300),t=qr(1,6)*T,N0=qr(2000,20000),N=N0*Math.pow(0.5,t/T);return{q:`Calculate: a sample initially gives ${N0} counts per interval. T½ = ${T} s. How many counts per interval does it give after ${t} s (no background)?`,a:N,u:"",tol:0.01,e:`N = N₀·2<sup>−t/T½</sup> = ${qf(N)}.`};}},
 {make(){const T=qr(30,400),dt=qr(30,200),r=Math.pow(0.5,dt/T),N1=qr(3000,9000),N2=Math.round(N1*r);return{q:`Calculate: two equal intervals, ${dt} s apart, give ${N1} and ${N2} net counts. What is T½?`,a:dt*Math.LN2/Math.log(N1/N2),u:"s",tol:0.02,e:`T½ = Δt·ln 2/ln(N₁/N₂) ≈ ${qf(dt*Math.LN2/Math.log(N1/N2))} s.`};}}
];
