// Quiz questions for the Malus's law lab (English).
const QUIZ=[
 {q:"Unpolarised light passes through an ideal polariser. The transmitted intensity is…",o:["half of the incident intensity", "the whole incident intensity", "zero"],a:0,
  e:"The polariser keeps only the component along its axis; averaged over all directions, cos² gives 1/2."},
 {q:"As the analyser is turned through a full circle, the intensity has…",o:["two maxima and two minima, 180° apart", "one maximum and one minimum, 180° apart", "four maxima and four minima, 45° apart"],a:0,
  e:"I = I<sub>m</sub>cos²θ has period 180°: the axis of a polariser has a direction but no sense."},
 {q:"Predict, then check: two crossed polarisers, and a third one between them with its axis at 45°. The light that gets through is…",o:["a quarter of I<sub>m</sub>", "zero, since P and A are crossed", "half of I<sub>m</sub>"],a:0,
  e:"I = (I<sub>m</sub>/4)sin²2φ, maximal at φ = 45°: the middle polariser rotates part of the polarisation so that the analyser can pass it."},
 {q:"Predict, then check: with the laser beam alone (partially polarised) and the analyser, the minimum intensity is…",o:["clearly different from zero", "exactly equal to zero", "equal to the maximum one"],a:0,
  e:"Partially polarised light is never extinguished completely; the degree of polarisation (I<sub>max</sub> − I<sub>min</sub>)/(I<sub>max</sub> + I<sub>min</sub>) is less than 1."},
 {q:`Measure in the app: three polarisers, middle one at φ = 30° from P. What is the transmitted intensity divided by I<sub>m</sub> (the maximum with P and A parallel)? Subtract the background.`,a:0.1875,u:"",abs:0.02,e:`I/I<sub>m</sub> = cos²30° · cos²60° = sin²60°/4 = 0.1875 (accepted ±0.02).`},
 {q:`Measure in the app: lamp + polariser + analyser. What is I/I<sub>max</sub> when the analyser is 60° away from the maximum (background subtracted)?`,a:0.25,u:"",abs:0.02,e:`cos²60° = 0.25 (accepted ±0.02).`},
 {make(){const I=qr(50,200),t=qr(10,80),a=I*Math.cos(t*Math.PI/180)**2;return{q:`Calculate: with the analyser parallel to the polariser the current is ${I} µA (background subtracted). What is it at θ = ${t}°?`,a,u:"µA",tol:0.01,e:`I = I<sub>m</sub>cos²θ = ${qf(a,3)} µA.`};}},
 {make(){const M=qr(100,200),m=qr(5,60),a=(M-m)/(M+m);return{q:`Calculate: for partially polarised light the intensity varies between I<sub>max</sub> = ${M} µA and I<sub>min</sub> = ${m} µA. What is the degree of polarisation?`,a,u:"",tol:0.01,e:`P = (I<sub>max</sub> − I<sub>min</sub>)/(I<sub>max</sub> + I<sub>min</sub>) = ${qf(a,3)}.`};}}
];
