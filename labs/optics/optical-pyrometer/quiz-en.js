// Quiz questions for the optical pyrometer lab (English).
const C2=1.4388e-2,LAM=650e-9,TB=(T,e)=>1/(1/T-LAM/C2*Math.log(e));
const QUIZ=[
 {q:"For a body that is not a blackbody (ε < 1), the brightness temperature T<sub>b</sub> measured by the pyrometer is…",o:["lower than the true temperature", "higher than the true temperature", "equal to the true temperature"],a:0,
  e:"The body radiates ε times less than a blackbody at the same T, so a colder blackbody would look equally bright: 1/T = 1/T<sub>b</sub> + (λ/c₂) ln ε, with ln ε < 0."},
 {q:"Why does the pyrometer use a narrow red filter?",o:["the comparison is made at a single wavelength, where Wien’s law applies", "red light is the brightest at all the temperatures of the furnace", "the filter protects the filament from the heat of the furnace"],a:0,
  e:"At a single wavelength the radiance depends only on T and ε(λ); comparing colours would mix wavelengths with different emissivities."},
 {q:"Predict, then check: at the same true temperature, which body gives the lowest brightness temperature?",o:["the tungsten ribbon (ε ≈ 0.43)", "the graphite rod (ε ≈ 0.88)", "the furnace opening (blackbody)"],a:0,
  e:"The smaller the emissivity, the larger the difference T − T<sub>b</sub>; for the blackbody T<sub>b</sub> = T."},
 {q:"Predict, then check: you raise the furnace temperature. The filament current needed for the filament to disappear…",o:["increases", "decreases", "stays the same"],a:0,
  e:"A hotter body is brighter in the red, so the filament must be heated more (larger current) to match it."},
 {make(){const a=TB(2000,0.43);return{q:`Measure in the app: tungsten ribbon at 2000 K. What brightness temperature T<sub>b</sub> do you read on the calibration curve?`,a,u:"K",abs:15,e:`1/T<sub>b</sub> = 1/T − (λ/c₂) ln ε with ε = 0.43: T<sub>b</sub> ≈ ${qf(a,4)} K (accepted ±15 K).`};}},
 {make(){const a=TB(1500,0.88);return{q:`Measure in the app: graphite rod at 1500 K. What brightness temperature do you obtain?`,a,u:"K",abs:15,e:`With ε = 0.88, T<sub>b</sub> ≈ ${qf(a,4)} K (accepted ±15 K): graphite is almost black.`};}},
 {make(){const Tb=qr(110,240)*10,e=qr(20,95)/100,a=1/(1/Tb+LAM/C2*Math.log(e));return{q:`Calculate: the pyrometer (λ = 650 nm) gives T<sub>b</sub> = ${Tb} K for a body with ε = ${qf(e)}. What is its true temperature? (c₂ = 1.4388 × 10⁻² m·K)`,a,u:"K",tol:0.003,e:`1/T = 1/T<sub>b</sub> + (λ/c₂) ln ε, so T = ${qf(a,4)} K.`};}},
 {make(){const T=qr(120,250)*10,e0=qr(20,95)/100,Tb=Math.round(TB(T,e0)),a=Math.exp((1/T-1/Tb)*C2/LAM);return{q:`Calculate: a thermocouple gives T = ${T} K, the pyrometer (λ = 650 nm) gives T<sub>b</sub> = ${Tb} K. What is the emissivity at 650 nm?`,a,u:"",abs:0.01,e:`ε = exp[(c₂/λ)(1/T − 1/T<sub>b</sub>)] = ${qf(a,2)}.`};}}
];
