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

:::remarque Objectif du chapitre
La cinétique ne demande pas « que produit-on ? » mais **« à quelle vitesse ? »**. On y apprend à définir et mesurer la **vitesse** d’une réaction (moyenne et instantanée), à utiliser le **temps de demi-réaction**, à relier les vitesses des différentes espèces par les coefficients stœchiométriques, et à expliquer l’effet des **facteurs cinétiques** (concentration, température, catalyseur).
:::

## Réactions lentes et réactions rapides

Une réaction est **rapide** si elle semble achevée dès que les réactifs sont mis en contact (réaction acide-base, précipitation). Elle est **lente** si son évolution dure de quelques secondes à plusieurs heures ou plus, et peut être suivie à l’œil ou avec un appareil de mesure : oxydation des ions iodure par l’eau oxygénée, estérification.

:::methode Suivre l’évolution d’une réaction lente
- **Dosage** de prélèvements successifs, après une **trempe** (refroidissement brutal dans l’eau glacée, ou dilution) qui bloque pratiquement la réaction au moment du prélèvement.
- **Mesure physique en continu** : conductimétrie (si des ions apparaissent ou disparaissent), pression ou volume d’un gaz dégagé, pH-métrie, spectrophotométrie (espèce colorée).
:::

## Vitesse de réaction

:::definition Vitesse moyenne
La **vitesse volumique moyenne** de formation d’un produit ou de disparition d’un réactif est la variation de sa concentration par unité de temps :

$$
\boxed{v_{\text{moy}} = \frac{|\Delta c|}{\Delta t}} \qquad (\text{mol·L}^{-1}\text{·s}^{-1}\ \text{ou mol·L}^{-1}\text{·min}^{-1})
$$

- Pour un **réactif**, $|\Delta c| = c(t_1) - c(t_2)$ ;
- pour un **produit**, $|\Delta c| = c(t_2) - c(t_1)$.

On définit de même une vitesse en quantité de matière, $|\Delta n|/\Delta t$ (en mol·s$^{-1}$).
:::

:::definition Vitesse instantanée
À la date $t$, la vitesse est la dérivée de la concentration :

$$
\boxed{v_{\text{formation}}(P) = \frac{d[P]}{dt}} \qquad \boxed{v_{\text{disparition}}(R) = -\frac{d[R]}{dt}}
$$

Graphiquement, c’est le **coefficient directeur de la tangente** à la courbe $[P] = f(t)$ (ou l’opposé pour un réactif) à la date $t$. La vitesse est en général maximale au début et diminue au cours du temps, car les réactifs s’épuisent.
:::

:::definition Temps de demi-réaction
Le **temps de demi-réaction** $t_{1/2}$ est la durée au bout de laquelle l’avancement atteint la **moitié de sa valeur finale**. Pour une réaction totale, c’est la durée au bout de laquelle la moitié du réactif limitant a disparu. Il se lit sur la courbe : on cherche la date où $[P] = [P]_{\text{final}}/2$. Plus $t_{1/2}$ est petit, plus la réaction est rapide.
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
2. Diviser par $\Delta t$ en gardant des unités cohérentes (min ou s, à préciser).
3. Pour passer à une autre espèce, utiliser le rapport des **coefficients stœchiométriques**.
4. Pour une vitesse instantanée, tracer la tangente à la courbe et calculer son coefficient directeur avec deux points éloignés de cette tangente.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la division par le coefficient stœchiométrique (le coefficient 3 de $H_2$ compte !).
2. Mélanger min et secondes dans le dénominateur.
3. Écrire une vitesse négative pour un réactif : on prend $|\Delta c|$.
4. Confondre vitesse **moyenne** (sur un intervalle) et vitesse **instantanée** (tangente à la date $t$).
5. Confondre le temps de demi-réaction avec la moitié de la durée totale de la réaction.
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
| Surface de contact d’un solide (poudre vs bloc) | ↑ | plus de particules accessibles aux chocs |
| Agitation | ↑ | renouvellement des contacts |
| Pression (gaz) | ↑ | concentrations ↑ |
| Solvant / milieu | variable | polarité, solvatation |
:::

:::exemple Exemples au quotidien
- Un comprimé effervescent **écrasé** réagit plus vite avec l’eau qu’un comprimé entier (surface de contact).
- Du **petit bois** s’enflamme plus facilement qu’une grosse bûche (surface).
- On réfrigère les aliments pour **ralentir** les réactions d’altération ; la cocotte-minute, où l’eau bout au-dessus de 100 °C, accélère la cuisson (température).
:::

:::piege « La température augmente la concentration »
Non : elle augmente l’**énergie cinétique des particules**, donc la fréquence des chocs et surtout la fraction de chocs dont l’énergie dépasse $E_a$. La température ne modifie pas $E_a$ : elle change le nombre de particules capables de la franchir.
:::

## Énergie d’activation et catalyse

:::definition Énergie d’activation $E_a$
**Énergie minimale** que doivent posséder les réactifs lors d’un choc pour que celui-ci soit **efficace**, c’est-à-dire donne les produits. Une réaction dont $E_a$ est grande est lente à température ambiante.

À ne pas confondre avec l’énergie échangée par la réaction ($\Delta H$, négative si la réaction est exothermique), qui ne dépend que de l’état initial et de l’état final, alors que $E_a$ dépend du chemin suivi.
:::

:::definition Catalyse
Un **catalyseur** est une substance qui **accélère** une réaction **sans être consommée** : elle n’apparaît pas dans l’équation-bilan et se retrouve intacte à la fin. Un catalyseur n’agit que sur une réaction possible (spontanée) ; il est souvent **sélectif** (spécifique d’une réaction).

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

:::exemple Exemples de catalyses
- **Procédé de contact** : $V_2O_5$ pour $SO_2 \rightarrow SO_3$ (fabrication de l’acide sulfurique).
- **Haber-Bosch** : fer pour la synthèse de l’ammoniac (engrais).
- **Pot catalytique** des voitures : platine, palladium, rhodium transforment $CO$ et oxydes d’azote en gaz moins nocifs.
- **Décomposition de l’eau oxygénée** $2H_2O_2 \rightarrow 2H_2O + O_2$ : catalysée par les ions $Fe^{3+}$, par le dioxyde de manganèse $MnO_2$, par le platine ou par une enzyme, la catalase.
- **Enzymes** (catalyseurs biologiques) : les levures font lever la pâte à pain ; la papaïne de la papaye attendrit la viande.
:::

:::remarque Catalyse homogène et hétérogène
- **Homogène** : catalyseur et réactifs dans la **même phase** (ions $H_3O^+$ pour l’estérification, ions $Fe^{3+}$ pour la décomposition de $H_2O_2$).
- **Hétérogène** : phases **différentes**, souvent un solide et des gaz ou une solution ($Pt$, $Ni$, $V_2O_5$, $MnO_2$). La réaction se fait à la surface : on utilise un catalyseur finement divisé.
- **Enzymatique** : le catalyseur est une enzyme.
- **Autocatalyse** : l’un des produits de la réaction est catalyseur (ions $Mn^{2+}$ dans l’oxydation de l’acide oxalique par les ions permanganate) : la réaction, lente au départ, s’accélère.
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

Un catalyseur n’agit que sur la première ; la température joue sur les deux (elle accélère la réaction **et** peut déplacer l’équilibre), d’où des compromis dans l’industrie.
:::

:::exemple Arbitrage industriel
Pour $SO_2 + \frac{1}{2}O_2 \rightleftharpoons SO_3$ ($\Delta H < 0$) :
- **basse température** : équilibre déplacé vers la droite, mais vitesse faible ;
- **solution** : on travaille vers 450 °C avec le catalyseur $V_2O_5$, qui compense la lenteur sans déplacer l’équilibre.
:::

## Ce qu’il faut retenir

- Vitesse moyenne : $v = |\Delta c|/\Delta t$ (mol·L$^{-1}$·s$^{-1}$), toujours positive ; vitesse instantanée : $d[P]/dt$ ou $-d[R]/dt$, pente de la tangente.
- Temps de demi-réaction : durée pour que l’avancement atteigne la moitié de sa valeur finale.
- Suivi : dosages après trempe, ou mesures physiques (conductimétrie, pression, spectrophotométrie).
- Relations stœchiométriques : $v_A/a = v_B/b = v_P/p$.
- Concentration ↑ → vitesse ↑ (chocs plus fréquents ; pente forte au début de $c(t)$).
- Température ↑ → vitesse ↑↑ (fraction de particules avec $E \geq E_a$ ; ×2 à ×3 par +10 °C).
- Surface, agitation, pression (gaz) → vitesse ↑.
- $E_a$ : énergie minimale de réaction ; $\Delta H$ : bilan énergétique.
- Catalyseur : abaisse $E_a$ par un autre chemin, accélère ; il n’est **pas consommé** et ne change **ni l’état final, ni $\Delta H$**.
- Cinétique (rapidité) ≠ équilibre (rendement).
