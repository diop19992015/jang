---
titre: Sujet type BAC — Amplificateur opérationnel et amplification d’une tension
difficulte: 3
type: bac
annee: 2023
indices:
  - Identifie le montage : signal sur E− = inverseur, sur E+ = non inverseur, sortie sur E− sans résistor = suiveur.
  - Écris le gain avec son signe, puis Us = G·Ue avec l’unité V.
  - Termine toujours par le contrôle de saturation : |Us| ≤ tension d’alimentation.
---

## Énoncé

**Contexte.** Un amplificateur opérationnel est alimenté par $\pm 15\ \mathrm{V}$. Il amplifie un signal issu d’un capteur de température.

**Partie A — Montage inverseur** (3,5 points)

1. Le montage utilisé comporte $R_1 = 20\ \mathrm{k\Omega}$ entre le générateur d’entrée et l’entrée $-$, et $R_f = 100\ \mathrm{k\Omega}$ entre la sortie et l’entrée $-$. Calculer le gain $G$ du montage. (1,5 pt)
2. Pour $U_e = 0{,}25\ \mathrm{V}$, calculer la tension de sortie $U_s$. (1 pt)
3. Le montage est-il en régime linéaire ? Justifier. (1 pt)

**Partie B — Montage non inverseur** (3 points)

4. On utilise maintenant un montage non inverseur avec $R_1 = 10\ \mathrm{k\Omega}$ et $R_f = 140\ \mathrm{k\Omega}$. Calculer le gain. (1,5 pt)
5. Calculer $U_s$ pour $U_e = 0{,}1\ \mathrm{V}$. Comparer à l’alimentation. (1 pt)
6. Expliquer en une phrase la différence de phase entre les deux montages. (0,5 pt)

**Partie C — Suiveur et rôle du circuit** (3,5 points)

7. Décrire le montage suiveur et donner son gain. (1 pt)
8. À quoi sert-il entre le capteur et l’amplificateur ? (1 pt)
9. On mesure en sortie $U_s = (2{,}0 \pm 0{,}1)\ \mathrm{V}$ avec un gain de 20. Calculer $U_e$ et l’incertitude absolue correspondante sur $U_e$. (1,5 pt)

**Barème total : 10 points**

## Solution

**1. Gain du montage inverseur.**

Le signal entre par l’entrée $-$ : c’est un montage **inverseur**.

$$
G = -\frac{R_f}{R_1} = -\frac{100\ \mathrm{k\Omega}}{20\ \mathrm{k\Omega}} = -5
$$

Le gain est $G = -5$ (sans unité).

**2. Tension de sortie.**

$$
U_s = G \cdot U_e = -5 \times 0{,}25 = -1{,}25\ \mathrm{V}
$$

La tension de sortie est $U_s = -1{,}25\ \mathrm{V}$ (en opposition de phase avec l’entrée).

**3. Régime linéaire ?**

Oui : $|U_s| = 1{,}25\ \mathrm{V} \le 15\ \mathrm{V}$ (tension d’alimentation). L’op-amp n’est pas saturée, l’hypothèse de rétroaction négative est valide.

**4. Gain non inverseur.**

$$
G = 1 + \frac{R_f}{R_1} = 1 + \frac{140\ \mathrm{k\Omega}}{10\ \mathrm{k\Omega}} = 1 + 14 = 15
$$

Le gain est $G = 15$.

**5. Sortie et comparaison.**

$$
U_s = G \cdot U_e = 15 \times 0{,}1 = 1{,}5\ \mathrm{V}
$$

$|U_s| = 1{,}5\ \mathrm{V} \le 15\ \mathrm{V}$ : le montage fonctionne largement en régime linéaire, avec une marge importante avant saturation.

**6. Différence de phase.**

Dans le montage **inverseur**, la sortie est en **opposition de phase** avec l’entrée (signe « − » du gain) ; dans le montage **non inverseur**, la sortie est **en phase** avec l’entrée (gain positif).

**7. Le suiveur.**

Le suiveur est un montage non inverseur où la sortie est **reliée directement** à l’entrée $-$ (aucune résistor de rétroaction : $R_f = 0$, $R_1$ absent). Son gain vaut :

$$
G = 1 \qquad \text{soit} \qquad U_s = U_e
$$

**8. Rôle du suiveur.**

Il sert d’**étage d’isolement** : il reproduit la tension du capteur sans la modifier, tout en délivrant un courant de sortie suffisant pour alimenter l’étage suivant. Le capteur, qui ne peut fournir qu’un courant très faible, n’est pas « chargé » par le reste du circuit.

**9. Retrouver $U_e$.**

Données : $U_s = 2{,}0\ \mathrm{V}$, $G = 20$.

$$
U_e = \frac{U_s}{G} = \frac{2{,}0}{20} = 0{,}10\ \mathrm{V}
$$

L’incertitude sur $U_s$ se propage proportionnellement :

$$
U(U_e) = \frac{U(U_s)}{G} = \frac{0{,}1}{20} = 0{,}005\ \mathrm{V}
$$

Donc $U_e = (0{,}100 \pm 0{,}005)\ \mathrm{V}$ : amplifier un signal réduit d’autant son incertitude absolue (l’incertitude relative reste $5\ \mathrm{\%}$).

:::methode Ce que le correcteur attend
- L’**identification du montage** justifiée par le schéma (entrée sur $-$ ou $+$).
- Les gains **écrits puis remplacés**, avec le **signe** pour l’inverseur.
- $U_s = G \cdot U_e$ avec l’unité $\mathrm{V}$ et le **contrôle de saturation**.
- Pour la propagation d’incertitude : diviser l’incertitude par le gain.
:::

:::erreur Pièges classiques
1. Écrire $G = 1 + R_f/R_1$ pour le montage inverseur (ou oublier le « − »).
2. Donner $G = -5\ \mathrm{k\Omega}$ : le gain est **sans unité**.
3. Accepter $U_s = -1{,}25\ \mathrm{V}$ sans vérifier $|U_s| \le 15\ \mathrm{V}$.
4. Confondre incertitude absolue ($0{,}005\ \mathrm{V}$) et relative ($5\ \mathrm{\%}$).
:::
