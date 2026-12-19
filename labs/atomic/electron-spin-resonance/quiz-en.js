// Quiz questions for electron spin resonance (English).
const QUIZ=[
 {q:"What condition must hold at resonance?",o:["h·f = g·μ_B·B","h·f = k_B·T","f = 50 Hz"],a:0,e:"The radio-frequency quantum must equal the spacing between the two spin levels."},
 {q:"Why do the resonance currents differ slightly when you reverse the coil current?",o:["the ambient field has a component along the coil axis","the g-factor depends on the field direction","the oscillator changes frequency"],a:0,e:"The axial component of the ambient field adds for one direction and subtracts for the other."},
 {q:"Predict, then check: if you double the oscillator frequency, the resonance current…",o:["doubles (approximately)","halves","stays the same"],a:0,e:"B at resonance is proportional to f, and B is proportional to I."},
 {q:"With powdered DPPH at 60 MHz, set the modulation amplitude to 0.10 A and centre the resonance by adjusting the direct current. In time-base mode, the absorption minima are…",o:["equally spaced","grouped in pairs","gone"],a:0,e:"The 50 Hz modulation sweeps the field through resonance twice per cycle, at 10 ms intervals. At zero modulation the field is constant and the periodic minima disappear."},
 {q:"Measure in the app: what is the resonance current at 60 MHz for DPPH? (approximately, in A)",a:0.505,u:"A",tol:0.08,e:"B = f/(28.04 MHz/mT) ≈ 2.14 mT, and the coils give about 4.2 mT/A."},
 {q:"With DPPH at 60 MHz, centre the dip and set a non-zero modulation of 0.1 A. How many absorption dips appear in one period (20 ms) in time-base mode?",a:2,u:"",abs:0,e:"The field crosses the resonance value once rising and once falling."},
 {make(){const B=qr(10,40)/10,f=28.043*B;return{q:`Calculate: the resonance frequency of DPPH (g = 2.0036) in a field of ${qf(B,1)} mT (in MHz).`,a:f,u:"MHz",tol:0.01,e:`f = g·μ_B·B/h = ${qf(f,2)} MHz.`};}},
 {make(){const N=[250,320,400][qr(0,2)],R=qr(60,80),I=qr(3,12)/10,B=0.7155*4e-7*Math.PI*N*I/(R/1000)*1000;return{q:`Calculate: the field at the centre of a Helmholtz pair with N = ${N}, R = ${R} mm, at I = ${qf(I,1)} A (in mT).`,a:B,u:"mT",tol:0.01,e:`B = 0.7155·μ₀·N·I/R = ${qf(B,3)} mT.`};}}
];
