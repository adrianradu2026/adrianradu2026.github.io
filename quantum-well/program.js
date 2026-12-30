// MATLAB and Python programs offered by the quantum well app, filled in with the parameters and the well shape set on the page (see ../code.js).
const PROGRAM={scipy:true,
file:{en:'quantum_well_states',ro:'stari_groapa_cuantica',es:'estados_pozo_cuantico'},
text:{
en:{title:'Bound states in a one-dimensional quantum well',meth:'Finite differences for  -d/dx( hbar^2/(2*m) * dpsi/dx ) + V(x)*psi = E*psi',L:'width of the well (nm)',V:'heights of the left and right barriers (meV)',B:'thickness of the barriers (nm)',ma:'effective masses in the left barrier, well and right barrier (units of m0)',bc:'ends of the domain: 0 for psi = 0, 1 for dpsi/dx = 0',well:'shape of the well (meV): 81 equally spaced values, from x = -L/2 to x = L/2',hb:'hbar^2/(2*m0) (meV nm^2)',
 s2:'Grid, with the walls of the well on two nodes',M:'number of steps in the well',nB:'number of steps in each barrier',s3:'Potential energy',avg:'at the walls: average of the two sides',s4:'Effective mass halfway between the nodes',dep:'AlGaAs: the mass depends on the local composition, hence on V',C:'hbar^2/(2*m*h^2) halfway between the nodes',
 s5:'Hamiltonian: a symmetric tridiagonal matrix',di:'main diagonal',of:'neighbouring diagonals',eig:'the 12 lowest levels, then only those below both barriers',eip:'levels below both barriers, at most 12',none:'No bound state',nor:'normalisation: h*sum(psi^2) = 1',
 s6:'Matrix elements <1|x|n> and oscillator strengths f1n',mw:'mass in the well',row:'columns: n, E (meV), |<1|x|n>| (nm), f1n',g1:'Levels and probability densities',gx:'x (nm)',
 t1:'replace 376 with 94 (a grid 4 times coarser) and see how little the levels change',t2:'reduce B: the levels start to depend on the condition at the ends',t3:'replace the well with zeros and compare with the rectangular well in your textbook'},
ro:{title:'Starile legate ale unei gropi cuantice unidimensionale',meth:'Diferente finite pentru  -d/dx( hbar^2/(2*m) * dpsi/dx ) + V(x)*psi = E*psi',L:'largimea gropii (nm)',V:'inaltimile barierelor din stanga si din dreapta (meV)',B:'grosimea barierelor (nm)',ma:'masele efective in bariera stanga, groapa si bariera dreapta (unitati m0)',bc:'capetele domeniului: 0 pentru psi = 0, 1 pentru dpsi/dx = 0',well:'forma gropii (meV): 81 de valori echidistante, de la x = -L/2 la x = L/2',hb:'hbar^2/(2*m0) (meV nm^2)',
 s2:'Reteaua, cu peretii gropii pe doua noduri',M:'numarul de pasi in groapa',nB:'numarul de pasi in fiecare bariera',s3:'Energia potentiala',avg:'la pereti: media celor doua parti',s4:'Masa efectiva la jumatatea distantei dintre noduri',dep:'AlGaAs: masa depinde de compozitia locala, deci de V',C:'hbar^2/(2*m*h^2) la jumatatea distantei dintre noduri',
 s5:'Hamiltonianul: o matrice tridiagonala simetrica',di:'diagonala principala',of:'diagonalele vecine',eig:'cele mai joase 12 niveluri, apoi numai cele aflate sub ambele bariere',eip:'nivelurile aflate sub ambele bariere, cel mult 12',none:'Nicio stare legata',nor:'normarea: h*sum(psi^2) = 1',
 s6:'Elementele de matrice <1|x|n> si tariile de oscilator f1n',mw:'masa in groapa',row:'coloane: n, E (meV), |<1|x|n>| (nm), f1n',g1:'Nivelurile și densitățile de probabilitate',gx:'x (nm)',
 t1:'inlocuieste 376 cu 94 (o retea de 4 ori mai rara) si vezi cat de putin se schimba nivelurile',t2:'micsoreaza B: nivelurile incep sa depinda de conditia de la capete',t3:'inlocuieste forma gropii cu zerouri si compara cu groapa dreptunghiulara din manual'},
es:{title:'Estados ligados de un pozo cuantico unidimensional',meth:'Diferencias finitas para  -d/dx( hbar^2/(2*m) * dpsi/dx ) + V(x)*psi = E*psi',L:'ancho del pozo (nm)',V:'alturas de las barreras izquierda y derecha (meV)',B:'espesor de las barreras (nm)',ma:'masas efectivas en la barrera izquierda, el pozo y la barrera derecha (unidades de m0)',bc:'extremos del dominio: 0 para psi = 0, 1 para dpsi/dx = 0',well:'forma del pozo (meV): 81 valores equidistantes, de x = -L/2 a x = L/2',hb:'hbar^2/(2*m0) (meV nm^2)',
 s2:'Malla, con las paredes del pozo en dos nodos',M:'numero de pasos en el pozo',nB:'numero de pasos en cada barrera',s3:'Energia potencial',avg:'en las paredes: promedio de los dos lados',s4:'Masa efectiva a mitad de camino entre los nodos',dep:'AlGaAs: la masa depende de la composicion local y, por tanto, de V',C:'hbar^2/(2*m*h^2) a mitad de camino entre los nodos',
 s5:'Hamiltoniano: una matriz tridiagonal simetrica',di:'diagonal principal',of:'diagonales vecinas',eig:'los 12 niveles mas bajos, y luego solo los que estan por debajo de ambas barreras',eip:'niveles por debajo de ambas barreras, 12 como maximo',none:'Ningun estado ligado',nor:'normalizacion: h*sum(psi^2) = 1',
 s6:'Elementos de matriz <1|x|n> e intensidades de oscilador f1n',mw:'masa en el pozo',row:'columnas: n, E (meV), |<1|x|n>| (nm), f1n',g1:'Niveles y densidades de probabilidad',gx:'x (nm)',
 t1:'cambia 376 por 94 (una malla 4 veces mas gruesa) y observa lo poco que cambian los niveles',t2:'reduce B: los niveles empiezan a depender de la condicion en los extremos',t3:'sustituye la forma del pozo por ceros y compara con el pozo rectangular de tu libro de texto'}},

make(p,matlab,X){
  const K=matlab?'%':'#',z=(s,n=28)=>s.padEnd(n),rows=[],e=matlab?' ...':'';for(let i=0;i<81;i+=9)rows.push('    '+p.well.slice(i,i+9).map(v=>String(+v.toFixed(2))).join(', ')+(i<72?','+e:e));
  return CODE.head(K,X.url,['    «meth»'],p.E.length?['n    E (meV)   |<1|x|n>| (nm)   f1n',...p.E.map((E,i)=>`${String(i+1).padEnd(2)} ${E.toFixed(3).padStart(9)}   ${Math.abs(p.z[i]).toFixed(4).padStart(9)}   ${p.f[i].toFixed(4).padStart(9)}`)]:['«none»'])+(matlab?`
clear; close all; clc

%% 1. «sP»
${z(`L = ${p.L};`)}% «L»
${z(`VL = ${p.VL};`)}% «V»
VR = ${p.VR};
${z(`B = ${p.B};`)}% «B»
${p.dep?'':`${z(`mL = ${p.mL};`)}% «ma»
mW = ${p.ms};
mR = ${p.mR};
`}${z(`end_left = ${p.bl};`)}% «bc»
end_right = ${p.br};
% «well»
well = [ ...
${rows.join('\n')}
    ];
hb = 38.09982;              % «hb»

%% 2. «s2»
M = max(40, min(376, floor(8000*L/(L + 2*B))));  % «M»
h = L/M;
nB = max(1, round(B/h));    % «nB»
x = (-M/2-nB+1 : M/2+nB-1)*h;
N = numel(x);
in = nB:nB+M;

%% 3. «s3»
V = VL*(x < 0) + VR*(x > 0);
V(in) = interp1(linspace(-L/2, L/2, 81), well, x(in), 'pchip', 'extrap');
V(nB) = (well(1) + VL)/2;   % «avg»
V(nB+M) = (well(end) + VR)/2;

%% 4. «s4»
${p.dep?`% «dep»
mass = 0.067 + 0.083/748*[V(1), (V(1:end-1) + V(2:end))/2, V(end)];
`:`xm = [x - h/2, x(end) + h/2];
mass = mW*ones(size(xm));
mass(xm < -L/2) = mL;
mass(xm > L/2) = mR;
`}C = hb./(mass*h^2);         % «C»

%% 5. «s5»
d = C(1:end-1) + C(2:end) + V;  % «di»
if end_left
    d(1) = d(1) - C(1);
end
if end_right
    d(N) = d(N) - C(N+1);
end
o = -C(2:end-1);            % «of»
Ham = spdiags([[o, 0]', d', [0, o]'], -1:1, N, N);
% «eig»
[psi, D] = eigs(Ham, 12, 'sm');
[E, i] = sort(diag(D));
psi = psi(:,i);
psi = psi(:, E < min(VL, VR));
E = E(E < min(VL, VR));
if isempty(E)
    error('«none»')
end
psi = psi./sqrt(h*sum(psi.^2));  % «nor»

%% 6. «s6»
z = h*(psi(:,1)'.*x)*psi;
${p.dep?'m_well = 0.067 + 0.083/748*min(V(in));  % «mw»':z('m_well = mW;')+'% «mw»'}
f = (E' - E(1)).*z.^2*m_well/hb;
% «row»
for n = 1:numel(E)
    fprintf('%2d %9.3f %9.4f %9.4f\\n', n, E(n), abs(z(n)), f(n))
end

%% 7. «sG»
figure
plot(x, V, 'k', 'LineWidth', 1.5)
hold on
scale = 0.12*max(VL, VR)/max(psi(:).^2);
for n = 1:numel(E)
    plot(x, E(n) + scale*psi(:,n).^2, 'LineWidth', 1.5)
    plot(x([1 end]), E(n)*[1 1], ':', 'Color', [0.5 0.5 0.5])
end
xlim([-1 1]*(L/2 + min(B, L)))
ylim([0 1.15*max(VL, VR)])
xlabel('«gx»')
ylabel('E (meV)')
title('«g1»')
grid on
`:`
import numpy as np
import matplotlib.pyplot as plt
from scipy.interpolate import PchipInterpolator
from scipy.linalg import eigh_tridiagonal

# 1. «sP»
${z(`L = ${p.L}`)}# «L»
${z(`VL = ${p.VL}`)}# «V»
VR = ${p.VR}
${z(`B = ${p.B}`)}# «B»
${p.dep?'':`${z(`mL = ${p.mL}`)}# «ma»
mW = ${p.ms}
mR = ${p.mR}
`}${z(`end_left = ${p.bl}`)}# «bc»
end_right = ${p.br}
# «well»
well = np.array([
${rows.join('\n')}
])
hb = 38.09982               # «hb»

# 2. «s2»
M = int(max(40, min(376, 8000*L//(L + 2*B))))  # «M»
h = L/M
nB = max(1, int(B/h + 0.5))  # «nB»
x = (np.arange(M + 2*nB - 1) - M/2 - nB + 1)*h
inside = slice(nB-1, nB+M)

# 3. «s3»
V = np.where(x < 0, VL, VR).astype(float)
V[inside] = PchipInterpolator(np.linspace(-L/2, L/2, 81), well)(x[inside])
V[nB-1] = (well[0] + VL)/2  # «avg»
V[nB+M-1] = (well[-1] + VR)/2

# 4. «s4»
${p.dep?`# «dep»
mass = 0.067 + 0.083/748*np.concatenate(([V[0]], (V[:-1] + V[1:])/2, [V[-1]]))
`:`xm = np.append(x - h/2, x[-1] + h/2)
mass = np.full(len(xm), float(mW))
mass[xm < -L/2] = mL
mass[xm > L/2] = mR
`}C = hb/(mass*h**2)          # «C»

# 5. «s5»
d = C[:-1] + C[1:] + V      # «di»
if end_left:
    d[0] = d[0] - C[0]
if end_right:
    d[-1] = d[-1] - C[-1]
o = -C[1:-1]                # «of»
# «eip»
E, psi = eigh_tridiagonal(d, o, select='v', select_range=(-1, min(VL, VR)))
E = E[:12]
psi = psi[:, :12]
if len(E) == 0:
    raise SystemExit('«none»')
psi = psi/np.sqrt(h*np.sum(psi**2, axis=0))  # «nor»

# 6. «s6»
z = h*(psi[:, 0]*x) @ psi
${p.dep?'m_well = 0.067 + 0.083/748*min(V[inside])  # «mw»':z('m_well = mW')+'# «mw»'}
f = (E - E[0])*z**2*m_well/hb
# «row»
for n in range(len(E)):
    print(f'{n+1:2d} {E[n]:9.3f} {abs(z[n]):9.4f} {f[n]:9.4f}')

# 7. «sG»
plt.figure()
plt.plot(x, V, 'k', linewidth=1.5)
scale = 0.12*max(VL, VR)/np.max(psi**2)
for n in range(len(E)):
    line, = plt.plot(x, E[n] + scale*psi[:, n]**2, linewidth=1.5)
    plt.axhline(E[n], color=line.get_color(), linestyle=':')
plt.xlim(-L/2 - min(B, L), L/2 + min(B, L))
plt.ylim(0, 1.15*max(VL, VR))
plt.xlabel('«gx»')
plt.ylabel('E (meV)')
plt.title('«g1»')
plt.grid()
plt.show()
`)+CODE.tips(K,3);}
};
