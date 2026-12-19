// Quiz questions for the gamma spectrometry lab (English).
const QCE=E=>{const k=2*E/511.0;return E*k/(1+k);};   // Compton edge (keV)
const QUIZ=[
 {q:"The full-energy peak is produced by the photons that…",o:["leave all their energy in the crystal", "pass through the crystal without interacting", "are scattered in the lead shield"],a:0,
  e:"Either by the photoelectric effect or by Compton scattering followed by absorption of the scattered photon."},
 {q:"The Compton continuum, below the peak, appears because…",o:["the scattered photon escapes from the crystal with part of the energy", "the source also emits a continuous spectrum of gamma photons", "the photomultiplier adds a noise that depends on the energy"],a:0,
  e:"The electron takes between zero and a maximum energy (the Compton edge), reached for backscattering."},
 {q:"Predict, then check: in the spectrum of ²²Na there appears, besides the 1274.5 keV peak, a strong peak at…",o:["511 keV, from the annihilation of the positrons", "662 keV, from the ¹³⁷Ba daughter nucleus", "1022 keV only, from pair production"],a:0,
  e:"²²Na is a β⁺ emitter; each positron annihilates with an electron, giving two 511 keV photons."},
 {q:"Predict, then check: you switch the amplification from × 1 to × 2. The peaks…",o:["move to channels about twice as high", "stay in the same channels as before", "move to channels about half as high"],a:0,
  e:"The channel is proportional to the pulse amplitude; the energy calibration must be redone."},
 {q:`Measure in the app: ¹³⁷Cs. What is the resolution R = FWHM/E of the 661.7 keV peak, in per cent?`,a:1.8*Math.sqrt(661.7)/661.7*100,u:"%",tol:0.13,e:`R ≈ 7% at 662 keV, typical of NaI(Tl) (accepted within 13%, that is roughly between 6.1% and 7.9%).`},
 {make(){const a=QCE(661.7);return{q:`Measure in the app: ¹³⁷Cs, after the energy calibration. At what energy is the Compton edge?`,a,u:"keV",tol:0.05,e:`E<sub>C</sub> = E·2α/(1 + 2α), with α = E/(mc²) = 1.295: about ${qf(a,3)} keV (accepted within 5%).`};}},
 {make(){const E=qr(30,150)*10,a=QCE(E);return{q:`Calculate: at what energy is the Compton edge for photons of ${E} keV? (mc² = 511.0 keV)`,a,u:"keV",tol:0.01,e:`E<sub>C</sub> = E·(2E/(mc²))/(1 + 2E/(mc²)) = ${qf(a,4)} keV.`};}},
 {make(){const E=qr(30,150)*10,a=E/(1+2*E/511.0);return{q:`Calculate: what energy does a ${E} keV photon have after being scattered through 180° (the backscatter peak)?`,a,u:"keV",tol:0.01,e:`E′ = E/(1 + 2E/(mc²)) = ${qf(a,4)} keV.`};}}
];
