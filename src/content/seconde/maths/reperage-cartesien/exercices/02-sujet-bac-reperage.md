---
titre: Sujet type BAC — Repérage et droites
difficulte: 3
type: bac
annee: 2023
indices:
  - Traduis chaque propriété géométrique en équation ou en critère de colinéarité.
  - Détermine les équations de droites par coefficient directeur puis point.
  - Utilise les points d'intersection pour répondre aux questions finales.
---

## Énoncé

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, on considère les points $A(-2\,;0)$, $B(2\,;0)$, $C(0\,;4)$ et $D(4\,;4)$.

**Partie A — Distances et milieux**

1. Calculer la distance $AB$.
2. Déterminer les coordonnées du milieu $H$ de $[BC]$.
3. Calculer la distance $AH$.

**Partie B — Équations de droites**

4. Déterminer l’équation de la droite $(AC)$.
5. Déterminer l’équation de la droite $(BD)$.
6. Déterminer les coordonnées du point $I$ d’intersection de $(AC)$ et de $(BD)$.

**Partie C — Positions relatives**

7. Démontrer que $A$, $H$ et $D$ sont alignés, ou démontrer qu’ils ne le sont pas.
8. Un point $M$ appartient à la droite $(AB)$. Que peut-on dire de son ordonnée ? Justifier.

## Solution

**Partie A**

**1.** $A(-2\,;0)$ et $B(2\,;0)$ ont la même ordonnée : la distance est la différence des abscisses en valeur absolue :

$$
AB=|2-(-2)|=4.
$$

**2.** Milieu de $[BC]$ avec $B(2\,;0)$ et $C(0\,;4)$ :

$$
H\left(\frac{2+0}{2}\,;\frac{0+4}{2}\right)=(1\,;2).
$$

**3.** Distance $AH$ avec $A(-2\,;0)$ et $H(1\,;2)$ :

$$
AH=\sqrt{(1-(-2))^2+(2-0)^2}=\sqrt{9+4}=\sqrt{13}.
$$

**Partie B**

**4.** Droite $(AC)$ avec $A(-2\,;0)$ et $C(0\,;4)$ :

$$
a=\frac{4-0}{0-(-2)}=\frac{4}{2}=2.
$$

Elle passe par $C(0\,;4)$, donc $b=4$ :

$$
y=2x+4.
$$

**5.** Droite $(BD)$ avec $B(2\,;0)$ et $D(4\,;4)$ :

$$
a=\frac{4-0}{4-2}=\frac{4}{2}=2.
$$

Puis $y=2(x-2)+0$, donc :

$$
y=2x-4.
$$

Remarque : $(AC)$ et $(BD)$ ont le même coefficient directeur $2$ : elles sont **parallèles** (et distinctes, car $4\neq-4$).

**6.** Les deux droites sont parallèles distinctes : elles ne se rencontrent jamais. L’ensemble des solutions du système

$$
\begin{cases} y=2x+4 \\ y=2x-4 \end{cases}
$$

est vide : **il n’existe pas de point d’intersection $I$**.

**Partie C**

**7.** On vérifie l’alignement de $A(-2\,;0)$, $H(1\,;2)$, $D(4\,;4)$ :

$$
\overrightarrow{AH}=(1-(-2)\,;2-0)=(3\,;2), \qquad
\overrightarrow{AD}=(4-(-2)\,;4-0)=(6\,;4).
$$

Or $(6\,;4)=2\times(3\,;2)$, donc $\overrightarrow{AD}=2\overrightarrow{AH}$ : les vecteurs sont proportionnels, ainsi $A$, $H$, $D$ sont **alignés**.

Autre vérification : $H$ n’est pas sur $(AC)$, car $2\times1+4=6\neq2$. Or la droite $(AD)$ a pour coefficient directeur $\dfrac{4-0}{4-(-2)}=\dfrac{4}{6}=\dfrac{2}{3}$, donc pour équation $y=\dfrac{2}{3}(x+2)=\dfrac{2}{3}x+\dfrac{4}{3}$, et $H$ la vérifie bien : $\dfrac{2}{3}\times1+\dfrac{4}{3}=2$ ✔.

**8.** La droite $(AB)$ passe par $A(-2\,;0)$ et $B(2\,;0)$ : elle est horizontale d’équation $y=0$, c’est-à-dire l’axe des abscisses. Tout point $M$ de $(AB)$ a donc pour ordonnée **$y_M=0$**. C’est la conséquence directe du fait que les deux points ont la même ordonnée ($a=0$, $b=0$).

:::remarque Ce que le correcteur attend
- Distances et milieu corrects avec formule (1,5 point).
- Deux équations de droites justifiées par le coefficient directeur (1,5 points).
- Mise en évidence du parallélisme et absence d’intersection (1,5 points).
- Alignement démontré par proportionnalité (1 point).
- Conclusion sur l’ordonnée avec justification (0,5 point).
:::
