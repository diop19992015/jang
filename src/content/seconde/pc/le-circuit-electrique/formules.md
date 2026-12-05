## Les éléments d’un circuit

:::formule Composants essentiels
| Élément | Rôle | Unité / valeur |
| --- | --- | --- |
| **Générateur** | fournit l’énergie électrique (pôles $+$ et $–$) | tension : volts ($\mathrm{V}$) |
| **Récepteur** | transforme l’énergie (lumière, chaleur, mouvement) | intensité : ampères ($\mathrm{A}$) |
| **Interrupteur** | ferme / ouvre le circuit | — |
| **Conducteurs** | relient les éléments (cuivre) | — |
| **Fusible / disjoncteur** | protègent contre la surintensité | graduelle : $\mathrm{A}$ |
:::

:::formule Règle du circuit fermé
$$
\text{Circuit fermé} \Rightarrow \text{courant circule} \qquad \text{Circuit ouvert} \Rightarrow I = 0
$$

- Courant **conventionnel** : du pôle **+** au pôle **–** (à l’extérieur du générateur).
- Pôles reliés **sans récepteur** : **court-circuit** → très fort courant, échauffement, risque d’incendie.
:::

:::remarque Énergie électrique
Le générateur fournit de l’énergie ; chaque récepteur la **dissipe** (lampe : lumière + chaleur) : l’énergie revient au pôle – du générateur. Le courant ne se « consomme » pas : c’est l’**énergie** qu’il transporte est transformée.
:::

## Circuits en série et en dérivation

:::formule Montage en série — une seule boucle
| Grandeur | Comportement |
| --- | --- |
| Courant | $I = I_1 = I_2$ : **identique** partout |
| Tension | $U = U_1 + U_2$ : se **répartit** |
| Indépendance | **aucune** : une panne éteint tout |

Exemple : guirlande ancienne — une lampe grillée et toute la guirlande s’éteint.
:::

:::formule Montage en dérivation — branches indépendantes
| Grandeur | Comportement |
| --- | --- |
| Tension | $U = U_1 = U_2$ : **identique** (égale à celle du générateur) |
| Courant | $I = I_1 + I_2$ : se **répartit** |
| Indépendance | **totale** : une panne n’affecte pas les autres branches |

Exemple : maison ($230\ \mathrm{V}$ sur chaque prise et chaque lampe).
:::

:::formule Critère de reconnaissance
$$
\text{Courant qui se partage puis se rejoint} \Rightarrow \textbf{dérivation} \qquad
\text{Boucle unique} \Rightarrow \textbf{série}
$$
:::

:::remarque Résumé en une phrase
**En série, le courant passe par tout le monde et la tension se partage ; en dérivation, chaque branche a toute la tension et le courant se partage.**
:::

## Installation domestique et protections

:::formule Chaîne de protection
| Organe | Ce qu’il détecte | Réaction | Valeur type |
| --- | --- | --- | --- |
| **Fusible** | surintensité | **fond**, à remplacer | $2$, $10$, $16\ \mathrm{A}$ |
| **Disjoncteur** | surintensité / court-circuit | **coupe**, remise manuelle | par circuit |
| **Interrupteur différentiel** | fuite à la terre ($I_{\text{aller}} \neq I_{\text{retour}}$) | coupe rapidement | $300\ \mathrm{mA}$ (général) |
| **Mise à la terre** | appareil métallique sous tension | évacue le courant au sol → disjoncteur saute | fil vert-jaune |
:::

:::formule Organisation du tableau
$$
\text{Compteur} \rightarrow \text{disjoncteur général} \rightarrow \text{différentiel} \rightarrow
\begin{cases}
\text{circuit éclairage} \\
\text{circuit prises} \\
\text{circuit spécial (four, lave-linge)}
\end{cases}
$$

Un circuit = une protection **dédiée** : la panne d’un circuit ne coupe pas les autres.
:::

:::formule Dangers à connaître
| Danger | Cause | Protection |
| --- | --- | --- |
| Court-circuit | $+$ et $–$ reliés sans récepteur | fusible / disjoncteur |
| Surcharge | trop d’appareils en multiprise | disjoncteur de circuit |
| Choc électrique | contact avec le conducteur actif | terre, différentiel, prudence |
| Fuite à la terre | isolation dégradée | interrupteur différentiel |
:::

:::remarque Contrôle de résultat
- Toute figure doit être une **boucle fermée** ; tout récepteur entre deux points du circuit.
- En série : $U_1 + U_2$ doit valoir $U_{\text{totale}}$ (les tensions s’additionnent bien, jamais les courants).
- En dérivation : $I_1 + I_2 = I_{\text{total}}$ et chaque branche voit la même $U$.
:::
