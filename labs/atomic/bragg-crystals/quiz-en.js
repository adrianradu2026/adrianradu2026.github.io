// Quiz questions for the Bragg's law lab (English).
const DEG=180/Math.PI;
const QUIZ=[
 {q:"A crystal reflects X-rays of wavelength λ strongly only at the angles θ for which…",o:["2d sin θ = nλ", "d sin θ = nλ/2 + λ/4", "2d cos θ = λ/n"],a:0,
  e:"The waves reflected by successive planes have the path difference 2d sin θ; they reinforce one another when it is a whole number of wavelengths."},
 {q:"The continuous background of the spectrum starts abruptly at a minimum wavelength because…",o:["a photon cannot have more energy than the kinetic energy eU of an electron", "the crystal absorbs all the wavelengths shorter than its plane spacing", "the counter is not sensitive to photons of such a short wavelength"],a:0,
  e:"hc/λ<sub>min</sub> = eU (Duane–Hunt law); measuring λ<sub>min</sub> at several voltages gives Planck’s constant."},
 {q:"Predict, then check: molybdenum anode, voltage lowered below 20 kV. The Kα and Kβ lines…",o:["disappear: the electrons can no longer ionise the K shell", "become stronger: the background under them is weaker", "move to larger angles: their wavelength increases"],a:0,
  e:"The characteristic lines appear only above the excitation threshold of the anode (20.0 kV for Mo); their positions do not depend on the voltage."},
 {q:"Predict, then check: you insert the zirconium filter (Mo anode). In the spectrum…",o:["the Kβ line is strongly weakened, while Kα remains", "both lines disappear", "only the continuous background disappears"],a:0,
  e:"The K absorption edge of zirconium lies between the two lines, so Kβ is absorbed much more than Kα."},
 {q:`Measure in the app: NaCl crystal, molybdenum anode, 35 kV. At what angle θ is the first-order maximum of the Kα line?`,a:Math.asin(71.08/(2*282.01))*DEG,u:"°",abs:0.2,e:`sin θ = λ/(2d) = 71.08 pm/564.02 pm, so θ ≈ 7.24° (accepted ±0.2°).`},
 {q:`Measure in the app: LiF crystal, molybdenum anode. At what angle θ is the first-order Kα maximum?`,a:Math.asin(71.08/(2*201.4))*DEG,u:"°",abs:0.2,e:`sin θ = 71.08 pm/402.8 pm, so θ ≈ 10.16° (accepted ±0.2°).`},
 {make(){const d=[282.01,201.4,329.5][qr(0,2)],n=qr(1,3),th=qr(50,250)/10,a=2*d*Math.sin(th/DEG)/n;return{q:`Calculate: plane spacing d = ${qf(d,5)} pm; the maximum of order ${n} is at θ = ${qf(th)}°. What is the wavelength?`,a,u:"pm",tol:0.01,e:`λ = 2d sin θ/n = ${qf(a,4)} pm.`};}},
 {make(){const U=qr(15,35),a=1239.84/U;return{q:`Calculate: what is the minimum wavelength of the continuous spectrum at a tube voltage of ${U} kV? (hc = 1239.84 keV·pm)`,a,u:"pm",tol:0.01,e:`λ<sub>min</sub> = hc/(eU) = ${qf(a,4)} pm.`};}}
];
