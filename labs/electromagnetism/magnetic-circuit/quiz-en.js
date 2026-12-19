// Quiz questions for the circuital law lab (English).
const QUIZ=[
 {q:"The circuital law states that the circulation of H along a closed path equals…",o:["the total current crossing a surface bounded by the path", "the magnetic flux through a surface bounded by the path", "zero for every closed path, whatever it encloses"],a:0,
  e:"∮H·dl = I<sub>tot</sub>, with currents in opposite directions counted with opposite signs."},
 {q:"When the needle inside the small measuring coil stands perpendicular to the segment, it means that…",o:["the field of the measuring coil cancels the tangential component of the field", "the field of the large coil is zero at the middle of that segment", "the measuring coil has cancelled the Earth’s magnetic field"],a:0,
  e:"Only the normal component is left inside the measuring coil, so the needle sets across the segment; this is a null method."},
 {q:"Predict, then check: for the ellipse that goes around both sides of the coil, the sum Σ H<sub>t</sub>Δl is…",o:["about zero", "about 2NI", "about NI"],a:0,
  e:"The total current linked is NI − NI = 0, although the field is not zero on any segment."},
 {q:"Predict, then check: an irregular path around one side, compared with the circle around the same side, gives a sum…",o:["equal, although the terms are distributed differently", "smaller, because the path is longer", "larger, because the path is longer"],a:0,
  e:"The circulation depends only on the current linked, not on the shape of the path."},
 {q:`Measure in the app: circle around one side of the coil, N = 100, I = 1 A. What sum Σ H<sub>t</sub>Δl do you obtain over the 12 segments?`,a:100,u:"A",tol:0.08,e:`NI = 100 A (accepted within 8%: the 12-segment sum and the constant of the measuring coil each contribute a few per cent).`},
 {q:`Measure in the app: circle that links nothing, N = 100, I = 1 A. What sum do you obtain?`,a:0,u:"A",abs:6,e:`Zero, within the measurement errors (accepted ±6 A); the positive and negative terms cancel.`},
 {make(){const N=[50,100,200][qr(0,2)],I=qr(2,30)/10,a=N*I;return{q:`Calculate: a coil with N = ${N} turns carries I = ${qf(I)} A. What is the circulation of H along a path that goes once around one of its sides?`,a,u:"A",tol:0.01,e:`∮H·dl = NI = ${qf(a,3)} A.`};}},
 {make(){const i=qr(20,450),a=2000*i/1000;return{q:`Calculate: the measuring coil has 2000 turns per metre. The needle is perpendicular to the segment at i = ${i} mA. What is H<sub>t</sub>?`,a,u:"A/m",tol:0.01,e:`H<sub>t</sub> = n·i = ${qf(a,3)} A/m.`};}}
];
