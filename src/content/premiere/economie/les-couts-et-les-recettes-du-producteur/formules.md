## Les grandeurs de coût

:::formule Relations fondamentales
$$
CT = CF + CV \qquad ; \qquad CM = \frac{CT}{Q} \qquad ; \qquad Cm = \frac{\Delta CT}{\Delta Q}
$$
:::

| Grandeur | Définition | Exemple d’entreprise |
| --- | --- | --- |
| **Coût total (CT)** | somme de toutes les dépenses | toutes les dépenses du mois |
| **Coût fixe (CF)** | ne dépend pas de la production | loyer, assurances, impôts |
| **Coût variable (CV)** | varie avec la production | arachides, énergie, emballages |
| **Coût moyen (CM)** | coût d’une unité produite | FCFA par tonne |
| **Coût marginal (Cm)** | coût de l’unité supplémentaire | FCFA pour la tonne suivante |

:::remarque Coût fixe moyen : la dilution
$$
CMF = \frac{CF}{Q}
$$
Plus $Q$ augmente, plus le coût fixe moyen **baisse** : c’est l’avantage de la grande production. À 100 unités, un CF de 100 000 FCFA donne 1 000 FCFA/unité ; à 500 unités, seulement 200 FCFA/unité.
:::

## Les grandeurs de recette

:::formule Relations
$$
RT = P \times Q \qquad ; \qquad Rmoy = \frac{RT}{Q} = P \qquad ; \qquad Rmarg = \frac{\Delta RT}{\Delta Q}
$$
:::

| Grandeur | Définition | Remarque |
| --- | --- | --- |
| **Recette totale (RT)** | produit de la vente | $P \times Q$ |
| **Recette moyenne** | recette par unité vendue | égale au **prix** |
| **Recette marginale** | recette de l’unité supplémentaire | = $P$ si prix unique |

:::remarque Cas du prix unique
Si l’entreprise vend toutes ses unités au même prix, vendre une unité de plus rapporte exactement $P$ : $Rmarg = P$. Si elle doit dégraisser le prix pour vendre plus, $Rmarg < P$.
:::

## Tableau de référence type

:::formule Tableau à compléter (prix $P = 1\,500$ FCFA)
| $Q$ | $CF$ | $CV$ | $CT$ | $CM$ | $Cm$ | $RT$ | Profit |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 0 | 100 000 | 0 | 100 000 | — | — | 0 | −100 000 |
| 10 | 100 000 | 60 000 | 160 000 | 16 000 | 6 000 | 15 000 | −10 000 |
| 20 | 100 000 | 110 000 | 210 000 | 10 500 | 5 000 | 30 000 | 0 |
| 30 | 100 000 | 175 000 | 275 000 | 9 167 | 6 500 | 45 000 | −5 000 |
:::

:::remarque Lecture du tableau
- à $Q = 0$ : seule la perte des coûts fixes (100 000) ;
- le coût moyen chute fortement de 0 à 30 unités (dilution des coûts fixes) ;
- le coût marginal d’abord baisse puis remonte : c’est le **mécanisme des rendements décroissants**.
:::

## Coût marginal et coût moyen

:::formule Règles de liaison
$$
Cm < CM \Rightarrow CM \downarrow \qquad ; \qquad Cm > CM \Rightarrow CM \uparrow \qquad ; \qquad Cm = CM \Rightarrow CM \text{ minimal}
$$
:::

:::remarque Mémorisation
Le coût marginal est comme un **étudiant** qui entre dans une salle dont la moyenne est déjà connue : s’il est **en dessous** de la moyenne, il la fait **baisser** ; s’il est **au-dessus**, il la fait **monter** ; il la traverse à son minimum.
:::

:::erreur Erreurs fréquentes
- Affirmer que le coût marginal est toujours supérieur au coût moyen : **faux**, il est d’abord inférieur.
- Confondre les unités : $CM$ et $Cm$ sont en **FCFA/unité**, $CT$ et $RT$ en **FCFA**.
- Oublier que le coût marginal se calcule entre **deux niveaux** de production, pas sur une seule ligne.
:::

## La décision de production

:::formule Règle d’or
$$
\text{Produire tant que } Rmarg \geq Cm \qquad ; \qquad \text{Profit maximum quand } Rmarg = Cm
$$

$$
\pi = RT - CT
$$
:::

:::methode Décider en trois temps
1. Calculer $Rmarg$ et $Cm$ pour l’unité envisagée.
2. Si $Rmarg > Cm$ : cette unité **augmente** le profit → produire.
3. Si $Rmarg < Cm$ : elle **diminue** le profit → ne pas la produire.
4. Le profit est maximal au niveau où $Rmarg = Cm$ (ou au dernier niveau où $Rmarg > Cm$).
:::

:::exemple Décision chiffrée
Prix de vente 12 000 FCFA. Unité supplémentaire : $Cm = 9\,000$ FCFA.
$Rmarg = 12\,000 > 9\,000 = Cm$ → produire : le profit augmente de 3 000 FCFA.
Si le $Cm$ devenait 14 000 FCFA : $12\,000 < 14\,000$ → ne pas produire cette unité.
:::

## Méthode d’un exercice type

1. Classer $CF$ et $CV$ à partir de l’énoncé.
2. Remplir $CT$ ligne par ligne ($CF + CV$).
3. Calculer $CM = CT/Q$ (arrondi à 2 chiffres) et $Cm = \Delta CT / \Delta Q$.
4. Calculer $RT = P \times Q$ et le profit $\pi = RT - CT$.
5. Répondre à la question posée avec l’**interprétation** économique, pas seulement le chiffre.
