---
titre: P14. Niveaux d’énergie de l’atome
accroche: Quantification de l’énergie · Spectres d’émission et d’absorption · Atome d’hydrogène
series: S1, S2, S3, S4, S5, STIDD
ordre: 24
duree: 40
demo: false
statut: publie
objectifs:
  - Quantification de l’énergie
  - Spectres d’émission et d’absorption
  - Atome d’hydrogène
partie: Physique — Phénomènes corpusculaires
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
Les spectres de raies des gaz montrent que l’énergie d’un atome ne peut prendre que certaines valeurs : elle est **quantifiée**. On étudie les niveaux d’énergie, les transitions avec émission ou absorption d’un photon ($h\nu = E_p - E_q$), les différents types de spectres, puis l’atome d’hydrogène ($E_n = -13{,}6/n^2$ eV) et ses séries de raies (Lyman, Balmer, Paschen).
:::

## Quantification de l’énergie

:::definition Niveaux d’énergie
L’énergie d’un atome ne peut prendre que certaines valeurs discrètes : elle est **quantifiée**. Chaque valeur permise correspond à un **niveau d’énergie** $E_n$ (état stationnaire), repéré par un nombre entier $n$. On représente ces niveaux sur un **diagramme énergétique** (axe vertical des énergies, un trait horizontal par niveau).

- État **fondamental** : niveau le plus bas ($n = 1$), le plus stable ; c’est l’état de l’atome au repos.
- États **excités** : niveaux supérieurs ($n = 2, 3, \dots$) ; l’atome ne s’y maintient qu’un temps très court et se **désexcite** spontanément vers des niveaux plus bas en émettant de la lumière.
- État **ionisé** : l’électron est arraché ; par convention, son énergie est prise nulle ($E_\infty = 0$), d’où des niveaux d’énergie négatifs.
:::

:::formule Saut quantique
Un atome change de niveau en émettant ou en absorbant un photon dont l’énergie est **exactement** égale à l’écart des niveaux :

$$
\boxed{h\,\nu = E_p - E_q = \frac{h\,c}{\lambda}}
$$

| Cas | Condition | Phénomène |
| --- | --- | --- |
| Émission | l’atome passe du niveau haut $E_p$ au niveau bas $E_q$ | photon **émis** |
| Absorption | l’atome passe du niveau bas $E_q$ au niveau haut $E_p$ | photon **absorbé** |

Un photon n’est absorbé que si son énergie est **exactement** égale à l’écart entre deux niveaux (ou s’il suffit à ioniser l’atome : l’excédent devient alors de l’énergie cinétique de l’électron arraché).
:::

:::remarque Excitation par choc
Un atome peut aussi être excité par collision avec un électron (décharge électrique dans un tube à gaz). Contrairement au photon, l’électron incident peut céder **une partie** seulement de son énergie : il suffit que son énergie cinétique soit au moins égale à l’écart des niveaux.
:::

:::formule Calcul de la longueur d’onde
$$
\lambda = \frac{h\,c}{E_p - E_q} = \frac{1240}{E_p - E_q\ (\text{eV})} \ \text{nm}
$$

Exemple : transition $n = 3 \to n = 2$ de l’hydrogène ($\Delta E = 1{,}89$ eV) :
$$
\lambda = \frac{1240}{1{,}89} = 656\ \text{nm} \quad (\text{rouge})
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Émettre un photon quand l’atome **absorbe** (sens de la transition inversé).
2. Oublier que l’énergie du photon doit être **exactement** égale à l’écart : un photon d’énergie intermédiaire n’est pas absorbé.
3. Confondre $h\nu$ (énergie du photon) et $p = h/\lambda$ (quantité de mouvement du photon).
4. Utiliser $E = 1240/\lambda$ avec $\lambda$ en mètres : c’est en **nm** pour le résultat en eV.
:::

## Spectres d’émission et d’absorption

:::definition Spectre
Le **spectre** d’une lumière est la décomposition de celle-ci en ses longueurs d’onde, obtenue avec un prisme ou un réseau.

| Type de spectre | Aspect | Source |
| --- | --- | --- |
| **Continu** | toutes les couleurs, sans interruption | corps chaud (filament, Soleil) |
| **D’émission** | fond noir + raies lumineuses colorées | gaz sous faible pression excité (décharge électrique, flamme) |
| **D’absorption** | spectre continu traversé de raies sombres | lumière blanche ayant traversé un gaz froid |

Le spectre continu d’un corps chaud (solide, liquide ou gaz dense) ne dépend que de sa **température** : plus il est chaud, plus il s’enrichit en violet. Les spectres de raies, eux, dépendent de la **nature** des atomes.
:::

:::formule Lien entre les spectres
Les **raies d’absorption** d’un gaz occupent exactement les **mêmes positions** que ses raies d’émission : les mêmes transitions $E_p \to E_q$ sont en jeu.

- Émission : l’atome excité redescend → il **crée** les raies.
- Absorption : l’atome au repos **retire** du continuum les photons qui lui correspondent → raies sombres.
:::

:::methode Lire un spectre
1. Repérer les raies et mesurer leurs $\lambda$ (en nm).
2. Calculer l’énergie associée : $E = 1240/\lambda$ (eV).
3. Identifier les niveaux par différence d’énergie ($\Delta E = E_p - E_q$).
4. Comparer aux séries connues (série de Balmer pour l’hydrogène).
5. Conclure sur l’espèce chimique : chaque élément a un spectre **unique** (empreinte spectrale).
:::

:::remarque Spectroscopie et identification
C’est le principe de l’analyse spectrale : on identifie la composition d’une étoile ou d’un échantillon en comparant ses raies à celles des éléments connus. Chaque élément possède un spectre qui lui est propre ; l’analyse spectrale sert aussi à doser les métaux dans les sols et les eaux. Les raies sombres du spectre solaire (raies de Fraunhofer) révèlent ainsi les éléments de l’atmosphère du Soleil.
:::

## L’atome d’hydrogène

:::formule Niveaux de l’hydrogène
L’énergie des niveaux de l’hydrogène s’écrit :

$$
\boxed{E_n = -\frac{13{,}6}{n^{2}}\ \text{eV}, \qquad n = 1, 2, 3, \dots}
$$

| $n$ | $E_n$ (eV) | Nom |
| --- | --- | --- |
| 1 | $-13{,}6$ | fondamental |
| 2 | $-3{,}40$ | premier excité |
| 3 | $-1{,}51$ | |
| 4 | $-0{,}85$ | |
| $\infty$ | $0$ | ionisation |

L’énergie augmente avec $n$ (elle est négative : l’électron est **lié**) et les niveaux se resserrent quand $n$ augmente. L’ionisation correspond à $n = \infty$ : il faut fournir 13,6 eV à l’atome pris dans son état fondamental pour arracher l’électron ; c’est son **énergie d’ionisation**.
:::

:::formule Séries spectrales de l’hydrogène
Les séries correspondent à des transitions se terminant sur un même niveau :

| Séries | Transition | Domaine |
| --- | --- | --- |
| **Lyman** | $p \to 1$ | ultraviolet |
| **Balmer** | $p \to 2$ ($p \geq 3$) | visible |
| **Paschen** | $p \to 3$ | infrarouge |

Raies de Balmer visibles : $H_\alpha$ (3→2) : 656 nm rouge ; $H_\beta$ (4→2) : 486 nm bleu-vert ; $H_\gamma$ (5→2) : 434 nm bleu-violet ; $H_\delta$ (6→2) : 410 nm violet.

Pour une transition $p \to q$, on peut écrire directement
$$
\frac{1}{\lambda} = R_H\left(\frac{1}{q^{2}} - \frac{1}{p^{2}}\right), \qquad R_H = \frac{13{,}6\ \text{eV}}{hc} \approx 1{,}10 \times 10^{7}\ \text{m}^{-1}
$$
($R_H$ est la constante de Rydberg).
:::

:::exemple Calcul de transition
Transition $n = 4 \to n = 2$ :
$$
E_4 - E_2 = -0{,}85 - (-3{,}40) = 2{,}55\ \text{eV}
$$
$$
\lambda = \frac{1240}{2{,}55} = 486\ \text{nm} \quad (\text{raie } H_\beta, \text{ bleu-vert})
$$
:::

:::methode Calculer une transition de l’hydrogène
1. Écrire $E_n = -13{,}6/n^2$ pour les deux niveaux.
2. Calculer $\Delta E = E_p - E_q$ (toujours positif pour une émission).
3. Calculer $\lambda = 1240/\Delta E$ (nm) ou $\nu = \Delta E/h$.
4. Situer le domaine : UV ($< 400$ nm), visible (400-700 nm), IR ($> 700$ nm).
:::

:::piege « Le photon émis a l’énergie du niveau d’arrivée »
Non : le photon porte l’**écart** $E_p - E_q$, pas l’énergie du niveau. Un électron qui tombe de $n = 3$ à $n = 2$ émet un photon de 1,89 eV, pas de 1,51 eV.
:::

:::remarque Stabilité de l’atome
Selon le modèle de Bohr, l’électron ne rayonne pas sur une orbite stationnaire : il ne rayonne que lors des **transitions**. C’est ce qui explique la stabilité des atomes et l’existence de raies nettes plutôt que d’un spectre continu.
:::

## Ce qu’il faut retenir

- Énergie **quantifiée** : états stationnaires $E_n$, état fondamental $n = 1$, états excités.
- Transition : $h\nu = E_p - E_q = hc/\lambda$ ; émission quand l’atome redescend, absorption quand il monte ; un photon n’est absorbé que si son énergie correspond exactement à une transition (ou s’il ionise l’atome).
- Un électron incident peut, lui, céder une partie seulement de son énergie.
- Spectres : continu (corps chaud), d’émission (raies claires sur fond noir), d’absorption (raies sombres sur continuum) ; mêmes raies pour un même élément.
- Hydrogène : $E_n = -13{,}6/n^2$ eV ; ionisation 13,6 eV.
- Séries : Lyman (UV, $p \to 1$), Balmer (visible, $p \to 2$), Paschen (IR, $p \to 3$).
- Spectre = empreinte de l’élément : base de l’analyse spectrale.
