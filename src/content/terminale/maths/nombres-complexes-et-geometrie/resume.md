---
titre: Nombres complexes et géométrie
accroche: Affixe d’un point, d’un vecteur · Alignement et configurations · Similitudes planes directes
series: S2, S4, S5
ordre: 44
duree: 45
demo: false
statut: publie
objectifs:
  - Affixe d’un point, d’un vecteur
  - Alignement et configurations
  - Similitudes planes directes
partie: Algèbre et géométrie
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Affixes
$$
z_{\vec{AB}} = z_B - z_A, \qquad AB = |z_B - z_A|, \qquad z_M = \frac{z_A + z_B}{2}, \qquad z_G = \frac{z_A+z_B+z_C}{3}
$$

$\vec{AB} = \vec{DC} \iff z_B - z_A = z_C - z_D$.
:::

:::formule Alignement
$A$, $B$, $C$ alignés (avec $z_B \neq z_A$) $\iff \dfrac{z_C - z_A}{z_B - z_A} \in \mathbb{R}$.

Plus généralement, $\left|\dfrac{z_C - z_A}{z_B - z_A}\right| = \dfrac{AC}{AB}$ et $\arg\dfrac{z_C - z_A}{z_B - z_A} = (\vec{AB}, \vec{AC})$ : quotient imaginaire pur $\Rightarrow$ rectangle en $A$ ; $\pm i$ $\Rightarrow$ rectangle isocèle ; $e^{\pm i\pi/3}$ $\Rightarrow$ équilatéral.
:::

:::formule Configurations
- Rectangle en $A$ $\iff \operatorname{Re}\big(z_{\vec{AB}} \cdot \overline{z_{\vec{AC}}}\big) = 0$ ;
- isocèle en $A$ $\iff |z_B - z_A| = |z_C - z_A|$ ;
- cercle de centre $a$, rayon $r$ : $|z - a| = r$ ;
- médiatrice de $[AB]$ : $|z - z_A| = |z - z_B|$.
:::

:::formule Similitude directe $f(z) = az + b$
Avec $a = \rho\,e^{i\varphi}$ : rotation d'angle $\varphi$, homothétie de rapport $\rho$, translation du vecteur $b$.

- $|a|$ : rapport ; $\operatorname{Arg}(a)$ : angle ; $b$ : translation ;
- point fixe (si $a \neq 1$) : $z^* = \dfrac{b}{1 - a}$ ;
- $|a| = 1$, $a \neq 1$ : rotation de centre $z^*$ ; $a$ réel, $a \neq 1$ : homothétie de centre $z^*$ ; $a = 1$ : translation ;
- rotation de centre $\omega$, angle $\theta$ : $z' - \omega = e^{i\theta}(z - \omega)$ ;
- image d'un cercle (centre $C$, rayon $r$) : cercle de centre $f(C)$ et rayon $|a|\,r$.
:::

## Méthode express

1. **Écrire les affixes** des points donnés en coordonnées : $M(x\,;\,y) \mapsto z_M = x + iy$.
2. **Affixe d'un vecteur** : arrivée moins départ, $z_B - z_A$ ; distance = module de cette différence.
3. **Alignement** : calculer $\dfrac{z_C - z_A}{z_B - z_A}$, le mettre sous forme $a + ib$, montrer $b = 0$.
4. **Triangle rectangle** : calculer la partie réelle de $z_{\vec{AB}} \cdot \overline{z_{\vec{AC}}}$ ; **isocèle** : comparer les modules.
5. **Lieu** : identifier la forme $|z - a| = r$ (cercle) ou $|z - z_A| = |z - z_B|$ (médiatrice) ; sinon, développer et simplifier.
6. **Transformation** : identifier $a$ et $b$ dans $f(z) = az + b$, donner $|a|$ (rapport), $\operatorname{Arg}(a)$ (angle), $b$ (translation), et si besoin le point fixe $\dfrac{b}{1-a}$.
7. **Image d'une figure** : appliquer $f$ au centre et multiplier le rayon par $|a|$.

:::erreur Les erreurs qui coûtent des points
- Inverser l'affixe du vecteur : c'est $z_B - z_A$, jamais $z_A - z_B$.
- Conclure à l'alignement sans montrer que le quotient est **réel** (« on voit que… » ne suffit pas).
- Appeler $z \mapsto 2iz + b$ une « simple rotation » : $|2i| = 2 \neq 1$, donc il y a aussi une homothétie de rapport $2$.
- Oublier de multiplier le rayon par $|a|$ lors du calcul d'image de cercle.
:::

## Vocabulaire

- **Affixe** : complexe attaché à un point du plan ; plan complexe, repère orthonormé.
- **Affixe d'un vecteur** : différence des affixes de ses extrémités.
- **Alignement** : quotient des affixes des vecteurs réel.
- **Cercle $|z - a| = r$** : lieu des points à distance $r$ du centre d'affixe $a$.
- **Médiatrice** : lieu des points équidistants de deux points ($|z - z_A| = |z - z_B|$).
- **Similitude directe** : $f(z) = az + b$, composition de rotation, homothétie et translation.
- **Rapport / angle d'une similitude** : $|a|$ / $\operatorname{Arg}(a)$.
- **Point fixe** : point invariant par $f$, solution de $z = az + b$.
