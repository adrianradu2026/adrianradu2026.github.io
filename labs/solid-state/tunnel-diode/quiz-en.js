// Quiz questions for the tunnel diode lab (English).
const QUIZ=[
 {q:"Between the peak and the valley, the current of a tunnel diode decreases as the voltage increases because…",o:["fewer and fewer filled states on one side face empty states on the other", "the diode heats up, and its resistance grows with temperature like that of a metal", "the barrier becomes thicker and thicker as the applied voltage increases"],a:0,
  e:"Beyond the peak the bands move out of alignment and the tunnel current falls; farther on, the ordinary diffusion current takes over."},
 {q:"Why can electrons tunnel through the junction of this diode?",o:["the very heavy doping makes the barrier extremely thin", "the barrier is very low, lower than the thermal energy kT", "the diode works at a very low temperature"],a:0,
  e:"The transmission of a barrier decreases exponentially with its thickness; a depletion layer of a few nanometres is thin enough."},
 {q:"Predict, then check: germanium diode, series resistance of 50 Ω, supply voltage raised slowly. Near the peak, the operating point…",o:["jumps suddenly to the diffusion branch", "moves smoothly along the whole characteristic", "stops at the peak, whatever the supply voltage"],a:0,
  e:"The load line cuts the characteristic at three points; the circuit stays on its branch until that branch disappears. With 2 Ω the whole curve can be measured."},
 {q:"Predict, then check: gallium arsenide diode instead of germanium. The peak lies…",o:["at a higher voltage (about 120 mV)", "at a lower voltage (about 30 mV)", "at the same voltage (about 65 mV)"],a:0,
  e:"The peak voltage depends on the doping and on the material; the valley and the diffusion branch are also shifted to higher voltages."},
 {q:`Measure in the app: germanium diode, 2 Ω series resistance. What is the peak current?`,a:10,u:"mA",tol:0.08,e:`I<sub>p</sub> ≈ 10 mA (accepted within 8%).`},
 {q:`Measure in the app: germanium diode. At what voltage is the peak?`,a:65,u:"mV",tol:0.12,e:`U<sub>p</sub> ≈ 65 mV (accepted within 12%: the maximum is flat, so the voltage is harder to locate than the current).`},
 {make(){const Up=qr(50,130),a=1000/Up;return{q:`Calculate: the tunnel current is described by i = C·U·e<sup>−αU</sup>. If the peak is at U<sub>p</sub> = ${Up} mV, what is α?`,a,u:"V⁻¹",tol:0.01,e:`The maximum of U·e<sup>−αU</sup> is at U = 1/α, so α = 1/U<sub>p</sub> = ${qf(a,3)} V⁻¹.`};}},
 {make(){const Up=qr(50,130),Ip=qr(30,120)/10,a=Ip*Math.E/(Up/1000);return{q:`Calculate: peak at U<sub>p</sub> = ${Up} mV with I<sub>p</sub> = ${qf(Ip)} mA. What is the constant C in i = C·U·e<sup>−αU</sup>?`,a,u:"mA/V",tol:0.01,e:`I<sub>p</sub> = C·U<sub>p</sub>/e, so C = e·I<sub>p</sub>/U<sub>p</sub> = ${qf(a,3)} mA/V (e = 2.718).`};}}
];
