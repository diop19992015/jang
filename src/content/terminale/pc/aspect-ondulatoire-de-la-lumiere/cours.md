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
Pour la série **L**, ce chapitre regroupe les deux preuves majeures de la nature ondulatoire de la lumière : la **diffraction** (la lumière contourne les obstacles) et les **interférences** (elle produit des franges claires et sombres). Le BAC y pose des calculs d’angle de diffraction ($\sin i = \lambda/a$), l’exploitation d’une figure de Young ($e = \lambda D/a$) et des questions de rédaction sur la nature de la lumière. C’est aussi le chapitre de l’optique instrumentale : lunettes, microscopes et télescopes sont limités par la diffraction.

:::

## La diffraction

:::definition Diffraction
La **diffraction** est la capacité d’une onde à **contourner les bords** d’un obstacle ou à s’étaler après le passage par une ouverture étroite. Elle se manifeste quand la taille de l’ouverture est du même ordre que la longueur d’onde.

Contrairement à ce que prédirait la lumière corpusculaire en ligne droite, l’ombre d’un objet fin n’est pas nette : la lumière « déborde » dans la zone d’ombre.
:::

:::formule Diffraction par une fente unique
La tache centrale du faisceau diffracté s’ouvre selon l’angle :

$$
\boxed{\sin i = \frac{\lambda}{a}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Longueur d’onde | $\lambda$ | m |
| Largeur de la fente | $a$ | m |
| Angle d’ouverture | $i$ | rad |

Pour un petit angle : $i \approx \lambda/a$ (en radians).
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

La diffraction est sensible seulement si $a$ est proche de $\lambda$.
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
3. Croire que la diffraction est toujours visible : elle demande $a \sim \lambda$.
4. Inverser les effets : c’est la fente **plus étroite** qui diffuse **plus**.
:::

:::remarque Rôle de la diffraction en optique
Tout instrument limité par la diffraction a une **pouvoir de résolution** limité : deux points ne sont distinguables que si leur écart angulaire dépasse $\approx \lambda/a$. C’est la raison pour laquelle les microscopes électroniques (électrons de très faible $\lambda$) surpassent les microscopes optiques, et pourquoi les grands télescopes ont des miroirs de plusieurs mètres.
:::

:::remarque Au Sénégal
L’observatoire astronomique et les antennes de télécommunication doivent tenir compte de la diffraction : elle limite la résolution des images et le faisceau des antennes. Les interféromètres radiogalactiques utilisent d’ailleurs le principe des interférences pour atteindre des résolutions qu’aucune seule antenne ne permet.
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
Deux fentes rapprochées d’écartement $a$, écran à distance $D$ :
$$
\boxed{e = \frac{\lambda\,D}{a}}
$$

$e$ : distance entre deux franges claires consécutives (interfrange).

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
Les interférences ne se voient qu’avec deux sources **cohérentes** (même fréquence, rapport de phase constant), obtenues en **découpant une même onde** (fentes de Young). Deux lampes ordinaires ont des phases qui bougent trop vite : les franges disparaissent dans la confusion.
:::

:::piege « La lumière blanche ne produit pas de franges »
Faux : elle en produit, mais **colorées**. Chaque longueur d’onde a son interfrange ($e \propto \lambda$) : la frange centrale est blanche (toutes les $\lambda$ s’y renforcent), les suivantes montrent un dégradé rouge-violet.
:::

## Diffraction et interférences : les distinguer

:::formule Comparatif
| | Diffraction | Interférences |
| --- | --- | --- |
| Origine | une même onde, plusieurs parties | deux ondes distinctes (ou deux fentes) |
| Dispositif | une fente / un obstacle | deux fentes, miroirs, film mince |
| Figure | tache centrale large, réduite ensuite | franges régulières clair-sombre |
| Condition | $a \sim \lambda$ | cohérence des sources |
| Formule clé | $\sin i = \lambda/a$ | $e = \lambda D/a$ |
:::

:::formule Ce que tout cela prouve
Ces deux phénomènes, impossible à expliquer par des corpuscules en ligne droite, établissent l’**aspect ondulatoire de la lumière**. Combinés à l’effet photoélectrique (aspect corpusculaire), ils conduisent à la **dualité onde-corpuscule**, concept central de la physique moderne.
:::

## Ce qu’il faut retenir

- Diffraction : la lumière contourne les obstacles, visible si $a \sim \lambda$ ; $\sin i = \lambda/a$.
- Plus la fente est étroite et plus $\lambda$ est grande, plus la diffraction est importante.
- Interférences : deux ondes cohérentes ; clair si $\delta = p\lambda$, sombre si $\delta = (2p+1)\lambda/2$.
- Young : $e = \lambda D/a$ ; frange centrale toujours claire ; $e \propto \lambda$, $e \propto D$, $e \propto 1/a$.
- Cohérence indispensable ; lumière blanche → franges colorées.
- Diffraction et interférences = preuves de l’aspect ondulatoire, en complément de l’effet photoélectrique.
