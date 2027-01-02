---
titre: Sujet type BAC — Système de deux blocs et poulie
difficulte: 3
type: bac
indices:
  - Écris le théorème du centre d’inertie pour chaque bloc, projeté sur le sens de son mouvement.
  - En additionnant les deux équations, la tension disparaît.
  - Reviens ensuite à l’un des blocs pour calculer la tension.
---

## Énoncé

On considère le dispositif suivant : un bloc A de masse $m_1 = 3{,}0$ kg repose sur une table horizontale sans frottement. Il est relié par une corde inextensible et sans masse passant dans la gorge d’une poulie de masse négligeable à un bloc B de masse $m_2 = 2{,}0$ kg, suspendu. On prend $g = 9{,}81$ m·s$^{-2}$. On néglige l’épaisseur de la corde et les frottements de la poulie.

**Partie A — Mise en équation (4 points)**

1. Tracer les forces s’appliquant à chaque bloc, séparément. **(1,5 pt)**
2. Justifier que les deux blocs ont la même intensité d’accélération. **(0,5 pt)**
3. Appliquer le théorème du centre d’inertie à chacun des blocs et en déduire l’accélération $a$. **(2 pt)**

**Partie B — Tension et vérification (4 points)**

4. Calculer la tension $T$ dans la corde en isolant le bloc A. **(2 pts)**
5. Vérifier le résultat en isolant le bloc B. **(1 pt)**
6. Que deviendrait $a$ si la table présentait un frottement de coefficient $\mu = 0{,}10$ ? **(1 pt)**

## Solution

**Partie A**

**1.** Pour le bloc A (sur la table) : le poids $\vec{P}_1 = m_1\vec{g}$ vers le bas, la réaction normale $\vec{N}$ de la table vers le haut ($N = m_1 g$), et la tension $\vec{T}$ de la corde dirigée vers la droite (vers la poulie). Aucun frottement.

Pour le bloc B (en suspension) : le poids $\vec{P}_2 = m_2\vec{g}$ vers le bas et la tension $\vec{T}'$ vers le haut ; par le troisième principe et l’égalité des tensions dans une corde sans masse et sans frottement, $\|\vec{T}\| = \|\vec{T}'\| = T$.

**2.** La corde est **inextensible** : la distance entre A et B reste constante. Si A se déplace de $x$ vers la droite, B descend de $x$ de la même valeur aux mêmes instants : leurs vitesses puis leurs accélérations ont la même intensité, $a_A = a_B = a$.

**3.** Référentiel terrestre, supposé galiléen. On projette le théorème du centre d’inertie sur le sens du mouvement de chaque bloc (vers la poulie pour A, vers le bas pour B) :

$$
\text{A : } T = m_1\,a \qquad\qquad \text{B : } m_2\,g - T = m_2\,a
$$

(Pour A, sur la verticale, $N - m_1 g = 0$.) En additionnant les deux équations, la tension s’élimine :

$$
m_2\,g = (m_1 + m_2)\,a
$$
$$
a = \frac{m_2\,g}{m_1 + m_2} = \frac{2{,}0 \times 9{,}81}{3{,}0 + 2{,}0} = \frac{19{,}62}{5{,}0} = 3{,}92 \ \text{m·s}^{-2}
$$

Le système accélère à **3,9 m·s$^{-2}$** : A glisse vers la poulie et B descend.

**Partie B**

**4.** On isole le bloc A. La seule force horizontale est la tension $T$ :

$$
T = m_1\,a = 3{,}0 \times 3{,}92 = 11{,}8 \ \text{N}
$$

**5.** Vérification sur le bloc B, axe vers le bas :
$$
m_2\,g - T = m_2\,a \Rightarrow T = m_2(g - a) = 2{,}0 \times (9{,}81 - 3{,}92) = 2{,}0 \times 5{,}89 = 11{,}8 \ \text{N}
$$

On retrouve la même valeur : la vérification est **conforme**. La tension est inférieure au poids de B ($19{,}6$ N), ce qui est normal puisque B accélère vers le bas.

**6.** Avec un frottement $f = \mu N = \mu m_1 g = 0{,}10 \times 3{,}0 \times 9{,}81 = 2{,}9$ N sur le bloc A, l’équation de A devient $T - f = m_1 a$ ; en l’additionnant à celle de B :

$$
m_2\,g - \mu\,m_1\,g = (m_1+m_2)\,a
$$
$$
a = \frac{19{,}62 - 2{,}9}{5{,}0} = \frac{16{,}7}{5{,}0} = 3{,}3 \ \text{m·s}^{-2}
$$

L’accélération diminue à **3,3 m·s$^{-2}$** : le frottement s’oppose au mouvement de A.

:::methode Points clés
- Deux tableaux de forces distincts, avec $\vec{T}$ dans le bon sens sur chaque bloc.
- L’argument de la corde inextensible pour justifier $a_A = a_B$.
- Les deux équations, leur somme pour obtenir $a$, puis $T$ en revenant à un bloc.
- La vérification chiffrée et la conclusion avec l’unité.
:::
