---
titre: L’outil des transformations
accroche: Translations, homothéties, symétries, rotations · Composées simples
series: S2, S4, S5
ordre: 49
duree: 45
demo: false
statut: publie
objectifs:
  - Translations, homothéties, symétries, rotations
  - Composées simples
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Translation de vecteur $\vec{v}$
$$
\overrightarrow{MM'} = \vec{v} \qquad M(x\,;\,y) \mapsto M'(x+a\,;\,y+b) \quad \text{si } \vec{v}(a\,;\,b)
$$

Aucun point invariant (si $\vec{v} \neq \vec{0}$) ; conserve longueurs, angles, alignements et parallélismes.
:::

:::formule Homothétie de centre $O$ et de rapport $k$
$$
\overrightarrow{OM'} = k\,\overrightarrow{OM} \qquad M(x\,;\,y) \mapsto M'(kx\,;\,ky) \quad \text{si } O \text{ est l'origine}
$$

Seul le centre est invariant (si $k \neq 1$) ; toutes les longueurs sont multipliées par $\lvert k\rvert$ ; $k = -1$ : symétrie centrale.
:::

:::formule Symétrie orthogonale d'axe $(\Delta)$
Points invariants : tous ceux de $(\Delta)$. Axe $(Ox)$ : $(x\,;\,y) \mapsto (x\,;\,-y)$ ; axe $x = a$ : $(x\,;\,y) \mapsto (2a - x\,;\,y)$.
:::

:::formule Rotation de centre $O$ et d'angle $\theta$
$$
\overline{OM'} = \overline{OM} \qquad \widehat{(OM\,;\,OM')} = \theta \ [2\pi]
$$

Seul le centre est invariant ; rotation directe de $90°$ : $(x\,;\,y) \mapsto (-y\,;\,x)$.
:::

:::formule Composées simples
- $T_{\vec{v}} \circ T_{\vec{w}} = T_{\vec{v}+\vec{w}}$ ;
- $H_{O,k} \circ H_{O,k'} = H_{O,kk'}$ et $R_{O,\alpha} \circ R_{O,\beta} = R_{O,\alpha+\beta}$ (même centre) ;
- $S \circ S = \mathrm{Id}$ (même axe) ; axes parallèles à distance $d$ : translation de norme $2d$ ; axes sécants d'angle $\alpha$ : rotation d'angle $2\alpha$.
:::

:::formule Sens direct et indirect
Directes : identité, translation, homothétie, rotation. Indirecte : symétrie orthogonale.
Direct ◦ direct = direct ; direct ◦ indirect = indirect ; indirect ◦ indirect = direct.
:::

## Méthode express

1. **Identifier** la transformation : points invariants + effet sur les longueurs.
2. **Calculer une image** : appliquer la formule analytique, coordonnée par coordonnée.
3. **Composer** : aller de droite à gauche ($T_2 \circ T_1$ : $T_1$ d'abord), tester sur deux points simples.
4. **Donner la nature** du résultat (translation, homothétie, symétrie, rotation) puis ses paramètres.
5. **Vérifier** : longueur conservée ? alignement conservé ? ordre respecté ?

:::erreur Les erreurs qui coûtent des points
1. Inverser l'ordre dans $T_2 \circ T_1$ : c'est $T_1$ qui s'applique en premier.
2. Donner un point invariant à une translation de vecteur non nul.
3. Oublier le signe du rapport $k$ : $k < 0$ signifie que le centre est entre $M$ et $M'$.
4. Appliquer $2d$ ou $2\alpha$ sans préciser la direction de la translation ni le sens de la rotation.
5. Conclure sur une composée sans la tester sur un point particulier.
:::

## Vocabulaire

- **Translation** : déplacement de même vecteur pour tous les points du plan.
- **Homothétie** : transformation définie par un centre et un rapport $k$.
- **Symétrie orthogonale** : axe = perpendiculaire au milieu de $[MM']$.
- **Symétrie centrale** : homothétie de rapport $-1$.
- **Rotation** : transformation conservant la distance au centre et faisant tourner d'un angle.
- **Point invariant** : point $M$ tel que $T(M) = M$.
- **Directe / indirecte** : transformation qui conserve / inverse le sens de parcours.
- **Composée** : $T_2 \circ T_1$, application de $T_1$ puis de $T_2$.
