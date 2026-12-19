// Quiz questions for microwaves (English).
const QUIZ=[
 {q:"Which component of the electric field passes through a grid of parallel wires?",o:["the one perpendicular to the wires","the one parallel to the wires","both equally"],a:0,e:"The parallel component induces currents in the wires and is reflected."},
 {q:"How far apart are two neighbouring nodes of a standing wave?",o:["λ/2","λ","λ/4"],a:0,e:"Nodes repeat every half wavelength."},
 {q:"Predict, then check: with the receiver turned to 90° and no grid, the signal is…",o:["practically zero","maximum","half the maximum"],a:0,e:"Malus’s law: cos² 90° = 0."},
 {q:"Predict, then check: with the receiver at 90°, a grid with its wires at 45° between transmitter and receiver…",o:["makes the signal reappear","changes nothing","doubles the initial signal"],a:0,e:"The grid projects the field on a tilted direction, which has a component along the receiver direction."},
 {q:"Measure in the app: what is the wavelength (mm)? (approximately)",a:28.5,u:"mm",tol:0.03,e:"λ = c/f ≈ 3·10⁸/10.5·10⁹ m ≈ 28.5 mm."},
 {q:"Measure in the app: at what angle θ does the first Bragg maximum appear for the (110) orientation? (degrees, approximately)",a:30,u:"°",abs:4,e:"sin θ = λ/(2d), with d = a/√2 ≈ 2.8 cm."},
 {make(){const f=qr(80,120)/10,l=299.79/f;return{q:`Calculate: the vacuum wavelength of a microwave of frequency ${qf(f,3)} GHz (in mm).`,a:l,u:"mm",tol:0.01,e:`λ = c/f = ${qf(l,4)} mm.`};}},
 {make(){const d=qr(30,50)/10,l=qr(27,32)/10,t=Math.asin(l/(2*d))*180/Math.PI;return{q:`Calculate: crystal planes d = ${qf(d,2)} cm apart, λ = ${qf(l,2)} cm. At what angle θ (from the planes) does the first-order Bragg maximum appear (degrees)?`,a:t,u:"°",tol:0.02,e:`sin θ = λ/(2d); θ = ${qf(t,3)}°.`};}}
];
