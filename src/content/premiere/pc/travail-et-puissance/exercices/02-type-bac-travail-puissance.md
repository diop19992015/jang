---
titre: Sujet type BAC — Travail et puissance
difficulte: 3
type: bac
annee: 2023
indices:
  - Classe d’abord chaque travail (moteur, résistant, nul) avant de calculer.
  - Pour le poids : W_P = −mgΔz, avec Δz = z_finale − z_initiale.
  - Convertis les minutes en secondes pour la puissance, et kW en W.
---

## Énoncé

**Contexte.** Un ascenseur élève un groupe de passagers d’une masse totale $m = 600\ \mathrm{kg}$ du rez-de-chaussée au 5ᵉ étage, soit une hauteur $h = 15\ \mathrm{m}$, en un temps $\Delta t = 12\ \mathrm{s}$. On néglige les frottements. On prend $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$.

**Partie A — Travail du poids** (3 points)

1. Donner la formule du travail du poids et son unité SI. (1 pt)
2. Calculer le travail du poids pendant la montée. Préciser s’il est moteur ou résistant. (1,5 pt)
3. Que devient ce travail si l’ascenseur redescend ensuite jusqu’au rez-de-chaussée ? (0,5 pt)

**Partie B — Travail de la force motrice** (3 points)

4. On suppose la montée à vitesse constante. Justifier que la force motrice de l’ascenseur est égale au poids. (1 pt)
5. Calculer le travail de la force motrice pendant la montée. (1 pt)
6. Classer ce travail (moteur, résistant ou nul) et justifier par le signe. (1 pt)

**Partie C — Puissance** (4 points)

7. Calculer la puissance moyenne développée par l’ascenseur pendant la montée. (1,5 pt)
8. Exprimer cette puissance en $\mathrm{kW}$. (0,5 pt)
9. L’ascenseur consomme $E = 1{,}2\ \mathrm{MJ}$ pendant un service de $30\ \mathrm{min}$. Calculer la puissance moyenne de consommation et le rendement $\eta = W/E$. (2 pt)

**Barème total : 10 points**

## Solution

**1. Formule et unité.**

$$
W_{P} = - m \, g \, \Delta z \qquad \text{avec } \Delta z = z_f - z_i
$$

L’unité SI du travail est le **joule** ($\mathrm{J}$), avec $1\ \mathrm{J} = 1\ \mathrm{N \cdot m}$.

**2. Travail du poids pendant la montée.**

Données : $m = 600\ \mathrm{kg}$, $\Delta z = +15\ \mathrm{m}$ (montée).

$$
W_{P} = - m g \Delta z = - 600 \times 9{,}8 \times 15 = -88\,200\ \mathrm{J} \approx -88{,}2\ \mathrm{kJ}
$$

Le travail du poids est **négatif** : il est **résistant**, le poids s’oppose à la montée.

**3. Pendant la redescente.**

$\Delta z = -15\ \mathrm{m}$ donc $W_{P} = -600 \times 9{,}8 \times (-15) = +88\,200\ \mathrm{J}$. Le travail devient **moteur**. Sur l’aller-retour complet, le travail total du poids est **nul** (le poids est une force conservative).

**4. Force motrice à vitesse constante.**

À vitesse constante, l’accélération est nulle ($a = 0$) : d’après la deuxième loi de Newton, la force motrice et le poids sont équilibrés :

$$
F_{m} - m g = 0 \quad \Rightarrow \quad F_{m} = m g = 600 \times 9{,}8 = 5880\ \mathrm{N}
$$

**5. Travail de la force motrice.**

La force motrice est verticale et dans le sens du déplacement ($\theta = 0\degree$) :

$$
W_{m} = F_{m} \, h \, \cos 0\degree = 5880 \times 15 = 88\,200\ \mathrm{J} \approx 88{,}2\ \mathrm{kJ}
$$

**6. Classement.**

$W_{m} = +88{,}2\ \mathrm{kJ} > 0$ : le travail de la force motrice est **moteur**. Il est fourni par le moteur de l’ascenseur, qui injecte de l’énergie dans le système (énergie qui se retrouve en énergie potentielle des passagers). On remarque $W_{m} = -W_{P}$ : c’est la conséquence de $a = 0$ et de l’absence de frottements.

**7. Puissance moyenne.**

$$
\overline{P} = \frac{W_{m}}{\Delta t} = \frac{88\,200}{12} = 7350\ \mathrm{W}
$$

La puissance moyenne est $\overline{P} = 7350\ \mathrm{W}$.

**8. Expression en kW.**

$$
7350\ \mathrm{W} = 7{,}35\ \mathrm{kW} \qquad (1\ \mathrm{kW} = 1000\ \mathrm{W})
$$

**9. Consommation et rendement.**

Puissance moyenne de consommation ($\Delta t = 30\ \mathrm{min} = 1800\ \mathrm{s}$) :

$$
P_{\text{cons}} = \frac{E}{\Delta t} = \frac{1{,}2 \times 10^{6}}{1800} \approx 667\ \mathrm{W}
$$

Rendement sur la montée étudiée :

$$
\eta = \frac{W_{m}}{E} = \frac{88\,200}{1{,}2 \times 10^{6}} \approx 0{,}074 \approx 7{,}4\ \mathrm{\%}
$$

Le rendement est faible car l’énergie $E$ couvre toute la journée de service (montées, descentes, veille), pas seulement la montée étudiée : le rendement « instantané » de l’ascenseur sur une seule montée serait calculé avec l’énergie réellement absorbée pendant cette montée.

:::methode Ce que le correcteur attend
- Formules **écrites avant** les calculs : $W_P = -mg\Delta z$, $P = W/\Delta t$, $\eta = W/E$.
- Le **signe** du travail justifié (résistant à la montée).
- Les conversions : $\mathrm{kJ}$, $\mathrm{kW}$, minutes → secondes.
- Les résultats avec **unités** et ordre de grandeur vérifié : $\overline{P} \approx 7{,}35\ \mathrm{kW}$ est cohérent pour un ascenseur.
:::
