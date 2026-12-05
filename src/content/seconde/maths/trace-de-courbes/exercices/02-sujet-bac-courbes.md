---
titre: Sujet type BAC — Tracé et lecture de courbes
difficulte: 3
type: bac
annee: 2023
indices:
  - Commence par l'ensemble de définition avant de construire le tableau.
  - Sur un même graphique, cherche les intersections pour résoudre l'équation.
  - Lis attentivement l'axe du temps et les unités pour interpréter.
---

## Énoncé

Un producteur de la vallée du fleuve Sénégal étudie le volume $V(t)$ d’eau (en milliers de litres) contenu dans une cuve au fil du temps $t$ (en heures). On modélise deux situations :

$$
V_1(t)=10-t \quad (0\leq t\leq 10), \qquad V_2(t)=(t-4)^2 \quad (t\geq0)
$$

**Partie A — Tableaux et tracés**

1. Construire le tableau de valeurs de $V_1$ pour $t\in\{0\,;2\,;4\,;6\,;8\,;10\}$.
2. Construire le tableau de valeurs de $V_2$ pour $t\in\{0\,;2\,;4\,;6\,;8\}$.
3. Tracer les deux courbes sur le même repère, en indiquant les titres et les échelles.

**Partie B — Lecture et résolution graphique**

4. Déterminer graphiquement les instants où $V_1(t)=V_2(t)$, puis vérifier par le calcul.
5. Déterminer graphiquement les instants où $V_2(t)<V_1(t)$.
6. À quel instant la cuve modélisée par $V_1$ est-elle vide ?

**Partie C — Interprétation**

7. Quelle modélisation décrit une cuve qui se remplit ? Justifier par le sens de variation.
8. Donner l’ensemble de définition de $V_2$ et expliquer pourquoi on ne prolonge pas $V_1$ au-delà de $t=10$.

## Solution

**Partie A**

**1.** Tableau de $V_1(t)=10-t$ :

| $t$ | $0$ | $2$ | $4$ | $6$ | $8$ | $10$ |
| --- | --- | --- | --- | --- | --- | --- |
| $V_1(t)$ | $10$ | $8$ | $6$ | $4$ | $2$ | $0$ |

La courbe est une **droite** décroissante allant de $(0\,;10)$ à $(10\,;0)$.

**2.** Tableau de $V_2(t)=(t-4)^2$ :

| $t$ | $0$ | $2$ | $4$ | $6$ | $8$ |
| --- | --- | --- | --- | --- | --- |
| $V_2(t)$ | $16$ | $4$ | $0$ | $4$ | $16$ |

Calculs : $(0-4)^2=16$, $(2-4)^2=4$, $(4-4)^2=0$, etc. La courbe est une **parabole** de sommet $(4\,;0)$, symétrique par rapport à la droite $t=4$.

**3.** Sur le même repère : axe horizontal $t$ en heures, axe vertical $V$ en milliers de litres, échelle régulière (0 à 16), titre « Volume d’eau dans la cuve ». La droite part de 10 et descend ; la parabole passe par 16, descend en 4 puis remonte.

**Partie B**

**4.** Les courbes se croisent en deux points dont on lit les abscisses : $t=1$ et $t=6$. Vérification par le calcul :

$$
(t-4)^2=10-t \iff t^2-8t+16=10-t \iff t^2-7t+6=0.
$$

$\Delta=49-24=25$, donc $t=\dfrac{7\pm5}{2}$, soit $t=1$ ou $t=6$.

Vérification des images : pour $t=1$, $V_2(1)=(1-4)^2=9$ et $V_1(1)=10-1=9$ ✔ ; pour $t=6$, $V_2(6)=4$ et $V_1(6)=4$ ✔.

Les deux instants sont donc **$t=1$ h et $t=6$ h** : la lecture graphique est confirmée par le calcul.

**5.** $V_2(t)<V_1(t)$ lorsque la parabole est **en dessous** de la droite, c’est-à-dire entre les deux intersections :

$$
t\in\,]1\,;6[.
$$

C’est l’intervalle où le volume modélisé par $V_1$ reste supérieur.

**6.** $V_1(t)=0$ donne $10-t=0$, soit $t=10$ h. La cuve $V_1$ est vide à **10 heures**.

**Partie C**

**7.** La fonction $V_1$ est décroissante : le volume diminue, c’est une cuve qui **se vide**. La fonction $V_2$ diminue jusqu’à $t=4$ puis augmente : elle décrit d’abord une vidange puis un remplissage (minimum nul en $t=4$). Seule $V_1$ décrit un écoulement continu ; si l’on veut une cuve qui se remplit, il faut une fonction croissante, par exemple $V(t)=t$.

**8.** L’ensemble de définition de $V_2$ est $[0\,;+\infty[$ (ou $\mathbb{R}$, la parabole étant définie partout, mais le contexte impose $t\geq0$). On ne prolonge pas $V_1$ au-delà de $t=10$ car le volume ne peut pas devenir négatif : physiquement la cuve est vide et le modèle $10-t$ n’a plus de sens.

:::remarque Ce que le correcteur attend
- Les deux tableaux de valeurs complets (1 point).
- Un graphique avec axes, échelle et titre (1 point).
- Les intersections lues puis vérifiées par le calcul (1,5 point).
- L’intervalle de solution de l’inéquation graphiquement (1 point).
- L’interprétation physique (croissance/décroissance, domaine) (1,5 points).
:::
