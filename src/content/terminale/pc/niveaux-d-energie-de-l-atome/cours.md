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

:::remarque À quoi ça sert au BAC ?
Ce chapitre est le second pilier de la physique moderne : **spectres, niveaux d’énergie, sauts quantiques**. Le BAC y pose des calculs de transitions ($h\nu = E_p - E_q$), des questions sur la forme des spectres (raies vs continuum) et l’interprétation de la série de Balmer. Trois formules suffisent : $\Delta E = h\nu = hc/\lambda$, $E_n = -13{,}6/n^2$ eV, et la condition $E_p > E_q$ pour l’émission.

:::

## Quantification de l’énergie

:::definition Niveaux d’énergie
Un électron en orbitale autour du noyau ne peut prendre que certaines valeurs d’énergie discrètes : l’énergie de l’atome est **quantifiée**. On dit que l’atome se trouve sur un **niveau d’énergie** noté $E_n$ (état stationnaire).

- État **fondamental** : niveau le plus bas ($n = 1$), le plus stable.
- États **excités** : niveaux supérieurs ($n = 2, 3, \dots$), transitoires.
:::

:::formule Saut quantique
Un atome change de niveau en émettant ou en absorbant un photon dont l’énergie est **exactement** égale à l’écart des niveaux :

$$
\boxed{h\,\nu = E_p - E_q = \frac{h\,c}{\lambda}}
$$

| Cas | Condition | Phénomène |
| --- | --- | --- |
| Émission | $E_p > E_q$ (atome passe d’un niveau haut à un niveau bas) | photon **émis** |
| Absorption | $E_p > E_q$ (atome passe d’un niveau bas à un niveau haut) | photon **absorbé** |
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
3. Confondre $h\nu$ (énergie) et $p = h/\lambda$ (moment cinétique).
4. Utiliser $E = 1240/\lambda$ avec $\lambda$ en mètres : c’est en **nm** pour le résultat en eV.
:::

## Spectres d’émission et d’absorption

:::definition Spectre
Le **spectre** d’une lumière est la décomposition de celle-ci en ses longueurs d’onde, obtenue avec un prisme ou un réseau.

| Type de spectre | Aspect | Source |
| --- | --- | --- |
| **Continu** | toutes les couleurs, sans interruption | corps chaud (filament, Soleil) |
| **D’émission** | fond noir + raies lumineuses colorées | gaz excité par décharge |
| **D’absorption** | spectre continu traversant + raies sombres | lumière blanche traversant un gaz froid |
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
C’est le principe d’analyse spectrale : on identifie la composition d’une étoile ou d’un échantillon en comparant ses raies à celles des éléments connus. Chaque élément possède un spectre qui lui est propre — l’analyse spectrale est utilisée en géologie et en environnement au Sénégal pour doser les métaux dans les sols et les eaux.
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

L’énergie augmente avec $n$ (elle est négative : l’électron est **lié**). L’ionisation correspond à $n = \infty$ : il faut fournir 13,6 eV pour arracher l’électron.
:::

:::formule Séries spectrales de l’hydrogène
Les séries correspondent à des transitions se terminant sur un même niveau :

| Séries | Transition | Domaine |
| --- | --- | --- |
| **Lyman** | $p \to 1$ | ultraviolet |
| **Balmer** | $p \to 2$ ($p \geq 3$) | visible |
| **Paschen** | $p \to 3$ | infrarouge |

Raies de Balmer visibles : $H_\alpha$ (3→2) : 656 nm rouge ; $H_\beta$ (4→2) : 486 nm bleu ; $H_\gamma$ (5→2) : 434 nm violet.
:::

:::exemple Calcul de transition
Transition $n = 4 \to n = 2$ :
$$
E_4 - E_2 = -0{,}85 - (-3{,}40) = 2{,}55\ \text{eV}
$$
$$
\lambda = \frac{1240}{2{,}55} = 486\ \text{nm} \quad (\text{raie } H_\beta, \text{ bleu})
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
- Transition : $h\nu = E_p - E_q = hc/\lambda$ ; émission si $E_p > E_q$ et l’atome redescend, absorption s’il monte.
- Spectres : continu (corps chaud), d’émission (raies claires sur fond noir), d’absorption (raies sombres sur continuum) ; mêmes raies pour un même élément.
- Hydrogène : $E_n = -13{,}6/n^2$ eV ; ionisation 13,6 eV.
- Séries : Lyman (UV, $p \to 1$), Balmer (visible, $p \to 2$), Paschen (IR, $p \to 3$).
- Spectre = empreinte de l’élément : base de l’analyse spectrale.
