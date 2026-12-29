// Quiz questions for the mechanical equivalent of heat (English).
const QUIZ=[
 {q:"Why start with the drum colder than the room?",o:["so that the heat exchange with the room cancels","to increase the friction","to make the thermometer more precise"],a:0,e:"The heat gained below room temperature approximately offsets that lost above it."},
 {q:"Why is the friction force M·g − F′ and not M·g?",o:["part of the weight is held by the spring balance","the band has mass","the drum is accelerating"],a:0,e:"The band is in equilibrium under the weight, the friction and the spring-balance force."},
 {q:"Predict, then check: with the same weight and number of turns, the aluminium drum, compared with the copper one, warms…",o:["somewhat more","three times more","three times less"],a:0,e:"Its mass is about three times smaller but its specific heat is 2.3 times larger: its heat capacity is somewhat smaller, so it warms somewhat more."},
 {q:"Predict, then check: if you stop the crank with the drum warmer than the room, the temperature…",o:["falls slowly towards room temperature","stays constant","keeps rising"],a:0,e:"The drum gives heat to the air, in proportion to the temperature difference."},
 {make(){const M=qr(2,5),d=qr(45,50),n=qr(100,300),F=M*9.81*0.96,W=F*Math.PI*d/1000*n;return{q:`Calculate: the work for M = ${M} kg, F′ = ${qf(M*9.81*0.04,3)} N, d = ${d} mm and n = ${n} turns (in J).`,a:W,u:"J",tol:0.02,e:`W = (M·g − F′)·π·d·n = ${qf(W,4)} J.`};}},
 {make(){const W=qr(1000,2000),m=qr(600,700),dt=qr(40,70)/10,c=(W/dt-4.19)/(m/1000);return{q:`Calculate: W = ${W} J raises the temperature of a ${m} g drum by ${qf(dt,2)} K (C₀ = 4.19 J/K). The specific heat (J/(kg·K))?`,a:c,u:"J/(kg·K)",tol:0.02,e:`c = (W/Δθ − C₀)/m = ${qf(c,3)} J/(kg·K).`};}},
 {q:"Measure in the app: with the 5 kg weight, the spring balance reads during turning…",o:["1–3 N","about 49 N","exactly 0 N"],a:0,e:"Friction over two and a half turns takes almost all the weight."},
 {q:"Measure in the app: with the copper drum and 5 kg, 100 turns raise the temperature by about…",o:["2–3.5 K","0.3 K","30 K"],a:0,e:"About 7 J per turn and 250 J/K of heat capacity."}
];
