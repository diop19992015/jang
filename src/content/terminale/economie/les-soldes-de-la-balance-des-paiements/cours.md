---
titre: Les soldes de la balance des paiements
accroche: Soldes commercial, des opérations courantes, de base et position monétaire extérieure.
series: L2, STEG
ordre: 8
duree: 40
demo: false
statut: publie
partie: Chapitre 2 — La mondialisation des échanges
source: https://unesdoc.unesco.org/ark:/48223/pf0000191121
objectifs:
  - Calculer la balance commerciale et le solde des opérations courantes
  - Définir la balance de base et le solde global
  - Interpréter la variation de la position monétaire extérieure
  - Résoudre un exercice de soldes sur tableau type BAC
prerequis:
  - Structure de la balance des paiements (Chapitre 7)
  - Calcul de soldes (crédits − débits) et de pourcentages
  - Notions de réserves de change et de monnaie internationale
---

:::remarque À quoi ça sert au BAC ?
C'est **le** chapitre calcul du programme : chaque année, un exercice demande « Calculez la balance commerciale, puis le solde des opérations courantes, puis interprétez ». Quatre soldes seulement à maîtriser, dans l'ordre, avec l'interprétation associée : c'est des points acquis si la méthode est appliquée.
:::

## Les quatre soldes

:::formule L'architecture des soldes
$$
\text{Balance commerciale} \subset \text{Solde des opérations courantes} \subset \text{Balance de base} \subset \text{Solde global}
$$

Chaque solde **englobe** le précédent : c'est une addition de lignes.
:::

### La balance commerciale

:::definition Balance commerciale
La **balance commerciale** est la différence entre les **exportations** et les **importations de biens** (marchandises) d'un pays.
:::

:::formule Balance commerciale
$$
BC = X_{\text{biens}} - M_{\text{biens}}
$$

- $BC > 0$ : **excédent** commercial (on exporte plus qu'on n'importe) ;
- $BC < 0$ : **déficit** commercial ;
- $BC = 0$ : balance équilibrée.
:::

:::exemple Le cas du Sénégal
Le Sénégal importe des carburants, des machines et des denrées alimentaires (riz, sucre) et exporte du poisson, de l'arachide, des phosphates et du pétrole. La balance commerciale est souvent **déficitaire** : le pays achète plus de biens qu'il n'en vend, la différence étant comblée par les services (transferts, tourisme), l'aide et les capitaux.
:::

### Le solde des opérations courantes

:::definition Solde des opérations courantes
Le **solde des opérations courantes** (ou balance des transactions courantes) agrège la balance commerciale avec les soldes des **services**, des **revenus primaires** et des **transferts courants**.
:::

:::formule Solde courant
$$
SC = BC + \text{Services} + \text{Revenus primaires} + \text{Transferts courants}
$$
:::

:::exemple Lecture
Si $BC = -2\,500$, services $= +600$, revenus $= -600$, transferts $= +1\,200$ (milliards FCFA) :
$$
SC = -2\,500 + 600 - 600 + 1\,200 = \mathbf{-1\,300}
$$
Le pays est **déficitaire** sur ses transactions courantes : sa consommation et son investissement dépassent sa production.
:::

### La balance de base

:::definition Balance de base
La **balance de base** mesure la capacité du pays à financer son commerce extérieur **sans recourir aux capitaux à court terme** : elle agrège le solde courant avec les **capitaux à long terme** (investissements directs, emprunts à long terme) — les capitaux spéculatifs et les réserves étant exclus.
:::

:::formule Balance de base
$$
BB = SC + \text{Capitaux à long terme nets}
$$

- $BB > 0$ : le pays finance durablement ses échanges ;
- $BB < 0$ : il dépend de capitaux **instables**.
:::

:::remarque Pourquoi exclure les capitaux à court terme ?
Les capitaux à court terme (dépôts, titres, prêts bancaires rapides) peuvent **changer de pays en quelques heures** : les inclure masquerait la vulnérabilité réelle. La balance de base isole les **flux durables** : IDE et emprunts à long terme.
:::

### Le solde global

:::definition Solde global
Le **solde global** (ou solde de la balance des paiements) est le résultat de **tous** les comptes, erreurs et omissions comprises. En théorie, il est **égal à zéro** : toute ressource entrante correspond à une utilisation.
:::

:::formule Solde global
$$
SG = SC + \text{Capitaux à long terme} + \text{Capitaux à court terme} + E\&O = 0 \ \text{(théorie)}
$$

En pratique, on interprète la **variation de la position monétaire extérieure** :
$$
\Delta PME = -SG_{\text{hors réserves}}
$$
:::

## La position monétaire extérieure

:::definition Position monétaire extérieure
La **position monétaire extérieure** (PME) est le **solde des avoirs et dettes** d'un pays envers le reste du monde à un instant donné : réserves de change, dépôts à l'étranger, prêts consentis, moins les dettes envers l'étranger. C'est un **stock**.
:::

:::formule Variation de la position monétaire extérieure
$$
\Delta PME = \text{entrées de capitaux} - \text{sorties de capitaux} \ (\text{hors réserves})
$$

- $\Delta PME > 0$ : la position **s'améliore** (le pays accumule des avoirs nets) ;
- $\Delta PME < 0$ : la position **se dégrade** (le pays utilise ses réserves ou s'endette) ;
- $\Delta PME = 0$ : la position est **stable**.
:::

:::erreur Attention — stock ou flux ?
- la **balance des paiements** est un **flux** (une année de mouvements) ;
- la **position monétaire extérieure** est un **stock** (situation à un instant) ;
- la **variation** de la PME est donc un flux : c'est le pont entre les deux.
:::

:::exemple Le Sénégal et la zone franc
Le Sénégal partage ses réserves de change avec la **BCEAO** (15 pays de l'UEMOA) : les réserves de la zone franc servent à garantir la parité du franc CFA. Une amélioration de la PME signifie que la zone accumule des avoirs (utiles face aux chocs), une dégradation signifie qu'elle utilise ses réserves pour financer ses importations ou défendre la parité.
:::

## Synthèse : les quatre soldes en un tableau

:::formule Tableau récapitulatif
| Solde | Formule | Interprétation si négatif |
| --- | --- | --- |
| **Balance commerciale** | $X - M$ (biens) | on importe plus de biens |
| **Solde courant** | $BC + \text{services} + \text{revenus} + \text{transferts}$ | consommation + investissement > production |
| **Balance de base** | $SC + \text{capitaux long terme}$ | dépendance aux capitaux instables |
| **Solde global** | tous comptes + E&O | doit être égal à zéro |
:::

:::methode Résoudre un exercice de soldes en 5 gestes
1. **Recopier** le tableau et repérer les colonnes débit/crédit.
2. Calculer chaque solde de ligne : **crédits − débits**.
3. Additionner dans l'ordre : $BC \rightarrow SC \rightarrow BB$.
4. Vérifier le solde global (égalité avec zéro ou avec la variation de PME).
5. **Interpréter chaque signe** avec le vocabulaire exact : excédent / déficit, amélioration / dégradation.
:::

:::erreur Attention
- Ne jamais confondre **balance commerciale** (biens seulement) et **balance des paiements** (tout).
- Oublier les **transferts** : les envois des migrants sont souvent supérieurs aux services au Sénégal.
- Interpréter sans mot : écrire « déficit » est obligatoire, écrire « le pays s'appauvrit » est insuffisant sans expliquer le financement.
:::

## Ce qu'il faut retenir

- $BC = X - M$ (biens) ; $SC = BC + \text{services} + \text{revenus} + \text{transferts}$.
- $BB = SC + \text{capitaux à long terme}$ : exclut les capitaux spéculatifs.
- Solde global = 0 en théorie ; la **variation de la PME** traduit l'amélioration ou la dégradation de la position extérieure.
- Flux (balance) ≠ stock (PME) ; les soldes se **cumulent** (chaque solde englobe le précédent).
- Toujours interpréter : **excédent** ou **déficit**, et **financement** associé.
