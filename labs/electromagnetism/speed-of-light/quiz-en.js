// Quiz questions for the speed of light lab (English).
const C0=2.998e8,KS=1002;   // speed of light (m/s); time-stretch factor
const QUIZ=[
 {q:"Why are the 50.1 MHz signals mixed with a 50.05 MHz signal?",o:["the phase shift is preserved at 50 kHz, so the delay is stretched about 1000 times", "the mixing amplifies the signals, so the light appears about 1000 times brighter", "the 50.05 MHz signal filters out the ambient light, which is not modulated"],a:0,
  e:"Δt = Δφ/(2πν₁) = (ν/ν₁)Δt<sub>real</sub>, with K = ν/ν₁ = 1002."},
 {q:"The fixed delay Δt₀ of the electronics and cables…",o:["does not affect the slope of Δt against s", "must be measured separately and subtracted", "makes the method useless at short distances"],a:0,
  e:"Δt = Δt₀ + (K/c)s: only the slope is used, c = K/slope."},
 {q:"Predict, then check: you place the water tube in the light path. The delay on the oscilloscope…",o:["increases: light travels more slowly in water", "decreases: the water tube shortens the light path", "does not change: only the amplitude becomes smaller"],a:0,
  e:"The extra delay is Δt′ = K(n − 1)L/c."},
 {q:"Predict, then check: you move the receiver away from the transmitter. The receiver signal…",o:["is delayed more and becomes weaker", "arrives earlier", "keeps its delay and only becomes weaker"],a:0,
  e:"The delay grows linearly with the distance; the amplitude falls because less light reaches the photodiode."},
 {q:`Measure in the app: air only. By how much does the delay Δt read on the oscilloscope change when the receiver is moved by exactly 1 m?`,a:KS/C0*1e6,u:"µs",tol:0.06,e:`K/c = 1002/(2.998 × 10⁸ m/s) ≈ 3.34 µs per metre (accepted within 6%).`},
 {q:`Measure in the app: water tube (L = 1 m), receiver fixed. By how much does the delay increase compared with air only?`,a:KS*0.333/C0*1e6,u:"µs",tol:0.1,e:`Δt′ = K(n − 1)L/c ≈ 1.11 µs for n = 1.333 (accepted within 10%).`},
 {make(){const s=qr(300,360)/100,a=KS/(s*1e-6)/1e8;return{q:`Calculate: the line Δt(s) has slope ${qf(s)} µs/m, and K = 1002. What speed of light follows?`,a,u:"× 10⁸ m/s",tol:0.01,e:`c = K/slope = ${qf(a,4)} × 10⁸ m/s.`};}},
 {make(){const L=[0.2,0.3,0.5,1][qr(0,3)],n0=qr(130,160)/100,dt=Math.round(KS*(n0-1)*L/C0*1e8)/100,a=1+C0*dt*1e-6/(KS*L);return{q:`Calculate: a transparent rod of length L = ${qf(L)} m increases the delay on the oscilloscope by ${qf(dt)} µs (K = 1002, c = 2.998 × 10⁸ m/s). What is its refractive index?`,a,u:"",tol:0.005,e:`n = 1 + cΔt′/(KL) = ${qf(a,4)}.`};}}
];
