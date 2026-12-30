// Quiz questions for the beats and Doppler effect lab (English).
const QUIZ=[
 {q:"What is the beat frequency between sounds of 440 Hz and 443 Hz?",o:["3 Hz","441.5 Hz","883 Hz"],a:0,e:"f<sub>b</sub> = |f₂ − f₁|."},
 {q:"How do you find out whether the unknown fork is above or below the reference?",o:["lower its frequency slightly (with a rider) and see whether the beats slow down or speed up","measure the beat frequency more precisely","strike it harder"],a:0,e:"If f₂ > f₁, lowering f₂ reduces the difference, so the beats slow down."},
 {q:"Predict, then check: you double the speed of the approaching cart. The Doppler shift…",o:["doubles (almost exactly)","halves","does not change"],a:0,e:"f′ − f₀ ≈ f₀v/c."},
 {q:"Predict, then check: at the same speed, you swap the moving source for the moving receiver. The shift…",o:["stays practically the same","changes sign","doubles"],a:0,e:"The difference appears only at order (v/c)²."},
  {q:"Measure in the app: what is the ratio of the Doppler shifts at speed setting 4 and at setting 2 (same direction)?",a:2,u:"",tol:0.1,e:"The shift is proportional to the speed, and settings 4 and 2 give speeds in a ratio of about 2."},
 {q:"Measure in the app: what is the ratio of the Doppler shifts approaching and receding (in absolute value), at the same speed setting?",a:1,u:"",tol:0.03,e:"|f′ − f₀| is practically the same in both directions."},
 {make(){const N=qr(3,12),t=qr(15,60)/10,f=N/t;return{q:`Calculate: between two minima of the envelope, ${qf(t)} s apart, there are ${N} beats. What is the beat frequency?`,a:f,u:"Hz",tol:0.01,e:`f<sub>b</sub> = N/Δt = ${qf(f,3)} Hz.`};}},
 {make(){const v=qr(30,120)/100,c=qr(340,348),f0=2000,df=f0*v/c;return{q:`Calculate: a ${f0} Hz loudspeaker approaches a microphone at ${qf(v)} m/s; the speed of sound is ${c} m/s. By how much does the received frequency rise (for v ≪ c)?`,a:df,u:"Hz",tol:0.01,e:`Δf ≈ f₀v/c = ${qf(df,3)} Hz.`};}}
];
