// MATLAB and Python programs offered by the Maxwell distribution app, filled in with the parameters set on the page (see ../code.js).
const PROGRAM={
file:{en:'maxwell_speeds',ro:'viteze_maxwell',es:'velocidades_maxwell'},
text:{
en:{title:'The Maxwell speed distribution',kB:'Boltzmann constant (J/K)',NA:'Avogadro constant (1/mol)',T:'temperature (K)',gas:'gases and their molar masses (g/mol)',v12:'speed interval (m/s)',h:'gas used for the random draw (position in the list)',n:'number of molecules drawn',
 s2:'Characteristic speeds',vp:'most probable speed',vm:'mean speed',vr:'root mean square speed',s3:'Maxwell distribution (s/m)',s4:'Fraction of molecules with v1 < v < v2: Simpson integration, compared with the exact formula',W:'Simpson weights 1, 4, 2, 4, ..., 4, 1',
 row:'columns: gas, vp, mean, rms (m/s), fraction (Simpson), fraction (exact)',s5:'Random draw: each velocity component follows a normal distribution',s:'standard deviation of a component (m/s)',fr:'Fraction of the drawn molecules',sd:'statistical uncertainty',gv:'v (m/s)',gf:'f (s/m)',dr:'molecules drawn',
 t1:'run the program several times: the drawn fraction changes, within the statistical uncertainty',t2:'raise n to 1000000: the histogram gets closer to the curve',t3:'double T: the characteristic speeds grow by a factor sqrt(2)'},
ro:{title:'Distributia Maxwell dupa viteze',kB:'constanta Boltzmann (J/K)',NA:'constanta lui Avogadro (1/mol)',T:'temperatura (K)',gas:'gazele si masele lor molare (g/mol)',v12:'intervalul de viteze (m/s)',h:'gazul folosit la extragerea aleatorie (pozitia in lista)',n:'numarul de molecule extrase',
 s2:'Vitezele caracteristice',vp:'viteza cea mai probabila',vm:'viteza medie',vr:'viteza patratica medie',s3:'Distributia Maxwell (s/m)',s4:'Fractiunea moleculelor cu v1 < v < v2: integrare cu metoda Simpson, comparata cu formula exacta',W:'ponderile Simpson 1, 4, 2, 4, ..., 4, 1',
 row:'coloane: gaz, vp, medie, patratica medie (m/s), fractiunea (Simpson), fractiunea (exact)',s5:'Extragere aleatorie: fiecare componenta a vitezei are o distributie normala',s:'abaterea standard a unei componente (m/s)',fr:'Fractiunea moleculelor extrase',sd:'incertitudinea statistica',gv:'v (m/s)',gf:'f (s/m)',dr:'molecule extrase',
 t1:'ruleaza programul de mai multe ori: fractiunea extrasa se schimba, in limita incertitudinii statistice',t2:'mareste n la 1000000: histograma se apropie de curba',t3:'dubleaza T: vitezele caracteristice cresc de sqrt(2) ori'},
es:{title:'La distribucion de velocidades de Maxwell',kB:'constante de Boltzmann (J/K)',NA:'constante de Avogadro (1/mol)',T:'temperatura (K)',gas:'gases y sus masas molares (g/mol)',v12:'intervalo de velocidades (m/s)',h:'gas usado en el muestreo aleatorio (posicion en la lista)',n:'numero de moleculas generadas',
 s2:'Velocidades caracteristicas',vp:'velocidad mas probable',vm:'velocidad media',vr:'velocidad cuadratica media',s3:'Distribucion de Maxwell (s/m)',s4:'Fraccion de moleculas con v1 < v < v2: integracion de Simpson, comparada con la formula exacta',W:'pesos de Simpson 1, 4, 2, 4, ..., 4, 1',
 row:'columnas: gas, vp, media, cuadratica media (m/s), fraccion (Simpson), fraccion (exacta)',s5:'Muestreo aleatorio: cada componente de la velocidad sigue una distribucion normal',s:'desviacion estandar de una componente (m/s)',fr:'Fraccion de las moleculas generadas',sd:'incertidumbre estadistica',gv:'v (m/s)',gf:'f (s/m)',dr:'moléculas generadas',
 t1:'ejecuta el programa varias veces: la fraccion obtenida cambia, dentro de la incertidumbre estadistica',t2:'aumenta n a 1000000: el histograma se acerca a la curva',t3:'duplica T: las velocidades caracteristicas crecen en un factor sqrt(2)'}},

make(p,matlab,X){
  const K=matlab?'%':'#',asc=s=>s.replace(/[₀-₉]/g,c=>'₀₁₂₃₄₅₆₇₈₉'.indexOf(c)),names=p.G.map(g=>`'${asc(g.n)}'`).join(', '),M=p.G.map(g=>g.M).join(', '),z=(s,n=24)=>s.padEnd(n);
  return CODE.head(K,X.url,['    f(v) = 4/sqrt(pi) * v^2/vp^3 * exp(-(v/vp)^2),   vp = sqrt(2*kB*T/m)'],p.G.map(g=>`${asc(g.n).padEnd(4)} vp = ${g.vp.toFixed(1)}, «vm» = ${g.vm.toFixed(1)}, «vr» = ${g.vr.toFixed(1)} m/s, P = ${g.P.toFixed(4)}`))+(matlab?`
clear; close all; clc

%% 1. «sP»
kB = 1.380649e-23;      % «kB»
NA = 6.02214076e23;     % «NA»
${z(`T = ${p.T};`)}% «T»
gas = {${names}};   % «gas»
M = [${M}];
${z(`v1 = ${p.v1};`)}% «v12»
v2 = ${p.v2};
${z(`h = ${p.h+1};`)}% «h»
n = 100000;             % «n»

%% 2. «s2»
m = M*1e-3/NA;          % (kg)
vp = sqrt(2*kB*T./m);   % «vp»
v_mean = 2/sqrt(pi)*vp; % «vm»
v_rms = sqrt(3/2)*vp;   % «vr»

%% 3. «s3»
f = @(v, vp) 4/sqrt(pi)*v.^2/vp^3.*exp(-(v/vp).^2);

%% 4. «s4»
F = @(x) erf(x) - 2/sqrt(pi)*x.*exp(-x.^2);
v = linspace(v1, v2, 1001);
W = ones(1, 1001);      % «W»
W(2:2:1000) = 4;
W(3:2:999) = 2;
% «row»
for i = 1:numel(M)
    P(i) = sum(W.*f(v, vp(i)))*(v2 - v1)/1000/3;
    P_exact(i) = F(v2/vp(i)) - F(v1/vp(i));
    fprintf('%-4s %8.1f %8.1f %8.1f %9.4f %9.4f\\n', gas{i}, vp(i), v_mean(i), v_rms(i), P(i), P_exact(i))
end

%% 5. «s5»
s = sqrt(kB*T/m(h));    % «s»
u = s*randn(n, 3);
speed = sqrt(sum(u.^2, 2));
P_drawn = mean(speed >= v1 & speed <= v2);
u_P = sqrt(P_exact(h)*(1 - P_exact(h))/n);  % «sd»
fprintf('«fr» (%s): %.4f +/- %.4f\\n', gas{h}, P_drawn, u_P)

%% 6. «sG»
v = linspace(0, 3.3*max(vp), 1000);
figure
histogram(speed, 60, 'Normalization', 'pdf', 'FaceColor', [0.7 0.7 0.7], 'EdgeColor', 'none', 'DisplayName', [gas{h} ', «dr»'])
hold on
for i = 1:numel(M)
    plot(v, f(v, vp(i)), 'LineWidth', 1.5, 'DisplayName', gas{i})
end
f_max = f(min(vp), min(vp));
plot([v1 v1], [0 f_max], 'k--', 'DisplayName', 'v1')
plot([v2 v2], [0 f_max], 'k--', 'DisplayName', 'v2')
xlabel('«gv»')
ylabel('«gf»')
title(sprintf('T = %g K', T))
legend('show')
grid on
`:`
import math
import numpy as np
import matplotlib.pyplot as plt

# 1. «sP»
kB = 1.380649e-23       # «kB»
NA = 6.02214076e23      # «NA»
${z(`T = ${p.T}`)}# «T»
# «gas»
gas = [${names}]
M = np.array([${M}])
${z(`v1 = ${p.v1}`)}# «v12»
v2 = ${p.v2}
${z(`h = ${p.h}`)}# «h», 0 = ${asc(p.G[0].n)}
n = 100000              # «n»

# 2. «s2»
m = M*1e-3/NA           # (kg)
vp = np.sqrt(2*kB*T/m)  # «vp»
v_mean = 2/np.sqrt(np.pi)*vp  # «vm»
v_rms = np.sqrt(3/2)*vp  # «vr»

# 3. «s3»
def f(v, vp):
    return 4/np.sqrt(np.pi)*v**2/vp**3*np.exp(-(v/vp)**2)

# 4. «s4»
def F(x):
    return math.erf(x) - 2/math.sqrt(math.pi)*x*math.exp(-x**2)

v = np.linspace(v1, v2, 1001)
W = np.ones(1001)       # «W»
W[1:-1:2] = 4
W[2:-1:2] = 2
P_exact = np.zeros(len(M))
# «row»
for i in range(len(M)):
    P = np.sum(W*f(v, vp[i]))*(v2 - v1)/1000/3
    P_exact[i] = F(v2/vp[i]) - F(v1/vp[i])
    print(f'{gas[i]:4s} {vp[i]:8.1f} {v_mean[i]:8.1f} {v_rms[i]:8.1f} {P:9.4f} {P_exact[i]:9.4f}')

# 5. «s5»
s = np.sqrt(kB*T/m[h])  # «s»
u = s*np.random.randn(n, 3)
speed = np.sqrt(np.sum(u**2, axis=1))
P_drawn = np.mean((speed >= v1) & (speed <= v2))
u_P = np.sqrt(P_exact[h]*(1 - P_exact[h])/n)  # «sd»
print(f'«fr» ({gas[h]}): {P_drawn:.4f} +/- {u_P:.4f}')

# 6. «sG»
v = np.linspace(0, 3.3*max(vp), 1000)
plt.figure()
plt.hist(speed, 60, density=True, color='0.7', label=gas[h] + ', «dr»')
for i in range(len(M)):
    plt.plot(v, f(v, vp[i]), linewidth=1.5, label=gas[i])
plt.axvline(v1, color='k', linestyle='--', label='v1')
plt.axvline(v2, color='k', linestyle='--', label='v2')
plt.xlabel('«gv»')
plt.ylabel('«gf»')
plt.title(f'T = {T} K')
plt.legend()
plt.grid()
plt.show()
`)+CODE.tips(K,3);}
};
