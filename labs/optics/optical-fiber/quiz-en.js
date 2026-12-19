// Quiz questions for the optical fibre lab (English).
const QUIZ=[
 {q:"What keeps light in the core of an optical fibre?",o:["total internal reflection at the interface with the cladding, which has a lower index","a metal mirror coated on the fibre","absorption of light by the cladding"],a:0,
  e:"Rays that strike the interface at more than the critical angle are totally reflected."},
 {q:"Why does the cut-back method not need the coupling loss?",o:["both measurements use the same input coupling, so its loss cancels in the difference","the coupling loss is always zero","it is measured separately with another instrument"],a:0,
  e:"Only the end beyond the first two metres is cut; the input is left untouched."},
 {q:"Predict, then check: you halve the mandrel radius (from 8 mm to 4 mm). The loss per turn…",o:["grows many times (almost exponentially)","exactly doubles","stays the same"],a:0,
  e:"The loss varies roughly as e^(−R/R₀), with R₀ of a few millimetres."},
 {q:"Predict, then check: over the same 1 km, which fibre broadens a short pulse more?",o:["the step-index one","the graded-index one","they broaden equally"],a:0,
  e:"In step-index fibre the ray paths differ a lot; a graded index equalises the times."},
 {q:`Measure in the app: the numerical aperture of the step-index silica fibre, with the 850 nm LED.`,a:0.22,u:"",tol:0.06,e:`About 0.22: the acceptance angle is around 12.7°.`},
 {q:`Measure in the app: the group index of the step-index silica fibre.`,a:1.475,u:"",tol:0.008,e:`About 1.475, slightly above the phase index of silica.`},
 {make(){const a=qr(5,40)/10,L=qr(2,20),p=qr(-15,-3),o=p-a*L;return{q:`Calculate: a fibre with an attenuation of ${qf(a)} dB/km, ${L} km long, receives ${p} dBm. What power comes out (in dBm)?`,a:o,u:"dBm",tol:0.01,e:`P = ${p} − ${qf(a)}·${L} = ${qf(o)} dBm.`};}},
 {make(){const n1=qr(1450,1500)/1000,d=qr(5,20)/1000,n2=n1-d,na=Math.sqrt(n1*n1-n2*n2);return{q:`Calculate: a fibre core has n₁ = ${qf(n1)}, the cladding n₂ = ${qf(n2)}. What is the numerical aperture?`,a:na,u:"",tol:0.01,e:`NA = √(n₁² − n₂²) = ${qf(na,3)}.`};}}
];
