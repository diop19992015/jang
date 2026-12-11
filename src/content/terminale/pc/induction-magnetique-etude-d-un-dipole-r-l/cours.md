---
titre: P8. Induction magnétique – Étude d’un dipôle (R, L)
accroche: Flux et loi de Lenz · Auto-induction · Établissement du courant dans un dipôle (R, L)
series: S1, S2, S3, S4, S5, STIDD
ordre: 18
duree: 60
demo: false
statut: publie
objectifs:
  - Flux et loi de Lenz
  - Auto-induction
  - Établissement du courant dans un dipôle (R, L)
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
L’induction est un des rares chapitres où le BAC demande à la fois une **loi (Faraday-Lenz)** et un **calcul de régime transitoire** ($i(t)$ dans un circuit R-L). La procédure est toujours la même : calculer le flux, le dériver, appliquer la loi de Lenz pour le sens, puis résoudre l’équation différentielle du circuit avec la constante de temps $\tau = L/R$. Comprendre la **règle du sens** (courant induit qui s’oppose à la cause) est indispensable : c’est la question théorique classique.
:::

## Flux magnétique

:::formule Flux à travers une surface
Le flux magnétique mesuré l’importance du champ qui traverse une surface :

$$
\Phi = \vec{B} \wedge \vec{S} = B\,S\cos\theta
$$

$\theta$ = angle entre $\vec{B}$ et la normale $\vec{n}$ de la surface.

| Grandeur | Unité SI |
| --- | --- |
| $\Phi$ (flux) | weber (Wb) = T·m² |
| $B$ | T |
| $S$ | m² |
:::

:::exemple Flux maximal et nul
- Surface **perpendiculaire** au champ ($\theta = 0°$) : $\Phi = BS$ (maximal).
- Surface **parallèle** au champ ($\theta = 90°$) : $\Phi = 0$, rien ne la traverse.
- $B = 0{,}1$ T sur $S = 0{,}05$ m² : $\Phi = 5 \times 10^{-3}$ Wb.
:::

:::remarque Flux d’une bobine à $N$ spires
Le flux total est $N$ fois le flux d’une spire : $\Phi_{\text{tot}} = N\Phi$. C’est ce flux total qui entre dans la loi de Faraday pour une bobine.
:::

## Loi de Faraday et loi de Lenz

:::formule Loi d’induction de Faraday
Toute variation de flux magnétique à travers une spire induit une force électromotrice :

$$
\boxed{\mathcal{E} = -\frac{\mathrm{d}\Phi}{\text{d}t}}
\qquad
\text{Pour une bobine : } \mathcal{E} = -N\,\frac{\mathrm{d}\Phi}{\mathrm{d}t}
$$

La fem induite est d’autant plus grande que le flux varie vite. Elle ne dépend pas de la cause de la variation (mouvement du aimant, mouvement du conducteur, variation de $B$).
:::

:::definition Loi de Lenz (sens du courant induit)
Le courant induit est toujours dirigé de telle sorte que **son action magnétique s’oppose à la variation de flux qui l’a provoqué**.

C’est l’application du principe de conservation de l’énergie : si le courant induit amplifiait la variation, on obtiendrait de l’énergie pour rien.
:::

:::methode Appliquer la loi de Lenz en trois temps
1. Déterminer le sens du flux **avant** la variation (règle de la main droite).
2. Dire si le flux **augmente ou diminue**.
3. Le courant induit crée un flux qui **s’oppose** à ce changement : flux croît → flux induit de même sens que le flux initial, pour le combattre ; flux décroît → flux induit de même sens que le flux initial, pour le soutenir.
:::

:::exemple Aimant entrant dans une bobine
Un pôle Nord s’approche de la bobine : le flux (dirigé dans le sens du mouvement) **augmente**. Le courant induit crée un champ qui **s’oppose** à l’approche : le côté de la bobine qui fait face à l’aimant devient un pôle Nord, qui repousse l’aimant entrant. En retirant l’aimant, les polarités s’inversent : le courant change de sens.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le **signe moins** de la loi de Faraday.
2. Confondre le sens du flux et le sens du courant induit : il faut toujours passer par la comparaison des flux.
3. Donner $\mathcal{E}$ sans unité : elle se mesure en **volts**.
4. Croire que la fem induite dépend du circuit : elle dépend de la **variation de flux**, pas du courant qui en découlera.
:::

## L’auto-induction

:::definition Self-induction
Quand le courant traverse une bobine, il crée un flux qui traverse la bobine elle-même. Toute variation de ce courant induit une fem au sein de la bobine : c’est l’**auto-induction**.
:::

:::formule Coefficient d’inductance
$$
\mathcal{E}_L = -L\,\frac{\mathrm{d}i}{\mathrm{d}t}
$$

| Grandeur | Unité SI |
| --- | --- |
| $L$ (inductance) | henry (H) = V·s·A$^{-1}$ |
| $i$ | A |
| $\mathrm{d}i/\mathrm{d}t$ | A·s$^{-1}$ |

- $L$ ne dépend que de la géométrie de la bobine (nombre de spires, forme, noyau).
- Plus $L$ est grand, plus la bobine « résiste » aux variations de courant.
- Une bobine parcourue par un courant **constant** ($\mathrm{d}i/\mathrm{d}t = 0$) ne génère aucune fem : elle se comporte comme un simple conducteur.
:::

:::formule Énergie emmagasinée dans une bobine
$$
W = \frac{1}{2}\,L\,i^{2} \quad (\text{joule, J})
$$

L’énergie est stockée dans le champ magnétique de la bobine, exactement comme l’énergie d’un condensateur est stockée dans son champ électrique : $W_C = \frac{1}{2}CV^2$.
:::

## Circuit R-L : établissement du courant

:::formule Équation du circuit
Un générateur de fem constante $\mathcal{E}$, une résistance $R$ et une bobine $L$ en série :

$$
\mathcal{E} - L\,\frac{\mathrm{d}i}{\mathrm{d}t} - R\,i = 0
$$

$$
\boxed{i(t) = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right)}, \qquad
\boxed{\tau = \frac{L}{R}}
$$

| Grandeur | Unité |
| --- | --- |
| $\tau$ (constante de temps) | s |
| $L$ | H |
| $R$ | $\Omega$ |

 vérification : $[H]/[\Omega] = (\text{V·s·A}^{-1})/(\text{V·A}^{-1}) = \text{s}$. ✓
:::

:::formule Régime permanent ($t \gg \tau$)
$$
i_{\infty} = \frac{\mathcal{E}}{R}
$$

La bobine ne s’oppose plus au courant : elle ne joue plus que son rôle de conducteur. Le courant croît **exponentiellement**, sans jamais le dépasser.
:::

:::methode Résoudre un problème de circuit R-L
1. Lire $\mathcal{E}$, $R$, $L$ et convertir en unités SI (mH → H !).
2. Calculer $\tau = L/R$ (en secondes).
3. Écrire $i(t) = \dfrac{\mathcal{E}}{R}(1 - e^{-t/\tau})$.
4. Calculer $i$ à l’instant demandé (utiliser la calculatrice : $e^{-x}$).
5. Donner $i_\infty = \mathcal{E}/R$ et comparer (le courant doit rester inférieur).
6. Si demandé : énergie $W = \frac{1}{2}Li^2$.
:::

:::exemple Mise sous tension
$\mathcal{E} = 12$ V, $R = 6{,}0\ \Omega$, $L = 3{,}0$ H :
$$
\tau = \frac{3{,}0}{6{,}0} = 0{,}50 \ \text{s}, \qquad i_{\infty} = \frac{12}{6{,}0} = 2{,}0 \ \text{A}
$$

Après $t = \tau = 0{,}50$ s : $i = 2{,}0(1 - e^{-1}) = 2{,}0 \times 0{,}632 = 1{,}26$ A, soit **63 %** du régime permanent.

Après $t = 3\tau = 1{,}5$ s : $i = 2{,}0(1 - e^{-3}) = 2{,}0 \times 0{,}95 = 1{,}9$ A : le régime permanent est pratiquement atteint.
:::

:::piege L’interprétation de $\tau$
$\tau = L/R$ est le temps au bout duquel le courant a atteint **63 %** de sa valeur finale. Une grande inductance ou une petite résistance ralentissent l’établissement : le courant « traîne ». Après $3\tau$ à $5\tau$, on considère le régime permanent atteint.
:::

## Applications

:::formule Ce qu’il faut retenir des applications
| Dispositif | Principe |
| --- | --- |
| **Transformateur** | induction mutuelle : deux bobines couplées par un noyau fer, $U_1/U_2 = N_1/N_2$ |
| **Bobine d’antenne** | la variation de $B$ induit une fem qui porte le signal radio |
| **Relais électromagnétique** | la bobine attire un contacteur : commande à distance |
| **Freinage par courants de Foucault** | courants induits dans un solide en mouvement : force résistive (freins des trains) |
| **Bobine de roue** | limite les variations brutales de courant (filtre) |
:::

:::remarque Transformateur et réseau
Le transformateur élève la tension pour le **transport** haute tension (pertes $R I^2$ réduites) puis l’abaisse pour les usagers : c’est l’une des raisons pour lesquelles le réseau sénégalais (SONEES) utilise des postes de transformation pour distribuer l’électricité à moindre coût sur de longues distances.
:::

## Ce qu’il faut retenir

- Flux : $\Phi = BS\cos\theta$ (Wb) ; flux total d’une bobine : $N\Phi$.
- **Faraday** : $\mathcal{E} = -N\dfrac{\mathrm{d}\Phi}{\mathrm{d}t}$ ; **Lenz** : le courant induit s’oppose à la variation de flux.
- **Auto-induction** : $\mathcal{E}_L = -L\dfrac{\mathrm{d}i}{\mathrm{d}t}$, $L$ en henry ; énergie $W = \frac{1}{2}Li^2$.
- Circuit **R-L** : $i(t) = \dfrac{\mathcal{E}}{R}(1 - e^{-t/\tau})$ avec $\tau = L/R$ ; régime permanent $i_\infty = \mathcal{E}/R$ après $3\tau$ à $5\tau$.
- Applications : transformateur, antenne, relais, freinage par courants de Foucault.
