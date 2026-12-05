---
titre: Les techniques de calcul
accroche: Taux de croissance et coefficient multiplicateur · Indice et part relative · Passer de la valeur au volume
series: L, S1, S2, S3, S4, S5
ordre: 15
duree: 20
demo: false
statut: publie
objectifs:
  - Taux de croissance et coefficient multiplicateur
  - Indice et part relative
  - Passer de la valeur au volume
partie: Méthodologie 2 — Techniques de calcul et de construction de graphiques
source: https://samacours.com/programmes/premiere/economie
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est **purement méthodologique** : les formules qu’il contient servent **dans toutes les autres questions**, du tableau statistique à la question d’analyse. Un calcul juste de taux de croissance ou d’indice vaut des points sûrs — et ils sont **rapides à obtenir**. Maîtrisez ces trois techniques et vous gagnez du temps sur toute l’épreuve.
:::

## Le taux de croissance

:::definition Taux de croissance
Le **taux de croissance** mesure la variation **en pourcentage** d’une grandeur entre deux périodes.
:::

:::formule Taux de croissance
$$
T = \frac{V_1 - V_0}{V_0} \times 100
$$

- $V_0$ : valeur de départ (période initiale) ;
- $V_1$ : valeur finale ;
- $T$ : taux, en **%**.
:::

:::formule Variante avec coefficient multiplicateur
$$
V_1 = V_0 \times k \qquad \text{avec} \qquad k = 1 + \frac{T}{100}
$$

Le **coefficient multiplicateur** $k$ traduit le taux en **facteur** : $T = +20 \% \Rightarrow k = 1{,}20$ ; $T = -15 \% \Rightarrow k = 0{,}85$.
:::

:::exemple Calcul type
Le PIB du Sénégal passe de 15 000 milliards à 16 500 milliards FCFA :
$$
T = \frac{16\,500 - 15\,000}{15\,000} \times 100 = \frac{1\,500}{15\,000} \times 100 = \mathbf{+10 \ \%}
$$
Coefficient multiplicateur : $k = 1{,}10$ — la valeur finale vaut **1,10 fois** la valeur initiale.
:::

:::remarque Règles de bon calcul
1. Toujours **poser la formule** avant de remplacer.
2. Le taux est **relatif à la base $V_0$** (jamais à $V_1$).
3. Signe **+** pour une hausse, **−** pour une baisse.
4. Trois taux consécutifs **ne se somment pas** : on **multiplie les coefficients** ($k_{total} = k_1 \times k_2 \times k_3$).
:::

:::erreur Attention
De +10 % puis −10 % ne revient pas à 0 % : $1{,}10 \times 0{,}90 = 0{,}99$ → on est à **−1 %** du point de départ. C’est la différence entre **arithmétique** et **géométrique** : au BAC, on raisonne en coefficients multiplicatifs.
:::

## L’indice

:::definition Indice
Un **indice** est une grandeur ramenée à une **base 100** : la période de référence vaut 100.
:::

:::formule Calcul d’un indice
$$
I_t = \frac{V_t}{V_0} \times 100
$$

- base $t = 0$ : $I_0 = 100$ ;
- $I_t > 100$ : hausse depuis la base ; $I_t < 100$ : baisse.
:::

:::formule Lien entre indice et taux
$$
T = I_t - 100 \qquad ; \qquad k = \frac{I_t}{100}
$$
:::

:::exemple Prix et salaires
L’indice des prix à la consommation (IPC) d’un pays passe de 100 (base N-1) à **108,5** :
- taux d’inflation = $108{,}5 - 100 = \mathbf{+8{,}5 \ \%}$ ;
- coefficient multiplicateur = $108{,}5 / 100 = 1{,}085$.

Si un salaire passe de 100 à 103 alors que les prix passent de 100 à 108,5, le salaire a suivi **moins vite** que les prix : le pouvoir d’achat a **baissé**.
:::

:::remarque Indices utiles pour le Sénégal
- **IPC** (indice des prix à la consommation) : mesure l’inflation, suivi par l’ANSD et la BEAC/BCEAO.
- **Indice de la production industrielle**.
- **Indice de la parité de pouvoir d’achat**.
:::

## La part relative

:::definition Part relative
La **part relative** d’un élément dans un ensemble est sa proportion, souvent exprimée en **%** :
:::

:::formule Part relative
$$
PR_i = \frac{v_i}{\sum v} \times 100
$$

$v_i$ : valeur de l’élément ; $\sum v$ : somme de tous les éléments.
:::

:::exemple Parts d’un PIB
Si l’agriculture vaut 1 800, l’industrie 2 400 et les services 5 800 (total 10 000) :
- agriculture : $(1\,800 / 10\,000) \times 100 = \mathbf{18 \ \%}$ ;
- industrie : $24 \ \%$ ; services : $58 \ \%$ ;
- contrôle : $18 + 24 + 58 = 100$ ✓.
:::

:::formule Somme des parts relatives
$$
\sum PR_i = 100 \ \%
$$

C’est le **contrôle obligatoire** : si la somme n’est pas 100, il y a erreur de calcul.
:::

## Passer de la valeur au volume

:::definition Valeur et volume
- La **valeur** intègre les **prix** : $V = p \times q$.
- Le **volume** ne retient que les **quantités** : c’est la valeur **déflationnée**, corrigée de l’inflation.
:::

:::formule Déflationner
$$
q = \frac{V}{p} \qquad ; \qquad \text{Volume}_t = \frac{V_t}{I_p(t)} \times 100
$$

$I_p(t)$ : indice des prix à la période $t$.
:::

:::formule Le triangle indissociable
$$
V = p \times q \qquad \Rightarrow \qquad \begin{cases} p = V / q \\ q = V / p \end{cases}
$$
:::

:::exemple Une hausse qui n’en est pas une
Les recettes d’une entreprise passent de 100 à 115 millions (T = +15 %), mais les prix ont augmenté de 12 % ($k_p = 1{,}12$) :
$$
\text{Volume réel} = \frac{1{,}15}{1{,}12} \approx 1{,}027 \Rightarrow \mathbf{+2{,}7 \ \% \ en\ volume}
$$
La hausse réelle n’est que de 2,7 % : l’essentiel de la progression est **inflationniste**. C’est le raisonnement à appliquer pour parler de **croissance réelle** vs **croissance nominale**.
:::

:::piege Le piège classique
Confondre **croissance nominale** (en valeur, prix compris) et **croissance réelle** (en volume, prix constants). Au BAC, « le PIB a augmenté de 5 % » doit toujours être précisé : **en valeur ou en volume ?**
:::

## Ce qu’il faut retenir

- Taux : $T = (V_1 - V_0)/V_0 \times 100$ ; coefficient $k = 1 + T/100$.
- Les taux **ne se somment pas** : on **multiplie les $k$**.
- Indice base 100 : $I_t = (V_t/V_0) \times 100$ ; $T = I_t - 100$.
- Part relative : $PR_i = v_i / \sum v \times 100$ ; somme = **100 %**.
- Valeur / volume : $V = p \times q$ ; déflationner = diviser par l’indice des prix.
- **Nominale vs réelle** : la différence, c’est les prix.
