// Quiz questions for photoelasticity (English).
const QUIZ=[
 {q:"What do the points on one isochromatic fringe have in common?",o:["the same difference of principal stresses","the same direction of principal stresses","the same normal stress"],a:0,e:"The fringe order is N = (σ₁ − σ₂)·t/f<sub>σ</sub>."},
 {q:"Why is only the zero-order fringe black in white light?",o:["for N = 0 the phase difference vanishes at all wavelengths","white light is weaker","the filter blocks the other fringes"],a:0,e:"For N ≠ 0 extinction holds only for some wavelengths, so a colour remains."},
 {q:"Predict, then check: in the bent beam the fringes are…",o:["straight lines parallel to the beam axis, equally spaced","concentric circles","vertical lines"],a:0,e:"The stress grows linearly with distance from the neutral axis."},
 {q:"Predict, then check: at the edge of the hole, at the points (0; ±5) on the tension axis, the fringe order is, compared with that at (5; 0)…",o:["three times smaller","the same","three times larger"],a:0,e:"There the tangential stress is −σ₀, against 3·σ₀ at the side points."},
 {make(){const F=qr(300,900,50),fs=qr(95,125)/10,N=8*F/(Math.PI*50*fs);return{q:`Calculate: the fringe order at the centre of a disc with D = 50 mm compressed by F = ${F} N, if f<sub>σ</sub> = ${qf(fs,3)} N/mm.`,a:N,u:"",tol:0.02,e:`N = 8·F/(π·D·f<sub>σ</sub>) = ${qf(N,3)}.`};}},
 {make(){const F=qr(400,1000,50),s0=F/250;return{q:`Calculate: the maximum stress at the edge of the hole for a plate with w = 50 mm and t = 5 mm pulled by F = ${F} N (in MPa).`,a:3*s0,u:"MPa",tol:0.02,e:`σ<sub>max</sub> = 3·F/(w·t) = ${qf(3*s0,3)} MPa.`};}},
 {q:"Measure in the app: at 1000 N, at the edge of the beam, the fringe order is between…",o:["8 and 11","1 and 2","25 and 30"],a:0,e:"N = 3·F·a/(h²·f<sub>σ</sub>) = 104/f<sub>σ</sub>."},
 {q:"Measure in the app: with no load (F = 0), in sodium light, the model looks…",o:["completely dark","completely bright","fringed"],a:0,e:"The polariscope is set for dark field and N = 0 everywhere."}
];
