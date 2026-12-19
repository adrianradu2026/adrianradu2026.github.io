// Quiz questions for the dipole antenna (English).
const QUIZ=[
 {q:"In which direction does a dipole not radiate?",o:["along its axis","at right angles to the axis","it radiates equally in all directions"],a:0,e:"Charges oscillating along the axis produce no transverse field in that direction."},
 {q:"Why does the detector current fall as 1/r² and not as 1/r?",o:["the diode gives a current proportional to power, that is to E²","the electric field falls as 1/r²","the air absorbs the wave"],a:0,e:"The field falls as 1/r, and square-law detection gives a signal proportional to E²."},
 {q:"Predict, then check: if you rotate the receiving dipole by 90° (ψ = 90°), the signal…",o:["falls to the background","stays the same","doubles"],a:0,e:"The dipole is perpendicular to the electric field and picks up nothing."},
 {q:"Predict, then check: if you double the distance (no plate), the signal without background…",o:["falls 4 times","falls 2 times","falls 8 times"],a:0,e:"The intensity falls as 1/r²."},
 {make(){const f=qr(400,900),l=29979/f;return{q:`Calculate: the length of a half-wave dipole for f = ${f} MHz, with a shortening factor of 0.95 (in cm).`,a:0.95*l/2,u:"cm",tol:0.02,e:`L = 0.95·c/(2f) = ${qf(0.95*l/2,3)} cm.`};}},
 {make(){const d=qr(250,400)/10,n=qr(3,5);return{q:`Calculate: the first and the ${n+1}th minimum of the standing wave are ${qf(d,3)} cm apart. The frequency (in MHz)?`,a:29979/(2*d/n),u:"MHz",tol:0.02,e:`λ = 2·${qf(d,3)}/${n} cm; f = c/λ = ${qf(29979/(2*d/n),4)} MHz.`};}},
 {q:"Measure in the app: at θ = 0° (receiver on the axis of the transmitting dipole) the microammeter shows…",o:["only the background, about 1 µA","the maximum signal","half the maximum"],a:0,e:"The dipole does not radiate along its axis."},
 {q:"Measure in the app: the resonant length of the receiving dipole is between…",o:["30 and 35 cm","10 and 15 cm","50 and 60 cm"],a:0,e:"The wavelength is 64–71 cm and resonance occurs at about 0.95·λ/2."}
];
