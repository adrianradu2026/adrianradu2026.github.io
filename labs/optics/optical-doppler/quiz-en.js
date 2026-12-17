// Quiz questions for the optical Doppler effect lab (English).
const STEP=0.537e-6,KV=0.95e-6/0.6;
const QUIZ=[
 {q:"A mirror receding at speed v reflects light whose frequency is lowered by…",o:["Δf = 2v/λ", "Δf = v/λ", "Δf = v/c"],a:0,
  e:"The receding mirror acts as a virtual source receding at 2v; for v ≪ c the Doppler shift is f·2v/c = 2v/λ."},
 {q:"The Doppler shift of a few hertz on a frequency of ~5 × 10¹⁴ Hz can be measured because…",o:["it appears as beats when the shifted light is superposed on the reference beam", "the photodiode follows the oscillations of the light wave directly", "the laser is powerful enough for the shift to be seen as a change of color"],a:0,
  e:"Only the difference frequency Δf survives in the intensity at a point: the fringes sweep past the photodiode at Δf per second."},
 {q:"Predict, then check: you raise the motor voltage (faster mirror). In the same time Δt, the number of photodiode maxima…",o:["increases", "decreases", "stays the same"],a:0,
  e:"N = Δf·Δt = 2vΔt/λ grows with the speed v."},
 {q:"Predict, then check: for the same mirror displacement, the green laser (532 nm) instead of He-Ne gives…",o:["more maxima", "fewer maxima", "the same number of maxima"],a:0,
  e:"N = 2Δs/λ: the shorter wavelength gives more fringes for the same displacement."},
 {make(){const a=2*KV*0.6/632.8e-9;return{q:`Measure in the app: He-Ne laser, motor at 2.0 V. What beat frequency Δf = N/Δt do you get?`,a,u:"Hz",tol:0.07,e:`The mirror moves at about 0.95 µm/s, so Δf = 2v/λ ≈ ${qf(a,3)} Hz (accepted within 7%, since the speed varies slightly from one recording to another).`};}},
 {q:`Measure in the app: green laser. What wavelength λ = 2Δs/N do you obtain from the counted pulses and maxima?`,a:532,u:"nm",tol:0.02,e:`λ ≈ 532 nm (accepted within 2%). Count over the longest possible interval.`},
 {make(){const Z=qr(20,80),N=qr(40,200),a=2*Z*0.537/N*1000;return{q:`Calculate: Z = ${Z} barrier pulses (0.537 µm each) and N = ${N} photodiode maxima were counted. What is the wavelength?`,a,u:"nm",tol:0.01,e:`Δs = Z × 0.537 µm, λ = 2Δs/N = ${qf(a,4)} nm.`};}},
 {make(){const v=qr(3,20)/10,l=[532,632.8][qr(0,1)],a=2*v*1e-6/(l*1e-9);return{q:`Calculate: the mirror recedes at v = ${qf(v)} µm/s, laser wavelength ${qf(l)} nm. What is the Doppler shift of the reflected light?`,a,u:"Hz",tol:0.01,e:`Δf = 2v/λ = ${qf(a,3)} Hz.`};}}
];
