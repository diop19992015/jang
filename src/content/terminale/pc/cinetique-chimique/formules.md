## Vitesses

:::formule Vitesse de réaction
$$
\boxed{v = \frac{\Delta c}{\Delta t}} \quad (\text{mol·L}^{-1}\text{·s}^{-1})
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Concentration | $c$ | mol·L$^{-1}$ |
| Temps | $t$ | s |
| Vitesse | $v$ | mol·L$^{-1}$·s$^{-1}$ |

$|\Delta c|$ pour un réactif, $\Delta c > 0$ pour un produit : $v$ est toujours **positive**.
:::

:::formule Vitesse instantanée et temps de demi-réaction
$$
v_{\text{formation}}(P) = \frac{d[P]}{dt} \qquad v_{\text{disparition}}(R) = -\frac{d[R]}{dt}
$$

- $v(t)$ = coefficient directeur de la tangente à $[P](t)$ à la date $t$.
- $t_{1/2}$ : date où $x = x_f/2$ (ou $[P] = [P]_f/2$).
:::

:::formule Relations stœchiométriques
Pour $aA + bB \rightarrow pP$ :

$$
\boxed{\frac{v_A}{a} = \frac{v_B}{b} = \frac{v_P}{p}}
$$

Exemple : $N_2 + 3H_2 \rightarrow 2NH_3$
$$
v_{N_2} = \frac{v_{H_2}}{3} = \frac{v_{NH_3}}{2}
$$
:::

:::remarque Exemple de calcul
$c(N_2)$ passe de 0,60 à 0,45 mol·L$^{-1}$ en 30 s :
$$
v_{N_2} = \frac{0{,}60 - 0{,}45}{30} = 5{,}0 \times 10^{-3}\ \text{mol·L}^{-1}\text{·s}^{-1}
$$
$$
v_{NH_3} = 2 \times v_{N_2} = 1{,}0 \times 10^{-2}\ \text{mol·L}^{-1}\text{·s}^{-1}
\qquad
v_{H_2} = 3 \times v_{N_2} = 1{,}5 \times 10^{-2}\ \text{mol·L}^{-1}\text{·s}^{-1}
$$
:::

## Facteurs cinétiques

:::formule Influence de la température
Élévation de température ⇒ vitesse **fortement accrue** :
- chocs **plus fréquents** (agitation ↑) ;
- fraction de particules ayant $E \geq E_a$ **augmentée**.

Règle empirique : **+10 °C ⇒ $v$ multipliée par 2 à 3**.

$$
\frac{v(T + 10)}{v(T)} \approx 2 \text{ à } 3
$$
:::

:::formule Autres facteurs
| Facteur | Effet | Mécanisme |
| --- | --- | --- |
| Concentration ↑ | $v$ ↑ | chocs plus fréquents |
| Surface ↑ (poudre) | $v$ ↑ | contact réactifs ↑ |
| Agitation | $v$ ↑ | renouvellement du milieu |
| Pression (gaz) ↑ | $v$ ↑ | concentrations ↑ |
| Catalyseur | $v$ ↑ | $E_a$ abaissée |
:::

:::formule Énergie d’activation
$$
E_a : \text{énergie minimale de réaction (barrière)}
\qquad
\Delta H : \text{bilan énergétique}
$$

$E_a$ dépend du **chemin** (modifiable par un catalyseur) ; $\Delta H$ dépend **seulement** des états initial et final.
:::

## Catalyse

:::formule Bilan de la catalyse
| Grandeur | Sans catalyseur | Avec catalyseur |
| --- | --- | --- |
| Énergie d’activation | $E_a$ | $E_a$ **abaissée** |
| Vitesse | lente | **rapide** |
| $\Delta H$ | inchangé | **inchangé** |
| Position de l’équilibre | — | **inchangée** |
| Catalyseur à la fin | — | **retrouvé intact** |

Le catalyseur fournit un **mécanisme alternatif** à plusieurs étapes de plus faible énergie.
:::

:::remarque Catalyse homogène / hétérogène
- **Homogène** : même phase (ions $H_3O^+$ pour l’estérification, ions $Fe^{3+}$ pour $H_2O_2$).
- **Hétérogène** : phases différentes ($V_2O_5$, $Pt$, $Ni$, $MnO_2$) : la réaction a lieu à la **surface**.
- **Enzymatique** : enzymes (catalase pour $H_2O_2$, levures).
- **Autocatalyse** : un produit est catalyseur ($Mn^{2+}$ dans la réaction permanganate / acide oxalique).

Exemples : $V_2O_5$ (contact, $SO_2 \rightarrow SO_3$), fer (Haber, $NH_3$), pot catalytique ($Pt$, $Pd$, $Rh$).
:::

:::remarque Cinétique et équilibre
- **Cinétique** : à quelle vitesse ? (temps de réaction)
- **Équilibre** : jusqu’où ? (rendement)

Le catalyseur n’agit que sur la cinétique ; la température agit sur les deux (d’où un compromis vitesse / rendement dans l’industrie).
:::
