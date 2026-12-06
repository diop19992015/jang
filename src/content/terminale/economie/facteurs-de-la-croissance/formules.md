## Les formules du chapitre

:::formule Production et facteurs
$$
Y = f(K,\ L,\ A)
$$

$Y$ : production · $K$ : capital · $L$ : travail · $A$ : niveau de technique (progrès technique).
:::

:::formule Accumulation du capital
$$
K_t = K_{t-1} + I_t - D_t
$$

- $I_t$ : investissement de l'année (formation brute de capital fixe) ;
- $D_t$ : dépréciation (usure, obsolescence) ;
- le stock de capital **augmente** seulement si $I_t > D_t$.
:::

:::formule Méthode de Solow (décomposition de la croissance)
$$
\frac{\Delta Y}{Y} = \alpha \times \frac{\Delta K}{K} + \beta \times \frac{\Delta L}{L} + R
$$

| Notation | Signification | Valeur usuelle |
| --- | --- | --- |
| $\Delta Y / Y$ | taux de croissance de la production | donné |
| $\Delta K / K$ | taux d'accumulation du capital | donné |
| $\Delta L / L$ | taux de croissance du travail | donné |
| $\alpha$ | élasticité (part) du capital | ≈ 0,3 |
| $\beta$ | élasticité (part) du travail | ≈ 0,7 |
| $R$ | facteur résiduel (progrès technique) | à calculer |
:::

:::formule Productivité du travail
$$
p_L = \frac{Y}{L} \qquad \text{et} \qquad \frac{\Delta p_L}{p_L} \approx \frac{\Delta Y}{Y} - \frac{\Delta L}{L}
$$

La productivité augmente quand la production progresse **plus vite** que les heures travaillées.
:::

:::formule Croissance par habitant (rappel)
$$
g_{\text{PIB/hab}} \approx g_{\text{PIB}} - g_{\text{population}}
$$
:::

## Exemple d'application complet

:::exemple Économie de Djoumul (pays fictif) : où vient la croissance ?
En 2024, la production de Djoumul croît de **5 %**. Sur la même année :
- le stock de capital augmente de **6 %**, avec $\alpha = 0{,}3$ ;
- les heures de travail augmentent de **2 %**, avec $\beta = 0{,}7$.

**Étape 1 — Contribution du capital :**
$$
\alpha \times \frac{\Delta K}{K} = 0{,}3 \times 6 = \mathbf{1{,}8 \ point}
$$

**Étape 2 — Contribution du travail :**
$$
\beta \times \frac{\Delta L}{L} = 0{,}7 \times 2 = \mathbf{1{,}4 \ point}
$$

**Étape 3 — Facteur résiduel (progrès technique) :**
$$
R = 5 - 1{,}8 - 1{,}4 = \mathbf{1{,}8 \ point}
$$

**Lecture :** sur les 5 points de croissance, **1,8 vient du capital**, **1,4 du travail** et **1,8 du progrès technique**. Le facteur résiduel explique **36 %** de la croissance ($1{,}8/5$) : il faut donc investir dans la recherche, la formation et l'organisation.
:::

:::exemple Cas du Sénégal
Si le PIB sénégalais croît de 5 % alors que la main-d'œuvre active croît de 3 % (démographie) et le capital de 6 % environ (infrastructures, IDE), le résidu vaut $R = 5 - 0{,}3 \times 6 - 0{,}7 \times 3 = 5 - 1{,}8 - 2{,}1 = \mathbf{1{,}1}$ point. Le **travail** reste le premier contributeur grâce à la population jeune : c'est le dividende démographique — à condition que les actifs trouvent des emplois productifs.
:::

## Méthode de résolution

1. Lire la question : cherche-t-on le **résidu**, une **contribution** ou un **taux de productivité** ?
2. Identifier toutes les données : taux de production, taux de capital, taux de travail, $\alpha$, $\beta$.
3. Poser la formule en **remplaçant par les taux en points** (4 % = 4, pas 0,04 dans un calcul en points).
4. Calculer chaque contribution **séparément**, puis le résidu par soustraction.
5. **Interpréter** : qui explique le plus ? extensive ou intensive ? donner un exemple.

:::erreur Erreurs fréquentes
- Utiliser 0,04 au lieu de 4 pour « 4 % » : les contributions s'expriment en **points de pourcentage**.
- Calculer $R = \alpha g_K + \beta g_L - g_Y$ (sens inversé) : le résidu est ce qui **reste après** la soustraction.
- Oublier $\beta$ et traiter la croissance du travail comme pondérée par 1.
- Confondre $I$ (investissement, flux) et $K$ (capital, stock).
:::

:::remarque Vérification
Dans l'exemple : $1{,}8 + 1{,}4 + 1{,}8 = 5$ points ✓ — la somme des trois contributions doit toujours **retrouver exactement** le taux de croissance donné.
:::
