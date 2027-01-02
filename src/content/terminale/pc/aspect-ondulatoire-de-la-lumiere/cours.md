---
titre: P4. Aspect ondulatoire de la lumière
accroche: Diffraction · Interférences lumineuses
series: L2
ordre: 4
duree: 40
demo: false
statut: publie
objectifs:
  - Diffraction
  - Interférences lumineuses
partie: Physique — Phénomènes vibratoires
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre présente les deux preuves majeures de la nature ondulatoire de la lumière : la **diffraction** (la lumière s’étale après une ouverture ou un obstacle) et les **interférences** (elle produit des franges claires et sombres). On y calcule un angle de diffraction ($\sin i = \lambda/a$), un interfrange de Young ($e = \lambda D/a$), et l’on explique la nature de la lumière. La diffraction limite aussi la finesse des images des instruments d’optique.

:::

## La diffraction

:::definition Diffraction
La **diffraction** est la capacité d’une onde à **contourner les bords** d’un obstacle ou à s’étaler après le passage par une ouverture étroite. Elle est d’autant plus marquée que l’ouverture est petite ; elle devient négligeable quand l’ouverture est très grande devant la longueur d’onde. Toutes les ondes se diffractent (ondes à la surface de l’eau, son, lumière).

Contrairement à ce que prédirait la lumière corpusculaire en ligne droite, l’ombre d’un objet fin n’est pas nette : la lumière « déborde » dans la zone d’ombre.
:::

:::formule Diffraction par une fente unique
Sur l’écran, on observe une tache centrale large et brillante, entourée de taches plus petites et moins lumineuses, dans la direction perpendiculaire à la fente. Le demi-angle $i$ de la tache centrale (angle entre son centre et la première extinction) vérifie :

$$
\boxed{\sin i = \frac{\lambda}{a}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Longueur d’onde | $\lambda$ | m |
| Largeur de la fente | $a$ | m |
| Demi-angle de la tache centrale | $i$ | rad |

Pour un petit angle : $i \approx \lambda/a$ (en radians). Sur un écran à la distance $D$, la tache centrale a pour largeur $L = 2\,D\tan i \approx \dfrac{2\lambda D}{a}$.
:::

:::formule Règles de variation de la diffraction
$$
i \propto \lambda \qquad i \propto \frac{1}{a}
$$

| Modification | Effet |
| --- | --- |
| Fente plus étroite ($a \downarrow$) | tache plus **large** (plus de diffraction) |
| Longueur d’onde plus grande ($\lambda \uparrow$) | tache plus **large** |
| Lumière visible ($\lambda \sim 500$ nm) sur une fente de 1 mm | diffraction très faible (quasi géométrique) |

La diffraction est nette pour des fentes de quelques centièmes à quelques dixièmes de millimètre ; elle devient négligeable quand $a \gg \lambda$ (optique géométrique).
:::

:::exemple Angle de diffraction
Fente de $a = 0{,}10$ mm éclairée par un laser vert ($\lambda = 500$ nm) :
$$
\sin i = \frac{500 \times 10^{-9}}{0{,}10 \times 10^{-3}} = 5{,}0 \times 10^{-3} \Rightarrow i \approx 0{,}29°
$$

Tache centrale de $0{,}58°$ d’ouverture, donc d’environ 2 cm sur un écran à 2 m. Avec une fente de 1 mm, l’angle tombe à 0,029° : la diffraction devient négligeable.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $i = \lambda a$ au lieu de $\sin i = \lambda/a$.
2. Oublier les conversions nm ($10^{-9}$) et mm ($10^{-3}$).
3. Croire que la diffraction est toujours visible : elle devient négligeable quand $a \gg \lambda$.
4. Inverser les effets : c’est la fente **plus étroite** qui diffracte **plus**.
:::

:::remarque Rôle de la diffraction en optique
Tout instrument d’optique a un **pouvoir de résolution** limité par la diffraction : deux points ne sont distinguables que si leur écart angulaire dépasse $\approx \lambda/a$. C’est la raison pour laquelle les microscopes électroniques (électrons de très faible $\lambda$) surpassent les microscopes optiques, et pourquoi les grands télescopes ont des miroirs de plusieurs mètres.
:::

:::remarque Lumière dans un milieu transparent
Dans un milieu d’indice $n$, la lumière se propage à la vitesse $v = c/n$ ; sa **fréquence** $\nu$ ne change pas, donc sa longueur d’onde devient $\lambda = \lambda_0/n$ ($\lambda_0$ : longueur d’onde dans le vide). La lumière visible s’étend environ de 400 nm (violet) à 800 nm (rouge) dans le vide.
:::

## Interférences lumineuses

:::definition Interférences
Les **interférences** apparaissent quand deux ondes lumineuses **cohérentes** se superposent : selon leur déphasage, le point d’observation reçoit un renforcement (frange claire) ou une extinction (frange sombre).

Ces franges sont la seconde preuve de l’aspect ondulatoire : un modèle purement corpusculaire ne produirait jamais d’alternance clair-sombre.
:::

:::formule Conditions d’interférence
Avec une différence de marche $\delta$ :

$$
\boxed{\text{clair : } \delta = p\,\lambda} \qquad
\boxed{\text{sombre : } \delta = (2p+1)\,\frac{\lambda}{2}}
$$

$\delta = 0$ au centre : la frange centrale est toujours claire.
:::

:::formule Expérience de Young
Deux fentes fines $F_1$ et $F_2$, d’écartement $a$, éclairées par une même source ; écran à la distance $D \gg a$. En un point $M$ d’abscisse $x$ (origine au centre de l’écran) :
$$
\delta = d_2 - d_1 \approx \frac{a\,x}{D}
$$

Franges claires en $x = p\,\dfrac{\lambda D}{a}$, franges sombres en $x = \left(p + \dfrac{1}{2}\right)\dfrac{\lambda D}{a}$, avec $p$ entier. D’où l’**interfrange** (distance entre deux franges claires, ou deux franges sombres, consécutives) :
$$
\boxed{e = \frac{\lambda\,D}{a}}
$$

Les franges sont rectilignes, parallèles aux fentes et équidistantes.

Exemple : $\lambda = 500$ nm, $D = 2$ m, $a = 0{,}5$ mm :
$$
e = \frac{500 \times 10^{-9} \times 2}{0{,}5 \times 10^{-3}} = 2{,}0 \times 10^{-3}\ \text{m} = 2{,}0\ \text{mm}
$$
:::

:::methode Traiter une question d’interférences
1. Identifier $\lambda$, $a$ (écartement des fentes) et $D$.
2. Convertir en unités SI.
3. Calculer l’interfrange $e = \lambda D/a$.
4. Position d’une frange d’ordre $p$ : $x_p = p\,e$.
5. Interpréter : plus $\lambda$ est grand ou $a$ petit, plus les franges sont écartées.
:::

:::remarque Cohérence : la condition indispensable
Les interférences ne se voient qu’avec deux sources **cohérentes** (même fréquence, déphasage constant), obtenues à partir d’une **même source** (fentes de Young éclairées par une seule source). Deux lampes ordinaires distinctes ne sont pas cohérentes : aucune frange n’est observable.
:::

:::piege « La lumière blanche ne produit pas de franges »
Faux : elle en produit quelques-unes, mais **irisées**. Chaque longueur d’onde a son interfrange ($e \propto \lambda$) : la frange centrale est blanche (toutes les $\lambda$ s’y renforcent), les suivantes sont colorées (violet côté centre, rouge côté extérieur), puis les couleurs se mélangent et l’on retrouve un éclairement blanc (« blanc d’ordre supérieur »).
:::

## Diffraction et interférences : les distinguer

:::formule Comparatif
| | Diffraction | Interférences |
| --- | --- | --- |
| Origine | une onde et une ouverture (ou un obstacle) | deux ondes cohérentes issues d’une même source |
| Dispositif | une fente / un obstacle | deux fentes, miroirs, film mince |
| Figure | tache centrale large, réduite ensuite | franges régulières clair-sombre |
| Condition | ouverture petite (pas $a \gg \lambda$) | cohérence des sources |
| Formule clé | $\sin i = \lambda/a$ | $e = \lambda D/a$ |
:::

:::formule Ce que tout cela prouve
Ces deux phénomènes, impossibles à expliquer par des corpuscules se déplaçant en ligne droite, établissent l’**aspect ondulatoire de la lumière**. Combinés à l’effet photoélectrique (aspect corpusculaire), ils conduisent à la **dualité onde-corpuscule**, concept central de la physique moderne.
:::

## Ce qu’il faut retenir

- Diffraction : la lumière s’étale après une ouverture ; $\sin i = \lambda/a$, largeur de la tache centrale $\approx 2\lambda D/a$ ; négligeable si $a \gg \lambda$.
- Plus la fente est étroite et plus $\lambda$ est grande, plus la diffraction est importante.
- Interférences : deux ondes cohérentes ; clair si $\delta = p\lambda$, sombre si $\delta = (2p+1)\lambda/2$.
- Young : $\delta = ax/D$ ; $e = \lambda D/a$ ; frange centrale toujours claire ; $e \propto \lambda$, $e \propto D$, $e \propto 1/a$.
- Dans un milieu d’indice $n$ : $v = c/n$, $\lambda = \lambda_0/n$, la fréquence est inchangée.
- Cohérence indispensable ; lumière blanche → franges colorées.
- Diffraction et interférences = preuves de l’aspect ondulatoire, en complément de l’effet photoélectrique.
