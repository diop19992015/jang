---
titre: Sujet type BAC — Calcul vectoriel et géométrie
difficulte: 3
type: bac
annee: 2023
indices:
  - Exprime tous les vecteurs dans une même base ou par un point commun.
  - Utilise la relation de Chasles pour enchaîner les vecteurs.
  - Pour l'alignement, montre la proportionnalité de deux vecteurs issus d'un même point.
---

## Énoncé

On considère dans le repère orthonormé $(O\,;\vec{i},\vec{j})$ les points $A(0\,;0)$, $B(6\,;0)$, $C(0\,;4)$ et $M(2\,;2)$.

**Partie A — Vecteurs et milieu**

1. Écrire les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{AM}$ sous forme de coordonnées.
2. Déterminer les coordonnées du milieu $H$ du segment $[BC]$.
3. Écrire $\overrightarrow{AH}$ en fonction de $\overrightarrow{AB}$ et $\overrightarrow{AC}$, puis conclure sur la position de $H$ par rapport à $A$.

**Partie B — Barycentre**

4. Calculer les coordonnées du barycentre $G$ du triangle $ABC$ (masses égales).
5. Montrer que $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$.
6. Déterminer les coordonnées du point $P$ barycentre de $G$ et $A$ avec les masses $3$ (pour $G$) et $1$ (pour $A$), puis identifier $P$.

**Partie C — Alignement**

7. Soit $D$ le point de coordonnées $(4\,;4)$. Montrer que $A$, $M$ et $D$ sont alignés.
8. Déterminer l’équation de la droite $(AD)$.

## Solution

**Partie A**

**1.** En soustrayant les coordonnées :

$$
\overrightarrow{AB}=(6-0\,;0-0)=(6\,;0), \qquad
\overrightarrow{AC}=(0-0\,;4-0)=(0\,;4), \qquad
\overrightarrow{AM}=(2\,;2).
$$

**2.** Le milieu de $[BC]$ avec $B(6\,;0)$ et $C(0\,;4)$ :

$$
H\left(\frac{6+0}{2}\,;\frac{0+4}{2}\right)=(3\,;2).
$$

**3.** $\overrightarrow{AH}=(3\,;2)$ et l’on observe :

$$
\overrightarrow{AM}=(2\,;2), \qquad \overrightarrow{AH}=(3\,;2).
$$

D’autre part :

$$
\frac{1}{2}\overrightarrow{AB}+\frac{1}{2}\overrightarrow{AC}=\frac{1}{2}(6\,;0)+\frac{1}{2}(0\,;4)=(3\,;2)=\overrightarrow{AH}.
$$

Donc $\overrightarrow{AH}=\dfrac{1}{2}\overrightarrow{AB}+\dfrac{1}{2}\overrightarrow{AC}$ : c’est la relation du milieu du côté opposé. Le point $H$ est bien le milieu de $[BC]$.

**Partie B**

**4.** Barycentre à masses égales :

$$
G\left(\frac{0+6+0}{3}\,;\frac{0+0+4}{3}\right)=(2\,;1{,}33)\quad\text{soit}\quad G\left(2\,;\frac{4}{3}\right).
$$

**5.** Avec $G\left(2\,;\dfrac{4}{3}\right)$ :

$$
\overrightarrow{GA}=\left(-2\,;-\frac{4}{3}\right), \quad
\overrightarrow{GB}=\left(4\,;-\frac{4}{3}\right), \quad
\overrightarrow{GC}=\left(-2\,;\frac{8}{3}\right).
$$

Somme :

$$
\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\left(-2+4-2\,;-\frac{4}{3}-\frac{4}{3}+\frac{8}{3}\right)=(0\,;0)=\vec{0}.
$$

**6.** Barycentre de $G$ (masse 3) et $A$ (masse 1), somme des masses $=4$ :

$$
P\left(\frac{3\times2+1\times0}{4}\,;\frac{3\times\frac{4}{3}+1\times0}{4}\right)=\left(\frac{6}{4}\,;\frac{4}{4}\right)=(1{,}5\,;1).
$$

Or $H(3\,;2)$ est le milieu de $[BC]$, donc $[AH]$ est une médiane du triangle $ABC$. Le milieu de $[AH]$ vaut :

$$
\left(\frac{0+3}{2}\,;\frac{0+2}{2}\right)=(1{,}5\,;1)=P.
$$

Le point $P$ est donc le **milieu de la médiane $[AH]$** : il appartient bien à cette médiane, comme l’attend la propriété de barycentres.

**Partie C**

**7.** On calcule les vecteurs issus de $A$ :

$$
\overrightarrow{AM}=(2\,;2), \qquad \overrightarrow{AD}=(4-0\,;4-0)=(4\,;4).
$$

Or $(4\,;4)=2\times(2\,;2)$, donc

$$
\overrightarrow{AD}=2\overrightarrow{AM}.
$$

Les vecteurs $\overrightarrow{AM}$ et $\overrightarrow{AD}$ sont proportionnels et ont la même origine $A$ : les points $A$, $M$, $D$ sont **alignés**.

**8.** La droite $(AD)$ passe par $A(0\,;0)$ et $D(4\,;4)$. Son coefficient directeur vaut :

$$
a=\frac{4-0}{4-0}=1.
$$

Elle passe par l’origine ($b=0$), donc son équation est :

$$
y=x.
$$

On vérifie avec $M$ : $2=2$ ✔.

:::remarque Ce que le correcteur attend
- Les vecteurs et le milieu correctement calculés (1,5 point).
- La relation $\overrightarrow{AH}=\frac{1}{2}(\overrightarrow{AB}+\overrightarrow{AC})$ (1 point).
- Barycentre et vérification vectorielle (1,5 points).
- L’alignement démontré par la proportionnalité et l’équation de droite justifiée (1,5 points).
:::
