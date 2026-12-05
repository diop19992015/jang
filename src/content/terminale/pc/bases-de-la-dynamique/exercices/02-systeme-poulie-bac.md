---
titre: Sujet type BAC — Système de deux blocs et poulie
difficulte: 3
type: bac
annee: 2023
indices:
  - Traite d’abord le système global pour obtenir l’accélération.
  - La tension est une force interne du système global : elle n’y figure pas.
  - Isole ensuite l’un des blocs pour calculer la tension.
---

## Énoncé

On considère le dispositif suivant : un bloc A de masse $m_1 = 3{,}0$ kg repose sur une table horizontale sans frottement. Il est relié par une corde inextensible et sans masse passant dans une poulie sans frottement à un bloc B de masse $m_2 = 2{,}0$ kg qui suspend librement. On prend $g = 9{,}81$ m·s$^{-2}$. On néglige l’épaisseur de la corde et les frottements de la poulie.

**Partie A — Mise en équation (4 points)**

1. Tracer les forces s’appliquant à chaque bloc, séparément. **(1,5 pt)**
2. Justifier que les deux blocs ont la même intensité d’accélération. **(0,5 pt)**
3. Appliquer le théorème du centre d’inertie au système (A + B) et en déduire l’accélération $a$. **(2 pt)**

**Partie B — Tension et vérification (4 points)**

4. Calculer la tension $T$ dans la corde en isolant le bloc A. **(2 pts)**
5. Vérifier le résultat en isolant le bloc B. **(1 pt)**
6. Que deviendrait $a$ si la table présentait un frottement de coefficient $\mu = 0{,}10$ ? **(1 pt)**

## Solution

**Partie A**

**1.** Pour le bloc A (sur la table) : le poids $\vec{P}_1 = m_1\vec{g}$ vers le bas, la réaction normale $\vec{N}$ de la table vers le haut ($N = m_1 g$), et la tension $\vec{T}$ de la corde dirigée vers la droite (vers la poulie). Aucun frottement.

Pour le bloc B (en suspension) : le poids $\vec{P}_2 = m_2\vec{g}$ vers le bas et la tension $\vec{T}'$ vers le haut ; par le troisième principe et l’égalité des tensions dans une corde sans masse et sans frottement, $\|\vec{T}\| = \|\vec{T}'\| = T$.

**2.** La corde est **inextensible** : la distance entre A et B reste constante. Si A se déplace de $x$ vers la droite, B descend de $x$ de la même valeur aux mêmes instants : leurs vitesses puis leurs accélérations ont la même intensité, $a_A = a_B = a$.

**3.** On applique le théorème du centre d’inertie au système global (A + B), de masse $M = m_1 + m_2$. Les forces internes (tensions $\vec{T}$ et $\vec{T}'$) se simplifient ; les forces extérieures verticales se simplifient aussi ($N = (m_1+m_2)g$ sur l’ensemble). Il ne reste que le poids de B le long de la corde :

$$
m_2\,g = (m_1 + m_2)\,a
$$
$$
a = \frac{m_2\,g}{m_1 + m_2} = \frac{2{,}0 \times 9{,}81}{3{,}0 + 2{,}0} = \frac{19{,}62}{5{,}0} = 3{,}9 \ \text{m·s}^{-2}
$$

Le système accélère à **3,9 m·s$^{-2}$** : A glisse vers la droite et B descend.

**Partie B**

**4.** On isole le bloc A. Les forces horizontales sont la tension $T$ (seule force motrice) :

$$
T = m_1\,a = 3{,}0 \times 3{,}9 = 11{,}7 \ \text{N}
$$

**5.** Vérification sur le bloc B, axe vers le bas :
$$
m_2\,g - T = m_2\,a \Rightarrow T = m_2(g - a) = 2{,}0 \times (9{,}81 - 3{,}9) = 2{,}0 \times 5{,}9 = 11{,}8 \ \text{N}
$$

L’écart ($11{,}7$ contre $11{,}8$ N) provient de l’arrondi sur $a$ ; avec $a = 3{,}924$ m·s$^{-2}$, on trouve exactement $T = 11{,}77$ N dans les deux cas. La vérification est donc **conforme**.

**6.** Avec un frottement $f = \mu N = \mu m_1 g = 0{,}10 \times 3{,}0 \times 9{,}81 = 2{,}9$ N sur le bloc A, le théorème du système global donne :

$$
m_2\,g - \mu\,m_1\,g = (m_1+m_2)\,a
$$
$$
a = \frac{19{,}62 - 2{,}9}{5{,}0} = \frac{16{,}7}{5{,}0} = 3{,}3 \ \text{m·s}^{-2}
$$

L’accélération diminue à **3,3 m·s$^{-2}$** : le frottement s’oppose au mouvement de A.

:::methode Ce que le correcteur attend
- Deux tableaux de forces distincts, avec $\vec{T}$ dans le bon sens sur chaque bloc.
- L’argument de la corde inextensible pour justifier $a_A = a_B$.
- Le calcul de $a$ sur le système global, puis $T$ par isolation d’un bloc.
- La vérification chiffrée et la conclusion avec l’unité.
:::
