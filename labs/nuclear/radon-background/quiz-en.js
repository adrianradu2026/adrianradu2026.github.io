// Quiz questions for radon and the natural background (English).
const QUIZ=[
 {q:"Why does the filter retain the radon progeny but not radon itself?",o:["the progeny are metal atoms attached to dust, radon is a noble gas","radon is too heavy","the filter is electrically charged"],a:0,e:"Polonium, lead and bismuth attach to aerosols; radon passes through the filter."},
 {q:"Why is the radon concentration higher in the cellar than outdoors?",o:["radon comes out of the ground and is not diluted by ventilation","the cellar is colder","concrete makes radon from air"],a:0,e:"The source is the ground, and in closed spaces the gas accumulates."},
 {q:"Predict, then check: if you double the pump flow (same sampling time), the counts…",o:["roughly double","stay the same","are halved"],a:0,e:"Twice the volume of air passes through the filter."},
 {q:"Predict, then check: three hours after sampling the count rate of the filter…",o:["is nearly down to background","stays at half the initial value","rises again"],a:0,e:"Three hours is more than four effective half-lives."},
 {make(){const r1=qr(400,900),t=qr(35,45),dt=80,r2=r1*Math.pow(0.5,dt/t);return{q:`Calculate: the effective half-life if the background-free count rate falls from ${r1} to ${qf(r2,3)} counts per minute in 80 minutes (in min).`,a:t,u:"min",tol:0.03,e:`T = ln 2·Δt/ln(R₁/R₂) = ${qf(t,3)} min.`};}},
 {make(){const C=qr(100,900,50),D=C*0.4*7000*9e-6;return{q:`Calculate: the annual dose from radon for C = ${C} Bq/m³, F = 0.4 and 7000 h per year (in mSv).`,a:D,u:"mSv",tol:0.02,e:`D = C·F·t·9·10⁻⁶ = ${qf(D,3)} mSv.`};}},
 {q:"Measure in the app: in the first 10 minutes of counting the filter curve falls…",o:["faster than later","more slowly than later","not at all"],a:0,e:"At first ²¹⁸Po decays, with its 3-minute half-life."},
 {q:"Measure in the app: the ambient gamma background in the cellar, compared with the laboratory, is…",o:["about 1.5 times higher","10 times higher","10 times lower"],a:0,e:"Walls and soil are closer; the difference is far smaller than for radon."}
];
