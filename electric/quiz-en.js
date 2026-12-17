// Quiz questions for the two point charges app (English).
const KE=8.9875517923e9;
const QUIZ=[
 {q:'In a medium of relative permittivity ε<sub>r</sub>, the field of a point charge, compared with vacuum, is…',o:['ε<sub>r</sub> times smaller','ε<sub>r</sub> times larger','the same; only the potential changes'],a:0,
  e:'The polarized medium partly screens the charge: E = q/(4πε<sub>0</sub>ε<sub>r</sub>r²). The potential and the force between the charges are also divided by ε<sub>r</sub>.'},
 {q:'At every point, the field lines and the equipotential curves are…',o:['perpendicular to each other','parallel to each other','at 45° to each other'],a:0,
  e:'Moving along an equipotential, V does not change, so the field does no work: E is perpendicular to the displacement. Hence the field lines cross the equipotentials at right angles.'},
 {q:'Predict, then check (drag P between the charges): two equal positive charges; at the midpoint between them…',o:['E = 0, but V ≠ 0','V = 0, but E ≠ 0','both E and V are zero'],a:0,
  e:'The two fields are equal and opposite, so they cancel; the potentials are scalars of the same sign and add up: V = 2kq/(ε<sub>r</sub> d/2).'},
 {q:'Predict, then check: charges +q and −q (use the ± buttons). On the perpendicular bisector of the segment joining them…',o:['V = 0 everywhere, while E ≠ 0 and is parallel to the axis','E = 0 everywhere, while V ≠ 0 and is constant','both E and V are zero everywhere on the bisector'],a:0,
  e:'Every point of the bisector is equally far from +q and −q, so the potentials cancel. The fields do not cancel: their components along the bisector cancel, and those along Ox (from + towards −) add up.'},
 {q:'Measure in the app: q<sub>1</sub> = q<sub>2</sub> = +1 nC, d = 10 cm, ε<sub>r</sub> = 1, P at x<sub>P</sub> = 0, y<sub>P</sub> = 5 cm. What is |E| at P?',a:2*KE*1e-9/0.005*Math.SQRT1_2,u:'V/m',tol:0.01,
  e:'Each charge is r = 5√2 cm away and gives kq/r² ≈ 1798 V/m at 45° to the axis; the components along Ox cancel and those along Oy add: |E| ≈ 2542 V/m (accepted within 1%).'},
 {q:'Measure in the app, with the same configuration (q<sub>1</sub> = q<sub>2</sub> = +1 nC, d = 10 cm, ε<sub>r</sub> = 1, P at (0, 5 cm)): what is the potential V at P?',a:2*KE*1e-9/(0.05*Math.SQRT2),u:'V',tol:0.01,
  e:'V = 2kq/r = 2 × 8.988 × 10⁹ × 10⁻⁹ / 0.0707 ≈ 254.2 V (accepted within 1%).'},
 {make(){const q1=qr(1,9),q2=qr(1,9),d=qr(2,20),er=[1,2,4,10,25,80][qr(0,5)],F=KE*q1*q2*1e-18/(er*(d/100)**2);return{q:`Calculate: q<sub>1</sub> = ${q1} nC and q<sub>2</sub> = ${q2} nC are d = ${d} cm apart in a medium with ε<sub>r</sub> = ${er}. What is the magnitude of the force between them, in µN?`,a:F*1e6,u:'µN',tol:0.01,
  e:`F = q<sub>1</sub>q<sub>2</sub>/(4πε<sub>0</sub>ε<sub>r</sub>d²) = ${qf(F*1e6)} µN.`};}},
 {make(){const q=qr(1,9),d=qr(2,20),er=[1,2,4,10,25,80][qr(0,5)],E=8*KE*q*1e-9/(er*(d/100)**2);return{q:`Calculate: the charges +${q} nC and −${q} nC are d = ${d} cm apart in a medium with ε<sub>r</sub> = ${er}. What is the field at the midpoint between them?`,a:E,u:'V/m',tol:0.01,
  e:`Both fields point from + towards − and add up: E = 2 · kq/(ε<sub>r</sub>(d/2)²) = 8kq/(ε<sub>r</sub>d²) = ${qf(E)} V/m.`};}}
];
