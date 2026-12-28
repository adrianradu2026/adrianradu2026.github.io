// Quiz questions for the Young's modulus lab (English).
const QUIZ=[
 {q:"What does Young's modulus depend on?",o:["only on the material of the specimen","on the length and diameter of the wire","on the applied force"],a:0,
  e:"The dimensions and the force change the extension, but the ratio σ/ε is a constant of the material."},
 {q:"Why does an optical lever with D = 1.5 m and b = 50 mm magnify the extension 60 times?",o:["the reflected ray turns by twice the mirror angle: Δn = 2D·ΔL/b","the mirror is concave and enlarges the image","the telescope magnifies 60 times"],a:0,
  e:"The mirror turns by ΔL/b, the ray by 2ΔL/b, and on the scale the shift is 2D·ΔL/b."},
 {q:"Predict, then check: you replace the 0.6 mm wire with a 0.3 mm one of the same material. The slope of the line n(F)…",o:["increases 4 times","doubles","stays the same"],a:0,
  e:"The extension is inversely proportional to the area, hence to the square of the diameter."},
 {q:"Predict, then check: you load a thin copper wire heavily, then unload it. What do the unloading readings show?",o:["they do not return to the loading values: a permanent set remains","they come back exactly on the same line","they drop below the initial value"],a:0,
  e:"Beyond the elastic limit the material yields plastically, and part of the extension remains."},
 {make(){const t=window._t,d=t?t.DIA[0.5]:0.5;return{q:`Measure in the app: what is the diameter of the 0.5 mm wire after correcting for the micrometer zero error?`,a:d,u:"mm",abs:0.005,e:`${qf(d,3)} mm in this session; without the zero correction you can be off by a few hundredths, i.e. a few per cent of the diameter.`};}},
 {make(){const t=window._t,n=t?60*t.LW*5*9.81/(Math.PI*(t.DIA[0.5]/1000)**2/4*t.MAT.st[0]*1e9):80;return{q:`Measure in the app: for the 0.5 mm steel wire, by how much does the scale reading move when you add 5 kg?`,a:n,u:"mm",tol:t?0.03:0.1,e:`Δn = 2D·L·F/(b·A·E) = ${qf(n,3)} mm in this session (about 80 mm for steel).`};}},
 {make(){const d=qr(5,8)/10,L=qr(8,15)/10,m=qr(1,4),E=qr(10,21)*10,dL=m*9.81*L/(E*1e9*Math.PI*(d/1000)**2/4)*1000;return{q:`Calculate: a wire of diameter ${qf(d)} mm and length ${qf(L)} m, with E = ${E} GPa, is stretched by a ${m} kg mass. By how much does it extend?`,a:dL,u:"mm",tol:0.01,e:`ΔL = FL/(EA) = ${qf(dL,3)} mm.`};}},
 {make(){const l=qr(6,8)/10,b=qr(20,30),h=qr(5,10),E=qr(7,21)*10,F=qr(5,20),I=b*h**3/12*1e-12,f=F*l**3/(48*E*1e9*I)*1000;return{q:`Calculate: a ${b} mm × ${h} mm bar (h vertical), with E = ${E} GPa, rests on knife edges ${qf(l)} m apart and is loaded at the middle with ${F} N. What is the deflection?`,a:f,u:"mm",tol:0.01,e:`f = Fl³/(48EI), with I = bh³/12: ${qf(f,3)} mm.`};}}
];
