// Quiz questions for the radiometry lab (English).
const QUIZ=[
 {q:"The dose rate produced by a point gamma source, far from any shield, decreases with distance…",o:["as 1/r²", "as 1/r", "exponentially"],a:0,
  e:"The same photons cross spheres of ever larger area: Ḋ = ΓA/r²."},
 {q:"With the long time constant, the needle of the survey meter…",o:["wanders less, but takes longer to reach the new value", "wanders more, but reaches the new value sooner", "shows a smaller dose rate at every distance"],a:0,
  e:"The instrument averages over a longer time: smaller fluctuations at the price of a slow response, useful at low dose rates."},
 {q:"Predict, then check: 10 mm of lead in front of ⁶⁰Co and in front of ¹³⁷Cs. The dose rate is reduced…",o:["less for ⁶⁰Co: its photons are more penetrating", "more for ⁶⁰Co: its photons are less penetrating", "equally: lead attenuates all photons alike"],a:0,
  e:"In lead μ ≈ 0.66 cm⁻¹ at 1.25 MeV and 1.24 cm⁻¹ at 662 keV."},
 {q:"Predict, then check: you double the distance to the source. The dose rate, after subtracting the background,…",o:["drops to a quarter", "drops to a half", "stays the same"],a:0,
  e:"Only the net dose rate obeys the inverse-square law; the background does not depend on the distance."},
 {q:`Measure in the app: ¹³⁷Cs, no shield. What is the ratio between the net dose rates (background subtracted) at 0.5 m and at 1 m?`,a:4,u:"",tol:0.1,e:`(1/0.5)² = 4 (accepted within 10%).`},
 {q:`Measure in the app: ¹³⁷Cs with the lead shields. What half-value thickness of lead do you obtain?`,a:Math.LN2/1.24*10,u:"mm",tol:0.12,e:`d<sub>½</sub> = ln 2/μ, with μ = 1.24 cm⁻¹: about 5.6 mm (accepted within 12%).`},
 {make(){const D=qr(5,80)/10,r=qr(5,30)/10,a=D*r*r/0.0927;return{q:`Calculate: a ¹³⁷Cs source gives a net dose rate of ${qf(D)} µSv/h at ${qf(r)} m. What is its activity? (Γ = 0.0927 µSv·m²/(h·MBq))`,a,u:"MBq",tol:0.01,e:`A = Ḋr²/Γ = ${qf(a,3)} MBq.`};}},
 {make(){const A=qr(5,40),L=[0.5,1,2.5,5][qr(0,3)],a=Math.sqrt(0.0927*A/L);return{q:`Calculate: a ¹³⁷Cs source has A = ${A} MBq. From what distance on is the dose rate below ${qf(L)} µSv/h? (Γ = 0.0927 µSv·m²/(h·MBq))`,a,u:"m",tol:0.01,e:`r₁ = √(ΓA/Ḋ) = ${qf(a,3)} m.`};}}
];
