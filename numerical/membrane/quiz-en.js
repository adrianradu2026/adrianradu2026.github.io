// Quiz questions for the membrane modes app (English).
const QUIZ=[
 {make(){const a=qr(20,60)/100,m=qr(1,3),n=qr(1,3);const l=(m*m+n*n)*Math.PI**2/(a*a);return{q:`Calculate the eigenvalue λ of mode (${m}, ${n}) for a square membrane of side ${qf(a)} m, fixed at its edge.`,a:l,u:"m⁻²",tol:0.01,
  e:`λ = (m² + n²)π²/a² = ${m*m+n*n}·π²/${qf(a)}² ≈ ${qf(l)} m⁻².`};}},
 {make(){const R=qr(10,40)/100,c=qr(50,150);const f=c*2.404826/(2*Math.PI*R);return{q:`Calculate the fundamental frequency of a circular drum of radius ${qf(R)} m, in which transverse waves travel at ${c} m/s (j₀₁ = 2.405).`,a:f,u:"Hz",tol:0.01,
  e:`ω = c·j₀₁/R, so f = c·j₀₁/(2πR) = ${c}·2.405/(2π·${qf(R)}) ≈ ${qf(f)} Hz.`};}},
 {make(){const A=qr(20,90)/100,L=qr(25,40)/10,l=qr(100,600);const N=A*l/(4*Math.PI)-L*Math.sqrt(l)/(4*Math.PI);return{q:`Calculate with Weyl’s law the approximate number of modes with λ < ${l} for a membrane with area ${qf(A)} and perimeter ${qf(L)} (in the same units).`,a:N,u:"",tol:0.02,
  e:`N ≈ Aλ/4π − L√λ/4π = ${qf(A*l/(4*Math.PI))} − ${qf(L*Math.sqrt(l)/(4*Math.PI))} ≈ ${qf(N)}.`};}},
 {q:"Calculate the ratio f₂/f₁ for a square membrane (modes (1, 2) and (1, 1)).",a:Math.sqrt(2.5),u:"",tol:0.01,e:"λ₂/λ₁ = 5/2, so f₂/f₁ = √2.5 ≈ 1.581."},
 {q:"Why does a drum not have as clear a musical pitch as a string?",o:["its natural frequencies are not whole multiples of the fundamental","a drum has no eigenmodes","a drum vibrates in a single mode only"],a:0,e:"For the circle, the ratios are 1.593, 2.136, 2.295 and so on, given by the zeros of the Bessel functions."},
 {q:"What are nodal lines?",o:["the lines along which the membrane stays at rest in an eigenmode","the edges of the mesh triangles","field lines"],a:0,e:"On them, the displacement is zero at all times; sprinkled sand gathers there."},
 {q:"How do eigenvalues computed with finite elements (consistent mass) compare with the exact ones?",o:["they are greater than or equal","they are smaller","they can be either"],a:0,e:"The method is of Rayleigh–Ritz type, so it gives upper bounds."},
 {q:"Why does λ₁ converge more slowly for the L-shape than for the circle?",o:["because of the re-entrant corner, where the mode has a singularity","because the L-shape has a smaller area","because the L-shape has no degenerate modes"],a:0,e:"Near the 270° corner, the gradient of the mode becomes infinite, and linear elements approximate it less well."},
 {q:"Which physical quantity does λ become in the quantum dot interpretation?",o:["the energy, in units where ħ²/2m = 1","the angular frequency","the electron charge"],a:0,e:"The equation −Δψ = (2mE/ħ²)ψ has the same form as the membrane equation."},
];
