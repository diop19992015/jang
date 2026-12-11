---
titre: C4. Cinétique chimique
accroche: Vitesse de formation et de disparition · Facteurs cinétiques · Catalyse
series: S1, S2, S3, S4, S5, STIDD
ordre: 29
duree: 50
demo: false
statut: publie
objectifs:
  - Vitesse de formation et de disparition
  - Facteurs cinétiques
  - Catalyse
partie: Cinétique chimique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
La cinétique répond à une question différente de l’équilibre : non pas « que produit-on ? », mais **« à quelle vitesse ? »**. Le BAC y puise des calculs de **vitesse moyenne** ($v = \Delta c/\Delta t$), les **relations de proportionnalité** entre vitesses de réactifs et de produits (coefficient stœchiométrique), l’interprétation des **facteurs cinétiques** (température, concentration, surface, catalyseur) et la rédaction sur le **rôle d’un catalyseur**. Les graphiques $c(t)$ et les explications d’expérience sont des classiques du sujet.

:::

## Vitesse de réaction

:::definition Vitesse de réaction
La **vitesse de réaction** est la variation de concentration d’un réactif ou d’un produit par unité de temps :

$$
\boxed{v = \frac{\Delta c}{\Delta t}} \qquad (\text{mol·L}^{-1}\text{·s}^{-1})
$$

- $v$ est une vitesse **moyenne** sur l’intervalle $[t_1, t_2]$.
- Pour un **réactif**, $\Delta c = c(t_1) - c(t_2) > 0$ (on prend la valeur absolue pour que $v > 0$).
- Pour un **produit**, $\Delta c = c(t_2) - c(t_1) > 0$.
:::

:::formule Relations stœchiométriques
Pour la réaction $aA + bB \rightarrow pP$ :

$$
\frac{v_A}{a} = \frac{v_B}{b} = \frac{v_P}{p}
$$

Les vitesses sont dans le **rapport des coefficients** : $v_P = \dfrac{p}{a}\,v_A$.

Exemple : $N_2 + 3H_2 \rightarrow 2NH_3$ → $v_{NH_3} = 2\,v_{N_2}$ et $v_{H_2} = 3\,v_{N_2}$.
:::

:::exemple Calcul de vitesse moyenne
De l’oxygène disparaît : sa concentration passe de 0,80 mol·L$^{-1}$ à 0,55 mol·L$^{-1}$ en 50 s :

$$
v_{O_2} = \frac{0{,}80 - 0{,}55}{50} = \frac{0{,}25}{50} = 5{,}0 \times 10^{-3}\ \text{mol·L}^{-1}\text{·s}^{-1}
$$

Pour $2H_2O_2 \rightarrow 2H_2O + O_2$ : $v_{H_2O_2} = 2\,v_{O_2} = 1{,}0 \times 10^{-2}$ mol·L$^{-1}$·s$^{-1}$.
:::

:::methode Calculer une vitesse
1. Repérer l’espèce mesurée et sa **variation** de concentration : $\Delta c = |c_{\text{finale}} - c_{\text{initiale}}|$.
2. Diviser par $\Delta t$ en gardant des unités cohérentes (souvent min → s).
3. Pour passer à une autre espèce, utiliser le rapport des **coefficients stœchiométriques**.
4. Vérifier les ordres de grandeur : quelques $10^{-3}$ à $10^{1}$ mol·L$^{-1}$·s$^{-1}$ en laboratoire.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la division par le coefficient stœchiométrique (le coefficient 3 de $H_2$ compte !).
2. Mélanger min et secondes dans le dénominateur.
3. Écrire une vitesse négative pour un réactif : on prend $|\Delta c|$.
4. Confondre vitesse **moyenne** (intervalles) et vitesse **instantanée** (tangente au point $t$).
:::

## Facteurs cinétiques

:::formule Influence de la concentration
**Plus la concentration en réactifs est grande, plus la vitesse est grande** : les particules sont plus rapprochées, les chocs efficaces sont plus fréquents.

Graphiquement : sur un tracé $c(t)$, la pente ($|\mathrm{d}c/\mathrm{d}t|$) est plus forte au début de la réaction, quand $c$ est maximale — puis elle s’aplatit à mesure que les réactifs sont consommés.
:::

:::formule Influence de la température
Élever la température **accélère fortement** la réaction :
- les particules ont plus d’énergie cinétique → collisions **plus fréquentes** ;
- une **plus grande fraction** d’entre elles possède l’énergie d’activation $E_a$ → collisions **efficaces** plus nombreuses.

Règle empirique : **+10 °C environ double ou triple la vitesse**.
:::

:::formule Autres facteurs
| Facteur | Effet sur $v$ | Explication |
| --- | --- | --- |
| Surface (poudre vs bloc) | ↑ | plus de réactifs en contact |
| Agitation | ↑ | renouvellement des contacts |
| Pression (gaz) | ↑ | concentrations ↑ |
| Solvant / milieu | variable | polarité, solvatation |
:::

:::exemple Exemples au quotidien
- Le **sucre en poudre** brûle bien plus vite qu’un morceau (surface).
- Le **charbon de bois** (poudre) accélère le départ des feux.
- On réfrigère les aliments pour **ralentir** les réactions d’altération (température).
:::

:::piege « La température augmente la concentration »
Non : elle augmente l’**énergie des particules** et la fraction qui dépasse $E_a$. C’est l’argument de l’énergie d’activation qu’il faut écrire au BAC, pas seulement « les molécules bougent plus ».
:::

## Énergie d’activation et catalyse

:::definition Énergie d’activation $E_a$
**Énergie minimale** que doivent posséder les réacteurs pour que la collision donne les produits. Elle explique pourquoi des réactifs stables ne réagissent pas spontanément à température ambiante.

Énergie libérée : $\Delta H$ (exothermique si $< 0$) — indépendante du chemin, contrairement à $E_a$.
:::

:::definition Catalyse
Un **catalyseur** est une substance qui **accélère** une réaction **sans être consommé** au bilan.

Mode d’action : il **abaisse l’énergie d’activation** $E_a$ en proposant un **mécanisme alternatif** (voie à plusieurs étapes de plus faible énergie).
:::

:::formule Bilan de la catalyse
| | Sans catalyseur | Avec catalyseur |
| --- | --- | --- |
| Énergie d’activation | $E_a$ élevée | $E_a$ **abaissée** |
| Vitesse | plus lente | **plus rapide** |
| Équilibre / $\Delta H$ | inchangés | **inchangés** |
| Quantité de catalyseur à la fin | — | **retrouvée intacte** |

Le catalyseur **ne déplace pas un équilibre** et **ne change pas $\Delta H$** : il fait seulement atteindre l’équilibre plus vite.
:::

:::exemple Catalyse industrielle et sénégalaise
- **Contact** : $V_2O_5$ pour $SO_2 \rightarrow SO_3$ (acide sulfurique).
- **Haber-Bosch** : fer pour la synthèse d’ammoniac (engrais).
- En agriculture, les **ferments** (enzymes) des sols transforment la matière organique ; les levures interviennent dans la **bière et le vin** locaux, et les enzymes des papayes ou du gingembre accélèrent des préparations culinaires.
:::

:::remarque Catalyse homogène et hétérogène
- **Homogène** : catalyseur et réactifs dans la **même phase** (ion $H^+$ en solution, l’estérification par $H_2SO_4$).
- **Hétérogène** : phases **différentes** (surface d’un métal : $Pt$, $Ni$, $V_2O_5$). La réaction se passe à la surface : d’où l’intérêt des surfaces fines.
:::

:::erreur Les erreurs qui coûtent des points
1. Dire que le catalyseur est consommé : il est **retrouvé à l’identique**.
2. Affirmer qu’il augmente le rendement de l’équilibre : il **accélère** seulement l’atteinte de l’équilibre.
3. Confondre $E_a$ (barrière, dépend du chemin) et $\Delta H$ (bilan énergétique, identique avec ou sans catalyseur).
:::

## Cinétique et équilibre

:::remarque Deux notions complémentaires
- La **cinétique** dit **si** la réaction va assez vite pour être utile (temps de réaction).
- L’**équilibre chimique** dit **jusqu’où** elle va (rendement).

Un catalyseur ne sert que pour la première ; la température, elle, joue sur les deux (accélère la réaction **et** déplace l’équilibre selon la règle de Le Châtelier — un arbitrage souvent demandé au BAC).
:::

:::exemple Arbitrage industriel
Pour $SO_2 + \frac{1}{2}O_2 \rightleftharpoons SO_3$ ($\Delta H < 0$) :
- **basse température** : équilibre déplacé vers la droite, mais vitesse faible ;
- **solution** : on travaille à température **modérée** avec le catalyseur $V_2O_5$, qui compense la lenteur sans déplacer l’équilibre.
:::

## Ce qu’il faut retenir

- Vitesse moyenne : $v = \Delta c/\Delta t$ (mol·L$^{-1}$·s$^{-1}$), toujours positive.
- Relations stœchiométriques : $v_A/a = v_B/b = v_P/p$.
- Concentration ↑ → vitesse ↑ (chocs plus fréquents ; pente forte au début de $c(t)$).
- Température ↑ → vitesse ↑↑ (fraction de particules avec $E \geq E_a$ ; ×2 à ×3 par +10 °C).
- Surface, agitation, pression (gaz) → vitesse ↑.
- $E_a$ : énergie minimale de réaction ; $\Delta H$ : bilan énergétique.
- Catalyseur : abaisse $E_a$, accélère, **ni consommé, ni déplacant l’équilibre, ni changeant $\Delta H$**.
- Cinétique (rapidité) ≠ équilibre (rendement).
