// Întrebările quizului pentru laboratorul rețeaua de difracție (română).
const TH=(l,N,k)=>Math.asin(k*l*1e-9*N*1e3)*180/Math.PI;   // l in nm, N lines/mm
const QUIZ=[
 {q:"De ce fiecare linie este măsurată de ambele părți ale maximului central, θ = (φ<sub>R</sub> − φ<sub>L</sub>)/2?",o:["pentru ca rezultatul să nu depindă de poziția de zero necunoscută a lunetei", "pentru ca lungimea de undă măsurată să fie dublată și mai ușor de citit", "deoarece liniile din partea dreaptă sunt întotdeauna mai intense"],a:0,
  e:"Citirea pe cerc are o origine arbitrară; diferența celor două citiri simetrice este 2θ, oricare ar fi zeroul."},
 {q:"Cu N fante, între două maxime principale vecine se află…",o:["N − 2 maxime secundare slabe", "N maxime secundare slabe", "niciun maxim secundar"],a:0,
  e:"Intensitatea se anulează de N − 1 ori între două maxime principale, deci apar N − 2 maxime secundare; maximele principale se îngustează ca 1/N."},
 {q:"Prezice, apoi verifică: în ordinul întâi al spectrului de mercur, care linie este deviată cel mai mult?",o:["linia galbenă (≈ 578 nm)", "linia violetă (404,7 nm)", "toate sunt deviate la fel"],a:0,
  e:"sin θ = kλ/d crește cu λ: lungimile de undă mai mari sunt difractate mai mult, invers decât la o prismă."},
 {q:"Prezice, apoi verifică: în figura de difracție a N = 5 fante, câte maxime secundare se află între două maxime principale?",o:["3", "5", "4"],a:0,
  e:"N − 2 = 3 maxime secundare, separate de N − 1 = 4 zerouri."},
 {make(){const a=TH(546.1,600,1);return{q:`Măsoară în aplicație: lampa cu mercur, rețeaua cu 600 de trăsături/mm, linia verde (546,1 nm), ordinul 1. Cât este unghiul de difracție θ?`,a,u:"°",abs:0.1,e:`sin θ = λ/d = 546,1 nm × 600 mm⁻¹ = 0,3277, θ ≈ ${qf(a,4)}° (se acceptă ±0,1°).`};}},
 {make(){const a=TH(577.0,300,2);return{q:`Măsoară în aplicație: lampa cu mercur, rețeaua cu 300 de trăsături/mm, linia galbenă 577,0 nm, ordinul 2. Cât este θ?`,a,u:"°",abs:0.1,e:`sin θ = 2λ/d = 0,3462, θ ≈ ${qf(a,4)}° (se acceptă ±0,1°). Cele două linii galbene sunt clar separate în ordinul al doilea.`};}},
 {make(){const N=[100,300,600][qr(0,2)],k=qr(1,2),t=qr(30,400)/10,a=Math.sin(t*Math.PI/180)/(N*1e3)/k*1e9;return{q:`Calculează: o rețea cu ${N} trăsături/mm arată o linie în ordinul k = ${k} la θ = ${qf(t,3)}°. Cât este lungimea ei de undă?`,a,u:"nm",tol:0.005,e:`λ = d sin θ/k = ${qf(a,4)} nm.`};}},
 {make(){const k=qr(1,3),a=589.3/(0.6*k);return{q:`Calculează: dubletul sodiului (589,0 și 589,6 nm) trebuie rezolvat în ordinul k = ${k}. Care este numărul minim de fante iluminate N?`,a,u:"",tol:0.02,e:`λ/Δλ ≤ kN dă N ≥ λ/(kΔλ) ≈ 589,3/(0,6k) = ${qf(a,3)}.`};}}
];
