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

:::remarque À quoi ça sert au BAC ?
L’expérience de Young est **la** démonstration de la nature ondulatoire de la lumière : elle revient presque chaque année au BAC, sous forme de calcul d’interfrange ($e = \lambda D/a$), de tracé de figure interférentielle ou de question de méthode (mesure de $\lambda$). Maîtriser la **différence de marche** $\delta = a\sin i$ et les conditions de renforcement ($\delta = p\lambda$) et d’extinction ($\delta = (2p+1)\lambda/2$) suffit à traiter la quasi-totalité des sujets.

:::

## Mise en évidence de l’aspect ondulatoire

:::definition Interférences
Les **interférences** sont la superposition de deux ondes lumineuses issues de la même source (on dit **cohérentes**) : selon le déphasage, le point d’observation reçoit un renforcement (frange claire) ou une extinction (frange sombre).

Ces franges prouvent que la lumière se comporte comme une **onde** : un modèle purement corpusculaire ne les expliquerait pas.
:::

:::methode Dispositif de Young
1. Une source monochromatique (laser, ou lumière filtrée) éclaire deux **fentes étroites** $S_1$ et $S_2$ séparées de $a$.
2. Les deux fentes deviennent des sources secondaires **cohérentes** (même onde incidente).
3. Sur un écran placé à distance $D$ de l’interstice, les deux ondes se superposent.
4. On observe une alternance de **franges claires et sombres** parallèles aux fentes.
:::

:::formule Notations à connaître
| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Écartement des fentes | $a$ | m |
| Distance fentes-écran | $D$ | m |
| Longueur d’onde | $\lambda$ | m |
| Interfrange (écart entre deux franges claires) | $e$ | m |
| Différence de marche | $\delta$ | m |

Valeurs typiques : $a \sim 0{,}2$ mm, $D \sim 1$ m, $\lambda \sim 500$ nm.
:::

## Différence de marche et conditions d’interférence

:::formule Différence de marche
Les ondes venues de $S_1$ et $S_2$ parcourent des chemins différents : leur **différence de marche** vaut

$$
\boxed{\delta = a\,\sin i}
$$

où $i$ est l’angle entre la direction de l’observation et la perpendiculaire au plan des fentes.

- Au centre de l’écran ($i = 0$) : $\delta = 0$.
- Le point M est un point **particulier** si $\delta$ est constant : les franges sont des lieux de points où $\delta$ est constant.
:::

:::formule Conditions d’interférence
Pour une différence de marche constante $\delta$, on distingue deux cas :

| Résultat | Condition | Déphasage |
| --- | --- | --- |
| **Renforcement** (frange claire) | $\delta = p\,\lambda$ | $2p\pi$ |
| **Extinction** (frange sombre) | $\delta = (2p+1)\,\dfrac{\lambda}{2}$ | $(2p+1)\pi$ |

avec $p = 0, 1, 2, \dots$ (ordre de l’interférence).
:::

:::remarque Frange centrale
La frange centrale ($p = 0$) correspond à $\delta = 0$ : elle est toujours **claire**, quelle que soit la longueur d’onde. C’est le repère de toutes les mesures expérimentales.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier que $\delta$ se calcule avec $\sin i$, pas avec $i$ en degrés convertis n’importe comment (petit angle : $\sin i \approx i$ en radians).
2. Confondre les conditions de renforcement ($\delta = p\lambda$) et d’extinction ($\delta = (2p+1)\lambda/2$) : les intervertir inverse le rôle des franges.
3. Donner $\lambda$ en nm sans convertir en mètres ($1\ \text{nm} = 10^{-9}$ m).
:::

## Interfrange et figure interférentielle

:::formule Formule de l’interfrange
En pratique ($a \ll D$), l’écart entre deux franges claires consécutives vaut

$$
\boxed{e = \frac{\lambda\,D}{a}}
$$

- $e$ est l’**interfrange** : plus les fentes sont rapprochées ($a$ petit), plus les franges sont largement espacées.
- Plus la longueur d’onde est grande (rouge), plus $e$ est grand : les franges colorées se séparent.
:::

:::formule Étendue de la figure
La figure interférentielle occupe sur l’écran une largeur d’environ

$$
\text{Largeur} \approx 2\,\frac{\lambda D}{a}
$$

Elle est formée de franges **alternées régulièrement espacées**, de même largeur, parallèles aux fentes, de faible intensité quand on s’éloigne du centre (enveloppe de diffraction).
:::

:::exemple Mesure de la longueur d’onde
$a = 0{,}20$ mm, $D = 1{,}5$ m, interfrange mesurée $e = 4{,}0$ mm :
$$
\lambda = \frac{e\,a}{D} = \frac{4{,}0 \times 10^{-3} \times 0{,}20 \times 10^{-3}}{1{,}5} = 5{,}3 \times 10^{-7}\ \text{m} = 530\ \text{nm}
$$

C’est la longueur d’onde d’une lumière **verte** : cette mesure est l’une des expériences classiques du BAC.
:::

:::methode Résoudre un problème de Young
1. Identifier les données : $a$ (écartement), $D$ (distance à l’écran), $\lambda$ ou $e$.
2. Convertir en unités SI (mm → m, nm → m).
3. Choisir la formule : $e = \lambda D/a$ (interfrange) ou $\delta = a\sin i$ (différence de marche).
4. Appliquer les conditions : $p\lambda$ (clair) ou $(2p+1)\lambda/2$ (sombre).
5. Vérifier l’ordre de grandeur : $e$ est de l’ordre du millimètre.
:::

:::piege « Les franges sont plus espacées avec un laser rouge qu’avec un laser vert »
Vrai : $e \propto \lambda$, donc la rouge ($\lambda \approx 650$ nm) donne des franges plus écartées que la verte ($\lambda \approx 530$ nm). Si l’on passe au bleu, la figure se resserre.
:::

## Précisions et limites

:::formule Rôle de la cohérence
Les interférences ne s’obtiennent qu’avec deux sources **cohérentes** : même fréquence et rapport de phase constant. C’est pourquoi on utilise :
- une source **monochromatique** (une seule longueur d’onde) ;
- un découpage d’une même onde (fentes de Young) plutôt que deux sources indépendantes.

Avec deux lampes ordinaires, les déphasages changent trop vite : les franges se remplacent en permanence et deviennent invisibles.
:::

:::remarque Diffraction et interférences
- **Interférences** : superposition de deux ondes issues de sources distinctes (Young).
- **Diffraction** : superposition des ondes issues des différentes portions d’une même onde (passage par une fente unique ou un obstacle).

Les deux phénomènes sont de même nature : ils confirment l’**aspect ondulatoire** de la lumière.
:::

:::remarque Au Sénégal
La mesure d’interfrange est au programme des travaux pratiques des lycées : avec une fente de Young commerciale et un laser, les élèves mesurent $\lambda$ à quelques pourcents près. C’est aussi le principe des instruments de mesure optiques utilisés en métrologie industrielle.
:::

## Ce qu’il faut retenir

- Les interférences de Young démontrent la **nature ondulatoire** de la lumière.
- Différence de marche : $\delta = a\sin i$ ; frange centrale : $\delta = 0$ (claire).
- Renforcement : $\delta = p\lambda$ ; extinction : $\delta = (2p+1)\lambda/2$.
- Interfrange : $e = \lambda D/a$ : $e$ croît avec $\lambda$ et $D$, décroît avec $a$.
- Figure : franges régulières parallèles aux fentes, enveloppe de diffraction.
- Cohérence indispensable : source monochromatique + découpage d’une même onde.
