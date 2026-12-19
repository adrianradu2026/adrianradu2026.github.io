// Quiz questions for the cloud chamber (English).
const QUIZ=[
 {q:"Why are alpha tracks much thicker than electron tracks?",o:["they ionise hundreds of times more per unit length","they are faster","they have negative charge"],a:0,e:"The double charge and low speed give a very large specific ionisation."},
 {q:"Why do the beta tracks of ⁹⁰Sr have different radii of curvature?",o:["the electrons have a continuous energy spectrum","the magnetic field is not uniform","some are positrons"],a:0,e:"The decay energy is shared between the electron and an antineutrino."},
 {q:"Predict, then check: if you halve the magnetic field, the radius of the tracks of beta source X…",o:["doubles","is halved","does not change"],a:0,e:"r = p/(e·B)."},
 {q:"Predict, then check: without a magnetic field the beta tracks are…",o:["almost straight and thin","curved as before","thick and short"],a:0,e:"Only the small deflections from scattering remain."},
 {make(){const E=qr(45,75)/10,R=0.318*Math.pow(E,1.5);return{q:`Calculate: the range in air of an alpha particle of ${qf(E,2)} MeV (in cm).`,a:R,u:"cm",tol:0.02,e:`R = 0.318·E<sup>3/2</sup> = ${qf(R,3)} cm.`};}},
 {make(){const B=[50,100][qr(0,1)],r=qr(30,90),p=0.3*B/1000*r;return{q:`Calculate: the momentum of an electron with radius of curvature ${r} mm in a field of ${B} mT (in MeV/c).`,a:p,u:"MeV/c",tol:0.02,e:`p = 0.3·(B/1000)·r = ${qf(p,3)} MeV/c.`};}},
 {q:"Measure in the app: the longest alpha tracks of ²⁴¹Am are about…",o:["39–42 mm","10 mm","90 mm"],a:0,e:"The range of 5.49 MeV particles in air is 4.1 cm."},
 {q:"Measure in the app: with no source, the chamber shows…",o:["about 15 long straight tracks per minute on average","no tracks at all","dozens of thick tracks per second"],a:0,e:"They are the muons of cosmic radiation."}
];
