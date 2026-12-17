// Quiz questions for the Schrödinger equation on a circuit lab (English).
const QUIZ=[
 {q:"In the analogy between the LC chain and the Schrödinger equation, the energy of the particle corresponds to…",o:["the square of the frequency, (ω/ω₀)²", "the voltage of the generator, U", "the feeding resistance, R"],a:0,
  e:"The node equation U<sub>k+1</sub> − 2U<sub>k</sub> + U<sub>k−1</sub> + (ω²L<sub>s</sub>C<sub>p</sub> − L<sub>s</sub>/L<sub>p</sub>)U<sub>k</sub> = 0 is the finite-difference form of the Schrödinger equation, with E ↔ (ω/ω₀)² and V ↔ L<sub>s</sub>/L<sub>p</sub>."},
 {q:"The wave function of level n in the well has…",o:["n − 1 nodes inside the well", "n nodes inside the well", "no nodes, whatever n"],a:0,
  e:"The ground state has no node; each higher level adds one."},
 {q:"Predict, then check: going from the infinite well to the finite one, the frequencies of the levels…",o:["decrease slightly: the wave function spreads into the barriers", "increase slightly: the wave function is squeezed by the barriers", "do not change: they depend only on the width of the well"],a:0,
  e:"Penetration into the barrier makes the effective well wider, which lowers the energies."},
 {q:"Predict, then check: finite well, voltage at the points outside the well, moving away from it…",o:["decreases by the same factor from node to node (exponentially)", "oscillates with the same amplitude as inside the well", "is exactly zero at every node outside the well"],a:0,
  e:"In the classically forbidden region Ψ ∝ e<sup>−κx</sup>; in the infinite well, the short circuits make it zero."},
 {q:`Measure in the app: infinite well, first minimum of the generator current. What value of (f/f₀)² do you obtain? (f₀ = 1/(2π√(L<sub>s</sub>C<sub>p</sub>)) for the capacitors shown.)`,a:4*Math.sin(Math.PI/20)**2,u:"",tol:0.04,e:`For the chain with 10 cells, (f₁/f₀)² = 4 sin²(π/20) ≈ 0.0979 (accepted within 4%); the continuous well would give (π/10)² ≈ 0.0987.`},
 {q:`Measure in the app: infinite well. What is the ratio f₂/f₁ of the frequencies of the first two levels?`,a:Math.sin(Math.PI/10)/Math.sin(Math.PI/20),u:"",tol:0.015,e:`For a continuous well E ∝ n², so f₂/f₁ = 2; the chain with 10 cells gives sin(π/10)/sin(π/20) ≈ 1.975 (accepted within 1.5%).`},
 {make(){const C=[4.7,6.8,8.2,10,12,15,22][qr(0,6)],L=[4.7,10,22][qr(0,2)],a=1/(2*Math.PI*Math.sqrt(L*1e-3*C*1e-9))/1000;return{q:`Calculate: L<sub>s</sub> = ${qf(L)} mH and C<sub>p</sub> = ${qf(C)} nF. What is f₀ = 1/(2π√(L<sub>s</sub>C<sub>p</sub>))?`,a,u:"kHz",tol:0.01,e:`f₀ = ${qf(a,4)} kHz.`};}},
 {make(){const n=qr(2,6),E1=qr(5,60)/10,a=E1*n*n;return{q:`Calculate: in an infinite well the ground level is E₁ = ${qf(E1)} meV. What is the energy of level n = ${n}?`,a,u:"meV",tol:0.01,e:`E<sub>n</sub> = n²E₁ = ${qf(a,4)} meV.`};}}
];
