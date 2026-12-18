// Întrebările quizului pentru laboratorul de radiometrie (română).
const QUIZ=[
 {q:"Debitul dozei produs de o sursă gamma punctiformă, departe de orice ecran, scade cu distanța…",o:["ca 1/r²", "ca 1/r", "exponențial"],a:0,
  e:"Aceiași fotoni traversează sfere de arie tot mai mare: Ḋ = ΓA/r²."},
 {q:"Cu constanta de timp lungă, acul radiometrului…",o:["oscilează mai puțin, dar ajunge mai greu la noua valoare", "oscilează mai mult, dar ajunge mai repede la noua valoare", "arată un debit al dozei mai mic la orice distanță"],a:0,
  e:"Aparatul mediază pe un timp mai lung: fluctuații mai mici cu prețul unui răspuns lent, util la debite mici."},
 {q:"Prezice, apoi verifică: 10 mm de plumb în fața lui ⁶⁰Co și în fața lui ¹³⁷Cs. Debitul dozei se reduce…",o:["mai puțin pentru ⁶⁰Co: fotonii lui sunt mai penetranți", "mai mult pentru ⁶⁰Co: fotonii lui sunt mai puțin penetranți", "la fel: plumbul atenuează toți fotonii la fel"],a:0,
  e:"În plumb μ ≈ 0,66 cm⁻¹ la 1,25 MeV și 1,24 cm⁻¹ la 662 keV."},
 {q:"Prezice, apoi verifică: dublezi distanța până la sursă. Debitul dozei, după scăderea fondului,…",o:["scade la un sfert", "scade la jumătate", "rămâne același"],a:0,
  e:"Doar debitul net respectă legea inversului pătratului; fondul nu depinde de distanță."},
 {q:`Măsoară în aplicație: ¹³⁷Cs, fără ecran. Cât este raportul dintre debitele nete ale dozei (cu fondul scăzut) la 0,5 m și la 1 m?`,a:4,u:"",tol:0.1,e:`(1/0,5)² = 4 (se acceptă 10%).`},
 {q:`Măsoară în aplicație: ¹³⁷Cs cu ecranele de plumb. Ce grosime de înjumătățire a plumbului obții?`,a:Math.LN2/1.24*10,u:"mm",tol:0.12,e:`d<sub>½</sub> = ln 2/μ, cu μ = 1,24 cm⁻¹: circa 5,6 mm (se acceptă 12%).`},
 {make(){const D=qr(5,80)/10,r=qr(5,30)/10,a=D*r*r/0.0927;return{q:`Calculează: o sursă de ¹³⁷Cs dă un debit net al dozei de ${qf(D)} µSv/h la ${qf(r)} m. Cât este activitatea ei? (Γ = 0,0927 µSv·m²/(h·MBq))`,a,u:"MBq",tol:0.01,e:`A = Ḋr²/Γ = ${qf(a,3)} MBq.`};}},
 {make(){const A=qr(5,40),L=[0.5,1,2.5,5][qr(0,3)],a=Math.sqrt(0.0927*A/L);return{q:`Calculează: o sursă de ¹³⁷Cs are A = ${A} MBq. De la ce distanță debitul dozei este sub ${qf(L)} µSv/h? (Γ = 0,0927 µSv·m²/(h·MBq))`,a,u:"m",tol:0.01,e:`r₁ = √(ΓA/Ḋ) = ${qf(a,3)} m.`};}}
];
