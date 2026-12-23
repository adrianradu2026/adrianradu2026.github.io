// Quiz questions for the wave equation and CFL app (English).
const QUIZ=[
 {make(){const c=qr(1,9)*100,n=qr(2,10)*10;const v=1/(n*c)*1e6;return{q:`A wave with speed c = ${c} m/s is simulated on a grid with Δx = 1/${n} m. Calculate the largest time step allowed by the CFL condition, in microseconds.`,a:v,u:"μs",tol:0.002,e:`Δt ≤ Δx/c = 1/(${n}·${c}) s = ${qf(v)} μs.`};}},
 {make(){const dt=qr(1,9)/1000,n=qr(20,200);const v=dt*n;return{q:`Calculate the Courant number C = cΔt/Δx for c = 1, Δt = ${qf(dt)} and Δx = 1/${n}.`,a:v,u:"",tol:0.001,e:`C = ${qf(dt)}·${n} = ${qf(v)}${v>1?' > 1: the explicit scheme is unstable.':'.'}`};}},
 {make(){const p=qr(4,20);const th=2*Math.PI/p,C=1;return{q:`How many grid nodes does one wavelength span when kΔx = 2π/${p}?`,a:p,u:"",tol:0.001,e:`λ/Δx = 2π/(kΔx) = ${p}.`};}},
 {make(){const C=qr(2,9)/10,p=qr(4,12),th=2*Math.PI/p;const v=2*Math.asin(C*Math.sin(th/2))/(C*th);return{q:`Calculate the numerical phase velocity v/c of the leapfrog scheme for C = ${qf(C)} and ${p} points per wavelength: v/c = 2·arcsin(C·sin(kΔx/2))/(C·kΔx).`,a:v,u:"",tol:0.001,e:`kΔx = 2π/${p}; v/c = ${qf(v)} < 1: the wave lags behind.`};}},
 {make(){const k=qr(2,4);return{q:`With C fixed, by what factor does the number of time steps grow if Δx is made ${k} times smaller?`,a:k,u:"",tol:0.001,e:`Δt = CΔx/c drops ${k} times, so the steps grow ${k} times (not ${k*k}, as for the heat equation).`};}},
 {q:"What does the Courant–Friedrichs–Lewy condition say?",o:["the grid domain of dependence must contain the physical one","the time step must equal the space step","the scheme must be implicit"],a:0,e:"For the wave equation, C = cΔt/Δx ≤ 1."},
 {q:"Why does a packet of short waves lag behind on the grid?",o:["the numerical phase and group velocities are smaller than c for large kΔx","because the scheme loses energy","because C > 1"],a:0,e:"This is numerical dispersion."},
 {q:"What happens to the leapfrog scheme in 1D for C = 1?",o:["it becomes exact: the values shift by one node per step","it becomes unstable","it becomes implicit"],a:0,e:"The grid cone coincides with the physical cone."},
];
