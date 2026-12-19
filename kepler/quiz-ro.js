// Întrebările quizului pentru aplicația despre orbite kepleriene (română).
const QUIZ=[
 {q:"De ce depinde perioada unui satelit pe o orbită eliptică?",o:["numai de semiaxa mare","de excentricitate","de masa satelitului"],a:0,e:"T² = 4π²a³/(GM): excentricitatea și masa satelitului nu intervin."},
 {q:"Ce exprimă legea a doua a lui Kepler (legea ariilor)?",o:["conservarea momentului cinetic","conservarea energiei","egalitatea acțiunii și reacțiunii"],a:0,e:"Viteza areolară este L/(2m), constantă pentru o forță centrală."},
 {q:"Prezice, apoi verifică: de la o orbită circulară, un impuls scurt în sensul mișcării ridică…",o:["punctul diametral opus al orbitei","punctul în care a fost dat impulsul","toată orbita, la fel"],a:0,e:"Orbita trece din nou prin punctul impulsului; se schimbă apogeul, aflat la 180°."},
 {q:"Prezice, apoi verifică: o sondă care trece prin spatele unei planete (față de sensul mișcării planetei)…",o:["câștigă viteză față de Soare","pierde viteză față de Soare","nu își schimbă viteza"],a:0,e:"Viteza relativă este rotită spre direcția de mișcare a planetei, iar suma cu U crește."},
 {q:"Măsoară în aplicație: care este perioada unei orbite circulare la altitudinea de 200 km (minute)? (aproximativ)",a:88.5,u:"min",tol:0.02,e:"T = 2π√(r³/GM) cu r = 6571 km: circa 88 de minute."},
 {q:"Măsoară în aplicație: cât este primul impuls al transferului Hohmann de la 300 km la orbita geostaționară (m/s)? (aproximativ)",a:2426,u:"m/s",tol:0.02,e:"Δv₁ ≈ 2,43 km/s; al doilea este de circa 1,47 km/s."},
 {make(){const h=qr(200,2000,100),r=6371+h,v=Math.sqrt(398600.44/r);return{q:`Calculează: viteza pe o orbită circulară la altitudinea de ${h} km (GM = 398 600 km³/s², R = 6371 km), în km/s.`,a:v,u:"km/s",tol:0.01,e:`v = √(GM/r) = ${qf(v,4)} km/s.`};}},
 {make(){const a=qr(15,300)/10,T=Math.pow(a,1.5);return{q:`Calculează: perioada unui corp care orbitează Soarele cu semiaxa mare de ${qf(a,3)} UA (în ani).`,a:T,u:"ani",tol:0.01,e:`T = a^(3/2) = ${qf(T,4)} ani.`};}}
];
