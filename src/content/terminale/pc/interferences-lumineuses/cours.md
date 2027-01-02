---
titre: P12. Interférences lumineuses
accroche: Fentes de Young · Différence de marche, interfrange · Aspect ondulatoire de la lumière
series: S1, S2, S3, S4, S5, STIDD
ordre: 22
duree: 60
demo: false
statut: publie
objectifs:
  - Fentes de Young
  - Différence de marche, interfrange
  - Aspect ondulatoire de la lumière
partie: Physique — Oscillations et optique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
L’expérience des fentes de Young montre que deux faisceaux lumineux peuvent, en se superposant, donner de l’obscurité : seule une théorie **ondulatoire** de la lumière l’explique. On étudie la différence de marche $\delta = ax/D$, les conditions de franges brillantes ($\delta = k\lambda$) et obscures ($\delta = (2k+1)\lambda/2$), l’interfrange $i = \lambda D/a$ et la mesure d’une longueur d’onde.
:::

## Mise en évidence de l’aspect ondulatoire

:::definition Interférences
Les **interférences** lumineuses résultent de la superposition de deux ondes lumineuses **cohérentes** (même fréquence et déphasage constant, ce qu’on obtient en les tirant d’une même source) : selon le déphasage, un point de l’écran reçoit un renforcement (frange brillante) ou une extinction (frange obscure). La zone où les deux faisceaux se superposent s’appelle le **champ d’interférences**.

Ces franges prouvent que la lumière se comporte comme une **onde** : un modèle purement corpusculaire ne les expliquerait pas.
:::

:::methode Dispositif de Young
1. Une source monochromatique (laser, ou fente source éclairée par une lampe munie d’un filtre) éclaire deux **fentes fines et parallèles** $S_1$ et $S_2$, distantes de $a$.
2. Par diffraction, chaque fente devient une source secondaire ; ces deux sources sont **cohérentes** car elles sont éclairées par la même onde.
3. Sur un écran parallèle au plan des fentes, placé à la distance $D$, les deux faisceaux diffractés se superposent.
4. On observe, dans la zone commune, une alternance régulière de **franges brillantes et obscures** parallèles aux fentes.
:::

:::formule Notations à connaître
| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Écartement des fentes | $a$ | m |
| Distance fentes-écran | $D$ | m |
| Longueur d’onde | $\lambda$ | m |
| Interfrange (distance entre deux franges brillantes, ou obscures, consécutives) | $e$ (souvent noté $i$) | m |
| Différence de marche | $\delta$ | m |

Valeurs typiques : $a \sim 0{,}2$ mm, $D \sim 1$ m, $\lambda \sim 500$ nm.
:::

## Différence de marche et conditions d’interférence

:::formule Différence de marche
Les ondes qui arrivent en un point M de l’écran ont parcouru les distances $d_1 = S_1M$ et $d_2 = S_2M$. Leur **différence de marche** est $\delta = d_2 - d_1$. Si M est repéré par son abscisse $x$ comptée à partir du centre O de l’écran (point équidistant des deux fentes), et si $a$ et $x$ sont très petits devant $D$ :

$$
\boxed{\delta = d_2 - d_1 = \frac{a\,x}{D}} \qquad \text{(soit aussi } \delta \approx a\sin\theta \approx a\,\theta\text{)}
$$

où $\theta$ est l’angle sous lequel on voit M depuis le milieu des fentes.

- Au centre de l’écran ($x = 0$) : $\delta = 0$.
- Une frange est l’ensemble des points de l’écran qui ont la même différence de marche : c’est une droite parallèle aux fentes ($x$ constant).
:::

:::formule Conditions d’interférence
Les deux ondes arrivent en M avec un décalage de phase $\Delta\varphi = 2\pi\delta/\lambda$. On distingue deux cas :

| Résultat | Condition | Déphasage | Position sur l’écran |
| --- | --- | --- | --- |
| **Renforcement** (frange brillante) | $\delta = p\,\lambda$ | $2p\pi$ (ondes en phase) | $x = p\,\dfrac{\lambda D}{a}$ |
| **Extinction** (frange obscure) | $\delta = (2p+1)\,\dfrac{\lambda}{2}$ | $(2p+1)\pi$ (opposition de phase) | $x = (2p+1)\,\dfrac{\lambda D}{2a}$ |

avec $p$ entier relatif ($0, \pm 1, \pm 2, \dots$). Le nombre $p = \delta/\lambda$ est l’**ordre d’interférence** : entier sur une frange brillante, demi-entier sur une frange obscure.
:::

:::remarque Frange centrale
La frange centrale ($p = 0$) correspond à $\delta = 0$ : elle est toujours **claire**, quelle que soit la longueur d’onde. C’est le repère de toutes les mesures expérimentales.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser l’approximation $\sin\theta \approx \theta$ avec un angle en degrés : elle n’est valable qu’en **radians**.
2. Confondre les conditions de renforcement ($\delta = p\lambda$) et d’extinction ($\delta = (2p+1)\lambda/2$) : les intervertir inverse le rôle des franges.
3. Donner $\lambda$ en nm sans convertir en mètres ($1\ \text{nm} = 10^{-9}$ m).
:::

## Interfrange et figure interférentielle

:::formule Formule de l’interfrange
La différence des positions de deux franges brillantes consécutives ($p$ et $p+1$) donne, pour $a \ll D$ :

$$
\boxed{e = x_{p+1} - x_p = \frac{\lambda\,D}{a}}
$$

C’est aussi la distance entre deux franges obscures consécutives ; une frange obscure est à mi-chemin entre deux franges brillantes.

- $e$ est l’**interfrange** : plus les fentes sont rapprochées ($a$ petit), plus les franges sont largement espacées.
- Plus la longueur d’onde est grande (rouge), plus $e$ est grand : les franges colorées se séparent.
:::

:::formule Étendue de la figure
Les franges n’existent que dans la zone où les deux faisceaux diffractés se superposent. Avec des fentes de largeur $b$, la tache centrale de diffraction a une largeur d’environ

$$
L \approx \frac{2\,\lambda D}{b}
$$

Comme $b$ est beaucoup plus petite que $a$, cette tache contient de nombreuses franges d’interférence, régulièrement espacées, parallèles aux fentes, dont l’éclat diminue quand on s’éloigne du centre.
:::

:::exemple Mesure de la longueur d’onde
$a = 0{,}20$ mm, $D = 1{,}5$ m, interfrange mesurée $e = 4{,}0$ mm :
$$
\lambda = \frac{e\,a}{D} = \frac{4{,}0 \times 10^{-3} \times 0{,}20 \times 10^{-3}}{1{,}5} = 5{,}3 \times 10^{-7}\ \text{m} = 530\ \text{nm}
$$

C’est la longueur d’onde d’une lumière **verte**. Pour plus de précision, on mesure la distance couvrant plusieurs interfranges (par exemple $10e$) et on divise par leur nombre.
:::

:::methode Résoudre un problème de Young
1. Identifier les données : $a$ (écartement), $D$ (distance à l’écran), $\lambda$ ou $e$.
2. Convertir en unités SI (mm → m, nm → m).
3. Choisir la formule : $e = \lambda D/a$ (interfrange) ou $\delta = ax/D$ (différence de marche).
4. Appliquer les conditions : $p\lambda$ (clair) ou $(2p+1)\lambda/2$ (sombre).
5. Vérifier l’ordre de grandeur : $e$ est de l’ordre du millimètre.
:::

:::piege « Les franges sont plus espacées avec un laser rouge qu’avec un laser vert »
Vrai : $e \propto \lambda$, donc la rouge ($\lambda \approx 650$ nm) donne des franges plus écartées que la verte ($\lambda \approx 530$ nm). Si l’on passe au bleu, la figure se resserre.
:::

## Précisions et limites

:::formule Rôle de la cohérence
Les interférences ne s’obtiennent qu’avec deux sources **cohérentes** : même fréquence et déphasage constant. C’est pourquoi on utilise :
- une source **monochromatique** (une seule longueur d’onde) ;
- un découpage d’une même onde (fentes de Young) plutôt que deux sources indépendantes.

Avec deux lampes ordinaires, les déphasages changent trop vite : les franges se remplacent en permanence et deviennent invisibles.
:::

:::remarque Diffraction et interférences
- **Interférences** : superposition de deux ondes issues de deux sources secondaires cohérentes (Young).
- **Diffraction** : superposition des ondes issues des différentes portions d’une même onde (passage par une fente unique ou un obstacle).

Les deux phénomènes sont de même nature : ils confirment l’**aspect ondulatoire** de la lumière.
:::

:::remarque Lumière blanche
Avec une source de lumière blanche, chaque radiation donne son propre système de franges ($e \propto \lambda$). Au centre ($\delta = 0$), toutes les couleurs se renforcent : la frange centrale est **blanche**, bordée de franges **irisées** (le violet plus près du centre que le rouge). Plus loin, les systèmes se brouillent et l’écran paraît uniformément éclairé (« blanc d’ordre supérieur »).
:::

:::remarque Applications
Les interférences servent à mesurer des longueurs d’onde et de très petites distances (interféromètres), à contrôler l’état de surface des pièces optiques et à fabriquer les couches antireflet des lunettes et des objectifs. Les irisations des bulles de savon et des taches d’huile sont aussi dues à des interférences.
:::

## Ce qu’il faut retenir

- Les interférences de Young démontrent la **nature ondulatoire** de la lumière.
- Différence de marche : $\delta = d_2 - d_1 = ax/D$ ; frange centrale : $\delta = 0$ (brillante).
- Frange brillante : $\delta = p\lambda$, $x = p\lambda D/a$ ; frange obscure : $\delta = (2p+1)\lambda/2$, $x = (2p+1)\lambda D/2a$.
- Interfrange : $e = \lambda D/a$ : $e$ croît avec $\lambda$ et $D$, décroît avec $a$.
- Figure : franges régulières parallèles aux fentes, dans la zone commune aux deux faisceaux diffractés ; en lumière blanche, frange centrale blanche et franges irisées.
- Cohérence indispensable : source monochromatique + découpage d’une même onde.
