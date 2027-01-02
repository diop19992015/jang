---
titre: P9. Étude du dipôle (R, C)
accroche: Charge et décharge d’un condensateur · Constante de temps
series: S1, S2, S3, S4, S5, STIDD
ordre: 19
duree: 50
demo: false
statut: publie
objectifs:
  - Charge et décharge d’un condensateur
  - Constante de temps
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
Un dipôle R-C est l'association en série d'un conducteur ohmique de résistance $R$ et d'un condensateur de capacité $C$. On établit l'**équation différentielle** de la charge et de la décharge, on la résout, on définit la **constante de temps** $\tau = RC$ et on exploite les courbes $u_C(t)$ et $i(t)$. On étudie enfin l'énergie stockée par le condensateur.
:::

## Rappels sur le condensateur

:::formule Capacité et charge
$$
q = C\,u_C
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Capacité | $C$ | farad (F) |
| Charge | $q$ | coulomb (C) |
| Tension | $u_C$ | volt (V) |

Pratiquement : $1\ \mu\text{F} = 10^{-6}$ F, $1\ \text{nF} = 10^{-9}$ F.

En orientant le circuit et en appelant $q$ la charge de l'armature vers laquelle pointe le sens positif du courant (convention récepteur) :
$$
i = \frac{dq}{dt} = C\,\frac{du_C}{dt}
$$
:::

:::formule Énergie emmagasinée
$$
W = \frac{1}{2}\,C\,u_C^{2} \quad (\text{joule, J})
$$

Le condensateur stocke de l'énergie dans son champ électrique, exactement comme la bobine la stocke dans son champ magnétique ($W = \frac{1}{2}Li^2$).
:::

:::definition Propriétés du condensateur
- Un condensateur **non chargé** : $q = 0$ et $u_C = 0$.
- En **régime permanent** (tension constante), $i = C\,du_C/dt = 0$ : le condensateur chargé se comporte comme un **interrupteur ouvert**. Le courant ne circule que pendant le **régime transitoire** (charge ou décharge).
- Sa tension est une **fonction continue du temps** : $u_C(0^+) = u_C(0^-)$ (une discontinuité demanderait un courant infini). L'intensité, elle, peut varier brusquement.
:::

## Charge du condensateur

:::formule Circuit de charge
Un générateur de tension constante $\mathcal{E}$, une résistance $R$ et un condensateur $C$ initialement déchargé sont en série ; on ferme l'interrupteur à $t = 0$. La loi d'additivité des tensions donne :

$$
\mathcal{E} = R\,i + u_C, \qquad i = C\frac{\mathrm{d}u_C}{\mathrm{d}t}
\quad\Rightarrow\quad
\boxed{RC\,\frac{du_C}{dt} + u_C = \mathcal{E}}
$$

Avec la condition initiale $u_C(0) = 0$, la solution est :

$$
\boxed{u_C(t) = \mathcal{E}\left(1 - e^{-t/\tau}\right)}, \qquad \boxed{\tau = R\,C}
$$

$$
i(t) = \frac{\mathcal{E}}{R}\,e^{-t/\tau}
$$

On vérifie en remplaçant : $RC \times \dfrac{\mathcal{E}}{\tau}e^{-t/\tau} + \mathcal{E} - \mathcal{E}e^{-t/\tau} = \mathcal{E}$ puisque $\tau = RC$.
:::

:::formule Constante de temps
$$
\tau = R\,C
$$

| Grandeur | Unité |
| --- | --- |
| $\tau$ | seconde (s) |
| $R$ | ohm ($\Omega$) |
| $C$ | farad (F) |

Vérification : $[\Omega][\text{F}] = (\text{V·A}^{-1})(\text{A·s·V}^{-1}) = \text{s}$. ✓

- $t = \tau$ : $u_C = 0{,}63\,\mathcal{E}$ (63 % de la tension finale).
- $t = 3\tau$ : $u_C = 0{,}95\,\mathcal{E}$.
- $t = 5\tau$ : $u_C = 0{,}99\,\mathcal{E}$ → régime permanent atteint.
:::

:::exemple Charge rapide
$\mathcal{E} = 9$ V, $R = 1{,}5\ \text{k}\Omega$, $C = 100\ \mu\text{F}$ :
$$
\tau = RC = 1\,500 \times 100 \times 10^{-6} = 0{,}15\ \text{s}
$$
$$
i_{\max} = \frac{\mathcal{E}}{R} = \frac{9}{1\,500} = 6{,}0\ \text{mA}
$$
Après $0{,}45$ s ($3\tau$), la tension atteint 95 % de 9 V, soit 8,6 V, et le courant tombe à 5 % de 6 mA.
:::

:::remarque Le courant au moment de la mise sous tension
À $t = 0$, le condensateur non chargé a $u_C = 0$ : il se comporte comme un **court-circuit**, d'où un courant maximal $i_{\max} = \mathcal{E}/R$. Ce courant décroît ensuite exponentiellement à mesure que $u_C$ s'élève.
:::

## Décharge du condensateur

:::formule Circuit de décharge
Le condensateur chargé sous la tension $U_0$ est déconnecté du générateur et relié à la seule résistance $R$ (en basculant un commutateur, par exemple). Avec la même orientation que pendant la charge :

$$
R\,i + u_C = 0 \quad\Rightarrow\quad RC\,\frac{du_C}{dt} + u_C = 0
$$

$$
\boxed{u_C(t) = U_0\,e^{-t/\tau}}, \qquad \tau = RC
$$

$$
i(t) = -\frac{U_0}{R}\,e^{-t/\tau}
$$

Le courant est **négatif** : il circule dans le sens opposé au sens de charge, le condensateur se comportant alors comme un générateur qui restitue son énergie.
:::

:::exemple Décharge
$U_0 = 12$ V, $R = 2{,}2\ \text{k}\Omega$, $C = 47\ \mu\text{F}$ :
$$
\tau = 2\,200 \times 47 \times 10^{-6} = 0{,}10\ \text{s}
$$
- $t = 0{,}10$ s : $u_C = 12 \times e^{-1} = 4{,}4$ V (37 % de $U_0$).
- $t = 0{,}50$ s ($5\tau$) : $u_C = 12 \times e^{-5} = 0{,}08$ V ≈ 0 : condensateur déchargé.
:::

:::methode Résoudre un problème de dipôle R-C
1. Identifier le circuit : **charge** ($u_C$ croît vers $\mathcal{E}$) ou **décharge** ($u_C$ décroît vers 0).
2. Lire $R$ et $C$, convertir ($\mu\text{F}$ → F, $\text{k}\Omega$ → $\Omega$).
3. Calculer $\tau = RC$ en secondes.
4. Écrire $u_C(t) = \mathcal{E}(1 - e^{-t/\tau})$ ou $u_C(t) = U_0 e^{-t/\tau}$.
5. Calculer $u_C$ et $i$ à l'instant demandé ; vérifier $u_C < \mathcal{E}$.
6. Si demandé : $\tau$, énergie $W = \frac{1}{2}Cu_C^2$, ou durée pour 95 % ($3\tau$).
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre charge et décharge : $1 - e^{-t/\tau}$ pour la charge, $e^{-t/\tau}$ pour la décharge.
2. Oublier la conversion $\mu\text{F}$ en F ($10^{-6}$) ou $\text{k}\Omega$ en $\Omega$ ($10^{3}$).
3. Écrire $\tau = R/C$ ou $\tau = RC$ sans vérifier l'unité (doit donner des secondes).
4. Croire que le courant reste constant pendant la charge : $i$ décroît exponentiellement.
:::

## Représentations graphiques

:::formule Courbes caractéristiques
- **Charge** : $u_C(t)$ est une exponentielle **croissante** concave, asymptote $\mathcal{E}$ ; $i(t)$ est une exponentielle **décroissante** partant de $\mathcal{E}/R$.
- **Décharge** : $u_C(t)$ est une exponentielle **décroissante** asymptote 0 ; le courant part de $-U_0/R$ et s'annule.

La constante de temps se lit sur le graphique de deux façons :
- à $t = \tau$, $u_C$ atteint 63 % de sa valeur finale (charge) ou ne vaut plus que 37 % de sa valeur initiale (décharge) ;
- la **tangente à l'origine** de la courbe coupe l'asymptote ($u_C = \mathcal{E}$ en charge, $u_C = 0$ en décharge) au point d'abscisse $t = \tau$.
:::

:::piege « Le condensateur chargé est un court-circuit »
Non : en régime permanent, $i = 0$ et $u_C = \mathcal{E}$ ; le condensateur se comporte comme un **interrupteur ouvert**. C'est au contraire au tout début de la charge ($u_C = 0$) qu'il se comporte comme un simple fil : le courant vaut alors $\mathcal{E}/R$.
:::

## Applications

:::formule Quelques applications
| Dispositif | Principe |
| --- | --- |
| **Temporisation** | la durée est fixée par $\tau = RC$ (minuterie d'escalier, clignotants, essuie-glace intermittent) |
| **Flash d'appareil photo** | le condensateur se charge lentement puis se décharge très rapidement dans la lampe |
| **Défibrillateur** | décharge d'un condensateur chargé sous haute tension à travers le corps |
| **Lissage** | après redressement, le condensateur se décharge lentement et limite les variations de la tension |
| **Filtre RC** | atténue les signaux de fréquence élevée : fréquence de coupure $f_c = 1/(2\pi RC)$ |
:::

## Ce qu'il faut retenir

- Charge : $u_C(t) = \mathcal{E}(1 - e^{-t/\tau})$, $i(t) = (\mathcal{E}/R)e^{-t/\tau}$.
- Décharge : $u_C(t) = U_0 e^{-t/\tau}$, courant inversé.
- Équations différentielles : $RC\,du_C/dt + u_C = \mathcal{E}$ (charge), $RC\,du_C/dt + u_C = 0$ (décharge).
- **Constante de temps** : $\tau = RC$ (s) ; à $t = \tau$, 63 % ; tangente à l'origine ; régime permanent pratiquement atteint après $5\tau$.
- $u_C$ est continue ; $i$ peut varier brusquement. Chargé, en régime permanent, le condensateur se comporte comme un interrupteur ouvert.
- Énergie : $W = \frac{1}{2}Cu_C^2$ (J).
- Applications : filtre RC ($f_c = 1/2\pi RC$), temporisation, lissage.
