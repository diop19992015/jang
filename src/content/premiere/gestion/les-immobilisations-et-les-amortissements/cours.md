---
titre: Les immobilisations et les amortissements
accroche: Coût d’acquisition, amortissement linéaire et dégressif, plan d’amortissement, dotation et cession d’une immobilisation.
series: STEG
ordre: 3
duree: 55
demo: false
statut: publie
partie: Travaux de fin d’exercice
objectifs:
  - Déterminer le coût d’acquisition d’une immobilisation
  - Établir un plan d’amortissement linéaire avec prorata temporis
  - Établir un plan d’amortissement dégressif
  - Enregistrer la dotation et la cession d’une immobilisation
prerequis:
  - Les classes 2 et 6 du plan comptable SYSCOHADA
  - Les pourcentages
---

## Les immobilisations

:::definition Immobilisation
Une **immobilisation** est un bien destiné à **rester durablement** dans l’entreprise : terrain, bâtiment, matériel, matériel de transport, mobilier. Elle s’enregistre en **classe 2**.
:::

:::formule Coût d’acquisition
$$
\text{Coût d'acquisition} = \text{Prix d'achat net} + \text{Frais accessoires (transport, installation, droits)}
$$
La TVA **récupérable** n’en fait pas partie : elle va au compte 4451 TVA récupérable sur immobilisations.
:::

## L’amortissement

:::definition Amortissement
L’**amortissement** constate la **perte de valeur** d’une immobilisation due à l’usage, au temps ou à l’obsolescence. Il répartit son coût sur sa **durée d’utilisation**. Les terrains ne s’amortissent pas.
:::

:::definition Valeur nette comptable
$$
\text{VNC} = \text{Valeur d'origine} - \text{Amortissements cumulés}
$$
:::

## L’amortissement linéaire

:::formule Annuité linéaire
$$
\text{Taux} = \frac{100}{n} \qquad \text{Annuité} = \text{Valeur d'origine} \times \text{Taux}
$$
La première et la dernière annuité sont calculées **prorata temporis**, à partir de la date de **mise en service**.
:::

:::exemple Plan d’amortissement linéaire
Matériel de 6 000 000 F mis en service le 1er avril N, durée 5 ans. Taux : 20 % ; annuité pleine : 1 200 000 F. Exercice N : 9 mois.

| Exercice | Base | Annuité | Cumul | VNC |
| --- | --- | --- | --- | --- |
| N (9 mois) | 6 000 000 | 900 000 | 900 000 | 5 100 000 |
| N+1 | 6 000 000 | 1 200 000 | 2 100 000 | 3 900 000 |
| N+2 | 6 000 000 | 1 200 000 | 3 300 000 | 2 700 000 |
| N+3 | 6 000 000 | 1 200 000 | 4 500 000 | 1 500 000 |
| N+4 | 6 000 000 | 1 200 000 | 5 700 000 | 300 000 |
| N+5 (3 mois) | 6 000 000 | 300 000 | 6 000 000 | 0 |
:::

## L’amortissement dégressif

Il amortit davantage les premières années. Il est réservé à certains biens neufs et suit les règles fiscales.

:::formule Taux dégressif
$$
\text{Taux dégressif} = \text{Taux linéaire} \times \text{Coefficient}
$$
Coefficients usuels : 1,5 (durée de 3 ou 4 ans), 2 (5 ou 6 ans), 2,5 (plus de 6 ans). L’annuité s’applique à la **VNC** du début d’exercice, prorata en **mois** la première année.
:::

:::methode Passage au linéaire
Chaque année, on compare l’annuité dégressive à l’annuité linéaire calculée sur la **VNC restante** divisée par le **nombre d’années restantes**. Dès que la linéaire est supérieure ou égale, on la retient jusqu’à la fin.
:::

:::exemple Plan dégressif
Machine de 4 000 000 F acquise le 1er janvier N, durée 5 ans. Taux : $20\,\% \times 2 = 40\,\%$.

| Exercice | VNC début | Dégressif | Linéaire restant | Annuité | VNC fin |
| --- | --- | --- | --- | --- | --- |
| N | 4 000 000 | 1 600 000 | 800 000 | 1 600 000 | 2 400 000 |
| N+1 | 2 400 000 | 960 000 | 600 000 | 960 000 | 1 440 000 |
| N+2 | 1 440 000 | 576 000 | 480 000 | 576 000 | 864 000 |
| N+3 | 864 000 | 345 600 | 432 000 | 432 000 | 432 000 |
| N+4 | 432 000 | | 432 000 | 432 000 | 0 |
:::

## L’enregistrement

:::exemple Dotation de l’exercice N (plan linéaire)
| Débit | Crédit | Montant |
| --- | --- | --- |
| 681 Dotations aux amortissements d’exploitation | | 900 000 |
| | 284 Amortissements du matériel | 900 000 |
:::

## La cession d’une immobilisation

:::methode Trois écritures
1. **Compléter** l’amortissement jusqu’à la date de cession (681 / 284).
2. **Sortir** le bien de l’actif : débit 284 (amortissements cumulés) et 812 **Valeur comptable des cessions** (la VNC), crédit 24 (valeur d’origine).
3. **Constater** le prix de cession : débit 485 **Créances sur cessions d’immobilisations** (ou 521), crédit 822 **Produits des cessions d’immobilisations**.
:::

:::formule Plus ou moins-value
$$
\text{Résultat de cession} = \text{Prix de cession} - \text{VNC}
$$
Les comptes 812 et 822 sont des comptes **hors activités ordinaires (HAO)**.
:::

:::erreur Erreurs classiques
- Oublier le **prorata** de la première année.
- Appliquer le taux dégressif à la valeur d’origine chaque année : il s’applique à la **VNC**.
- Oublier le complément de dotation avant la sortie du bien cédé.
:::
