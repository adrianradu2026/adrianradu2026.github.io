// Quiz questions for the Fourier analysis and synthesis app (English).
const QUIZ=[
 {q:'An even function, f(−t) = f(t), has a Fourier series made of…',o:['the mean value and cosine terms','sine terms only','sine and cosine terms in equal proportions'],a:0,
  e:'cos nωt is an even function and sin nωt an odd one; the product f(t) sin nωt is odd, so its integral over a period vanishes and b<sub>n</sub> = 0. In the app, the phases of signals symmetric about t = 0 are only 0° or 180°.'},
 {q:'Predict, then check: the square wave (rectangular signal with D = 0.5) contains…',o:['odd harmonics only','even harmonics only','all harmonics'],a:0,
  e:'a<sub>n</sub> = (4/nπ) sin(nπ/2) vanishes for even n. The square wave has half-wave symmetry, f(t + T/2) = −f(t); even harmonics do not have this property, so they are missing.'},
 {q:'Predict, then check on the logarithmic scale: how do the harmonic amplitudes of the triangular signal fall, compared with the square wave?',o:['as 1/n², faster than for the square wave (1/n)','as 1/n, like the square wave','they do not fall: all harmonics have the same amplitude'],a:0,
  e:'A jump in the signal gives amplitudes proportional to 1/n; a continuous signal with “corners” (its derivative jumps) gives amplitudes proportional to 1/n². The smoother the signal, the faster its spectrum falls.'},
 {q:'Gibbs phenomenon: for a square wave, when you increase N from 10 to 100, the maximum overshoot of the partial sum…',o:['stays at about 9 % of the jump, but the peak gets narrower','decreases tenfold','disappears completely'],a:0,
  e:'The mean square error goes to zero, but next to the jump the overshoot tends to about 8.95 % of the jump for any large N; only the width of the peak shrinks. The Fejér or Lanczos smoothing factors remove it.'},
 {q:'You turn the sound on and press “Random phases”. What changes?',o:['the shape of the signal, but not its power, and the sound hardly at all','the power of the signal, but not its shape','nothing: the phases do not affect the signal'],a:0,
  e:'The shape depends on the phases, but the mean power (Parseval’s theorem) depends only on the amplitudes, and the ear is almost insensitive to the phases of the harmonics.'},
 {q:'Measure in the app: the square wave of amplitude 1 (D = 0.5). What is the amplitude A<sub>3</sub> of the third harmonic?',a:4/(3*Math.PI),tol:0.01,
  e:'For odd n, A<sub>n</sub> = 4/(nπ), so A<sub>3</sub> = 4/(3π) ≈ 0.4244 (1% accepted).'},
 {make(){let U,D,n,A;do{U=qr(1,12);D=qr(5,45,5)/100;n=qr(1,4);A=4*U/(n*Math.PI)*Math.abs(Math.sin(n*Math.PI*D));}while(A<0.05*U);
  return{q:`Calculate: a rectangular signal takes the values +U and −U, with U = ${U} V, and stays at +U for a fraction D = ${qf(D)} of the period. What is the amplitude of harmonic n = ${n}?`,a:A,u:'V',tol:0.01,
  e:`A<sub>n</sub> = (4U/nπ)|sin(nπD)| = ${qf(A)} V. For U = 1 you can check it in the app, in the table of coefficients.`};}},
 {make(){const U=qr(2,40)*5,m=2*U/Math.PI;return{q:`Calculate: a sinusoidal voltage of amplitude U = ${U} V is full-wave rectified, u(t) = |U sin ωt|. What is the DC component (mean value) of the rectified voltage?`,a:m,u:'V',tol:0.01,
  e:`a<sub>0</sub>/2 = 2U/π = ${qf(m)} V. In the app, for U = 1, the mean value of the “full-wave rectified” signal is 2/π ≈ 0.6366.`};}}
];
