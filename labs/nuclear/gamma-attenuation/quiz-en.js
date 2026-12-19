// Quiz questions for the gamma attenuation lab (English).
const QUIZ=[
 {q:"The intensity of a narrow gamma beam decreases exponentially with thickness because…",o:["each photon is removed from the beam in a single event", "the photons are slowed down gradually along their path", "the detector saturates when the plates are too thin"],a:0,
  e:"dN = −μN dx gives N = N₀e<sup>−μx</sup>; charged particles, in contrast, lose their energy gradually and have a range."},
 {q:"In the broad-beam geometry, the apparent attenuation coefficient is smaller because…",o:["photons scattered in the plates still reach the detector", "the source appears stronger when it is not collimated", "the plates are effectively thinner for a broad beam"],a:0,
  e:"The scattered photons are counted as if they had not interacted (build-up); the collimator in front of the detector removes them."},
 {q:"Predict, then check: lead plates, ⁶⁰Co instead of ¹³⁷Cs. The radiation is…",o:["more penetrating: the attenuation coefficient is smaller", "less penetrating: the attenuation coefficient is larger", "just as penetrating: the coefficient is the same"],a:0,
  e:"In lead, μ/ρ falls from 0.110 cm²/g at 662 keV to 0.059 cm²/g at 1.25 MeV."},
 {q:"Predict, then check: the same mass per unit area (g/cm²) of aluminium, iron or copper attenuates 662 keV photons…",o:["almost equally: μ/ρ is nearly the same", "very differently: μ/ρ grows with the density", "not at all: only lead attenuates them"],a:0,
  e:"At these energies Compton scattering dominates, and it depends on the number of electrons per gram, nearly the same for all light and medium elements; lead differs because of the photoelectric effect."},
 {q:`Measure in the app: ¹³⁷Cs, lead plates, narrow beam. What mass attenuation coefficient do you obtain?`,a:0.110,u:"cm²/g",tol:0.08,e:`μ/ρ ≈ 0.110 cm²/g for lead at 662 keV (accepted within 8%).`},
 {q:`Measure in the app: ¹³⁷Cs, lead, narrow beam. What is the half-value thickness?`,a:Math.LN2/(0.110*11.35),u:"cm",tol:0.08,e:`d<sub>½</sub> = ln 2/μ, with μ = 0.110 cm²/g × 11.35 g/cm³ ≈ 1.25 cm⁻¹: about 0.56 cm (accepted within 8%).`},
 {make(){const mu=qr(20,150)/100,d=qr(5,40)/10,a=Math.exp(-mu*d);return{q:`Calculate: μ = ${qf(mu)} cm⁻¹. What fraction of the photons of a narrow beam passes through ${qf(d)} cm?`,a,u:"",tol:0.01,e:`N/N₀ = e<sup>−μd</sup> = ${qf(a,3)}.`};}},
 {make(){const mu=qr(20,150)/100,a=Math.LN2/mu;return{q:`Calculate: μ = ${qf(mu)} cm⁻¹. What is the half-value thickness?`,a,u:"cm",tol:0.01,e:`d<sub>½</sub> = ln 2/μ = ${qf(a,3)} cm.`};}}
];
