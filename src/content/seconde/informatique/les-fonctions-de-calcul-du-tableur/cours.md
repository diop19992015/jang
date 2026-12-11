---
titre: Les fonctions de calcul du tableur
accroche: Saisie, opérateurs et priorités, recopie des formules, fonctions SOMME, MOYENNE, MAX, MIN, NB et ARRONDI, pourcentages.
series: STEG
ordre: 2
duree: 45
demo: false
statut: publie
partie: Le tableur
objectifs:
  - Saisir des données et écrire une formule avec les opérateurs
  - Recopier une formule vers le bas
  - Utiliser les fonctions SOMME, MOYENNE, MAX, MIN, NB et ARRONDI
  - Calculer un pourcentage et une part
prerequis:
  - L’ordinateur et le système informatique
---

:::remarque Pourquoi ce chapitre ?
Le **tableur** (Excel, LibreOffice Calc) est l’outil de calcul du gestionnaire : relevés de notes, factures, suivi des ventes, état des stocks. Ce chapitre en pose les bases ; en Première, on ira plus loin avec les références absolues et les fonctions SI et RECHERCHEV. Les exemples utilisent la syntaxe française, avec le **point-virgule** entre les arguments.
:::

## La feuille de calcul

:::definition Cellule et plage
- Une **cellule** est l’intersection d’une **colonne** (A, B, C…) et d’une **ligne** (1, 2, 3…). Elle est désignée par sa référence : `C4`.
- Une **plage** est un ensemble de cellules contiguës : `B2:B10` (de B2 à B10).
- Un **classeur** contient plusieurs **feuilles**.
:::

Une cellule peut contenir du **texte**, un **nombre**, une **date** ou une **formule**.

## Les formules

Une formule commence toujours par **=**.

| Opérateur | Rôle | Exemple |
| --- | --- | --- |
| `+` | addition | `=B2+C2` |
| `-` | soustraction | `=B2-C2` |
| `*` | multiplication | `=B2*C2` |
| `/` | division | `=B2/C2` |
| `^` | puissance | `=B2^2` |
| `%` | pourcentage | `=B2*18%` |

:::piege Les priorités
Comme en mathématiques, la multiplication et la division passent avant l’addition et la soustraction. `=B2+C2/2` divise C2 par 2 puis ajoute B2. Pour la moyenne de deux notes, il faut des **parenthèses** : `=(B2+C2)/2`.
:::

## Recopier une formule

On écrit la formule dans la première ligne, puis on la **recopie vers le bas** en tirant la poignée de recopie (le petit carré en bas à droite de la cellule). Les références **s’adaptent** à chaque ligne : `=B2*C2` devient `=B3*C3`, puis `=B4*C4`…

## Les fonctions de calcul

| Fonction | Rôle | Exemple |
| --- | --- | --- |
| SOMME | total d’une plage | `=SOMME(D2:D15)` |
| MOYENNE | moyenne d’une plage | `=MOYENNE(B2:B40)` |
| MAX | plus grande valeur | `=MAX(B2:B40)` |
| MIN | plus petite valeur | `=MIN(B2:B40)` |
| NB | nombre de cellules contenant un nombre | `=NB(B2:B40)` |
| ARRONDI | arrondir à n décimales | `=ARRONDI(E2;2)` |

:::exemple Suivi des ventes d’une boutique
| | A | B | C | D |
| --- | --- | --- | --- | --- |
| 1 | Article | Quantité | Prix unitaire | Montant |
| 2 | Sac de riz | 12 | 18 500 | `=B2*C2` |
| 3 | Bidon d’huile | 8 | 21 000 | `=B3*C3` |
| 4 | Sac de sucre | 5 | 32 000 | `=B4*C4` |
| 5 | **Total** | | | `=SOMME(D2:D4)` |

Résultats : 222 000 ; 168 000 ; 160 000 ; total 550 000.
:::

## Pourcentages et parts

- Une **part** en pourcentage : `=D2/D5` puis format **pourcentage** (D2 représente 222 000 / 550 000 ≈ 40 % du total).
- Une **augmentation** de 10 % : `=C2*(1+10%)`.
- Une **remise** de 5 % : `=D2*(1-5%)`.

:::erreur Erreurs classiques
- Oublier le **=** : la formule reste du texte.
- Oublier les **parenthèses** dans une moyenne.
- Taper les nombres avec des espaces ou des unités (« 18 500 F ») : le tableur les prend pour du texte et ne calcule plus.
- Écrire une virgule au lieu d’un point-virgule entre les arguments.
:::
