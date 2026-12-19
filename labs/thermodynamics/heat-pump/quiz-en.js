// Quiz questions for the heat pump lab (English).
const QUIZ=[
 {q:"Why can the COP of a heat pump be greater than 1?",o:["because it moves heat taken from the cold source, and the electric power only transports it","because it violates the first law","because the compressor resistance produces a lot of heat"],a:0,e:"Q̇_h = Q̇_c + Ẇ: most of the delivered heat comes from the cold source."},
 {q:"What process does the refrigerant undergo in the expansion valve?",o:["an expansion at constant enthalpy","an adiabatic compression","a condensation at constant pressure"],a:0,e:"On the p–h diagram, throttling is a vertical line."},
 {q:"Predict, then check: as the water in the hot vessel warms up, COP_h…",o:["falls","rises","stays constant"],a:0,e:"The difference between the condensing and evaporating temperatures grows."},
 {q:"Predict, then check: if the cold source is the room air, at the same hot-vessel temperature COP_h is, compared with a cold vessel at a few degrees…",o:["higher","lower","the same"],a:0,e:"The room air stays warm, so the evaporating temperature is higher."},
 {q:"Measure in the app: by how many degrees is the condensing temperature (from the high pressure) above the hot-water temperature, in the middle of the heating? (approximately)",a:8,u:"K",abs:4,e:"A difference of a few degrees is needed for a few hundred watts to pass through the coil."},
 {q:"Measure in the app: what is COP_h at the beginning of the heating, with 4 kg vessels? (approximately)",a:5.5,u:"",abs:1.5,e:"At the beginning the temperature difference is small and COP_h is high, around 4–6."},
 {make(){const th=qr(30,55),tc=qr(0,15);const e=(th+273.15)/(th-tc);return{q:`Calculate: the ideal heating COP of a heat pump between ${tc} °C and ${th} °C.`,a:e,u:"",tol:0.02,e:`COP = T_h/(T_h − T_c) = ${qf(e,3)}.`};}},
 {make(){const h1=qr(400,412),h2=qr(430,448),h3=qr(240,265),e=(h2-h3)/(h2-h1);return{q:`Calculate: in a cycle, h₁ = ${h1} kJ/kg, h₂ = ${h2} kJ/kg, h₃ = ${h3} kJ/kg. What is the heating COP of the cycle?`,a:e,u:"",tol:0.02,e:`COP = (h₂ − h₃)/(h₂ − h₁) = ${qf(e,3)}.`};}}
];
