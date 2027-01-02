---
titre: "Nombres complexes : forme algébrique et représentation géométrique"
accroche: Partie réelle, partie imaginaire, conjugué · Affixe d’un point, d’un vecteur · Module
series: S1, S3, STIDD
ordre: 16
duree: 45
demo: false
statut: publie
objectifs:
  - Partie réelle, partie imaginaire, conjugué
  - Affixe d’un point, d’un vecteur
  - Module
partie: Algèbre
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Forme algébrique et égalité
$$
z = x + i\,y \quad (x,\,y \in \mathbb{R}), \qquad i^2 = -1
$$

$$
z = t \iff \operatorname{Re}(z) = \operatorname{Re}(t) \text{ et } \operatorname{Im}(z) = \operatorname{Im}(t)
$$

$\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont des **réels** : pour $z = 3+5i$, la partie imaginaire vaut $5$.
:::

:::formule Opérations
$$
(x+iy)+(u+iv) = (x+u)+i(y+v)
$$

$$
(x+iy)(u+iv) = (xu - yv) + i(xv + yu)
$$
:::

:::formule Conjugué et module
$$
\overline{z} = x - i\,y, \qquad z\,\overline{z} = |z|^2 = x^2+y^2, \qquad |z| = \sqrt{x^2+y^2}
$$

- $\overline{\overline{z}} = z$ et $\overline{z_1z_2} = \overline{z_1}\,\overline{z_2}$ ;
- $z$ réel $\iff \overline{z} = z$ ; $z$ purement imaginaire $\iff \overline{z} = -z$ ;
- $|z_1z_2| = |z_1||z_2|$ et $|z_1+z_2| \leq |z_1|+|z_2|$ ;
- $\dfrac{1}{z} = \dfrac{\overline{z}}{|z|^2}$ ; puissances de $i$ : $i^2 = -1$, $i^3 = -i$, $i^4 = 1$, puis le cycle recommence.
:::

:::formule Affixes et géométrie
$$
z_{\vec{AB}} = z_B - z_A, \qquad AB = |z_B - z_A|, \qquad z_M = \frac{z_A+z_B}{2} \text{ (milieu)}
$$

- $\vec{AB} = \vec{DC} \iff z_B - z_A = z_C - z_D$ ;
- $A$, $B$, $C$ alignés $\iff \dfrac{z_C - z_A}{z_B - z_A} \in \mathbb{R}$ ;
- $|z - a| = r$ : cercle de centre $a$ et de rayon $r$.
:::

## Méthode express

1. **Identifier les parties** : écrire $z = x+iy$, lire $\operatorname{Re}(z) = x$ et $\operatorname{Im}(z) = y$ (toujours des réels).
2. **Développer un calcul** : regrouper les réels et les imaginaires, puis appliquer $i^2 = -1$.
3. **Diviser** : multiplier numérateur et dénominateur par le conjugué du dénominateur.
4. **Calculer un module** : $|z| = \sqrt{x^2+y^2}$ ou, plus vite quand c'est un produit, $|z_1z_2| = |z_1||z_2|$.
5. **Prouver $z$ réel** : montrer $\overline{z} = z$ (ou $\operatorname{Im}(z) = 0$).
6. **Passer à la géométrie** : affixe de $\vec{AB}$ = $z_B - z_A$ ; distance = module de cette différence ; milieu = moyenne des affixes.
7. **Reconnaître un cercle** : mettre sous la forme $|z - a| = r$ et lire centre et rayon.

:::erreur Les erreurs qui coûtent des points
- Prendre $5i$ comme partie imaginaire de $3+5i$ au lieu de $5$.
- Inverser l'affixe du vecteur : c'est $z_B - z_A$ (arrivée moins départ).
- Oublier $i^2 = -1$ lors d'un développement : $(2+3i)(1-2i)$ vaut $8-i$, pas $2-i$.
- Dire que $|z_1+z_2| = |z_1|+|z_2|$ : ce n'est qu'une inégalité ($\leq$).
:::

## Vocabulaire

- **$i$** : unité imaginaire, solution de $i^2 = -1$.
- **Forme algébrique** : $z = x+iy$.
- **Partie réelle / partie imaginaire** : $\operatorname{Re}(z) = x$, $\operatorname{Im}(z) = y$ (réels).
- **Conjugué $\overline{z}$** : symétrique par rapport à l'axe des réels.
- **Module $|z|$** : distance à l'origine, $\sqrt{x^2+y^2}$.
- **Affixe** : complexe attaché à un point du plan ; plan complexe.
- **Inégalité triangulaire** : $|z_1+z_2| \leq |z_1|+|z_2|$.
- **Cercle $|z-a|=r$** : lieu des points à distance $r$ du point d'affixe $a$.
