---
titre: La méthode des coûts complets
accroche: Charges incorporables, tableau de répartition des charges indirectes et coût de l’unité d’œuvre.
series: STEG
ordre: 1
duree: 50
coefficient: 6
demo: false
statut: publie
partie: Comptabilité analytique
source: https://officedubac.sn/wp-content/uploads/2024/10/Epreuve-Gestion-compt-STEG.pdf
objectifs:
  - Passer des charges de la comptabilité générale aux charges incorporables
  - Distinguer charges directes et charges indirectes
  - Achever un tableau de répartition (répartition primaire et secondaire)
  - Calculer le nombre et le coût des unités d’œuvre
prerequis:
  - Le compte de résultat SYSCOHADA (classes 6 et 7)
  - Les pourcentages et la règle de trois
---

:::remarque À quoi ça sert au BAC ?
Le premier dossier de l’épreuve de **gestion comptable et financière** (coefficient 6) commence presque toujours par un **tableau de répartition des charges indirectes** à achever. C’est la base de tous les coûts qui suivent : une erreur ici se propage jusqu’au résultat analytique.
:::

## Pourquoi une comptabilité analytique ?

La comptabilité générale donne **un seul résultat** pour toute l’entreprise. Elle ne dit pas quel produit est rentable. La **comptabilité analytique** (ou comptabilité de gestion) découpe les charges pour calculer le **coût** et le **résultat** de chaque produit, de chaque commande ou de chaque activité.

:::definition Coût
Un **coût** est une somme de charges relatives à un élément (un produit, une fonction, une étape) à un stade donné : coût d’achat, coût de production, coût de revient.
:::

:::definition Méthode des coûts complets
On incorpore **toutes** les charges, directes et indirectes, au coût des produits. On obtient le **coût de revient complet** et le **résultat analytique** de chaque produit.
:::

## Des charges de la comptabilité générale aux charges incorporables

Toutes les charges de la comptabilité générale ne vont pas dans les coûts, et la comptabilité analytique en ajoute d’autres.

:::formule Charges incorporées aux coûts
$$
\text{Charges incorporables} = \text{Charges de la comptabilité générale} - \text{Charges non incorporables} + \text{Charges supplétives}
$$
:::

- **Charges non incorporables** : charges sans lien avec l’activité normale. Exemples : charges hors activités ordinaires (HAO), amendes et pénalités, dotations exceptionnelles.
- **Charges supplétives** : charges qui n’apparaissent pas en comptabilité générale mais qui ont un coût économique. Exemples : la **rémunération des capitaux propres** à un taux donné, la **rémunération de l’exploitant** d’une entreprise individuelle.

:::exemple Calcul des charges incorporables
Charges de la comptabilité générale : 9 400 000 F, dont 150 000 F d’amendes. Rémunération des capitaux propres : 12 000 000 F au taux de 10 % par an, pour un mois.

Charges supplétives du mois : $12\,000\,000 \times 10\,\% \times \dfrac{1}{12} = 100\,000$ F.

Charges incorporables : $9\,400\,000 - 150\,000 + 100\,000 = 9\,350\,000$ F.
:::

## Charges directes et charges indirectes

:::definition Charge directe
Une charge **directe** se rattache **sans calcul intermédiaire** à un seul coût. Exemples : la matière première consommée par un produit, la main-d’œuvre directe (MOD) payée à l’heure sur ce produit.
:::

:::definition Charge indirecte
Une charge **indirecte** concerne **plusieurs** coûts. Il faut la **répartir** avant de l’imputer. Exemples : le loyer de l’usine, l’électricité, le salaire du chef d’atelier.
:::

Les charges indirectes passent par un **tableau de répartition** organisé en **centres d’analyse** (ou sections).

## Le tableau de répartition

:::definition Centres d’analyse
- **Centres auxiliaires** : ils travaillent pour les autres centres (administration, entretien, énergie, gestion du personnel).
- **Centres principaux** : ils travaillent directement pour les produits (approvisionnement, ateliers de production, distribution).
:::

Le tableau se remplit en trois temps.

1. **Répartition primaire** : on ventile les charges indirectes entre **tous** les centres, selon des clés données (pourcentages).
2. **Répartition secondaire** : on vide les **centres auxiliaires** dans les centres principaux (et parfois dans d’autres centres auxiliaires), toujours selon des clés.
3. **Imputation** : le total de chaque centre principal est divisé par son **nombre d’unités d’œuvre**.

:::methode Vider les centres auxiliaires
- **En cascade** : on vide d’abord le centre auxiliaire qui reçoit le moins des autres. Un centre vidé ne reçoit plus rien.
- **Prestations réciproques** : deux centres auxiliaires se rendent service mutuellement. On pose un **système de deux équations** dont les inconnues sont les totaux à répartir.
:::

:::formule Prestations réciproques (deux centres X et Y)
$$
\begin{cases}
X = \text{total primaire de X} + a\,\%\ \text{de } Y \\
Y = \text{total primaire de Y} + b\,\%\ \text{de } X
\end{cases}
$$
On résout le système, puis on répartit $X$ et $Y$ **en entier** selon les clés.
:::

:::piege Le contrôle des totaux
Après la répartition secondaire, les centres auxiliaires doivent être à **zéro**, et la somme des centres principaux doit être **égale** au total des charges indirectes. Fais toujours ce contrôle : il rapporte des points et révèle les erreurs.
:::

## Unité d’œuvre et coût de l’unité d’œuvre

:::definition Unité d’œuvre
L’**unité d’œuvre** mesure l’activité d’un centre principal : le kilogramme de matière achetée (approvisionnement), l’heure de main-d’œuvre directe ou l’heure machine (ateliers), 1 000 F de chiffre d’affaires (distribution).
:::

:::formule Coût de l’unité d’œuvre
$$
\text{Coût de l'unité d'œuvre} = \frac{\text{Total secondaire du centre}}{\text{Nombre d'unités d'œuvre}}
$$
:::

Quand l’unité d’œuvre est exprimée en valeur (1 000 F de chiffre d’affaires), on parle de **taux de frais**.

:::exemple Taux de frais de distribution
Total du centre distribution : 90 600 F. Chiffre d’affaires : 4 530 000 F, soit 4 530 unités de 1 000 F.

Coût de l’unité d’œuvre : $\dfrac{90\,600}{4\,530} = 20$ F par 1 000 F de chiffre d’affaires.
:::

:::erreur Erreurs classiques
- Oublier d’ajouter la part reçue d’un autre centre auxiliaire avant de répartir.
- Répartir les pourcentages sur le total **primaire** au lieu du total **après prestations reçues**.
- Arrondir trop tôt : garde les décimales jusqu’au coût de l’unité d’œuvre.
:::
