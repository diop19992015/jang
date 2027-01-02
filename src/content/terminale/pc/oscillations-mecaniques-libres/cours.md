---
titre: P11. Oscillations mécaniques libres
accroche: Pendule élastique, période propre · Oscillations amorties · Analogie électrique-mécanique
series: S1, S2, S3, S4, S5, STIDD
ordre: 21
duree: 40
demo: false
statut: publie
objectifs:
  - Pendule élastique, période propre
  - Oscillations amorties
  - Analogie électrique-mécanique
partie: Physique — Oscillations et optique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
Établir l’équation différentielle d’un oscillateur mécanique (pendule élastique, pendule simple, pendule de torsion), en déduire la loi horaire sinusoïdale et la **période propre**, étudier la conservation de l’énergie, puis l’**amortissement** par frottement. On termine par l’**analogie** avec les oscillations électriques, décrites par la même équation.
:::

## Le pendule élastique

:::definition Pendule élastique
Un solide de masse $m$ accroché à un ressort de raideur $k$ (de masse négligeable) est soumis à une force de rappel proportionnelle à l’élongation : c’est un **pendule élastique**, qui oscille autour de sa position d’équilibre. On repère le solide par son abscisse $x$ comptée à partir de la position d’équilibre (l’**élongation**).
:::

:::formule Loi de Hooke
$$
\vec{F} = -k\,\vec{x}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Force élastique | $F$ | newton (N) |
| Raideur du ressort | $k$ | N·m$^{-1}$ |
| Élongation | $x$ | mètre (m) |

Le signe moins traduit le fait que la force est **de rappel** : elle est toujours dirigée vers la position d’équilibre.
:::

:::formule Équation différentielle et loi horaire
Pendule élastique **horizontal**, frottements négligés. Dans le référentiel terrestre (galiléen), le solide subit son poids $\vec{P}$, la réaction $\vec{R}$ du support (qui se compensent verticalement) et la tension $\vec{T} = -kx\,\vec{i}$ du ressort. Le théorème du centre d’inertie projeté sur l’axe $(O, \vec{i})$ donne $m\ddot{x} = -kx$, soit
$$
\boxed{\ddot{x} + \frac{k}{m}\,x = 0}
$$
La solution est sinusoïdale : $x(t) = X_m\cos(\omega_0 t + \varphi)$, où l’amplitude $X_m$ et la phase à l’origine $\varphi$ se déterminent par les **conditions initiales** ($x(0)$ et $v(0)$). La vitesse vaut $v(t) = -X_m\omega_0\sin(\omega_0 t + \varphi)$, d’amplitude $V_m = X_m\omega_0$.

Pendule **vertical** : à l’équilibre, l’allongement $\Delta\ell_0$ vérifie $mg = k\,\Delta\ell_0$. En repérant $x$ à partir de cette position d’équilibre, on retrouve exactement la même équation : le poids ne change ni la forme du mouvement ni la période.
:::

:::formule Pulsation et période propres
$$
\boxed{\omega_0 = \sqrt{\frac{k}{m}} \quad (\text{rad·s}^{-1})}
$$

$$
\boxed{T_0 = 2\pi\sqrt{\frac{m}{k}} \quad (\text{s})}, \qquad f_0 = \frac{1}{2\pi}\sqrt{\frac{k}{m}}
$$

- La période **augmente** avec la masse (plus lourd, plus lent).
- La période **diminue** avec la raideur (plus raide, plus rapide).
- Elle ne dépend **pas de l’amplitude** (propriété d’isochronisme, dans le domaine des petites oscillations).
:::

:::exemple Ressort et masse
$m = 0{,}50$ kg sur un ressort de $k = 200$ N·m$^{-1}$ :
$$
T_0 = 2\pi\sqrt{\frac{0{,}50}{200}} = 2\pi \times 0{,}05 = 0{,}31\ \text{s}
$$

Si l’on double la raideur ($k = 400$ N·m$^{-1}$) : $T_0 = 0{,}31/\sqrt{2} = 0{,}22$ s.
:::

:::formule Comparaison : pendule simple gravitationnel
$$
T_0 = 2\pi\sqrt{\frac{L}{g}}
$$

Un pendule simple (masse ponctuelle au bout d’un fil inextensible de longueur $L$) écarté d’un petit angle $\theta$ vérifie $\ddot{\theta} + \dfrac{g}{L}\,\theta = 0$ (approximation $\sin\theta \approx \theta$, valable pour $\theta \lesssim 15°$). Pour $L = 1$ m : $T_0 = 2{,}0$ s. La période ne dépend ni de la masse ni de l’amplitude (petites oscillations) : c’est le principe de l’horloge à balancier.
:::

:::formule Pendule de torsion
Une tige horizontale de moment d’inertie $J_\Delta$, suspendue à un fil de constante de torsion $C$ (le fil exerce un couple de rappel $-C\theta$), vérifie $J_\Delta\ddot{\theta} + C\theta = 0$ :
$$
T_0 = 2\pi\sqrt{\frac{J_\Delta}{C}}
$$
:::

:::formule Énergie mécanique
En l’absence de frottement, l’énergie mécanique du pendule élastique horizontal se conserve :
$$
E_m = \frac{1}{2}mv^{2} + \frac{1}{2}kx^{2} = \frac{1}{2}kX_m^{2} = \frac{1}{2}mV_m^{2} = \text{cte}
$$
Elle est entièrement élastique aux positions extrêmes ($v = 0$) et entièrement cinétique au passage par l’équilibre ($x = 0$). En dérivant $E_m$ par rapport au temps, on retrouve l’équation différentielle.
:::

:::erreur Les erreurs qui coûtent des points
1. Inverser $k$ et $m$ : c’est $T_0 = 2\pi\sqrt{m/k}$, pas $\sqrt{k/m}$.
2. Oublier le facteur $2\pi$ (fréquence et pulsation se confondent).
3. Utiliser les formules hors de leur domaine de validité : ressort étiré au-delà de sa limite d’élasticité, pendule simple écarté d’un grand angle.
4. Oublier de convertir les grammes en kilogrammes et les centimètres en mètres.
:::

## Oscillations amorties

:::definition Oscillations amorties
En présence d’un frottement (air, liquide, support), l’énergie mécanique se dissipe en chaleur : l’amplitude décroît d’une oscillation à l’autre. Ce sont des **oscillations amorties**.

Pour un frottement **fluide** proportionnel à la vitesse, $\vec{f} = -b\,\vec{v}$, l’équation devient
$$
m\ddot{x} + b\dot{x} + kx = 0
$$
et l’amplitude décroît **exponentiellement**. (Un frottement solide, de valeur constante, la ferait décroître linéairement.)
:::

:::formule Enveloppe exponentielle
L’élongation s’écrit :
$$
x(t) = A_0\,e^{-\alpha t}\cos(\omega_1 t + \varphi)
$$

$$
\text{Enveloppe : } A(t) = A_0\,e^{-\alpha t}
$$

| Grandeur | Unité | Rôle |
| --- | --- | --- |
| $\alpha = b/(2m)$ (coefficient d’amortissement) | s$^{-1}$ | vitesse de décroissance |
| $\omega_1$ (pulsation amortie) | rad·s$^{-1}$ | rythme des oscillations |
| $A_0$ | m | amplitude initiale |
:::

:::formule Temps de décroissance et qualité
$$
\text{Après } t = \frac{1}{\alpha} : A = \frac{A_0}{e} \approx 0{,}37\,A_0
$$

Décrément logarithmique (rapport de deux amplitudes séparées d’une pseudo-période $T$) :
$$
\delta = \ln\frac{A_n}{A_{n+1}} = \alpha\,T
$$

$$
\boxed{Q = \frac{\omega_0}{2\alpha} \approx \frac{\pi}{\delta} = \pi N}
$$

où $N = 1/\delta$ est le nombre d’oscillations au bout duquel l’amplitude est divisée par $e$.

- Amortissement **faible** : beaucoup d’oscillations, $Q$ grand (bon oscillateur).
- Amortissement **fort** : l’oscillation disparaît en un ou deux cycles, voire ne se produit pas (régime apériodique).
:::

:::exemple Un pendule amorti
Un pendule élastique a une amplitude de 4,0 cm au départ et de 1,5 cm après 5 oscillations. Le décrément logarithmique vaut
$$
\delta = \frac{1}{5}\ln\frac{4{,}0}{1{,}5} = \frac{0{,}98}{5} = 0{,}20
$$
d’où $Q \approx \pi/\delta \approx 16$. Plus généralement, en traçant $\ln A$ en fonction de $t$, on obtient une droite de pente $-\alpha$ : c’est ainsi qu’on mesure le coefficient d’amortissement en travaux pratiques.
:::

:::remarque Les trois régimes
| Régime | Comportement | Exemple |
| --- | --- | --- |
| Pseudo-périodique ($\alpha < \omega_0$) | oscillations d’amplitude décroissante | pendule dans l’air |
| Critique ($\alpha = \omega_0$) | retour à l’équilibre le plus rapide, sans oscillation | amortisseurs de voiture |
| Apériodique ($\alpha > \omega_0$) | retour lent, sans oscillation | porte à fermeture lente, pendule dans l’huile |
:::

:::piege « Les oscillations amorties ont la même période »
Non : la pseudo-pulsation $\omega_1 = \sqrt{\omega_0^2 - \alpha^2}$ est **légèrement inférieure** à $\omega_0$, la pseudo-période $T = 2\pi/\omega_1$ légèrement supérieure à $T_0$. L’écart reste négligeable pour un amortissement faible, mais il existe bien.
:::

## Analogie électrique-mécanique

:::formule Le tableau d’analogie
Les équations du pendule élastique et du circuit RLC ont la **même forme** :

| Mécanique | Électrique | Unités |
| --- | --- | --- |
| Masse $m$ | Inductance $L$ | kg / H |
| Raideur $k$ | Inverse de la capacité $1/C$ | N·m$^{-1}$ / F$^{-1}$ |
| Élongation $x$ | Charge $q$ | m / C |
| Vitesse $v = \dot{x}$ | Courant $i = \dot{q}$ | m·s$^{-1}$ / A |
| Force $F$ | Fem $\mathcal{E}$ | N / V |
| Amortissement $b\dot{x}$ | Résistance $Ri$ | N / V |
| Pulsation $\omega_0 = \sqrt{k/m}$ | $\omega_0 = 1/\sqrt{LC}$ | rad·s$^{-1}$ |
:::

:::formule Équations comparées
$$
\text{Mécanique : } m\frac{d^{2}x}{dt^{2}} + b\frac{dx}{dt} + kx = F(t)
$$

$$
\text{Électrique : } L\frac{d^{2}q}{dt^{2}} + R\frac{dq}{dt} + \frac{q}{C} = \mathcal{E}(t)
$$

Les deux systèmes sont décrits par la même **équation différentielle linéaire du second ordre** : tous les résultats (résonance, amortissement, bande passante) sont valables dans les deux domaines.
:::

:::methode Utiliser l’analogie
1. Identifier le système mécanique et ses paramètres ($m$, $k$, $b$).
2. Les transporter dans le tableau : $m \to L$, $k \to 1/C$, $b \to R$.
3. Appliquer les formules électriques déjà connues ($\omega_0$, $\tau$, résonance).
4. Revenir au mécanique pour interpréter : c’est souvent plus rapide que de résoudre l’équation mécanique directement.
:::

:::remarque Applications
Les immeubles et les ponts sont des systèmes élastiques : leur période propre dépend de leur masse et de leur raideur. Les ingénieurs la calculent pour éviter la **résonance** avec le vent, le pas des piétons ou les séismes, et ajoutent si besoin des amortisseurs. Les oscillateurs servent aussi d’horloges (balancier, quartz) et les sismographes sont des pendules.
:::

## Ce qu’il faut retenir

- Loi de Hooke : $\vec{F} = -k\vec{x}$ (force de rappel).
- Pendule élastique : $\ddot{x} + \dfrac{k}{m}x = 0$, $x = X_m\cos(\omega_0 t + \varphi)$, $\omega_0 = \sqrt{k/m}$, $T_0 = 2\pi\sqrt{m/k}$ ; indépendant de l’amplitude.
- Énergie mécanique constante sans frottement : $E_m = \frac{1}{2}kX_m^2 = \frac{1}{2}mV_m^2$.
- Pendule simple : $T_0 = 2\pi\sqrt{L/g}$ (petits angles) ; pendule de torsion : $T_0 = 2\pi\sqrt{J_\Delta/C}$.
- Oscillations amorties : $x(t) = A_0 e^{-\alpha t}\cos(\omega_1 t + \varphi)$ ; enveloppe exponentielle, $\omega_1 < \omega_0$ ; régimes pseudo-périodique, critique, apériodique.
- Qualité : $Q = \omega_0/2\alpha \approx \pi/\delta$ : plus $Q$ est grand, moins l’amortissement est fort.
- Analogie : $m \leftrightarrow L$, $k \leftrightarrow 1/C$, $x \leftrightarrow q$, $v \leftrightarrow i$, $b \leftrightarrow R$ : mêmes équations, mêmes phénomènes (résonance, amortissement).
