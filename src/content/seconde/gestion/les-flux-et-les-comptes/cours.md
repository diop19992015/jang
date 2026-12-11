---
titre: Les flux et les comptes
accroche: Chaque opération a une origine et une destination : la partie double, le débit, le crédit et le solde d’un compte.
series: STEG
ordre: 2
duree: 40
demo: false
statut: publie
partie: Initiation à la comptabilité
objectifs:
  - Analyser une opération en flux (origine, destination)
  - Appliquer le principe de la partie double
  - Faire fonctionner un compte d’actif, de passif, de charges et de produits
  - Calculer le solde d’un compte
prerequis:
  - L’entreprise et son patrimoine (actif, passif)
---

## Les flux

:::definition Flux
Un **flux** est un mouvement de valeur entre deux éléments : quand l’entreprise achète des marchandises par chèque, la valeur **sort** de la banque (origine) et **entre** dans les marchandises (destination).
:::

## La partie double

:::definition Partie double
Toute opération touche **au moins deux comptes** : on **débite** le compte qui reçoit (destination, emploi) et on **crédite** le compte qui donne (origine, ressource). Le total des débits est toujours égal au total des crédits.
:::

:::formule Règle d’or
$$
\text{Total des débits} = \text{Total des crédits}
$$
:::

## Le compte

:::definition Compte
Un **compte** est un tableau à deux colonnes qui suit un élément du patrimoine ou de l’activité : à gauche le **débit**, à droite le **crédit**. On le représente souvent en **T**.
:::

:::formule Solde
$$
\text{Solde} = \text{Total des débits} - \text{Total des crédits}
$$
Solde **débiteur** si les débits l’emportent, **créditeur** dans le cas contraire.
:::

## Le fonctionnement des comptes

| Type de compte | Augmentation | Diminution | Solde habituel |
| --- | --- | --- | --- |
| Actif (banque, matériel, stocks, clients) | débit | crédit | débiteur |
| Passif (capital, emprunt, fournisseurs) | crédit | débit | créditeur |
| Charges (achats, loyers, salaires) | débit | | débiteur |
| Produits (ventes, commissions reçues) | crédit | | créditeur |

:::exemple Analyse de trois opérations
1. Achat de marchandises par chèque, 400 000 F : on débite **Achats de marchandises** (charge), on crédite **Banque**.
2. Vente de marchandises au comptant, en espèces, 650 000 F : on débite **Caisse**, on crédite **Ventes de marchandises** (produit).
3. Remboursement d’une partie de l’emprunt par chèque, 200 000 F : on débite **Emprunt** (la dette diminue), on crédite **Banque**.
:::

:::exemple Compte Banque
Solde initial : 900 000 F (débit). Opérations : achat par chèque 400 000 F ; remboursement 200 000 F ; versement d’un client 300 000 F.

| Débit | | Crédit | |
| --- | --- | --- | --- |
| Solde initial | 900 000 | Achat | 400 000 |
| Versement client | 300 000 | Remboursement | 200 000 |
| **Total** | **1 200 000** | **Total** | **600 000** |

Solde débiteur : $1\,200\,000 - 600\,000 = 600\,000$ F.
:::

:::erreur Erreurs classiques
- Croire que « débit » veut dire « dette » : en comptabilité, débit signifie simplement **colonne de gauche**.
- Débiter la banque lors d’un paiement : l’argent **sort**, on **crédite** la banque.
:::
