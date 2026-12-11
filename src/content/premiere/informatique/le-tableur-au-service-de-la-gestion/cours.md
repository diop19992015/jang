---
titre: Le tableur au service de la gestion
accroche: Cellules et formules, références relatives et absolues, fonctions SOMME, MOYENNE, SI et RECHERCHEV, graphiques.
series: STEG
ordre: 1
duree: 45
demo: false
statut: publie
partie: Outils de gestion
objectifs:
  - Écrire une formule de calcul dans un tableur
  - Choisir entre référence relative et référence absolue
  - Utiliser les fonctions SOMME, MOYENNE, MAX, MIN, SI et RECHERCHEV
  - Choisir un graphique adapté
prerequis:
  - Les pourcentages
---

:::remarque Pourquoi le tableur ?
Factures, états de paie, tableaux d’amortissement, suivi des stocks : en gestion, presque tous les calculs répétitifs se font avec un **tableur** (Excel, LibreOffice Calc). Les exemples ci-dessous utilisent la syntaxe française, avec le **point-virgule** comme séparateur.
:::

## Cellules et formules

:::definition Cellule
La feuille de calcul est une grille de **colonnes** (A, B, C…) et de **lignes** (1, 2, 3…). Leur intersection est une **cellule**, désignée par sa **référence** : B3 est la cellule de la colonne B, ligne 3. Une **plage** est un ensemble de cellules : `B2:B10`.
:::

Une **formule** commence toujours par le signe **=** :
- `=B2*C2` (quantité × prix unitaire) ;
- `=D2*18%` (TVA à 18 % au Sénégal) ;
- `=D2+E2` (montant TTC).

## Références relatives et absolues

:::definition Référence relative et absolue
- Une référence **relative** (B2) **s’adapte** quand on recopie la formule : recopiée une ligne plus bas, `=B2*C2` devient `=B3*C3`.
- Une référence **absolue** (`$B$1`) **reste fixe** quand on recopie : on l’utilise pour une valeur commune à toutes les lignes, comme un taux.
:::

:::exemple Taux de TVA dans une cellule
Si le taux de TVA (18 %) est saisi en B1, la formule de la ligne 4 est `=D4*$B$1`. Recopiée vers le bas, elle devient `=D5*$B$1`, `=D6*$B$1`… : le prix change, le taux reste celui de B1.
:::

## Les fonctions usuelles

| Fonction | Rôle | Exemple |
| --- | --- | --- |
| SOMME | additionner une plage | `=SOMME(E2:E20)` |
| MOYENNE | moyenne d’une plage | `=MOYENNE(C2:C30)` |
| MAX, MIN | plus grande, plus petite valeur | `=MAX(C2:C30)` |
| NB | compter les cellules contenant un nombre | `=NB(C2:C30)` |
| SI | test logique | `=SI(C2>=10;"Admis";"Ajourné")` |
| RECHERCHEV | chercher une valeur dans un tableau | `=RECHERCHEV(A2;$H$2:$I$50;2;FAUX)` |

:::definition La fonction SI
`=SI(condition;valeur_si_vrai;valeur_si_faux)`

Exemple de remise : 5 % si le montant dépasse 500 000 F, sinon 0 :
`=SI(D2>500000;D2*5%;0)`
:::

:::definition La fonction RECHERCHEV
`=RECHERCHEV(valeur_cherchée;table;numéro_de_colonne;FAUX)`

Elle cherche la valeur dans la **première colonne** de la table et renvoie la valeur de la colonne indiquée sur la même ligne. Avec **FAUX**, elle exige une correspondance **exacte**. La table s’écrit en références **absolues** pour pouvoir recopier la formule.
:::

## Les graphiques

| Besoin | Graphique |
| --- | --- |
| comparer des valeurs (ventes par produit) | histogramme (colonnes) |
| montrer une évolution dans le temps | courbe |
| montrer une répartition (parts d’un total) | secteurs (camembert) |

:::erreur Erreurs classiques
- Oublier le signe **=** : la formule s’affiche comme du texte.
- Recopier une formule utilisant un taux sans le `$` : la référence glisse sur une cellule vide.
- Utiliser des virgules au lieu des **points-virgules** entre les arguments dans la version française.
:::
