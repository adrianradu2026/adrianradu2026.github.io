// MATLAB and Python programs offered by the ballistic app, filled in with the parameters set on the page (see ../code.js).
const PROGRAM={
file:{en:'ballistic_curve',ro:'curba_balistica',es:'curva_balistica'},
text:{
en:{title:'The ballistic curve of a sphere: constant air density and real atmosphere',meth:'Equation of motion with air drag, solved with the 4th-order Runge-Kutta method',v0:'initial speed (m/s)',al:'launch angle (degrees)',r:'radius (m)',ro:'density of the sphere (kg/m^3)',mach:'1 = drag coefficient depends on the Mach number, 0 = constant',
 s2:'Standard atmosphere (ISA), as tables',zt:'altitude (m)',H:'geopotential altitude (m)',Tt:'temperature (K), linear between the standard levels',pt:'pressure (Pa), from hydrostatic equilibrium: dp/dH = -g*p/(R*T)',rt:'density (kg/m^3)',ct:'speed of sound (m/s)',et:'viscosity (Pa s), Sutherland formula',
 s3:'Drag: F = 6*pi*eta*r*v (linear, Stokes) + Cd*rho*A*v^2/2 (quadratic)',m:'mass (kg)',cd:'drag coefficient of a sphere as a function of the Mach number',kk:'drag force = m*k*v',
 s4:'Trajectories: atm = 0 keeps the air at sea level, atm = 1 uses the altitude',f:'state s = [x, y, vx, vy]',dt:'small time step, also compared with the drag time 1/k',land:'landing point, by linear interpolation',cst:'constant density',isa:'real atmosphere',cs_:'constant density',is_:'real atmosphere',tf:'flight time',R:'range',h:'maximum altitude',vf:'impact speed',g1:'Trajectories',
 t1:'look for the launch angle with the longest range, in each of the two cases',t2:'set mach = 0 and compare the ranges',t3:'reduce the speed to 50 m/s: the difference between the two atmospheres disappears'},
ro:{title:'Curba balistica a unei sfere: aer cu densitate constanta si atmosfera reala',meth:'Ecuatia de miscare cu rezistenta aerului, rezolvata cu metoda Runge-Kutta de ordinul 4',v0:'viteza initiala (m/s)',al:'unghiul de lansare (grade)',r:'raza (m)',ro:'densitatea sferei (kg/m^3)',mach:'1 = coeficientul de rezistenta depinde de numarul Mach, 0 = constant',
 s2:'Atmosfera standard (ISA), sub forma de tabele',zt:'altitudinea (m)',H:'altitudinea geopotentiala (m)',Tt:'temperatura (K), liniara intre nivelurile standard',pt:'presiunea (Pa), din echilibrul hidrostatic: dp/dH = -g*p/(R*T)',rt:'densitatea (kg/m^3)',ct:'viteza sunetului (m/s)',et:'viscozitatea (Pa s), formula lui Sutherland',
 s3:'Rezistenta aerului: F = 6*pi*eta*r*v (liniara, Stokes) + Cd*rho*A*v^2/2 (patratica)',m:'masa (kg)',cd:'coeficientul de rezistenta al unei sfere in functie de numarul Mach',kk:'forta de rezistenta = m*k*v',
 s4:'Traiectoriile: atm = 0 pastreaza aerul de la nivelul marii, atm = 1 tine cont de altitudine',f:'starea s = [x, y, vx, vy]',dt:'pas de timp mic, inclusiv fata de timpul de franare 1/k',land:'punctul de cadere, prin interpolare liniara',cst:'densitate constanta',isa:'atmosfera reala',cs_:'densitate constantă',is_:'atmosfera reală',tf:'timpul de zbor',R:'bataia',h:'altitudinea maxima',vf:'viteza la impact',g1:'Traiectoriile',
 t1:'cauta unghiul de lansare pentru care bataia este maxima, in fiecare dintre cele doua cazuri',t2:'alege mach = 0 si compara bataile',t3:'micsoreaza viteza la 50 m/s: diferenta dintre cele doua atmosfere dispare'},
es:{title:'La curva balistica de una esfera: aire de densidad constante y atmosfera real',meth:'Ecuacion de movimiento con resistencia del aire, resuelta con el metodo de Runge-Kutta de orden 4',v0:'velocidad inicial (m/s)',al:'angulo de lanzamiento (grados)',r:'radio (m)',ro:'densidad de la esfera (kg/m^3)',mach:'1 = el coeficiente de arrastre depende del numero de Mach, 0 = constante',
 s2:'Atmosfera estandar (ISA), en forma de tablas',zt:'altitud (m)',H:'altitud geopotencial (m)',Tt:'temperatura (K), lineal entre los niveles estandar',pt:'presion (Pa), del equilibrio hidrostatico: dp/dH = -g*p/(R*T)',rt:'densidad (kg/m^3)',ct:'velocidad del sonido (m/s)',et:'viscosidad (Pa s), formula de Sutherland',
 s3:'Resistencia del aire: F = 6*pi*eta*r*v (lineal, Stokes) + Cd*rho*A*v^2/2 (cuadratica)',m:'masa (kg)',cd:'coeficiente de arrastre de una esfera en funcion del numero de Mach',kk:'fuerza de arrastre = m*k*v',
 s4:'Trayectorias: atm = 0 mantiene el aire del nivel del mar, atm = 1 usa la altitud',f:'estado s = [x, y, vx, vy]',dt:'paso de tiempo pequeno, tambien frente al tiempo de frenado 1/k',land:'punto de caida, por interpolacion lineal',cst:'densidad constante',isa:'atmosfera real',cs_:'densidad constante',is_:'atmósfera real',tf:'tiempo de vuelo',R:'alcance',h:'altitud maxima',vf:'velocidad de impacto',g1:'Trayectorias',
 t1:'busca el angulo de lanzamiento de alcance maximo, en cada uno de los dos casos',t2:'elige mach = 0 y compara los alcances',t3:'reduce la velocidad a 50 m/s: la diferencia entre las dos atmosferas desaparece'}},

make(p,matlab,X){
  const K=matlab?'%':'#',z=(s,n=28)=>s.padEnd(n),row=(n,o)=>[`«${n}»`,`  «tf»: ${o.tf.toFixed(2)} s`,`  «R»: ${o.R.toFixed(1)} m`,`  «h»: ${o.h.toFixed(1)} m`,`  «vf»: ${o.vf.toFixed(2)} m/s`];
  return CODE.head(K,X.url,['    «meth»'],[...row('cst',p.u),...row('isa',p.i)])+(matlab?`
clear; close all; clc

%% 1. «sP»
${z(`v0 = ${p.v0};`)}% «v0»
${z(`alpha = ${p.al};`)}% «al»
${z(`r = ${CODE.num(p.r/100)};`)}% «r»
${z(`rho_s = ${p.rho};`)}% «ro»: ${CODE.plain(p.mat)}
${z(`mach = ${+p.mach};`)}% «mach»
g = 9.80665;                % «g»

%% 2. «s2»
R = 287.05287;              % (J/(kg K))
z = 0:50:250000;            % «zt»
H = 6356766*z./(6356766 + z);  % «H»
% «Tt»
T = interp1([0 11 20 32 47 51 71 84.852 300]*1000, ...
            [288.15 216.65 216.65 228.65 270.65 270.65 214.65 186.946 186.946], H);
% «pt»
p = 101325*exp(-cumtrapz(H, g./(R*T)));
rho = p./(R*T);             % «rt»
c = sqrt(1.4*R*T);          % «ct»
eta = 1.458e-6*T.^1.5./(T + 110.4);  % «et»

%% 3. «s3»
A = pi*r^2;
m = 4/3*pi*r^3*rho_s;       % «m»
% «cd»
Ma = [0 0.4 0.6 0.7 0.8 0.9 1 1.1 1.2 1.5 2 3 4 5 100];
Cd = [0.47 0.49 0.53 0.57 0.64 0.74 0.86 0.95 0.99 1 0.97 0.94 0.93 0.92 0.92];
if ~mach
    Cd = 0.47*ones(size(Ma));
end
% «kk»
drag = @(y, v) (6*pi*interp1(z, eta, y)*r + 0.5*interp1(Ma, Cd, v/interp1(z, c, y))*interp1(z, rho, y)*A*v)/m;

%% 4. «s4»
names = {'«cst»', '«isa»'};
figure
hold on
for atm = 0:1
    % «f»
    k = @(s) drag(atm*max(s(2), 0), hypot(s(3), s(4)));
    f = @(s) [s(3); s(4); 0; -g] - k(s)*[0; 0; s(3); s(4)];
    t = 0;
    s = [0; 0; v0*cosd(alpha); v0*sind(alpha)];
    S = s;
    while s(2) >= 0
        t_old = t;
        s_old = s;
        % «dt»
        dt = min(2*v0*sind(alpha)/g/500, 0.05/k(s));
        k1 = f(s);
        k2 = f(s + dt/2*k1);
        k3 = f(s + dt/2*k2);
        k4 = f(s + dt*k3);
        s = s + dt/6*(k1 + 2*k2 + 2*k3 + k4);
        t = t + dt;
        S(:,end+1) = s;
    end
    % «land»
    w = s_old(2)/(s_old(2) - s(2));
    t = t_old + w*dt;
    s = s_old + w*(s - s_old);
    S(:,end) = s;
    fprintf('%s\\n', names{atm+1})
    fprintf('  «tf»: %.2f s\\n', t)
    fprintf('  «R»: %.1f m\\n', s(1))
    fprintf('  «h»: %.1f m\\n', max(S(2,:)))
    fprintf('  «vf»: %.2f m/s\\n', hypot(s(3), s(4)))
    plot(S(1,:), S(2,:), 'LineWidth', 1.5)
end
xlabel('«gx»')
ylabel('«gy»')
title('«g1»')
legend('«cs_»', '«is_»')
grid on
`:`
import numpy as np
import matplotlib.pyplot as plt

# 1. «sP»
${z(`v0 = ${p.v0}`)}# «v0»
${z(`alpha = np.radians(${p.al})`)}# «al»
${z(`r = ${CODE.num(p.r/100)}`)}# «r»
${z(`rho_s = ${p.rho}`)}# «ro»: ${CODE.plain(p.mat)}
${z(`mach = ${+p.mach}`)}# «mach»
g = 9.80665                 # «g»

# 2. «s2»
R = 287.05287               # (J/(kg K))
z = np.arange(0, 250001, 50)  # «zt»
H = 6356766*z/(6356766 + z)  # «H»
# «Tt»
T = np.interp(H, np.array([0, 11, 20, 32, 47, 51, 71, 84.852])*1000,
              [288.15, 216.65, 216.65, 228.65, 270.65, 270.65, 214.65, 186.946])
# «pt»
u = g/(R*T)
p = 101325*np.exp(-np.concatenate(([0], np.cumsum((u[1:] + u[:-1])/2*np.diff(H)))))
rho = p/(R*T)               # «rt»
c = np.sqrt(1.4*R*T)        # «ct»
eta = 1.458e-6*T**1.5/(T + 110.4)  # «et»

# 3. «s3»
A = np.pi*r**2
m = 4/3*np.pi*r**3*rho_s    # «m»
# «cd»
Ma = np.array([0, 0.4, 0.6, 0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.5, 2, 3, 4, 5])
Cd = np.array([0.47, 0.49, 0.53, 0.57, 0.64, 0.74, 0.86, 0.95, 0.99, 1, 0.97, 0.94, 0.93, 0.92])
if not mach:
    Cd = 0.47*np.ones(len(Ma))

def drag(y, v):             # «kk»
    cd = np.interp(v/np.interp(y, z, c), Ma, Cd)
    return (6*np.pi*np.interp(y, z, eta)*r + 0.5*cd*np.interp(y, z, rho)*A*v)/m

# 4. «s4»
def f(s, atm):             # «f»
    k = drag(atm*max(s[1], 0), np.hypot(s[2], s[3]))
    return np.array([s[2], s[3], -k*s[2], -g - k*s[3]])

names = ['«cst»', '«isa»']
labels = ['«cs_»', '«is_»']
plt.figure()
for atm in (0, 1):
    t = 0
    s = np.array([0, 0, v0*np.cos(alpha), v0*np.sin(alpha)])
    S = [s]
    while s[1] >= 0:
        t_old = t
        s_old = s
        # «dt»
        dt = min(2*v0*np.sin(alpha)/g/500, 0.05/drag(atm*s[1], np.hypot(s[2], s[3])))
        k1 = f(s, atm)
        k2 = f(s + dt/2*k1, atm)
        k3 = f(s + dt/2*k2, atm)
        k4 = f(s + dt*k3, atm)
        s = s + dt/6*(k1 + 2*k2 + 2*k3 + k4)
        t = t + dt
        S.append(s)
    # «land»
    w = s_old[1]/(s_old[1] - s[1])
    t = t_old + w*dt
    s = s_old + w*(s - s_old)
    S[-1] = s
    S = np.array(S)
    print(names[atm])
    print(f'  «tf»: {t:.2f} s')
    print(f'  «R»: {s[0]:.1f} m')
    print(f'  «h»: {S[:, 1].max():.1f} m')
    print(f'  «vf»: {np.hypot(s[2], s[3]):.2f} m/s')
    plt.plot(S[:, 0], S[:, 1], linewidth=1.5, label=labels[atm])
plt.xlabel('«gx»')
plt.ylabel('«gy»')
plt.title('«g1»')
plt.legend()
plt.grid()
plt.show()
`)+CODE.tips(K,3);}
};
