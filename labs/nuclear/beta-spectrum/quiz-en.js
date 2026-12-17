// Quiz questions for the beta spectroscopy lab (English).
const QPT=t=>Math.sqrt(t*t+2*t*511.0),QTK=p=>Math.sqrt(p*p+511.0*511.0)-511.0;   // pc from T and T from pc (keV)
const QUIZ=[
 {q:"The energy spectrum of the electrons emitted in β decay is continuous because…",o:["the decay energy is shared between the electron and an antineutrino", "the electrons lose different amounts of energy inside the source", "the nuclei of the source have slightly different masses"],a:0,
  e:"Only the sum of the two energies is fixed; the electron can take any value up to the end-point energy T₀."},
 {q:"The magnetic spectrometer sorts the electrons by…",o:["momentum: only those with p = eBρ reach the counter", "charge: only those with the charge −e reach the counter", "time of flight: only the fastest ones reach the counter"],a:0,
  e:"For ρ = 50 mm, pc (keV) = 14.99·B (mT); the kinetic energy follows from T = √(p²c² + m²c⁴) − mc²."},
 {q:"Predict, then check: ²⁰⁴Tl source, the magnet current raised step by step. The count rate…",o:["rises, passes through a maximum, then falls to the background", "rises without limit, in proportion to the current", "stays constant, whatever the magnet current"],a:0,
  e:"The spectrum is a broad hump that ends at the maximum momentum, corresponding to T₀."},
 {q:"Predict, then check: in the spectrum of ¹³⁷Cs there appear, besides the continuous spectrum,…",o:["narrow peaks: the internal-conversion electrons", "no other features, as for ²⁰⁴Tl", "a second continuous spectrum of the same height"],a:0,
  e:"The excited ¹³⁷Ba nucleus can give its 661.7 keV directly to a K or L electron, which leaves with a well-defined energy (624.2 keV for K)."},
 {q:`Measure in the app: ²⁰⁴Tl. What end-point energy T₀ do you obtain?`,a:763.4,u:"keV",tol:0.07,e:`T₀ = 763 keV for ²⁰⁴Tl (accepted within 7%).`},
 {q:`Measure in the app: ¹³⁷Cs. What is the kinetic energy of the electrons in the main conversion peak?`,a:624.2,u:"keV",tol:0.04,e:`The K conversion line: T = 661.7 keV − 37.4 keV (binding energy) ≈ 624 keV (accepted within 4%).`},
 {make(){const B=qr(20,180),a=14.99*B;return{q:`Calculate: orbit radius 50 mm, B = ${B} mT. What is pc for the electrons that reach the counter? (pc in keV = 14.99·B in mT)`,a,u:"keV",tol:0.01,e:`pc = 14.99 × ${B} = ${qf(a,4)} keV.`};}},
 {make(){const p=qr(30,250)*10,a=QTK(p);return{q:`Calculate: an electron has pc = ${p} keV. What is its kinetic energy? (mc² = 511.0 keV)`,a,u:"keV",tol:0.01,e:`T = √((pc)² + (mc²)²) − mc² = ${qf(a,4)} keV.`};}}
];
