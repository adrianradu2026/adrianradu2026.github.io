// Quiz questions for the current loop app (English). Regular n-gon inscribed in a circle of radius R: B = nμ0I tan(π/n)/(2πR).
const MU=4e-7*Math.PI,BP=(n,I,R)=>n*MU*I*Math.tan(Math.PI/n)/(2*Math.PI*R);
const QUIZ=[
 {q:'Which parts of the wire contribute most to the magnetic field at O?',o:['those closest to O','those farthest from O','all parts contribute equally'],a:0,
  e:'In the Biot–Savart law dB ∝ I dl × r̂ / r²: a current element contributes the more, the closer it is to O (for equal angles seen from O, the contribution is proportional to 1/r). That is why the field changes a lot when you pull the wire towards the centre.'},
 {q:'For a circular loop, you double the radius at the same current. The field at the centre…',o:['is halved','is divided by 4','does not change'],a:0,
  e:'B = μ<sub>0</sub>I/(2R): the length of the wire doubles, but each element is twice as far away, so its contribution is 4 times smaller; overall B is halved.'},
 {q:'Predict, then check with the presets: the square has its corners on the 50 cm circle. Compared with the circle of 50 cm, the field at O of the square is…',o:['larger','smaller','the same'],a:0,
  e:'Apart from its corners, the square lies inside the circle, closer to O, so its elements contribute more: B/B<sub>circle</sub> = 4/π ≈ 1.273.'},
 {q:'Predict, then check with the presets: triangle, square, pentagon, hexagon, circle, all inscribed in the 50 cm circle. As the number of sides grows, B(O)…',o:['decreases towards the value of the circle','increases towards the value of the circle','stays the same, whatever the number of sides'],a:0,
  e:'B/B<sub>circle</sub> = (n/π) tan(π/n): 1.654 for the triangle, 1.273 for the square, 1.156 for the pentagon, 1.103 for the hexagon, tending to 1. With more sides, the polygon approaches the circle.'},
 {q:'Measure in the app: preset Square, I = 2 A. What is B(O), in µT?',a:BP(4,2,0.5)*1e6,u:'µT',tol:0.01,
  e:'B = 2μ<sub>0</sub>I/(πR) = 3.2 µT for R = 50 cm (accepted within 1%).'},
 {q:'Measure in the app: preset Equilateral triangle, I = 1 A. What is B(O), in µT?',a:BP(3,1,0.5)*1e6,u:'µT',tol:0.01,
  e:'B = 3√3μ<sub>0</sub>I/(2πR) ≈ 2.078 µT for R = 50 cm (accepted within 1%).'},
 {make(){const R=qr(2,50),I=qr(1,100)/20,B=MU*I/(2*R/100)*1e6;return{q:`Calculate: a circular loop of radius R = ${R} cm carries I = ${qf(I)} A. What is the field at its centre, in µT?`,a:B,u:'µT',tol:0.01,
  e:`B = μ<sub>0</sub>I/(2R) = ${qf(B)} µT.`};}},
 {make(){const n=qr(3,8),R=qr(10,50),I=qr(1,100)/20,B=BP(n,I,R/100)*1e6;return{q:`Calculate: a wire bent as a regular polygon with ${n} sides, inscribed in a circle of radius R = ${R} cm, carries I = ${qf(I)} A. What is the field at the centre, in µT? Hint: a straight segment at distance h from O, seen from O under the half-angle φ on each side, gives μ<sub>0</sub>I sin φ/(2πh).`,a:B,u:'µT',tol:0.01,
  e:`Each side is at h = R cos(π/n) and gives μ<sub>0</sub>I sin(π/n)/(2πh); n sides give B = nμ<sub>0</sub>I tan(π/n)/(2πR) = ${qf(B)} µT.`};}}
];
