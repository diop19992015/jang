---
titre: Droites, plans, sphère
accroche: Représentation paramétrique d’une droite · Équation cartésienne d’un plan · Équation d’une sphère
series: S1, S3, STIDD
ordre: 20
duree: 45
demo: false
objectifs:
  - Représentation paramétrique d’une droite
  - Équation cartésienne d’un plan
  - Équation d’une sphère
---

## L’essentiel du chapitre

:::formule Représentation paramétrique
Point $A$ et vecteur directeur $\vec{u}(a\,;\,b\,;\,c)$ :
$$
\left\{
\begin{aligned}
x &= x_A + a\,t \\
y &= y_A + b\,t \\
z &= z_A + c\,t
\end{aligned}
\right.
\qquad t \in \mathbb{R}
$$

Forme symétrique : $\dfrac{x - x_A}{a} = \dfrac{y - y_A}{b} = \dfrac{z - z_A}{c}$.
:::

:::formule Équation cartésienne d’un plan
$$
ax + by + cz + d = 0 \qquad \vec{n}(a\,;\,b\,;\,c) \text{ normale}
$$

Par $A$ et normale $\vec{n}$ : $a(x - x_A) + b(y - y_A) + c(z - z_A) = 0$.
:::

:::formule Équation d’une sphère
Canonique : $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$.

Développée $x^2 + y^2 + z^2 + 2ux + 2vy + 2wz + t = 0$ :
$$
S(-u\,;\,-v\,;\,-w), \qquad R^2 = u^2 + v^2 + w^2 - t
$$
:::

:::formule Relations utiles
| Demande | Condition |
| --- | --- |
| Plans parallèles | normales proportionnelles |
| Plans perpendiculaires | $\vec{n}_1 \cdot \vec{n}_2 = 0$ |
| Droite $\parallel$ plan | $\vec{u} \cdot \vec{n} = 0$ |
| Point dans un plan | $ax_0 + by_0 + cz_0 + d = 0$ |
| Sphère de diamètre $[AB]$ | $\overrightarrow{MA} \cdot \overrightarrow{MB} = 0$ |
:::

## Méthode express

1. **Droite** : calculer le vecteur directeur (souvent $\overrightarrow{AB}$), écrire le système avec $t \in \mathbb{R}$, puis contrôler avec $B$.
2. **Deux équations de la droite** : éliminer $t$ par paires entre les trois équations.
3. **Plan** : un point + deux vecteurs du plan → chercher $\vec{n}$ tel que $\vec{n} \cdot \vec{u}_1 = \vec{n} \cdot \vec{u}_2 = 0$ → développer → vérifier les trois points.
4. **Sphère** : si l’équation est développée, identifier $2u$, $2v$, $2w$, $t$ ; centre avec signes **opposés**, puis $R^2$.
5. **Appartenance** : remplacer les coordonnées ; le résultat doit être une égalité vérifiée ou non vérifiée, sans calcul approximatif.

:::erreur Les erreurs qui coûtent des points
1. Paramétrique sans $t \in \mathbb{R}$, ou sans vérifier le second point donné.
2. Une seule équation pour une droite ; ou deux équations pour un plan.
3. Centre de sphère lu avec le même signe que $2u$ (il faut $-u$).
4. Oublier de développer l’équation du plan avant de conclure, ou de vérifier les points dans l’équation finale.
5. Confondre plans parallèles (normales proportionnelles) et plans perpendiculaires (produit scalaire nul).
:::

## Vocabulaire

- **Vecteur directeur** : vecteur colinéaire à une droite ; tout multiple non nul convient.
- **Paramètre** : réel $t$ qui fait varier le point sur la droite.
- **Normale** : vecteur perpendiculaire à un plan ; ses coordonnées sont les coefficients $a$, $b$, $c$.
- **Équation cartésienne** : équation vérifiée exactement par les points du lieu.
- **Forme canonique** : équation avec les carrés de $(x - a)$, $(y - b)$, $(z - c)$.
- **Tangence** : un plan dont la distance au centre vaut exactement $R$ (section réduite à un point).
