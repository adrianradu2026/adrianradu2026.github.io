// Quiz questions for neutron moderation (English).
const QUIZ=[
 {q:"Why is hydrogen the most efficient at slowing down neutrons?",o:["its nucleus has almost the same mass as the neutron","it has a small electric charge","it absorbs fast neutrons"],a:0,e:"In a collision of two bodies of equal mass all the energy can be transferred."},
 {q:"Why do the counts fall again when the paraffin layer is too thick?",o:["thermal neutrons are absorbed by hydrogen before reaching the detector","the neutrons speed up again","the detector saturates"],a:0,e:"After thermalisation neutrons diffuse only a few centimetres before capture."},
 {q:"Predict, then check: with the cadmium shield on the detector, at the paraffin maximum the counts…",o:["drop many times","do not change","rise"],a:0,e:"Cadmium absorbs the thermal neutrons, which give almost all the signal."},
 {q:"Predict, then check: for graphite the maximum occurs at a thickness that is, compared with paraffin…",o:["several times larger","smaller","equal"],a:0,e:"Carbon needs about 115 collisions for thermalisation, against 18 for hydrogen."},
 {make(){const n=18,E0=qr(2,6);const E=E0*1e6*Math.pow(0.5,n);return{q:`Calculate: the energy of a ${E0} MeV neutron after 18 collisions with hydrogen, if it loses half its energy each time (in eV).`,a:E,u:"eV",tol:0.02,e:`E = E₀/2¹⁸ = ${qf(E,3)} eV.`};}},
 {make(){const l=qr(70,120)/10,x=qr(15,35),f=Math.exp(-x/l)*100;return{q:`Calculate: the fraction of the flux remaining after ${x} cm for a relaxation length of ${qf(l,3)} cm (in %).`,a:f,u:"%",tol:0.03,e:`exp(−x/λ) = ${qf(f,3)} %.`};}},
 {q:"Measure in the app: without moderator the detector without cadmium counts…",o:["less than 1 pulse per second","tens of pulses per second","the same as at the maximum"],a:0,e:"Fast neutrons are hardly detected; only the room background remains."},
 {q:"Measure in the app: the maximum of the counts with paraffin occurs at about…",o:["4–7 cm","1 cm","25 cm"],a:0,e:"It is the compromise between slowing down and absorption."}
];
