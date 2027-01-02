---
titre: Fonction affine et droites du plan
accroche: Fonction linéaire et fonction affine · Taux d’accroissement · Fonction affine par intervalles · Coefficient directeur et équations de droites
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 3
duree: 45
demo: false
statut: publie
objectifs:
  - Fonction linéaire et fonction affine
  - Taux d’accroissement
  - Fonction affine par intervalles
  - Coefficient directeur et équations de droites
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
La fonction affine est la fonction la plus utilisée en économie et en sciences : coût total d’une entreprise, salaire avec commission, évolution d’une population, équation d’une droite. En série L, elle est au cœur des mises en situation du BAC et prépare l’étude des fonctions en Première.
:::

## Fonction linéaire et fonction affine

:::definition Fonction linéaire
Une fonction linéaire s’écrit $f(x)=kx$ avec $k \in \mathbb{R}$. Sa courbe est une **droite passant par l’origine**. Le coefficient $k$ est le coefficient directeur.
:::

:::definition Fonction affine
Une fonction affine s’écrit :

$$
f(x)=ax+b
$$

avec $a$ et $b$ réels. Le nombre $a$ est le **coefficient directeur** (ou taux d’accroissement) et $b$ l’**ordonnée à l’origine**. Si $b=0$, la fonction est linéaire.
:::

:::exemple Une course de taxi à Dakar
Le tarif d’un taxi est de 500 FCFA de prise en charge puis 200 FCFA par kilomètre :

$$
C(x)=200x+500
$$

Ici $a=200$ FCFA/km et $b=500$ FCFA. Pour 8 km : $C(8)=200\times8+500=2100$ FCFA.
:::

:::erreur Attention
Une fonction affine n’est pas forcément une droite passant par l’origine : c’est le cas seulement si $b=0$. De plus, $ax+b$ n’est pas $a(x+b)$ : en développant, $a(x+b)=ax+ab$.
:::

## Taux d’accroissement

:::formule Taux d’accroissement
Pour $f(x)=ax+b$ et deux réels $x_1$ et $x_2$ :

$$
\frac{f(x_2)-f(x_1)}{x_2-x_1}=a
$$

Le taux d’accroissement est **constant** : c’est ce qui caractérise les fonctions affines.
:::

:::methode Calculer le taux d’accroissement
1. Calculer $f(x_1)$ et $f(x_2)$.
2. Diviser l’écart des images par l’écart des abscisses.
3. Le résultat doit être égal au coefficient $a$.
:::

:::exemple
$f(x)=3x-7$. Entre $x_1=2$ et $x_2=5$ :

$$
f(2)=-1,\quad f(5)=8, \quad \frac{8-(-1)}{5-2}=\frac{9}{3}=3=a.
$$
:::

## Fonction affine par intervalles

:::definition Fonction affine par intervalles
Une fonction définie par plusieurs formules selon les intervalles est une fonction **affine par morceaux**. Chaque morceau est étudié séparément.
:::

:::exemple Un tarif d’eau par tranches (exemple fictif)
Pour une facture d’eau à Dakar, on pourrait modéliser :

$$
C(x)=\begin{cases} 300+150x & \text{si } 0\leq x\leq 10 \\ 1800+250(x-10) & \text{si } x>10 \end{cases}
$$

$x$ étant le nombre de m³ consommés. On calcule avec la bonne formule selon la valeur de $x$.
:::

:::methode Étudier une fonction par morceaux
1. Lire les conditions sur $x$ pour savoir quelle formule appliquer.
2. Calculer les valeurs aux bornes (les deux formules doivent généralement coïncider à la borne).
3. Représenter chaque morceau sur son intervalle.
:::

## Droites du plan et coefficient directeur

:::definition Droite
Dans un repère orthonormé, toute droite non verticale admet une équation de la forme $y=ax+b$.

- $a$ : coefficient directeur (pente) ;
- $b$ : ordonnée à l’origine (point où la droite coupe l’axe des ordonnées).
:::

:::formule Coefficient directeur entre deux points
Pour la droite passant par $A(x_A\,;y_A)$ et $B(x_B\,;y_B)$, avec $x_B\neq x_A$ :

$$
a=\frac{y_B-y_A}{x_B-x_A}
$$
:::

:::methode Équation d’une droite
1. Calculer $a=\dfrac{y_B-y_A}{x_B-x_A}$.
2. Prendre un point connu, par exemple $A$, et écrire $y_A=ax_A+b$.
3. En déduire $b=y_A-ax_A$.
4. Vérifier avec le second point.
:::

:::exemple Droite passant par deux points
$A(1\,;3)$ et $B(4\,;9)$ :

$$
a=\frac{9-3}{4-1}=\frac{6}{3}=2, \qquad b=3-2\times1=1.
$$

L’équation est $y=2x+1$.
:::

:::formule Formes d’une équation de droite
| Forme | Écriture | Usage |
| --- | --- | --- |
| Explicitée | $y=ax+b$ | lire directement $a$ et $b$ |
| Par un point | $y=a(x-x_0)+y_0$ | un point $(x_0\,;y_0)$ et le coefficient directeur |
| Cartésienne | $Ax+By+C=0$ | convient à toutes les droites, verticales comprises |
:::

:::piege Droite verticale
Une droite verticale n’a pas d’équation sous la forme $y=ax+b$ : son équation est $x=x_0$ (le coefficient directeur n’existe pas). Ne tente jamais de diviser par $x_B-x_A$ si les abscisses sont égales.
:::

## Lecture graphique d’une droite

:::methode Interpréter un graphique
1. Repérer $b$ : l’ordonnée à l’origine (point de croisement avec l’axe vertical).
2. Calculer $a$ avec deux points lus sur la courbe : $a=\dfrac{y_2-y_1}{x_2-x_1}$.
3. Résoudre $f(x)=k$ : l’abscisse du point d’intersection avec l’horizontale $y=k$.
4. Résoudre $f(x)>k$ : lire les $x$ pour lesquels la droite est **au-dessus** de l’horizontale.
:::

:::exemple Interpréter $C(x)=200x+500$
- $b=500$ : coût initial (prise en charge), même si on ne roule pas.
- $a=200$ : coût supplémentaire par kilomètre.
- Résoudre $C(x)=2500$ : $200x+500=2500$ donne $x=10$ km.
:::

## Vocabulaire du chapitre

- **Coefficient directeur $a$** : taux d’accroissement, pente de la droite.
- **Ordonnée à l’origine $b$** : image de $0$, point de croisement avec l’axe des ordonnées.
- **Taux d’accroissement** : quotient $\dfrac{f(x_2)-f(x_1)}{x_2-x_1}$.
- **Équation de droite** : relation vérifiée par les coordonnées de tous ses points.
- **Antécédent** : valeur de $x$ telle que $f(x)=k$.

## Ce qu’il faut retenir

- Toute fonction affine s’écrit $f(x)=ax+b$ ; si $b=0$, elle est linéaire.
- $a$ est le taux d’accroissement constant, $b$ la valeur initiale.
- Entre deux points : $a=\dfrac{y_2-y_1}{x_2-x_1}$, puis $b=y_1-ax_1$.
- Une droite verticale s’écrit $x=x_0$ : aucun coefficient directeur.
- Pour une fonction par morceaux, choisir la formule selon l’intervalle de $x$.
