// MATLAB and Python programs offered by the coupled oscillators app, filled in with the parameters set on the page (see ../code.js).
const PROGRAM={
file:{en:'coupled_oscillators',ro:'oscilatori_cuplati',es:'osciladores_acoplados'},
text:{
en:{title:'Coupled oscillators and normal modes',chain:'wall - k1 - m1 - k2 - m2 - ... - k(N+1) - wall, motion along the axis',eta:'x = displacements from equilibrium; the bodies start from rest',m:'masses (kg)',k:'spring constants (N/m), one more than the masses',x0:'initial displacements (m)',
 s2:'Stiffness matrix of the chain',s3:'Normal modes: A = M^(-1/2)*K*M^(-1/2) is symmetric, its eigenvalues are omega^2',w:'angular frequencies (rad/s)',U:'mode shapes, one per column, with U\'*M*U = 1',q0:'initial normal coordinates (m*kg^(1/2))',E:'energy of each mode (J)',
 s4:'Numerical solution of M*d2x/dt2 = -K*x, with the velocity Verlet method',tf:'4 periods of the slowest mode',dt:'500 steps in a period of the fastest mode',
 s5:'Exact solution: each normal coordinate oscillates on its own, q(t) = q0*cos(omega*t)',md:'Largest difference between the numerical and the exact solution',mode:'mode',shape:'shape',
 g1:'Displacements',g2:'Normal coordinates',L0:'distance between neighbouring bodies at equilibrium (m)',lin:'the linear model ignores collisions between bodies',
 t1:'set x0 to the shape of a mode: all bodies oscillate with the same frequency',t2:'make a middle spring very weak (0.2 N/m) and watch the energy pass from one body to the other (beats)',t3:'replace 500 with 50: the numerical solution moves away from the exact one'},
ro:{title:'Oscilatori cuplati si modurile proprii',chain:'perete - k1 - m1 - k2 - m2 - ... - k(N+1) - perete, miscare de-a lungul axei',eta:'x = deplasarile fata de echilibru; corpurile pornesc din repaus',m:'masele (kg)',k:'constantele elastice (N/m), cu una mai multe decat masele',x0:'deplasarile initiale (m)',
 s2:'Matricea de rigiditate a lantului',s3:'Modurile proprii: A = M^(-1/2)*K*M^(-1/2) este simetrica, iar valorile ei proprii sunt omega^2',w:'pulsatiile proprii (rad/s)',U:'formele modurilor, cate una pe coloana, cu U\'*M*U = 1',q0:'coordonatele normale initiale (m*kg^(1/2))',E:'energia fiecarui mod (J)',
 s4:'Rezolvarea numerica a ecuatiei M*d2x/dt2 = -K*x, cu metoda Verlet in viteze',tf:'4 perioade ale celui mai lent mod',dt:'500 de pasi intr-o perioada a celui mai rapid mod',
 s5:'Solutia exacta: fiecare coordonata normala oscileaza independent, q(t) = q0*cos(omega*t)',md:'Diferenta maxima dintre solutia numerica si cea exacta',mode:'modul',shape:'forma',
 g1:'Deplasările',g2:'Coordonatele normale',L0:'distanta dintre corpurile vecine la echilibru (m)',lin:'modelul liniar nu tine cont de ciocnirile dintre corpuri',
 t1:'alege x0 dupa forma unui mod: toate corpurile oscileaza cu aceeasi frecventa',t2:'fa foarte slab un resort din mijloc (0.2 N/m) si urmareste cum trece energia de la un corp la altul (batai)',t3:'inlocuieste 500 cu 50: solutia numerica se indeparteaza de cea exacta'},
es:{title:'Osciladores acoplados y modos normales',chain:'pared - k1 - m1 - k2 - m2 - ... - k(N+1) - pared, movimiento a lo largo del eje',eta:'x = desplazamientos respecto al equilibrio; los cuerpos parten del reposo',m:'masas (kg)',k:'constantes elasticas (N/m), una mas que las masas',x0:'desplazamientos iniciales (m)',
 s2:'Matriz de rigidez de la cadena',s3:'Modos normales: A = M^(-1/2)*K*M^(-1/2) es simetrica y sus valores propios son omega^2',w:'frecuencias angulares (rad/s)',U:'formas de los modos, una por columna, con U\'*M*U = 1',q0:'coordenadas normales iniciales (m*kg^(1/2))',E:'energia de cada modo (J)',
 s4:'Solucion numerica de M*d2x/dt2 = -K*x, con el metodo de Verlet en velocidades',tf:'4 periodos del modo mas lento',dt:'500 pasos en un periodo del modo mas rapido',
 s5:'Solucion exacta: cada coordenada normal oscila por separado, q(t) = q0*cos(omega*t)',md:'Diferencia maxima entre la solucion numerica y la exacta',mode:'modo',shape:'forma',
 g1:'Desplazamientos',g2:'Coordenadas normales',L0:'distancia entre cuerpos vecinos en equilibrio (m)',lin:'el modelo lineal no tiene en cuenta los choques entre los cuerpos',
 t1:'elige x0 segun la forma de un modo: todos los cuerpos oscilan con la misma frecuencia',t2:'haz muy debil un resorte intermedio (0.2 N/m) y observa como la energia pasa de un cuerpo a otro (pulsaciones)',t3:'cambia 500 por 50: la solucion numerica se aleja de la exacta'}},

make(p,matlab,X){
  const K=matlab?'%':'#',v=(a,s)=>'['+a.map(CODE.num).join(s)+']';
  return CODE.head(K,X.url,['    «chain»','    «eta»'],p.w.map((w,i)=>`«mode» ${i+1}: omega = ${w.toFixed(4)} rad/s, T = ${(2*Math.PI/w).toFixed(4)} s, E = ${p.E[i].toFixed(5)} J`))+(matlab?`
clear; close all; clc

%% 1. «sP»
% «m»
m = ${v(p.m,'; ')};
% «k»
k = ${v(p.k,'; ')};
% «x0»
x0 = ${v(p.x0,'; ')};
animation = 1;              % «ani»
N = numel(m);

%% 2. «s2»
K = zeros(N);
for i = 1:N
    K(i,i) = k(i) + k(i+1);
    if i < N
        K(i,i+1) = -k(i+1);
        K(i+1,i) = -k(i+1);
    end
end

%% 3. «s3»
A = K./sqrt(m*m');
[W, D] = eig(A);
w = sqrt(diag(D));          % «w»
U = W./sqrt(m);             % «U»
q0 = U'*(m.*x0);            % «q0»
E = 0.5*w.^2.*q0.^2;        % «E»
for n = 1:N
    fprintf('«mode» %d: omega = %.4f rad/s, T = %.4f s, E = %.5f J, «shape»:', n, w(n), 2*pi/w(n), E(n))
    [~, i] = max(abs(U(:,n)));
    fprintf(' %.3f', U(:,n)/U(i,n))
    fprintf('\\n')
end

%% 4. «s4»
t_final = 4*2*pi/w(1);      % «tf»
dt = 2*pi/w(N)/500;         % «dt»
M = ceil(t_final/dt);
t = (0:M)*dt;
x = zeros(N, M+1);
x(:,1) = x0;
v = zeros(N, 1);
a = -K*x0./m;
for n = 1:M
    v = v + dt/2*a;
    x(:,n+1) = x(:,n) + dt*v;
    a = -K*x(:,n+1)./m;
    v = v + dt/2*a;
end

%% 5. «s5»
x_exact = U*(q0.*cos(w*t));
fprintf('«md»: %.1e m\\n', max(abs(x(:) - x_exact(:))))
q = U'*(m.*x);

%% 6. «sG»
figure
plot(t, x, 'LineWidth', 1.2)
xlabel('«gt»')
ylabel('«gx»')
title('«g1»')
legend(compose('m%d', 1:N))
grid on

figure
plot(t, q, 'LineWidth', 1.2)
xlabel('«gt»')
ylabel('q (m kg^{1/2})')
title('«g2»')
legend(compose('q%d', 1:N))
grid on

%% 7. «sA» («lin»)
if animation
    L0 = 0.5;               % «L0»
    figure
    plot([0, L0*(N+1)], [0, 0], 'k-')
    hold on
    h = plot(L0*(1:N)' + x0, zeros(N, 1), 'ro', 'MarkerSize', 14, 'MarkerFaceColor', 'r');
    axis([0 L0*(N+1) -1 1])
    xlabel('«gx»')
    txt = title('');
    tic
    while toc < t(end) && ishandle(h)
        n = min(round(toc/dt), M) + 1;  % «rt»
        set(h, 'XData', L0*(1:N)' + x(:,n))
        set(txt, 'String', sprintf('t = %.2f s', t(n)))
        drawnow
    end
end
`:`
import time
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.animation import FuncAnimation

# 1. «sP»
# «m»
m = np.array(${v(p.m,', ')})
# «k»
k = np.array(${v(p.k,', ')})
# «x0»
x0 = np.array(${v(p.x0,', ')})
animation = 1               # «ani»
N = len(m)

# 2. «s2»
K = np.zeros((N, N))
for i in range(N):
    K[i, i] = k[i] + k[i+1]
    if i < N-1:
        K[i, i+1] = -k[i+1]
        K[i+1, i] = -k[i+1]

# 3. «s3»
A = K/np.sqrt(np.outer(m, m))
w2, W = np.linalg.eigh(A)
w = np.sqrt(w2)             # «w»
U = W/np.sqrt(m)[:, None]   # «U»
q0 = U.T @ (m*x0)           # «q0»
E = 0.5*w**2*q0**2          # «E»
for n in range(N):
    shape = U[:, n]/U[np.argmax(abs(U[:, n])), n]
    print(f'«mode» {n+1}: omega = {w[n]:.4f} rad/s, T = {2*np.pi/w[n]:.4f} s, E = {E[n]:.5f} J, «shape»:', *shape.round(3))

# 4. «s4»
t_final = 4*2*np.pi/w[0]    # «tf»
dt = 2*np.pi/w[-1]/500      # «dt»
M = int(np.ceil(t_final/dt))
t = np.arange(M+1)*dt
x = np.zeros((N, M+1))
x[:, 0] = x0
v = np.zeros(N)
a = -K @ x0/m
for n in range(M):
    v = v + dt/2*a
    x[:, n+1] = x[:, n] + dt*v
    a = -K @ x[:, n+1]/m
    v = v + dt/2*a

# 5. «s5»
x_exact = U @ (q0[:, None]*np.cos(np.outer(w, t)))
print(f'«md»: {np.max(abs(x - x_exact)):.1e} m')
q = U.T @ (m[:, None]*x)

# 6. «sG»
plt.figure()
for i in range(N):
    plt.plot(t, x[i], linewidth=1.2, label=f'm{i+1}')
plt.xlabel('«gt»')
plt.ylabel('«gx»')
plt.title('«g1»')
plt.legend()
plt.grid()

plt.figure()
for i in range(N):
    plt.plot(t, q[i], linewidth=1.2, label=f'q{i+1}')
plt.xlabel('«gt»')
plt.ylabel('q (m kg$^{1/2}$)')
plt.title('«g2»')
plt.legend()
plt.grid()

# 7. «sA» («lin»)
if animation:
    L0 = 0.5                # «L0»
    fig, ax = plt.subplots()
    ax.plot([0, L0*(N+1)], [0, 0], 'k-')
    bodies, = ax.plot(L0*np.arange(1, N+1) + x0, np.zeros(N), 'ro', markersize=14)
    ax.axis([0, L0*(N+1), -1, 1])
    ax.set_xlabel('«gx»')
    start = time.perf_counter()

    def frame(i):
        n = int((time.perf_counter() - start) % t[-1]/dt)  # «rp»
        bodies.set_xdata(L0*np.arange(1, N+1) + x[:, n])
        ax.set_title(f't = {t[n]:.2f} s')

    anim = FuncAnimation(fig, frame, interval=20, cache_frame_data=False)
plt.show()
`)+CODE.tips(K,3);}
};
