// Quiz questions for the Lissajous figures lab (English).
const QUIZ=[
 {q:"Equal frequencies, equal amplitudes on the screen and a phase difference of 90°. The figure is…",o:["a circle", "a straight line along a diagonal", "a figure eight"],a:0,
  e:"For ω<sub>x</sub> = ω<sub>y</sub> the path is an ellipse; with φ = π/2 its axes are OX and OY, and with A = B it becomes a circle."},
 {q:"If the frequency ratio is irrational, the path…",o:["never closes and gradually fills the whole rectangle", "is always an ellipse, more or less elongated", "is a straight segment along one of the diagonals"],a:0,
  e:"The motion is periodic, with a closed path, only when ν<sub>y</sub>/ν<sub>x</sub> is a ratio of integers."},
 {q:"Predict, then check (Theory mode): ν<sub>y</sub> : ν<sub>x</sub> = 2 : 1. The figure touches the top side of its rectangle…",o:["twice, and the right side once", "once, and the right side twice", "twice, and the right side twice"],a:0,
  e:"During a common period y completes 2 oscillations and x one: ν<sub>y</sub>/ν<sub>x</sub> = n<sub>x</sub>/n<sub>y</sub> = 2/1."},
 {q:"Predict, then check (Lab mode): the closer the frequency ratio comes to the exact value, the figure…",o:["rotates more and more slowly", "rotates faster and faster", "shrinks towards the centre"],a:0,
  e:"A small mismatch acts as a slowly changing phase difference; a full cycle takes 1/|n<sub>y</sub>ν<sub>y</sub> − n<sub>x</sub>ν<sub>x</sub>|."},
 {q:`Measure in the app: Theory mode, ν<sub>y</sub> : ν<sub>x</sub> = 3 : 2, φ = 90°. How many times does the figure touch the top side of its rectangle?`,a:3,u:"",abs:0.01,e:`n<sub>x</sub> = 3: y completes three oscillations during the common period (and the figure touches the right side twice).`},
 {q:`Measure in the app: Lab mode. With ν<sub>x</sub> near 500 Hz, tune ν<sub>y</sub> until the figure with two touches on the top side and one on the right side stands still, then measure both frequencies with the counter. What is ν<sub>y</sub>/ν<sub>x</sub>?`,a:2,u:"",tol:0.004,e:`ν<sub>y</sub>/ν<sub>x</sub> = n<sub>x</sub>/n<sub>y</sub> = 2 (accepted within 0.4%; use the 10 s gate time).`},
 {make(){const R=[[1,2],[2,1],[1,3],[3,1],[2,3],[3,2],[3,4],[4,3]][qr(0,7)],nx=R[0],ny=R[1],fx=qr(10,50)*12,a=fx*nx/ny;return{q:`Calculate: ν<sub>x</sub> = ${fx} Hz; the steady figure has ${nx} point(s) of contact with the top side and ${ny} with the right side. What is ν<sub>y</sub>?`,a,u:"Hz",tol:0.005,e:`ν<sub>y</sub> = ν<sub>x</sub>·n<sub>x</sub>/n<sub>y</sub> = ${qf(a,4)} Hz.`};}},
 {make(){const fx=qr(500,1500),df=qr(2,40)/100,a=1/df;return{q:`Calculate: ν<sub>x</sub> = ${fx} Hz and ν<sub>y</sub> = ${qf(fx+df,6)} Hz. How long does the ellipse take to go through a full cycle of shapes?`,a,u:"s",tol:0.01,e:`T = 1/|ν<sub>y</sub> − ν<sub>x</sub>| = ${qf(a,3)} s.`};}}
];
