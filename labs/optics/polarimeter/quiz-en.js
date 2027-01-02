// Quiz questions for the polarimeter lab (English).
const SP={su:[66.5,78.4],gl:[52.7,62.0]};
const QUIZ=[
 {q:"The rotation of the plane of polarisation by a sugar solution is proportional to…",o:["the concentration and the tube length", "the square of the concentration", "the light intensity"],a:0,
  e:"α = [α]·L·c: each layer of solution rotates the plane by the same small amount, so the effect adds up along the tube."},
 {q:"Why does the polarimeter use a half-shade device instead of looking for maximum darkness?",o:["the eye compares two adjacent halves much more precisely than it finds a minimum", "the half-shade device doubles the rotation angle, so it is read more easily", "the half-shade device makes the light of the lamp monochromatic"],a:0,
  e:"Near extinction the brightness changes very slowly with angle; matching two halves at low brightness is a sensitive null method."},
 {q:"Predict, then check: the same sucrose solution, with the green mercury line (546 nm) instead of sodium light (589 nm). The rotation…",o:["is larger", "is smaller", "is the same"],a:0,
  e:"Optical rotation increases towards shorter wavelengths (rotatory dispersion): [α] of sucrose is 78.4 instead of 66.5 °·ml/(g·dm)."},
 {q:"Predict, then check: you double the tube length at the same concentration. The rotation…",o:["doubles", "stays the same", "is halved"],a:0,
  e:"α ∝ L."},
 {q:`Measure in the app: sodium light, 2 dm tube, sucrose 10 g/100 ml. What rotation α do you obtain (zero reading with water subtracted)?`,a:66.5*2*0.1,u:"°",abs:0.2,e:`α = [α]Lc = 66.5 × 2 × 0.10 = 13.30° (accepted ±0.2°).`},
 {q:`Measure in the app: green mercury line, 1 dm tube, glucose 20 g/100 ml. What rotation α do you obtain (zero reading subtracted)?`,a:62.0*1*0.2,u:"°",abs:0.2,e:`α = 62.0 × 1 × 0.20 = 12.40° (accepted ±0.2°).`},
 {make(){const al=qr(20,300)/20,L=qr(1,2),a=al/(66.5*L)*100;return{q:`Calculate: a sucrose solution in a ${L} dm tube rotates sodium light by ${qf(al)}°; [α] = 66.5 °·ml/(g·dm). What is its concentration?`,a,u:"g/100 ml",tol:0.01,e:`c = α/([α]L) = ${qf(a,3)} g/100 ml.`};}},
 {make(){const i=qr(0,1),N=["sucrose", "glucose"][i],k=["su","gl"][i],c=qr(2,25),L=qr(1,2),a=SP[k][0]*L*c/100;return{q:`Calculate: what rotation does a ${N} solution of ${c} g/100 ml produce in a ${L} dm tube, with sodium light ([α] = ${qf(SP[k][0])} °·ml/(g·dm))?`,a,u:"°",tol:0.01,e:`α = [α]Lc = ${qf(a,3)}°.`};}}
];
