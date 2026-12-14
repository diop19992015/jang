---
titre: P5. Étude expérimentale des lentilles minces
accroche: Foyers et vergence · Construction et calcul de l’image · L’œil et la vision
series: L2, S1, S2, S3, S4, S5, STIDD
ordre: 5
duree: 40
demo: false
objectifs:
  - Foyers et vergence
  - Construction et calcul de l’image
  - L’œil et la vision
---

:::remarque À quoi ça sert au BAC ?
L’optique des lentilles est un classique du BAC : tracer la construction de l’image avec deux rayons particuliers, calculer l’image avec la relation de conjugaison $1/\overline{OA'} - 1/\overline{OA} = 1/f$, déterminer la vergence $V = 1/f$, puis appliquer tout cela à la correction de la vue (myopie, hypermétropie). Le contexte « lunettes et santé de l’œil » est très fréquent au Sénégal comme ailleurs : savoir dire quelle lentille corrige quelle vue fait gagner des points rapides.
:::

## Les lentilles minces

:::definition Lentille mince
Une **lentille mince** est un système optique centré, de faible épaisseur, formé de deux surfaces sphériques. Elle modifie la propagation de la lumière par réfraction. Elle est dite **convergente** si elle est plus épaisse au centre, **divergente** si elle est plus fine au centre.
:::

:::remarque Terminologie
- **Foyer objet $F$** : point de l’axe optique d’où semblent provenir les rayons parallèles à l’axe (lentille divergente) ou où ils convergent (lentille convergente).
- **Foyer image $F'$** : point où convergent les rayons parallèles à l’axe (convergente) ou d’où ils semblent diverger (divergente).
- **Distance focale** $f = \overline{OF'}$ : en mètres ($\mathrm{m}$).
- **Centre optique** $O$ : centre de la lentille mince.
:::

:::formule Vergence
$$
\boxed{V = \frac{1}{f}}
$$

| Grandeur | Symbole | Unité SI | Unité pratique |
| --- | --- | --- | --- |
| Vergence | $V$ | $\mathrm{m^{-1}}$ | dioptrie ($\mathrm{D}$) |
| Distance focale | $f$ | $\mathrm{m}$ | — |

- $1\ \mathrm{D} = 1\ \mathrm{m^{-1}}$ ;
- $f > 0$ (ou $V > 0$) : lentille **convergente** ;
- $f < 0$ (ou $V < 0$) : lentille **divergente**.
:::

:::exemple Vergences usuelles
- $f = 0{,}50\ \mathrm{m}$ → $V = 1/0{,}50 = +2\ \mathrm{D}$ (convergente).
- $f = -0{,}25\ \mathrm{m}$ → $V = 1/(-0{,}25) = -4\ \mathrm{D}$ (divergente).
- Lunette de myope à $-3\ \mathrm{D}$ : $f = 1/(-3) \approx -0{,}33\ \mathrm{m} = -33\ \mathrm{cm}$.
:::

## Construction de l’image

:::methode Les deux rayons particuliers (lentille convergente)
1. Rayon incident **parallèle à l’axe optique** → il sort en passant par le foyer image $F'$.
2. Rayon incident **passant par le centre optique $O$** → il traverse la lentille sans déviation.
3. L’intersection des deux rayons sortants donne le point image $B'$ ; l’image de $A$ est $A'$.
:::

:::remarque Pour une lentille divergente
1. Rayon parallèle à l’axe → il ressort comme s’il venait du foyer image $F'$, situé du côté de l’objet pour une lentille divergente.
2. Rayon par $O$ → sans déviation.
L’image est **virtuelle, droite et plus petite** que l’objet.
:::

:::formule Caractères de l’image selon la position de l’objet
| Position de l’objet $A$ | Nature de l’image $A'$ |
| --- | --- |
| $A$ au-delà de $F$ ($d > f$) | **réelle, renversée** |
| $A$ au foyer $F$ ($d = f$) | image à l’infini (pas d’image formée) |
| $A$ entre $O$ et $F$ ($d < f$) | **virtuelle, droite, agrandie** |
:::

## Calcul de l’image : la relation de conjugaison

:::formule Relation de conjugaison
$$
\boxed{\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f} = V}
$$

- $\overline{OA}$ : position de l’objet $A$ par rapport au centre optique, en $\mathrm{m}$ (négative pour un objet placé avant la lentille) ;
- $\overline{OA'}$ : position de l’image $A'$, en $\mathrm{m}$ ;
- $f = \overline{OF'}$ : distance focale en $\mathrm{m}$ ($f > 0$ convergente, $f < 0$ divergente) ;
- distances **avec leur signe** : le sens positif est celui de la lumière (de gauche à droite).
:::

:::methode Calculer une image
1. Convertir toutes les distances en **mètres**.
2. Écrire la relation de conjugaison avec les signes.
3. Isoler $1/\overline{OA'} = 1/f + 1/\overline{OA}$ puis calculer $\overline{OA'}$.
4. Signe de $\overline{OA'}$ : positif → image **réelle** (après la lentille) ; négatif → image **virtuelle** (du même côté que l’objet).
5. Grandissement $\gamma = \dfrac{\overline{A'B'}}{\overline{AB}} = \dfrac{\overline{OA'}}{\overline{OA}}$ : $|\gamma| > 1$ → agrandie ; $\gamma > 0$ → image droite ; $\gamma < 0$ → image renversée.
:::

:::exemple Calcul type BAC
Lentille convergente de $f = +10\ \mathrm{cm} = 0{,}10\ \mathrm{m}$, objet placé $15\ \mathrm{cm}$ avant la lentille : $\overline{OA} = -0{,}15\ \mathrm{m}$.

$$
\frac{1}{\overline{OA'}} = \frac{1}{f} + \frac{1}{\overline{OA}} = \frac{1}{0{,}10} + \frac{1}{-0{,}15} = 10 - 6{,}67 = 3{,}33\ \mathrm{m^{-1}}
$$

$$
\overline{OA'} = \frac{1}{3{,}33} = 0{,}30\ \mathrm{m} = 30\ \mathrm{cm}
$$

$\overline{OA'} > 0$ : image **réelle**. Grandissement : $\gamma = \dfrac{\overline{OA'}}{\overline{OA}} = \dfrac{0{,}30}{-0{,}15} = -2$ : l’image est **renversée** et **2 fois plus grande** que l’objet.
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser les centimètres dans la relation : il faut des **mètres** (ou convertir $f$ en dioptries avec des mètres).
2. Oublier le signe de $f$ pour une lentille divergente ($f$ négatif).
3. Confondre $\overline{OA}$ (objet), $\overline{OA'}$ (image) et $\overline{OF'}$ (foyer image), ou oublier le signe moins devant $1/\overline{OA}$.
4. Dire « image renversée » quand $\overline{OA'} < 0$ : ce signe indique une image **virtuelle** ; le renversement se lit sur le signe du grandissement $\gamma$.
:::

## L’œil et la vision

:::definition L’œil, système convergent
L’œil est un système optique convergent : la cornée et le cristallin forment une image réelle et renversée de l’objet sur la **rétine**. Le cristallin modifie sa vergence pour mettre au point les objets lointains : c’est l’**accommodation**.
:::

:::formule Vision d’un œil normal
- Œil normal (emmétrope) : mise au point au repos sur l’**infini**, l’image se forme nette sur la rétine.
- La distance de vision nette la plus proche (sans fatigue) : $d_{\text{min}} \approx 25\ \mathrm{cm}$ (distance de punctum proche).
:::

:::formule Correction de la vue
| Défaut | Problème | Correction | Exemple |
| --- | --- | --- | --- |
| **Myopie** | voit mal de loin (image avant la rétine) | lentille **divergente** ($V < 0$) | $-2{,}5\ \mathrm{D}$ |
| **Hypermétropie** | voit mal de près (image derrière la rétine) | lentille **convergente** ($V > 0$) | $+2\ \mathrm{D}$ |
| **Presbytie** (âge) | accommodation réduite | lentille convergente de lecture | $+1{,}5\ \mathrm{D}$ |
:::

:::methode Donner la correction d’un myope
1. On donne la vergence de la correction : $V = -2{,}5\ \mathrm{D}$.
2. Distance focale : $f = 1/V = 1/(-2{,}5) = -0{,}40\ \mathrm{m} = -40\ \mathrm{cm}$.
3. Justifier : la lentille **divergente** repousse l’image formée trop en avant jusqu’à la rétine.
:::

:::exemple Sénégal : lunettes et solaire
Un opticien à Dakar délivre à un élève une correction $V = -1{,}5\ \mathrm{D}$ (myopie légère) :

$$
f = \frac{1}{V} = \frac{1}{-1{,}5} = -0{,}67\ \mathrm{m} \approx -67\ \mathrm{cm}
$$

Pour lire sans fatigue, l’élève placera son livre à $\approx 25\ \mathrm{cm}$ : la lentille de lecture additive (presbytie) aura $V = +1/0{,}25 = +4\ \mathrm{D}$ si la mise au point se fait à $25\ \mathrm{cm}$.
:::

:::piege Convergence ≠ « on voit plus gros »
Une lentille convergente ne grossit pas toujours : avec un objet au-delà de $F$, elle donne une image réelle renversée ; ce n’est qu’avec un objet **entre $O$ et $F$** qu’elle donne une image virtuelle droite agrandie (cas de la loupe, du microscope).
:::

## Ce qu’il faut retenir

- Vergence : $V = 1/f$, en dioptries ($\mathrm{D} = \mathrm{m^{-1}}$) ; $V > 0$ convergente, $V < 0$ divergente.
- Construction : rayon parallèle → par $F'$ ; rayon par $O$ → sans déviation.
- Conjugaison : $1/\overline{OA'} - 1/\overline{OA} = 1/f$, distances en mètres et **avec signes**.
- Image réelle ($\overline{OA'} > 0$) ; image virtuelle ($\overline{OA'} < 0$) ; grandissement $\gamma = \overline{OA'}/\overline{OA}$ (négatif : image renversée).
- Myopie → lentille divergente ; hypermétropie → lentille convergente.
- Toujours écrire les unités : $\mathrm{m}$, $\mathrm{cm}$ convertis, $\mathrm{D}$ pour $V$.
