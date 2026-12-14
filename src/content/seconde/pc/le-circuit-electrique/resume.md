---
titre: P2. Le circuit électrique
accroche: Générateur, récepteurs, interrupteur · Circuits en série et en dérivation · Installation domestique et dangers
series: L
ordre: 2
duree: 50
demo: false
objectifs:
  - Générateur, récepteurs, interrupteur
  - Circuits en série et en dérivation
  - Installation domestique et dangers
---

## L’essentiel du chapitre

:::formule Le circuit fermé
$$
\text{Générateur (énergie)} + \text{conducteurs} + \text{récepteurs} + \text{interrupteur} = \text{boucle fermée}
$$

- Courant conventionnel : du **pôle + au pôle –** à l’extérieur du générateur.
- Circuit ouvert → pas de courant ; pôles reliés **sans récepteur** → court-circuit.
:::

:::formule Série vs dérivation
| | **En série** | **En dérivation** |
| --- | --- | --- |
| Chemin | une seule boucle | plusieurs branches indépendantes |
| Courant | **identique** partout | se **répartit** : $I = I_1 + I_2$ |
| Tension | se **partage** : $U = U_1 + U_2$ | **identique** dans chaque branche |
| Panne d’une lampe | tout s’éteint | les autres continuent |
| Exemple | guirlande ancienne | **maison** |
:::

:::formule Reconnaître le montage
Courant qui se **partage** puis se **rejoint** → **dérivation**.
Une **seule boucle** → **série**.
:::

:::formule Protections domestiques
| Organe | Détecte | Action |
| --- | --- | --- |
| Fusible / disjoncteur | **surintensité** (court-circuit, surcharge) | coupe le circuit |
| Interrupteur différentiel | **fuite à la terre** ($I_{\text{aller}} \neq I_{\text{retour}}$) | coupe dès 30 mA de fuite |
| Mise à la terre | appareil métallique sous tension | évacue le courant au sol → disjoncteur saute |
:::

## Méthode express

1. Tracer le circuit : boucle **fermée**, du $+$ du générateur, à travers les récepteurs, jusqu’au $–$.
2. Suivre le courant : il se **partage** ? → dérivation ; une seule boucle → série.
3. En série : courant identique, $U_{\text{tot}} = U_1 + U_2$ ; en dérivation : $U$ identique, $I = I_1 + I_2$.
4. Placer les protections avant les appareils : disjoncteur/fusible par circuit, différentiel en tête.
5. Vérifier la présence du **fil de terre** sur les appareils métalliques.

:::erreur Les erreurs qui coûtent des points
1. « En série, le courant se partage » — faux : c’est la **tension** qui se partage.
2. « En dérivation, les tensions sont différentes » — faux : chaque branche est reliée aux mêmes points, $U$ identique.
3. Dessiner un court-circuit (pôles reliés sans récepteur) ou un circuit ouvert.
4. Oublier le sens conventionnel (du $+$ au $–$) ou l’unité (ampères A pour le courant).
:::

## Vocabulaire

- **Circuit fermé / ouvert** : boucle complète / interrompue.
- **Générateur** : fournit l’énergie électrique (pile, batterie, secteur).
- **Récepteur** : transforme l’énergie (lampe, moteur, résistance).
- **Interrupteur** : ferme ou ouvre le circuit.
- **Série** : une seule boucle, courant identique.
- **Dérivation (parallèle)** : branches indépendantes, tension identique.
- **Court-circuit** : liaison directe $+$– sans récepteur (dangereux).
- **Fusible / disjoncteur** : protection contre la surintensité.
- **Interrupteur différentiel / mise à la terre** : protection contre les fuites et les chocs.
