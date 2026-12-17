// Quiz questions for the Moseley's law lab (English).
const QUIZ=[
 {q:"The Kα line is emitted when…",o:["an electron from the L shell fills a vacancy in the K shell", "an electron from the K shell leaves the atom altogether", "the excited nucleus of the atom emits a gamma photon"],a:0,
  e:"The exciting photon removes a K electron; the transition L → K gives Kα, and M → K gives Kβ, of higher energy."},
 {q:"According to Moseley’s law, for the Kα lines of different elements…",o:["√E is a linear function of the atomic number Z", "E is directly proportional to the atomic number Z", "E does not depend on the atomic number Z"],a:0,
  e:"E = (3/4)hcR(Z − σ)², with σ ≈ 1: the other K electron screens one unit of nuclear charge."},
 {q:"Predict, then check: going from copper to molybdenum, the Kα peak moves…",o:["to higher channels (higher energy)", "to lower channels (lower energy)", "nowhere: only its height changes"],a:0,
  e:"From Z = 29 to Z = 42 the energy rises from 8.05 keV to 17.44 keV."},
 {q:"Predict, then check: the same sample with the NaI(Tl) scintillator instead of the semiconductor detector. The peaks…",o:["are much broader, and Kα and Kβ are no longer separated", "are narrower, and Kα and Kβ are separated better", "disappear, because the scintillator does not detect X-rays"],a:0,
  e:"The scintillator is more sensitive, but its energy resolution is much poorer."},
 {q:`Measure in the app: copper sample, semiconductor detector (after the energy calibration). What is the energy of the Kα line?`,a:8.05,u:"keV",tol:0.04,e:`E(Kα, Cu) = 8.05 keV (accepted within 4%).`},
 {q:`Measure in the app: molybdenum sample. What is the energy of the Kα line?`,a:17.44,u:"keV",tol:0.04,e:`E(Kα, Mo) = 17.44 keV (accepted within 4%).`},
 {make(){const Z=qr(20,50),a=0.010204*(Z-1)**2;return{q:`Calculate: with Moseley’s law E = 10.204 eV·(Z − 1)², what is the Kα energy of the element with Z = ${Z}?`,a,u:"keV",tol:0.01,e:`E = ${qf(a,4)} keV.`};}},
 {make(){const Z=qr(22,50),E=Math.round(0.010204*(Z-1)**2*100)/100,a=1+Math.sqrt(E/0.010204);return{q:`Calculate: an unknown sample has its Kα line at ${qf(E,4)} keV. What is its atomic number, by Moseley’s law E = 10.204 eV·(Z − 1)²?`,a,u:"",abs:0.3,e:`Z = 1 + √(E/10.204 eV) = ${Math.round(a)}.`};}}
];
