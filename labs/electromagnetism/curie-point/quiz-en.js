// Quiz questions for the Curie point lab (English).
const QUIZ=[
 {q:"Above the Curie temperature, a ferrite becomes…",o:["paramagnetic, with a permeability close to 1", "superconducting, with zero electrical resistance", "a permanent magnet, with a large remanence"],a:0,
  e:"Thermal agitation destroys the ordering of the magnetic moments; the spontaneous magnetisation vanishes at T<sub>C</sub>."},
 {q:"Why are the two secondary windings connected in opposition?",o:["without the ferrite their voltages cancel, so the reading depends only on the ferrite", "to double the induced voltage and make the millivoltmeter easier to read", "to protect the rectifying diode against the voltage peaks of the transformer"],a:0,
  e:"It is a differential (null) arrangement: the ferrite core in one winding breaks the symmetry, and the signal measures its permeability."},
 {q:"Predict, then check: as the ferrite is heated towards T<sub>C</sub>, the millivoltmeter reading…",o:["stays high (even rises slightly), then drops steeply near T<sub>C</sub>", "falls linearly from room temperature down to zero at T<sub>C</sub>", "rises without limit, faster and faster near T<sub>C</sub>"],a:0,
  e:"The permeability often has a small maximum just below T<sub>C</sub> (Hopkinson effect), then collapses when the magnetic order disappears."},
 {q:"Predict, then check: on cooling, the signal comes back…",o:["at practically the same temperature, slightly shifted by the thermal lag", "never: once the Curie point is passed, the transition is irreversible", "only after the ferrite has been magnetised again with a strong field"],a:0,
  e:"The Curie transition is reversible; the small difference between heating and cooling is a thermal lag, and the mean of the two is the best estimate."},
 {q:`Measure in the app: ferrite A. At what temperature does the signal disappear (the Curie point)?`,a:72,u:"°C",abs:4,e:`T<sub>C</sub> ≈ 72 °C for ferrite A (accepted ±4 °C; average the heating and cooling estimates).`},
 {q:`Measure in the app: ferrite C. What Curie temperature do you find?`,a:128,u:"°C",abs:5,e:`T<sub>C</sub> ≈ 128 °C (accepted ±5 °C).`},
 {make(){const tc=qr(60,140),t=qr(20,tc-10),a=Math.pow((tc-t)/(tc-20),1/3);return{q:`Calculate: near the Curie point the spontaneous magnetisation follows M ∝ (T<sub>C</sub> − T)<sup>1/3</sup>. For T<sub>C</sub> = ${tc} °C, what is M(${t} °C)/M(20 °C)?`,a,u:"",tol:0.01,e:`M(t)/M(20) = [(T<sub>C</sub> − t)/(T<sub>C</sub> − 20)]<sup>1/3</sup> = ${qf(a,3)}.`};}},
 {make(){const tc=qr(60,140),a=tc+273.15;return{q:`Calculate: a ferrite has its Curie point at ${tc} °C. What is this temperature in kelvin?`,a,u:"K",abs:0.2,e:`T = t + 273.15 = ${qf(a,5)} K.`};}}
];
