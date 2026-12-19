// Quiz questions for the cooling of bodies lab (English).
const QUIZ=[
 {q:"What does the time constant τ in Newton’s law of cooling represent?",o:["the time in which the temperature difference drops by a factor e","the time to complete cooling","the time in which the temperature halves"],a:0,e:"T − T_a = (T₀ − T_a)e^(−t/τ), with τ = mc/(hA)."},
 {q:"Why does a polished body hardly cool at all in an evacuated bell jar?",o:["in vacuum there is no convection, and its emissivity is very small","the vacuum insulates by conduction","in vacuum the specific heat increases"],a:0,e:"Radiation is proportional to ε, only a few hundredths for a polished surface; conduction through the suspension is also small."},
 {q:"Predict, then check: in still air, the black aluminium cylinder compared with the polished one, starting from the same temperature, cools…",o:["faster","more slowly","at the same rate"],a:0,e:"Radiation adds to h a term comparable with natural convection."},
 {q:"Predict, then check: with the fan, the exponent n of the cooling law is, compared with still air…",o:["closer to 1","larger","equal to 4"],a:0,e:"In forced convection, h hardly depends on ΔT."},
 {q:"Measure in the app: in still air, with a black surface, what is the exponent n for the aluminium cylinder, from 120 °C? (approximately)",a:1.2,u:"",abs:0.12,e:"Natural convection gives n ≈ 1.25, radiation changes it slightly."},
 {q:"Measure in the app: how many times larger is h with the fan at 4 m/s than in still air, for the black cylinder? (approximately)",a:3.2,u:"",abs:0.8,e:"Forced convection increases h several times."},
 {make(){const m=qr(100,400),c=qr(380,900,10),A=qr(50,150),tau=qr(600,2000,10),h=m/1000*c/(A*1e-4*tau);return{q:`Calculate: a body with m = ${m} g, c = ${c} J/(kg·K) and A = ${A} cm² has the cooling time constant τ = ${tau} s. What is h (W·m⁻²·K⁻¹)?`,a:h,u:"W·m⁻²·K⁻¹",tol:0.02,e:`h = mc/(Aτ) = ${qf(h,3)} W·m⁻²·K⁻¹.`};}},
 {make(){const e=qr(50,95)/100,T=qr(320,380),h=4*e*5.67e-8*T**3;return{q:`Calculate: the radiative transfer coefficient h_r ≈ 4εσT³ for ε = ${qf(e,2)} and T = ${T} K.`,a:h,u:"W·m⁻²·K⁻¹",tol:0.02,e:`h_r = ${qf(h,3)} W·m⁻²·K⁻¹.`};}}
];
