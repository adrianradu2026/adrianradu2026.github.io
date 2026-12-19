// Quiz questions for air humidity (English).
const QUIZ=[
 {q:"Why does the wet thermometer read lower than the dry one?",o:["evaporation of water from the wick uses heat","the water in the wick is colder","the fan cools only the wick"],a:0,e:"The latent heat of vaporisation is taken from the thermometer bulb."},
 {q:"What do the two thermometers read in saturated air (φ = 100 %)?",o:["the same temperature","the wet one 5 °C lower","the wet one higher than the dry one"],a:0,e:"In saturated air water no longer evaporates, so there is no cooling."},
 {q:"Predict, then check: without the fan the wet thermometer reads, compared with the fan on…",o:["higher","lower","the same"],a:0,e:"The still air around the wick becomes moist and evaporation weakens."},
 {q:"Predict, then check: the difference t − t′ in the cellar, compared with the laboratory, is…",o:["smaller","larger","equal"],a:0,e:"The cellar air is closer to saturation."},
 {make(){const t=qr(18,28),h=qr(30,80),es=6.112*Math.exp(17.62*t/(243.12+t)),e=h/100*es;return{q:`Calculate: the vapour pressure at t = ${t} °C and φ = ${h} % (in hPa).`,a:e,u:"hPa",tol:0.02,e:`e = φ·e_s(t) = ${qf(e,3)} hPa, with e_s = ${qf(es,3)} hPa.`};}},
 {make(){const t=qr(15,28),h=qr(30,90),e=Math.round(h/100*6.112*Math.exp(17.62*t/(243.12+t))*100)/100,a=216.7*e/(t+273.15);return{q:`Calculate: the absolute humidity for e = ${qf(e,3)} hPa at ${t} °C (in g/m³).`,a:a,u:"g/m³",tol:0.02,e:`a = 216.7·e/T = ${qf(a,3)} g/m³.`};}},
 {q:"Measure in the app: after wetting the wick, with the fan on, the wet temperature settles in about…",o:["1–2 minutes","2 seconds","one hour"],a:0,e:"The time constant of the ventilated thermometer is about 15 s."},
 {q:"Measure in the app: when the mirror is far below the dew point, the reflection falls towards…",o:["about 40 %","0 %","it stays at 100 %"],a:0,e:"The condensate scatters most of the light, but not all of it."}
];
