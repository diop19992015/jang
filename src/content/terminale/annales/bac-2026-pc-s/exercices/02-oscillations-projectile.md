---
titre: Sujet type BAC — Masse d'un solide par oscillations et vitesse d'un projectile (d'après BAC 2026)
difficulte: 3
type: bac
annee: 2026
indices:
  - À l'équilibre : m g = m₁ g sin α + k x₀ (le ressort est déjà allongé de x₀ avant la perturbation).
  - La période propre vaut T₀ = 2π√((m₁+m)/k) : renverse-la pour retrouver m à partir de la mesure de 20 oscillations.
  - Choc mou : m V_e = (m+M) V_s, avec V_s = ω'X_m et X_m = L/2 (le centre d'inertie décrit le segment de longueur L).
---

## Énoncé

**Sujet type BAC — Exercice (4 points).**

Dans un laboratoire de physique du lycée de Saint-Louis, des élèves déterminent la masse $m$ d'un solide et la vitesse $V_e$ d'un petit projectile à l'aide de dispositifs à ressort. On prendra $g = 10\ \text{m/s}^2$.

**Partie A — Détermination de la masse $m$**

Le solide (A) de masse $m_1 = 40$ g glisse sans frottement sur un plan incliné d'angle $\alpha = 30^\circ$. Il est relié au solide (B) de masse $m$ par un fil inextensible passant sur une poulie sans frottement, et un ressort de raideur $k = 80$ N/m, fixé en E et lié à (A), est allongé de $x_0 = 4{,}75$ cm à l'équilibre (figure du sujet).

1. Faire le bilan des forces qui s'exercent sur le solide (A) et en déduire l'expression de la masse $m$ en fonction de $m_1$, $k$, $x_0$, $g$ et $\alpha$. — **1 pt**
2. L'équilibre étant rompu, montrer que le mouvement de (A) est un mouvement harmonique et donner l'expression de sa pulsation propre $\omega_0$ puis de sa période propre $T_0$ en fonction de $k$, $m_1$ et $m$. — **1 pt**
3. Expérimentalement, la durée de 20 oscillations est $\Delta t = 9{,}32$ s. Calculer la masse $m$. — **0,75 pt**

**Partie B — Vitesse d'éjection d'un projectile**

On lance le projectile de masse $m_b = 50$ g, animé d'une vitesse $V_e$ suivant l'horizontale, qui vient s'incruster sans rebondir dans un bloc de masse $M = 0{,}95$ kg au repos, coulissant sans frottement et relié à un ressort de raideur $k' = 500$ N/m. Après le choc, l'ensemble {projectile + bloc} effectue des oscillations libres non amorties de longueur totale $L = 8{,}0$ cm.

4. Établir la relation vectorielle entre $\vec{V_e}$, $\vec{V_s}$ (vitesse de l'ensemble juste après le choc), $m_b$ et $M$, puis en déduire l'expression de $V_e$ en fonction de $V_s$. — **0,5 pt**
5. Déterminer la période $T'$ des oscillations de l'ensemble, puis sa vitesse maximale $V_s$ (on rappelle que le centre d'inertie décrit un segment de longueur $L$). — **0,75 pt**
6. Calculer la vitesse $V_e$ du projectile. — **0,5 pt**

*On donne $m_1 = 40$ g $= 0{,}040$ kg et $m_b = 50$ g $= 0{,}050$ kg.*

## Solution

**1. Bilan des forces et expression de $m$.**

Sur le solide (A) : forces extérieures $\vec{P_1}$ (poids), $\vec{R_n}$ (réaction du plan), $\vec{T_1}$ (tension du fil côté poulie), $\vec{T_2}$ (tension du fil côté solide B) et la force élastique $\vec{F_e}$ (du ressort, dirigée le long du plan vers le haut).

Équilibre suivant l'axe du plan incliné (sens opposé à la descente de A) :

$$
T_1 = P_1\sin\alpha + F_e = m_1 g\sin\alpha + k x_0
$$

Sur le solide (B) : $\vec{P} + \vec{T_3} = \vec{0}$ avec $T_3 = T_1$ (fil et poulie sans frottement) :

$$
m g = m_1 g\sin\alpha + k x_0
$$

$$
\boxed{m = \frac{m_1 g\sin\alpha + k x_0}{g} = m_1\sin\alpha + \frac{k x_0}{g}}
$$

*(Vérification numérique : $m = 0{,}040 \times 0{,}5 + \dfrac{80 \times 0{,}0475}{10} = 0{,}020 + 0{,}380 = 0{,}40$ kg.)*

**2. Pulsation et période propres.**

En R.TSG, pour le système {A + B} le long de la chaîne cinétique (sens du mouvement de B vers le bas) :

$$
(m + m_1) a = m g - m_1 g\sin\alpha - k(x_0 + x)
$$

Or à l'équilibre $m g - m_1 g\sin\alpha - k x_0 = 0$, donc $(m+m_1)a = -kx$, soit :

$$
\ddot{x} + \frac{k}{m_1 + m}\,x = 0 \qquad \text{(de la forme } \ddot{x} + \omega_0^2 x = 0\text{)}
$$

Le mouvement est bien **harmonique (oscillations libres non amorties)** :

$$
\boxed{\omega_0 = \sqrt{\frac{k}{m_1 + m}}}, \qquad \boxed{T_0 = \frac{2\pi}{\omega_0} = 2\pi\sqrt{\frac{m_1 + m}{k}}}
$$

**3. Masse $m$ par la mesure de 20 oscillations.**

$$
T_0 = \frac{\Delta t}{20} = \frac{9{,}32}{20} = 0{,}466\ \text{s}
$$

$$
T_0 = 2\pi\sqrt{\frac{m_1 + m}{k}} \;\Longrightarrow\; m = \frac{k\,T_0^2}{4\pi^2} - m_1
$$

$$
m = \frac{80 \times (0{,}466)^2}{4\pi^2} - 0{,}040 = \frac{80 \times 0{,}2172}{39{,}48} - 0{,}040 = 0{,}440 - 0{,}040
$$

$$
\boxed{m \approx 0{,}40\ \text{kg} = 400\ \text{g}}
$$

*(La mesure est en accord avec l'étude statique de la question 1.)*

**4. Relation de quantité de mouvement.**

Le système {projectile + bloc} est pseudo-isolé pendant le choc (les forces extérieures sont négligeables devant les forces internes) :

$$
\vec{p_i} = m_b\vec{V_e}, \qquad \vec{p_f} = (m_b + M)\vec{V_s}
$$

$$
\boxed{m_b\vec{V_e} = (m_b + M)\vec{V_s} \;\Longrightarrow\; V_e = \frac{(m_b + M)}{m_b}\,V_s}
$$

**5. Période $T'$ et vitesse $V_s$.**

L'ensemble de masse totale $m_t = m_b + M = 0{,}050 + 0{,}95 = 1{,}00$ kg oscille sur le ressort $k'$ :

$$
T' = 2\pi\sqrt{\frac{m_b + M}{k'}} = 2\pi\sqrt{\frac{1{,}00}{500}} = 2\pi \times 0{,}0447
$$

$$
\boxed{T' \approx 0{,}28\ \text{s}}
$$

La pulsation propre est $\omega' = \sqrt{k'/m_t} = \sqrt{500/1{,}00} = 22{,}4$ rad/s. Le centre d'inertie décrit le segment $[-X_m ; +X_m]$ de longueur $L = 2X_m$, donc $X_m = L/2 = 4{,}0$ cm :

$$
V_s = \omega' X_m = 22{,}4 \times 4{,}0\times10^{-2}
$$

$$
\boxed{V_s \approx 0{,}89\ \text{m/s}}
$$

**6. Vitesse d'éjection du projectile.**

$$
V_e = \frac{m_b + M}{m_b}\,V_s = \frac{1{,}00}{0{,}050} \times 0{,}89
$$

$$
\boxed{V_e \approx 18\ \text{m/s}}
$$

*Conclusion : la masse du solide est $m = 400$ g et la vitesse d'éjection du projectile est $V_e \approx 18$ m/s. Le piège classique est de prendre $X_m = L$ au lieu de $L/2$ (ce qui donnerait $V_e \approx 36$ m/s).*
