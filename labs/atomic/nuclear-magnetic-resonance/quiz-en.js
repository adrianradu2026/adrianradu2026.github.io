// Quiz questions for nuclear magnetic resonance (English).
const QUIZ=[
 {q:"What happens at resonance?",o:["the photon energy equals the spacing of the nuclear levels in the field","the nucleus decays","the magnetic field vanishes"],a:0,e:"h·f = g·μ_N·B."},
 {q:"Why is the resonance line of water much narrower than that of polystyrene?",o:["the rapid motion of the molecules averages the local fields","water has more protons","polystyrene has no protons"],a:0,e:"In solids the dipolar fields of the neighbours are not averaged and broaden the line."},
 {q:"Predict, then check: at the same frequency teflon resonates, compared with water, at a field that is…",o:["higher","lower","equal"],a:0,e:"The gyromagnetic ratio of fluorine is smaller than that of the proton."},
 {q:"Predict, then check: if you double the frequency, the resonance field…",o:["doubles","is halved","stays the same"],a:0,e:"f is proportional to B."},
 {make(){const B=qr(200,500),f=42.577*B/1000;return{q:`Calculate: the proton resonance frequency at B = ${B} mT (in MHz).`,a:f,u:"MHz",tol:0.005,e:`f = 42.577 MHz/T · B = ${qf(f,4)} MHz.`};}},
 {make(){const f=qr(80,180)/10,B=qr(300,600),g=f/(B/1000)/7.6226;return{q:`Calculate: the g-factor of a nucleus that resonates at ${qf(f,3)} MHz in a field of ${B} mT.`,a:g,u:"",tol:0.01,e:`g = (f/B)/(7.6226 MHz/T) = ${qf(g,4)}.`};}},
 {q:"Measure in the app: at zero current the teslameter shows…",o:["a non-zero value of a few mT","exactly 0.0 mT","more than 100 mT"],a:0,e:"The Hall probe has a zero offset that must be corrected."},
 {q:"Measure in the app: for water at 18 MHz, resonance occurs at a current of about…",o:["2.8–3.4 A","0.5 A","4.9 A"],a:0,e:"The required field is 423 mT and the electromagnet gives 130–150 mT/A."}
];
