// Quiz questions for the prism spectroscope lab (English).
const QUIZ=[
 {q:"Why does each element emit its own set of spectral lines?",o:["its atoms have their own energy levels, and each line is a transition between two of them", "each element reaches a different temperature in the lamp, which sets the colour of its light", "the prism deviates and colours the light differently for each lamp placed in front of the slit"],a:0,
  e:"hν = E<sub>i</sub> − E<sub>f</sub>: the set of levels, hence the set of lines, is characteristic of the element."},
 {q:"A coloured solution placed in front of an incandescent bulb produces…",o:["dark bands in the continuous spectrum, at the wavelengths it absorbs", "bright lines on a dark background, at the wavelengths it absorbs", "a uniform weakening of the whole spectrum, with no bands"],a:0,
  e:"The bulb gives a continuous spectrum; the permanganate solution absorbs mainly in the green, which is why it looks violet."},
 {q:"Predict, then check: you open the slit wide. The spectral lines…",o:["become wider, and close lines merge", "become narrower, and close lines separate", "keep their width, but move towards the red"],a:0,
  e:"Each line is an image of the slit: a narrow slit gives sharp but faint lines, a wide slit bright but broad ones."},
 {q:"Predict, then check: on the scale of the prism spectroscope, the lines are more crowded…",o:["towards the red end, where the dispersion of the prism is smaller", "towards the violet end, where the dispersion of the prism is smaller", "nowhere: the scale of a prism is uniform in wavelength"],a:0,
  e:"The refractive index changes faster at short wavelengths, so the violet end is stretched and the red end compressed; this is why a calibration curve is needed."},
 {q:`Measure in the app: after calibrating with mercury, measure the yellow line of the sodium lamp. What wavelength do you obtain?`,a:589.3,u:"nm",abs:4,e:`The sodium D doublet: 589.0 and 589.6 nm, mean 589.3 nm (accepted ±4 nm).`},
 {q:`Measure in the app: helium tube, the brightest line between the positions of the mercury lines at 435.8 and 491.6 nm. What wavelength do you obtain?`,a:447.1,u:"nm",abs:4,e:`The helium line at 447.1 nm (accepted ±4 nm).`},
 {make(){const l=qr(400,700),a=1239.84/l;return{q:`Calculate: what is the energy of a photon with λ = ${l} nm?`,a,u:"eV",tol:0.01,e:`E = hc/λ = 1239.84 eV·nm/λ = ${qf(a,4)} eV.`};}},
 {make(){const l=qr(400,700),a=2.99792458e8/(l*1e-9)/1e14;return{q:`Calculate: what is the frequency of light with λ = ${l} nm?`,a,u:"× 10¹⁴ Hz",tol:0.01,e:`ν = c/λ = ${qf(a,4)} × 10¹⁴ Hz.`};}}
];
