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

:::remarque Objectif du chapitre
L’induction électromagnétique est l’apparition d’une force électromotrice dans un circuit soumis à une **variation de flux magnétique**. On étudie le flux, la loi de Faraday et la loi de Lenz (sens du courant induit), puis l’**auto-induction** et le comportement d’un dipôle R-L lors de l’établissement et de la rupture du courant, avec la constante de temps $\tau = L/R$.
:::

## Flux magnétique

:::formule Flux à travers une surface
Le flux magnétique mesure l’importance du champ qui traverse une surface plane $S$, orientée par un vecteur normal unitaire $\vec{n}$ (dont le sens est lié au sens positif choisi pour le circuit par la règle de la main droite). C’est un **produit scalaire** :

$$
\Phi = \vec{B} \cdot \vec{S} = \vec{B} \cdot S\,\vec{n} = B\,S\cos\theta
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
Toute variation de flux magnétique à travers un circuit y fait apparaître une **force électromotrice induite** $e$ ; si le circuit est fermé, elle y fait circuler un **courant induit** $i = e/R_{\text{totale}}$ :

$$
\boxed{e = -\frac{\mathrm{d}\Phi}{\mathrm{d}t}}
\qquad
\text{Pour une bobine : } e = -N\,\frac{\mathrm{d}\Phi}{\mathrm{d}t}
$$

La fem induite est d’autant plus grande que le flux varie vite. Elle ne dépend pas de la cause de la variation (déplacement de l’aimant, déplacement ou déformation du circuit, variation de $B$). Pour une variation pendant $\Delta t$, on calcule la fem moyenne $|e| = |\Delta\Phi|/\Delta t$. Cas d’une tige de longueur $\ell$ glissant à la vitesse $v$ sur des rails, perpendiculairement à $\vec{B}$ : $|e| = B\,\ell\,v$.
:::

:::definition Loi de Lenz (sens du courant induit)
Le courant induit est toujours dirigé de telle sorte que **son action magnétique s’oppose à la variation de flux qui l’a provoqué**.

C’est l’application du principe de conservation de l’énergie : si le courant induit amplifiait la variation, on obtiendrait de l’énergie pour rien.
:::

:::methode Appliquer la loi de Lenz en trois temps
1. Déterminer le sens du flux **avant** la variation (règle de la main droite).
2. Dire si le flux **augmente ou diminue**.
3. Le courant induit crée un champ (et un flux) qui **s’oppose** à ce changement : si le flux **croît**, le champ induit est de **sens contraire** au champ inducteur ; si le flux **décroît**, le champ induit est de **même sens**, pour le soutenir.
4. La règle de la main droite appliquée au champ induit donne le sens du courant induit.
:::

:::exemple Aimant entrant dans une bobine
Un pôle Nord s’approche de la bobine : le flux (dirigé dans le sens du mouvement) **augmente**. Le courant induit crée un champ qui **s’oppose** à l’approche : le côté de la bobine qui fait face à l’aimant devient un pôle Nord, qui repousse l’aimant entrant. En retirant l’aimant, les polarités s’inversent : le courant change de sens.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le **signe moins** de la loi de Faraday.
2. Confondre le sens du flux et le sens du courant induit : il faut toujours passer par la comparaison des flux.
3. Donner $e$ sans unité : elle se mesure en **volts**.
4. Croire que la fem induite dépend du circuit : elle dépend de la **variation de flux**, pas du courant qui en découlera.
:::

## L’auto-induction

:::definition Auto-induction
Une bobine parcourue par un courant crée un champ magnétique, donc un flux à travers ses propres spires : c’est le **flux propre** $\Phi = L\,i$. Toute variation du courant fait varier ce flux et induit une fem dans la bobine elle-même : c’est l’**auto-induction**.
:::

:::formule Inductance et tension aux bornes d’une bobine
$$
\Phi_{\text{propre}} = L\,i, \qquad e = -L\,\frac{\mathrm{d}i}{\mathrm{d}t}
$$

En convention récepteur, la tension aux bornes d’une bobine d’inductance $L$ et de résistance $r$ est :
$$
\boxed{u_L = r\,i + L\,\frac{\mathrm{d}i}{\mathrm{d}t}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $L$ (inductance) | henry (H) = V·s·A$^{-1}$ |
| $i$ | A |
| $\mathrm{d}i/\mathrm{d}t$ | A·s$^{-1}$ |

- $L$ ne dépend que de la bobine (nombre de spires, dimensions, noyau) ; pour un solénoïde long sans noyau : $L = \mu_0\,\dfrac{N^2 S}{\ell}$.
- Plus $L$ est grand, plus la bobine s’oppose aux **variations** du courant : elle retarde l’établissement et la rupture du courant.
- Une bobine parcourue par un courant **constant** ($\mathrm{d}i/\mathrm{d}t = 0$) ne génère aucune fem : elle se comporte comme un simple conducteur de résistance $r$.
- L’intensité du courant dans une bobine est une fonction **continue** du temps.
:::

:::formule Énergie emmagasinée dans une bobine
$$
W = \frac{1}{2}\,L\,i^{2} \quad (\text{joule, J})
$$

L’énergie est stockée dans le champ magnétique de la bobine, comme l’énergie d’un condensateur est stockée dans son champ électrique ($W_C = \frac{1}{2}Cu_C^2$).
:::

## Circuit R-L : établissement du courant

:::formule Équation du circuit
Un générateur de tension constante $\mathcal{E}$, une résistance $R$ et une bobine $L$ en série ($R$ désigne la résistance totale du circuit, bobine comprise). On ferme l’interrupteur à $t = 0$ ; la loi d’additivité des tensions donne :

$$
\mathcal{E} = R\,i + L\,\frac{\mathrm{d}i}{\mathrm{d}t}
\quad\Longleftrightarrow\quad
\frac{L}{R}\,\frac{\mathrm{d}i}{\mathrm{d}t} + i = \frac{\mathcal{E}}{R}
$$

Avec $i(0) = 0$ (continuité du courant) :

$$
\boxed{i(t) = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right)}, \qquad
\boxed{\tau = \frac{L}{R}}
$$

| Grandeur | Unité |
| --- | --- |
| $\tau$ (constante de temps) | s |
| $L$ | H |
| $R$ | $\Omega$ |

Vérification : $[\text{H}]/[\Omega] = (\text{V·s·A}^{-1})/(\text{V·A}^{-1}) = \text{s}$. ✓
:::

:::formule Régime permanent ($t \gg \tau$)
$$
i_{\infty} = \frac{\mathcal{E}}{R}
$$

En régime permanent, le courant ne varie plus : la bobine se comporte comme un simple conducteur. Pendant le régime transitoire, le courant croît vers cette valeur sans jamais la dépasser.
:::

:::formule Rupture du courant
Le courant ayant atteint $I_0 = \mathcal{E}/R$, on supprime le générateur à $t = 0$ en laissant la bobine reliée à la résistance (commutateur, ou diode en parallèle). L’équation devient $\dfrac{L}{R}\dfrac{\mathrm{d}i}{\mathrm{d}t} + i = 0$ :
$$
\boxed{i(t) = I_0\,e^{-t/\tau}}, \qquad \tau = \frac{L}{R}
$$
À $t = \tau$, le courant ne vaut plus que 37 % de $I_0$. Si l’on ouvre brutalement un circuit inductif sans lui laisser de chemin, $\mathrm{d}i/\mathrm{d}t$ devient très grand : une **surtension** apparaît aux bornes de la bobine et provoque une étincelle aux bornes de l’interrupteur. On protège le circuit par une **diode de roue libre** montée en parallèle sur la bobine.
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
$\tau = L/R$ est la durée au bout de laquelle le courant a atteint **63 %** de sa valeur finale. Une grande inductance ou une petite résistance ralentissent l’établissement. Graphiquement, la tangente à l’origine de $i(t)$ coupe l’asymptote $i = \mathcal{E}/R$ à $t = \tau$. Après environ $5\tau$, on considère le régime permanent atteint.
:::

## Applications

:::formule Ce qu’il faut retenir des applications
| Dispositif | Principe |
| --- | --- |
| **Alternateur** | un aimant (rotor) tourne devant des bobines : la variation de flux produit une tension alternative |
| **Transformateur** | induction mutuelle : deux bobines couplées par un noyau de fer, $U_2/U_1 = N_2/N_1$ |
| **Microphone électrodynamique** | une bobine liée à la membrane se déplace devant un aimant : tension induite |
| **Plaque à induction, freins à courants de Foucault** | courants induits dans une masse métallique : échauffement ou force de freinage |
| **Bobine de lissage** | limite les variations rapides du courant |
:::

:::remarque Transformateur et réseau
Le transformateur élève la tension pour le **transport** en haute tension (pour une même puissance, le courant est plus faible et les pertes $R I^2$ sont réduites) puis l’abaisse pour les usagers. C’est pourquoi le réseau de la Senelec comporte des postes de transformation entre les lignes à haute tension et la distribution en basse tension (230 V).
:::

## Ce qu’il faut retenir

- Flux : $\Phi = BS\cos\theta$ (Wb) ; flux total d’une bobine : $N\Phi$.
- **Faraday** : $e = -N\dfrac{\mathrm{d}\Phi}{\mathrm{d}t}$ ; **Lenz** : le courant induit s’oppose, par ses effets, à la cause qui lui donne naissance.
- **Auto-induction** : $\Phi = Li$, $e = -L\dfrac{\mathrm{d}i}{\mathrm{d}t}$, $u_L = ri + L\dfrac{\mathrm{d}i}{\mathrm{d}t}$, $L$ en henry ; énergie $W = \frac{1}{2}Li^2$.
- Circuit **R-L** : établissement $i(t) = \dfrac{\mathcal{E}}{R}(1 - e^{-t/\tau})$, rupture $i(t) = I_0 e^{-t/\tau}$, avec $\tau = L/R$ ; régime permanent $i_\infty = \mathcal{E}/R$ après environ $5\tau$.
- Applications : alternateur, transformateur, microphone, plaques à induction, freinage par courants de Foucault.
