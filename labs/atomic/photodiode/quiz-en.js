// Quiz questions for the photodiode lab (English).
const QUIZ=[
 {q:"In a reverse-biased photodiode, the current is…",o:["proportional to the illuminance and almost independent of the voltage", "proportional to the voltage and almost independent of the illuminance", "independent of both the illuminance and the voltage"],a:0,
  e:"Each absorbed photon creates an electron–hole pair, which the field of the junction separates: I = S·E."},
 {q:"The open-circuit voltage of an illuminated photodiode grows…",o:["with the logarithm of the illuminance", "in proportion to the illuminance", "with the square of the illuminance"],a:0,
  e:"U = n(kT/e)·ln(1 + I<sub>ph</sub>/I<sub>s</sub>): the photocurrent is balanced by the forward current of the junction itself."},
 {q:"Predict, then check: reverse bias, you halve the distance to the lamp. The photocurrent…",o:["becomes four times larger", "becomes two times larger", "stays practically the same"],a:0,
  e:"E = I<sub>v</sub>/r² for a point source, and I ∝ E."},
 {q:"Predict, then check: lamp off. The dark current of the germanium photodiode, compared with the silicon one, is…",o:["much larger", "much smaller", "equal"],a:0,
  e:"Germanium has a narrower band gap, so many more carriers are generated thermally."},
 {q:`Measure in the app: silicon photodiode, reverse bias, 50 cm from the lamp. What current do you read?`,a:4.8,u:"µA",tol:0.12,e:`E = 60 cd/(0.5 m)² = 240 lx and I = S·E ≈ 0.02 µA/lx × 240 lx ≈ 4.8 µA (accepted within 12%: the sensitivity differs by a few per cent from one session to another).`},
 {q:`Measure in the app: silicon, reverse bias. What is the ratio between the currents at 25 cm and at 50 cm?`,a:4,u:"",tol:0.07,e:`I ∝ 1/r²: the ratio is 4 (accepted within 7%).`},
 {make(){const r=qr(15,100),a=60/(r/100)**2;return{q:`Calculate: what is the illuminance produced by a point source of 60 cd at ${r} cm?`,a,u:"lx",tol:0.01,e:`E = I<sub>v</sub>/r² = ${qf(a,4)} lx.`};}},
 {make(){const n=qr(10,20)/10,k=[2,3,4,5,10][qr(0,4)],a=n*25.26*Math.log(k);return{q:`Calculate: a photodiode with ideality factor n = ${qf(n)} is strongly illuminated (I<sub>ph</sub> ≫ I<sub>s</sub>). By how much does its open-circuit voltage rise when the illuminance is multiplied by ${k}? (kT/e = 25.26 mV)`,a,u:"mV",tol:0.01,e:`ΔU = n(kT/e)·ln ${k} = ${qf(a,3)} mV.`};}}
];
