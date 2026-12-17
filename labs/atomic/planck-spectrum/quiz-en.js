// Quiz questions for the Planck's law lab (English).
const QUIZ=[
 {q:"The spectrum of the thermal radiation of a black body depends on…",o:["its temperature only", "the material it is made of", "its shape"],a:0,
  e:"Planck’s law contains only the temperature and universal constants; a real body, such as tungsten, differs through its emissivity."},
 {q:"When the temperature rises, the maximum of Planck’s curve…",o:["moves to shorter wavelengths", "moves to longer wavelengths", "stays in place; only its height grows"],a:0,
  e:"λ<sub>max</sub>T = 2898 µm·K."},
 {q:"Predict, then check: lamp voltage raised from 6 V to 12 V. The signal through the 450 nm filter, compared with the one through the 1600 nm filter,…",o:["grows much more", "grows less", "grows by the same factor"],a:0,
  e:"At short wavelengths the radiance depends on temperature almost exponentially, e<sup>−hc/(λkT)</sup>; in the infrared the dependence is much weaker."},
 {q:"Predict, then check: with the wheel at the opaque position, the instrument shows…",o:["a small signal S₀, which must be subtracted from all readings", "exactly zero, so nothing has to be subtracted", "the largest signal, since no filter absorbs the light"],a:0,
  e:"The detector also sees the radiation of the surroundings and has a drift of its own."},
 {q:`Measure in the app: lamp at 12 V. What filament temperature do you obtain?`,a:3150,u:"K",tol:0.06,e:`About 3150 K (accepted within 6%).`},
 {q:`Measure in the app: lamp at 6 V. What filament temperature do you obtain?`,a:2400,u:"K",tol:0.06,e:`About 2400 K (accepted within 6%).`},
 {make(){const T=qr(20,60)*100,a=2897.8e3/T;return{q:`Calculate: at what wavelength is the maximum of the spectrum of a black body at T = ${T} K?`,a,u:"nm",tol:0.01,e:`λ<sub>max</sub> = 2897.8 µm·K/T = ${qf(a,4)} nm.`};}},
 {make(){const T1=qr(20,28)*100,T2=T1+qr(2,8)*100,a=Math.pow(T2/T1,4);return{q:`Calculate: the temperature of a filament rises from ${T1} K to ${T2} K. By what factor does the total radiated power increase (Stefan–Boltzmann law)?`,a,u:"",tol:0.01,e:`P ∝ T⁴: (T₂/T₁)⁴ = ${qf(a,3)}.`};}}
];
