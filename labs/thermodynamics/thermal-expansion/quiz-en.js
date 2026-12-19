// Quiz questions for the thermal expansion lab (English).
const QUIZ=[
 {q:"Why must the expansion measured with the capillary dilatometer be corrected?",o:["because the glass bulb expands too, and the capillary shows only the apparent expansion","because the liquid evaporates","because the thermometer lags"],a:0,e:"γ = γ_ap + 3α_glass."},
 {q:"Why is Invar used for length standards?",o:["its expansion coefficient is very small","it is very hard","it conducts heat well"],a:0,e:"α(Invar) ≈ 1.3·10⁻⁶ K⁻¹, ten times smaller than steel."},
 {q:"Predict, then check: a rod twice as long, of the same material, heated the same way. The elongation…",o:["doubles","stays the same","halves"],a:0,e:"ΔL = αL₀Δt."},
 {q:"Predict, then check: the dilatometer with the ordinary-glass bulb, filled with water, is in equilibrium at room temperature; you suddenly heat the bath. In the first seconds the level in the capillary…",o:["drops a little, then rises","rises at once","stays constant"],a:0,e:"The glass warms up and expands before the liquid."},
 {q:"Measure in the app: what is the ratio of the elongations of the aluminium and steel rods for the same heating?",a:1.93,u:"",tol:0.05,e:"23.1/12 ≈ 1.9."},
 {q:"Measure in the app: with the borosilicate bulb, at what temperature does the water level in the capillary have a minimum?",a:4.6,u:"°C",abs:0.6,e:"The level is lowest where γ_water = 3α_glass, slightly above 3.98 °C, the temperature of maximum density."},
 {make(){const L=qr(400,1000),a=qr(80,300)/10,dt=qr(30,70),dl=a*1e-6*L*dt;return{q:`Calculate: a rod ${L} mm long lengthens by ${qf(dl,3)} mm when heated by ${dt} K. What is α (in 10⁻⁶ K⁻¹)?`,a:a,u:"10⁻⁶ K⁻¹",tol:0.02,e:`α = ΔL/(L₀Δt) = ${qf(a,3)}·10⁻⁶ K⁻¹.`};}},
 {make(){const V=5,d=1.5,A=Math.PI*d*d/4,g=qr(50,110)*1e-5,dt=qr(20,40),ag=3.3e-6,dh=V*1000*(g-3*ag)*dt/A;return{q:`Calculate: in the dilatometer with V₀ = ${V} cm³ and a capillary with d = ${qf(d)} mm (borosilicate, α = 3.3·10⁻⁶ K⁻¹), the level rises by ${qf(dh,3)} mm for a heating of ${dt} K. What is γ of the liquid (in 10⁻⁶ K⁻¹)?`,a:g*1e6,u:"10⁻⁶ K⁻¹",tol:0.02,e:`γ = AΔh/(V₀Δt) + 3α = ${qf(g*1e6,3)}·10⁻⁶ K⁻¹.`};}}
];
