## Taux de croissance et coefficient multiplicateur

:::formule Formules principales
$$
T = \frac{V_1 - V_0}{V_0} \times 100
$$

$$
k = 1 + \frac{T}{100} \qquad ; \qquad V_1 = V_0 \times k \qquad ; \qquad V_0 = \frac{V_1}{k}
$$
:::

:::formule Tableau de conversion
| $T$ | $k$ |
| --- | --- |
| +5 % | 1,05 |
| +10 % | 1,10 |
| +25 % | 1,25 |
| −8 % | 0,92 |
| −100 % | 0 (disparition) |
:::

:::remarque Succession de taux
$$
k_{total} = k_1 \times k_2 \times \dots \times k_n \qquad ; \qquad T_{total} = (k_{total} - 1) \times 100
$$
Exemple : +10 % puis −10 % → $1{,}10 \times 0{,}90 = 0{,}99$ → **−1 %**, pas 0 %. Jamais additionner les taux.
:::

:::erreur Pièges
1. Base fausse : toujours le **premier** terme ($V_0$).
2. Omettre $\times 100$ → résultat en fraction au lieu de %.
3. Dire « +150 000 FCFA » au lieu d’un **taux** quand on demande un taux.
:::

## Indice base 100

:::formule Calcul et liens
$$
I_t = \frac{V_t}{V_0} \times 100
$$

$$
T = I_t - 100 \qquad ; \qquad k = \frac{I_t}{100} \qquad ; \qquad V_t = V_0 \times \frac{I_t}{100}
$$
:::

:::formule Re-base d’un indice
Si la base change de N-1 à N :
$$
I_t^{(nouvelle)} = \frac{I_t^{(ancienne)}}{I_{\text{base}}^{(ancienne)}} \times 100
$$
:::

:::exemple Lecture rapide
| Indice | Taux depuis la base | Sens |
| --- | --- | --- |
| 100 | 0 % | référence |
| 112 | +12 % | hausse |
| 95,5 | −4,5 % | baisse |
| 103,2 | +3,2 % | légère hausse |
:::

## Parts relatives

:::formule Calcul
$$
PR_i = \frac{v_i}{v_1 + v_2 + \dots + v_n} \times 100 \qquad \text{avec} \qquad \sum PR_i = 100
$$
:::

:::formule Tableau type
| Branche | Valeur | Part relative |
| --- | --- | --- |
| Agriculture | 1 800 | 18 % |
| Industrie | 2 400 | 24 % |
| Services | 5 800 | 58 % |
| **Total** | **10 000** | **100 %** ✓ |
:::

:::remarque Variante « part du plus grand »
Si on demande la part de l’agriculture **par rapport au plus grand secteur** :
$$
\frac{1\,800}{5\,800} \times 100 \approx 31 \%
$$
Lire attentivement la **question** : « dans le total » ou « par rapport à X » ?
:::

## Valeur et volume

:::formule Le triangle
$$
V = p \times q \qquad \Rightarrow \qquad p = \frac{V}{q} \quad ; \quad q = \frac{V}{p}
$$

$$
\text{Volume réel} = \frac{k_{\text{valeur}}}{k_{\text{prix}}} \qquad ; \qquad \text{Valeur nominale} = k_{\text{volume}} \times k_{\text{prix}}
$$
:::

:::formule Méthode de déflation
1. Calculer $k_{\text{valeur}} = 1 + T_V/100$ (la grandeur observée).
2. Calculer $k_{\text{prix}} = 1 + T_p/100$ (l’indice des prix).
3. Diviser : $k_{\text{réel}} = k_{\text{valeur}} / k_{\text{prix}}$.
4. $T_{\text{réel}} = (k_{\text{réel}} - 1) \times 100$.
:::

:::exemple Exercice corrigé en raccourci
Recettes +20 %, prix +15 % :
$$
k_{réel} = \frac{1{,}20}{1{,}15} \approx 1{,}043 \Rightarrow \mathbf{+4{,}3 \ \% \ en\ volume}
$$
:::

:::remarque Quand l’utiliser
Toujours quand un énoncé donne **deux séries** (valeur et indice des prix) et demande « la variation **réelle** », « en volume » ou « à prix constants ». Ignorer la déflation est la faute qui coûte le plus de points dans les questions d’analyse chiffrées.
:::

## Fiches mémo express

| Besoin | Formule |
| --- | --- |
| Taux | $(V_1 - V_0)/V_0 \times 100$ |
| Valeur finale | $V_0 \times k$ |
| Indice | $V_t/V_0 \times 100$ |
| Taux depuis indice | $I - 100$ |
| Part | $v_i/\sum v \times 100$ |
| Volume réel | $k_V / k_p$ |
| 3 taux successifs | $k_1 \times k_2 \times k_3$ |
