// MATLAB and Python programs offered by the heat conduction app, filled in with the parameters set on the page (see ../code.js).
// «key» is replaced by the text in the language of the page. Comments and console messages are written without diacritics.
const PROGRAM={
file:{en:'heat_two_materials',ro:'caldura_doua_materiale',es:'calor_dos_materiales'},
text:{
en:{title:'Heat conduction in a two-material bar',method:'Explicit finite-volume method for the heat equation',src:'Based on the application',par:'The parameters below are those set on the page when the program was generated.',
 exp:'Expected results (the application uses more cells, so its last digits may differ):',
 s1:'Parameters',p1:'piece 1 (left)',p2:'piece 2 (right)',rho:'density (kg/m^3)',c:'specific heat (J/(kg K))',lam:'thermal conductivity (W/(m K))',L:'length (m)',T:'initial temperature (K)',
 th:'0 = insulated ends, 1 = ends kept at T1 and T2',
 s2:'Mesh: the bar is cut into N thin cells, with the interface between two cells',N:'number of cells',N1:'cells in piece 1, at least 4',N2:'cells in piece 2',dx:'cell widths',x:'cell centres, x = 0 at the interface',C:'heat capacities of the cells (J/(m^2 K))',
 s3:'Conductances: two half-cells in contact are thermal resistances in series',R:'resistance of half a cell',Gin:'between neighbouring cells',G0:'insulated ends: no flux',G1:'thermostats at the two ends',
 s4:'Time step: the explicit scheme is stable only below a limit',lim:'stability limit',tf:'final time, long enough to reach the final state',M:'number of saved moments',m:'time steps between two saved moments',
 s5:'Time evolution',Ta:'T(1) and T(end) are the thermostats, the rest are the cells',Tp:'T[0] and T[-1] are the thermostats, the rest are the cells',Q:'heat received through the ends (J/m^2)',save:'saved profiles, one per row',
 q:'heat fluxes, from left to right',dT:'each cell: (flux in - flux out) / heat capacity',
 s6:'Results: interface temperature, compared with the theory',Ti:'the flux is the same on both sides of the interface',fin:'final uniform temperature',ste:'steady state: linear profile in each piece',bal:'the energy gained by the bar must equal the heat received',
 s7:'Graphs',try:'Things to try:',t1:'replace 0.9 with 1.2: the scheme becomes unstable',t2:'change N and watch how the results and the number of steps change',t3:'swap the two materials, or switch between insulated and thermostatted ends',
 oS:'Number of time steps',oI:'Interface temperature at t =',oF:'Theoretical value in the final state',oB:'Energy balance error',round:'close to zero (rounding errors only)',
 gx:'x (cm)',gT:'T (K)',gt:'t (s)',g1:'Temperature profiles',g2:'Temperatures vs time',a:'left end',b:'interface',d:'right end'},
ro:{title:'Propagarea caldurii intr-o bara din doua materiale',method:'Metoda explicita a volumelor finite pentru ecuatia caldurii',src:'Dupa aplicatia',par:'Parametrii de mai jos sunt cei alesi in pagina in momentul generarii programului.',
 exp:'Rezultate asteptate (aplicatia foloseste mai multe celule, deci ultimele cifre pot diferi):',
 s1:'Parametrii',p1:'piesa 1 (stanga)',p2:'piesa 2 (dreapta)',rho:'densitatea (kg/m^3)',c:'caldura specifica (J/(kg K))',lam:'conductivitatea termica (W/(m K))',L:'lungimea (m)',T:'temperatura initiala (K)',
 th:'0 = capete izolate termic, 1 = capete mentinute la T1 si T2',
 s2:'Discretizarea: bara este impartita in N celule subtiri, cu interfata intre doua celule',N:'numarul de celule',N1:'celule in piesa 1, cel putin 4',N2:'celule in piesa 2',dx:'latimile celulelor',x:'centrele celulelor, x = 0 la interfata',C:'capacitatile calorice ale celulelor (J/(m^2 K))',
 s3:'Conductantele: doua jumatati de celula in contact sunt rezistente termice in serie',R:'rezistenta unei jumatati de celula',Gin:'intre celulele vecine',G0:'capete izolate: flux nul',G1:'termostate la cele doua capete',
 s4:'Pasul de timp: schema explicita este stabila numai sub o anumita limita',lim:'limita de stabilitate',tf:'timpul final, suficient pentru a atinge starea finala',M:'numarul de momente salvate',m:'pasi de timp intre doua momente salvate',
 s5:'Evolutia in timp',Ta:'T(1) si T(end) sunt termostatele, restul sunt celulele',Tp:'T[0] si T[-1] sunt termostatele, restul sunt celulele',Q:'caldura primita prin capete (J/m^2)',save:'profilurile salvate, cate unul pe linie',
 q:'fluxurile de caldura, de la stanga la dreapta',dT:'fiecare celula: (flux intrat - flux iesit) / capacitate calorica',
 s6:'Rezultate: temperatura interfetei, comparata cu teoria',Ti:'fluxul este acelasi de ambele parti ale interfetei',fin:'temperatura finala uniforma',ste:'stare stationara: profil liniar in fiecare piesa',bal:'energia castigata de bara trebuie sa fie egala cu caldura primita',
 s7:'Graficele',try:'De incercat:',t1:'inlocuieste 0.9 cu 1.2: schema devine instabila',t2:'schimba N si urmareste cum se modifica rezultatele si numarul de pasi',t3:'inverseaza cele doua materiale sau treci de la capete izolate la capete termostatate',
 oS:'Numarul pasilor de timp',oI:'Temperatura interfetei la t =',oF:'Valoarea teoretica in starea finala',oB:'Eroarea bilantului energetic',round:'aproape de zero (doar erori de rotunjire)',
 gx:'x (cm)',gT:'T (K)',gt:'t (s)',g1:'Profilurile de temperatură',g2:'Temperaturile în funcție de timp',a:'capătul stâng',b:'interfața',d:'capătul drept'},
es:{title:'Conduccion del calor en una barra de dos materiales',method:'Metodo explicito de volumenes finitos para la ecuacion del calor',src:'Basado en la aplicacion',par:'Los parametros siguientes son los elegidos en la pagina al generar el programa.',
 exp:'Resultados esperados (la aplicacion usa mas celdas, asi que sus ultimas cifras pueden diferir):',
 s1:'Parametros',p1:'pieza 1 (izquierda)',p2:'pieza 2 (derecha)',rho:'densidad (kg/m^3)',c:'calor especifico (J/(kg K))',lam:'conductividad termica (W/(m K))',L:'longitud (m)',T:'temperatura inicial (K)',
 th:'0 = extremos aislados, 1 = extremos mantenidos a T1 y T2',
 s2:'Malla: la barra se divide en N celdas delgadas, con la interfaz entre dos celdas',N:'numero de celdas',N1:'celdas en la pieza 1, al menos 4',N2:'celdas en la pieza 2',dx:'anchos de las celdas',x:'centros de las celdas, x = 0 en la interfaz',C:'capacidades calorificas de las celdas (J/(m^2 K))',
 s3:'Conductancias: dos medias celdas en contacto son resistencias termicas en serie',R:'resistencia de media celda',Gin:'entre celdas vecinas',G0:'extremos aislados: flujo nulo',G1:'termostatos en los dos extremos',
 s4:'Paso de tiempo: el esquema explicito es estable solo por debajo de un limite',lim:'limite de estabilidad',tf:'tiempo final, suficiente para alcanzar el estado final',M:'numero de instantes guardados',m:'pasos de tiempo entre dos instantes guardados',
 s5:'Evolucion temporal',Ta:'T(1) y T(end) son los termostatos, el resto son las celdas',Tp:'T[0] y T[-1] son los termostatos, el resto son las celdas',Q:'calor recibido por los extremos (J/m^2)',save:'perfiles guardados, uno por fila',
 q:'flujos de calor, de izquierda a derecha',dT:'cada celda: (flujo entrante - flujo saliente) / capacidad calorifica',
 s6:'Resultados: temperatura de la interfaz, comparada con la teoria',Ti:'el flujo es el mismo a ambos lados de la interfaz',fin:'temperatura final uniforme',ste:'estado estacionario: perfil lineal en cada pieza',bal:'la energia ganada por la barra debe ser igual al calor recibido',
 s7:'Graficas',try:'Para probar:',t1:'cambia 0.9 por 1.2: el esquema se vuelve inestable',t2:'cambia N y observa como varian los resultados y el numero de pasos',t3:'intercambia los dos materiales o pasa de extremos aislados a extremos termostatizados',
 oS:'Numero de pasos de tiempo',oI:'Temperatura de la interfaz en t =',oF:'Valor teorico en el estado final',oB:'Error del balance de energia',round:'cercano a cero (solo errores de redondeo)',
 gx:'x (cm)',gT:'T (K)',gt:'t (s)',g1:'Perfiles de temperatura',g2:'Temperaturas en función del tiempo',a:'extremo izquierdo',b:'interfaz',d:'extremo derecho'}},

// the same calculation, for the expected results written at the top of the programs
run({m1,m2,L1,L2,T1,T2,bc}){
  const N=40,N1=Math.min(Math.max(Math.round(N*L1/(L1+L2)),4),N-4),a=i=>i<N1,T=new Float64Array(N+2),k=new Float64Array(N),G=new Float64Array(N+1),q=new Float64Array(N+1),R=[];
  let lim=Infinity;const dx=i=>a(i)?L1/N1:L2/(N-N1),C=i=>(a(i)?m1[0]*m1[1]:m2[0]*m2[1])*dx(i);
  for(let i=0;i<N;i++){R[i]=dx(i)/(2*(a(i)?m1[2]:m2[2]));T[i+1]=a(i)?T1:T2;}T[0]=T1;T[N+1]=T2;
  for(let i=1;i<N;i++)G[i]=1/(R[i-1]+R[i]);if(bc){G[0]=1/R[0];G[N]=1/R[N-1];}
  for(let i=0;i<N;i++)lim=Math.min(lim,C(i)/(G[i]+G[i+1]));
  const tf=(L1+L2)**2/Math.min(m1[2]/(m1[0]*m1[1]),m2[2]/(m2[0]*m2[1])),M=500,m=Math.ceil(tf/(0.9*lim*M)),dt=tf/(m*M),Ti=()=>(T[N1]/R[N1-1]+T[N1+1]/R[N1])/(1/R[N1-1]+1/R[N1]);
  for(let i=0;i<N;i++)k[i]=dt/C(i);
  let early;for(let n=1;n<=m*M;n++){for(let i=0;i<=N;i++)q[i]=G[i]*(T[i]-T[i+1]);for(let i=0;i<N;i++)T[i+1]+=k[i]*(q[i]-q[i+1]);if(n===5*m)early=Ti();}
  const w1=bc?m1[2]/L1:m1[0]*m1[1]*L1,w2=bc?m2[2]/L2:m2[0]*m2[1]*L2;
  return{steps:m*M,te:tf*5/M,early,tf,late:Ti(),theory:(w1*T1+w2*T2)/(w1+w2)};},

make(p,matlab,X){
  const r=this.run(p),K=matlab?'%':'#',g=x=>{const e=Math.floor(Math.log10(x)+1e-12),s=+x.toPrecision(4);return e>=4||e<-4?`${+(s/10**e).toFixed(3)}e${e<0?'-':'+'}${String(Math.abs(e)).padStart(2,'0')}`:String(s);};   // as %.4g
  const head=`${K} «title»
${K} «method»:
${K}     rho*c*dT/dt = d/dx( lam*dT/dx )
${K} «src» ${X.url} (Adrian Radu)
${K} «par»
${K}
${K} «exp»
${K}   «oS»: ${r.steps}
${K}   «oI» ${g(r.te)} s: ${r.early.toFixed(2)} K
${K}   «oI» ${g(r.tf)} s: ${r.late.toFixed(2)} K
${K}   «oF»: ${r.theory.toFixed(2)} K
${K}   «oB»: «round»
`;
  const v=x=>String(+x.toPrecision(6)),plain=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,''),z=(s,n=22)=>s.padEnd(n);
  return head+(matlab?`
clear; close all; clc

%% 1. «s1»
% «p1»: ${plain(p.n1)}
${z(`rho1 = ${p.m1[0]};`)}% «rho»
${z(`c1 = ${p.m1[1]};`)}% «c»
${z(`lam1 = ${p.m1[2]};`)}% «lam»
${z(`L1 = ${v(p.L1)};`)}% «L»
${z(`T1 = ${p.T1};`)}% «T»
% «p2»: ${plain(p.n2)}
rho2 = ${p.m2[0]};
c2 = ${p.m2[1]};
lam2 = ${p.m2[2]};
L2 = ${v(p.L2)};
T2 = ${p.T2};
${z(`thermostats = ${p.bc};`)}% «th»

%% 2. «s2»
N = 40;                                      % «N»
% «N1»
N1 = min(max(round(N*L1/(L1 + L2)), 4), N-4);
N2 = N - N1;                                 % «N2»
one1 = ones(1, N1);
one2 = ones(1, N2);
dx = [L1/N1*one1, L2/N2*one2];               % «dx»
x = cumsum(dx) - dx/2 - L1;                  % «x»
C = [rho1*c1*one1, rho2*c2*one2] .* dx;      % «C»

%% 3. «s3»
R = dx ./ (2*[lam1*one1, lam2*one2]);        % «R»
G = 1 ./ (R(1:end-1) + R(2:end));            % «Gin»
if thermostats
    % «G1»
    G = [1/R(1), G, 1/R(end)];
else
    % «G0»
    G = [0, G, 0];
end

%% 4. «s4»
dt_max = min(C ./ (G(1:end-1) + G(2:end)));  % «lim»
D_min = min(lam1/(rho1*c1), lam2/(rho2*c2));
t_final = (L1 + L2)^2/D_min;                 % «tf»
M = 500;                                     % «M»
m = ceil(t_final/(0.9*dt_max*M));            % «m»
dt = t_final/(m*M);

%% 5. «s5»
% «Ta»
T = [T1, T1*one1, T2*one2, T2];
Q = 0;                                       % «Q»
t = (0:M)*t_final/M;
H = zeros(M+1, N);                           % «save»
H(1,:) = T(2:end-1);
for k = 1:M
    for n = 1:m
        % «q»
        q = G .* (T(1:end-1) - T(2:end));
        % «dT»
        T(2:end-1) = T(2:end-1) + dt*(q(1:end-1) - q(2:end))./C;
        Q = Q + dt*(q(1) - q(end));
    end
    H(k+1,:) = T(2:end-1);
end

%% 6. «s6»
% «Ti»
Ti = (H(:,N1)/R(N1) + H(:,N1+1)/R(N1+1)) / (1/R(N1) + 1/R(N1+1));
if thermostats
    % «ste»
    T_theory = (lam1/L1*T1 + lam2/L2*T2)/(lam1/L1 + lam2/L2);
else
    % «fin»
    T_theory = (rho1*c1*L1*T1 + rho2*c2*L2*T2)/(rho1*c1*L1 + rho2*c2*L2);
end
% «bal» (J/m^2)
E0 = sum(C.*H(1,:));
E = sum(C.*H(end,:));
fprintf('«oS»: %d\\n', m*M)
fprintf('«oI» %.4g s: %.2f K\\n', t(6), Ti(6))
fprintf('«oI» %.4g s: %.2f K\\n', t(end), Ti(end))
fprintf('«oF»: %.2f K\\n', T_theory)
fprintf('«oB»: %.1e\\n', abs(E - E0 - Q)/E0)

%% 7. «s7»
figure
hold on
for k = [1 2 6 26 101 501]
    plot(100*x, H(k,:), 'LineWidth', 1.5, 'DisplayName', sprintf('t = %.3g s', t(k)))
end
xlabel('«gx»')
ylabel('«gT»')
title('«g1»')
legend('show', 'Location', 'best')
grid on

figure
plot(t, H(:,1), t, Ti, t, H(:,end), 'LineWidth', 1.5)
xlabel('«gt»')
ylabel('«gT»')
title('«g2»')
legend('«a»', '«b»', '«d»', 'Location', 'best')
grid on
`:`
import numpy as np
import matplotlib.pyplot as plt

# 1. «s1»
# «p1»: ${plain(p.n1)}
${z(`rho1 = ${p.m1[0]}`)}# «rho»
${z(`c1 = ${p.m1[1]}`)}# «c»
${z(`lam1 = ${p.m1[2]}`)}# «lam»
${z(`L1 = ${v(p.L1)}`)}# «L»
${z(`T1 = ${p.T1}`)}# «T»
# «p2»: ${plain(p.n2)}
rho2 = ${p.m2[0]}
c2 = ${p.m2[1]}
lam2 = ${p.m2[2]}
L2 = ${v(p.L2)}
T2 = ${p.T2}
${z(`thermostats = ${p.bc}`)}# «th»

# 2. «s2»
N = 40                                       # «N»
# «N1»
N1 = min(max(int(N*L1/(L1 + L2) + 0.5), 4), N-4)
N2 = N - N1                                  # «N2»
one1 = np.ones(N1)
one2 = np.ones(N2)
# «dx»
dx = np.concatenate((L1/N1*one1, L2/N2*one2))
x = np.cumsum(dx) - dx/2 - L1                # «x»
# «C»
C = np.concatenate((rho1*c1*one1, rho2*c2*one2))*dx

# 3. «s3»
# «R»
R = dx/(2*np.concatenate((lam1*one1, lam2*one2)))
G = 1/(R[:-1] + R[1:])                       # «Gin»
if thermostats:
    # «G1»
    G = np.concatenate(([1/R[0]], G, [1/R[-1]]))
else:
    # «G0»
    G = np.concatenate(([0], G, [0]))

# 4. «s4»
dt_max = np.min(C/(G[:-1] + G[1:]))          # «lim»
D_min = min(lam1/(rho1*c1), lam2/(rho2*c2))
t_final = (L1 + L2)**2/D_min                 # «tf»
M = 500                                      # «M»
m = int(np.ceil(t_final/(0.9*dt_max*M)))     # «m»
dt = t_final/(m*M)

# 5. «s5»
# «Tp»
T = np.concatenate(([T1], T1*one1, T2*one2, [T2]))
Q = 0                                        # «Q»
t = np.arange(M+1)*t_final/M
H = np.zeros((M+1, N))                       # «save»
H[0] = T[1:-1]
for k in range(M):
    for n in range(m):
        # «q»
        q = G*(T[:-1] - T[1:])
        # «dT»
        T[1:-1] = T[1:-1] + dt*(q[:-1] - q[1:])/C
        Q = Q + dt*(q[0] - q[-1])
    H[k+1] = T[1:-1]

# 6. «s6»
# «Ti»
Ti = (H[:, N1-1]/R[N1-1] + H[:, N1]/R[N1])/(1/R[N1-1] + 1/R[N1])
if thermostats:
    # «ste»
    T_theory = (lam1/L1*T1 + lam2/L2*T2)/(lam1/L1 + lam2/L2)
else:
    # «fin»
    T_theory = (rho1*c1*L1*T1 + rho2*c2*L2*T2)/(rho1*c1*L1 + rho2*c2*L2)
# «bal» (J/m^2)
E0 = np.sum(C*H[0])
E = np.sum(C*H[-1])
print(f'«oS»: {m*M}')
print(f'«oI» {t[5]:.4g} s: {Ti[5]:.2f} K')
print(f'«oI» {t[-1]:.4g} s: {Ti[-1]:.2f} K')
print(f'«oF»: {T_theory:.2f} K')
print(f'«oB»: {abs(E - E0 - Q)/E0:.1e}')

# 7. «s7»
plt.figure()
for k in [0, 1, 5, 25, 100, 500]:
    plt.plot(100*x, H[k], label=f't = {t[k]:.3g} s')
plt.xlabel('«gx»')
plt.ylabel('«gT»')
plt.title('«g1»')
plt.legend()
plt.grid()

plt.figure()
plt.plot(t, H[:, 0], label='«a»')
plt.plot(t, Ti, label='«b»')
plt.plot(t, H[:, -1], label='«d»')
plt.xlabel('«gt»')
plt.ylabel('«gT»')
plt.title('«g2»')
plt.legend()
plt.grid()
plt.show()
`)+`
${K} «try»
${K} - «t1»
${K} - «t2»
${K} - «t3»
`;}
};
