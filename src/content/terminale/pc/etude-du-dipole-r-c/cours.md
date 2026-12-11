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

:::remarque À quoi ça sert au BAC ?
Le dipôle R-C est le pendant du dipôle R-L : le BAC y cherche la **constante de temps** $\tau = RC$, l'expression de $u_C(t)$ pendant la charge et la décharge, et l'interprétation du graphique. C'est un chapitre court à méthode fixe : écrire les deux équations ($u_C(0)$ et $u_C(\infty)$), calculer $\tau$, puis appliquer la formule exponentielle. On le retrouve aussi dans les filtres RC (traitement du signal) et les circuits de temporisation.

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
:::

:::formule Énergie emmagasinée
$$
W = \frac{1}{2}\,C\,u_C^{2} \quad (\text{joule, J})
$$

Le condensateur stocke de l'énergie dans son champ électrique, exactement comme la bobine la stocke dans son champ magnétique ($W = \frac{1}{2}Li^2$).
:::

:::definition Condensateur non chargé et charge parfaite
- Un condensateur **non chargé** : $q = 0$ et $u_C = 0$.
- Un condensateur sous tension : il ne laisse passer **aucun courant en régime permanent** ($i = 0$), mais il laisse passer le courant **transitoire** de charge.
- Sa tension **ne peut pas changer brutalement** : $u_C(0^+) = u_C(0^-)$. C'est la propriété clé des calculs de BAC.
:::

## Charge du condensateur

:::formule Circuit de charge
Un générateur de fem $\mathcal{E}$, une résistance $R$ et un condensateur $C$ en série, chargé à $t = 0$ :

$$
\mathcal{E} = R\,i + u_C, \qquad i = C\frac{\mathrm{d}u_C}{\mathrm{d}t}
$$

La solution est :

$$
\boxed{u_C(t) = \mathcal{E}\left(1 - e^{-t/\tau}\right)}, \qquad \boxed{\tau = R\,C}
$$

$$
i(t) = \frac{\mathcal{E}}{R}\,e^{-t/\tau}
$$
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
Le condensateur chargé à $u_C(0) = U_0$ est déconnecté du générateur et mis en circuit avec la seule résistance $R$ :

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

Le temps caractéristique se lit sur le graphique : à $t = \tau$, $u_C$ a franchi 63 % (charge) ou perdu 63 % (décharge) de sa valeur initiale.
:::

:::piege « Le condensateur est en court-circuit en régime permanent »
Oui pour le **courant** ($i = 0$ ne circule plus, le condensateur bloque le courant continu), mais non pour la **tension** : $u_C = \mathcal{E}$ en régime permanent de charge. Il faut distinguer la tension (qui reste) et le courant (qui s'annule).
:::

## Applications

:::formule Ce qu'il faut savoir des applications
| Dispositif | Principe |
| --- | --- |
| **Filtre RC** | atténue les hautes fréquences : $f_c = 1/(2\pi RC)$ |
| **Circuit de temporisation** | le délai est fixé par $\tau = RC$ (flashs, clignotants) |
| **Circuit d'avalanche (déclenchement)** | décharge brutale du condensateur : impulsion courte et énergétique |
| **Alimentation à découpage** | le condensateur lisse les variations de tension |
| **Filtre de lissage** | après redressement, $u_C$ ne retombe pas à zéro |
:::

:::remarque Au Sénégal
Les panneaux solaires des installations isolées sont associés à des **batteries** et des condensateurs de lissage : le contrôleur de charge stabilise la tension fournie aux lampes LED et aux téléviseurs des foyers hors réseau. Le calcul de $\tau = RC$ permet de dimensionner ces filtres pour que la tension ne varie pas de plus de quelques pourcents.
:::

## Ce qu'il faut retenir

- Charge : $u_C(t) = \mathcal{E}(1 - e^{-t/\tau})$, $i(t) = (\mathcal{E}/R)e^{-t/\tau}$.
- Décharge : $u_C(t) = U_0 e^{-t/\tau}$, courant inversé.
- **Constante de temps** : $\tau = RC$ (s) ; à $t = \tau$, 63 % ; régime permanent après $3\tau$ à $5\tau$.
- À $t = 0$ : $u_C(0) = U_0$ (tension continue), condensateur en court-circuit pour le courant initial.
- Énergie : $W = \frac{1}{2}Cu_C^2$ (J).
- Applications : filtre RC ($f_c = 1/2\pi RC$), temporisation, lissage.
