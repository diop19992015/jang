---
titre: P10. Oscillations électriques libres et oscillations électriques forcées
accroche: Oscillations libres d’un circuit (L, C) · Régime forcé d’un circuit (R, L, C) · Impédance, résonance, bande passante · Puissance moyenne et facteur de puissance
series: S1, S2, S3, S4, S5, STIDD
ordre: 20
duree: 90
demo: false
statut: publie
objectifs:
  - Oscillations libres d’un circuit (L, C)
  - Régime forcé d’un circuit (R, L, C)
  - Impédance, résonance, bande passante
  - Puissance moyenne et facteur de puissance
partie: Physique — Oscillations et optique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
Étudier d’abord les **oscillations libres** d’un circuit (L, C) — équation différentielle, pulsation propre, échanges d’énergie — et leur amortissement dans un circuit (R, L, C), puis les **oscillations forcées** d’un circuit (R, L, C) série alimenté par un générateur sinusoïdal : impédance, déphasage, **résonance d’intensité**, bande passante, facteur de qualité et puissance moyenne.
:::

## Oscillations libres d’un circuit (L, C)

:::definition Oscillations libres
On charge un condensateur de capacité $C$ sous une tension $U_0$, puis on le relie à une bobine d’inductance $L$ de résistance négligeable. Le condensateur se décharge dans la bobine, qui le recharge en sens inverse, et ainsi de suite : la charge $q$ et l’intensité $i$ oscillent sans source extérieure. Ce **circuit (L, C)** est l’analogue électrique du pendule élastique ($q \leftrightarrow x$, $L \leftrightarrow m$, $1/C \leftrightarrow k$).
:::

:::formule Équation différentielle
Avec $i = \dfrac{dq}{dt}$, $u_C = \dfrac{q}{C}$ et $u_L = L\dfrac{di}{dt}$, la loi des mailles $u_L + u_C = 0$ donne
$$
\frac{d^{2}q}{dt^{2}} + \frac{1}{LC}\,q = 0
$$
Sa solution est sinusoïdale : $q(t) = Q_m\cos(\omega_0 t + \varphi)$, avec $Q_m = CU_0$ ; l’intensité $i(t) = -Q_m\omega_0\sin(\omega_0 t + \varphi)$ a pour amplitude $I_m = Q_m\omega_0$.
:::

:::formule Pulsation propre et période
$$
\boxed{\omega_0 = \frac{1}{\sqrt{L\,C}} \quad (\text{rad·s}^{-1})}
$$

$$
T_0 = \frac{2\pi}{\omega_0} = 2\pi\sqrt{LC} \qquad
f_0 = \frac{1}{2\pi\sqrt{LC}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $L$ | henry (H) |
| $C$ | farad (F) |
| $\omega_0$ | rad·s$^{-1}$ |
| $f_0$ | Hz |
:::

:::formule Échanges d’énergie
- Le condensateur stocke l’énergie **électrique** : $W_C = \frac{1}{2}Cu_C^2 = \dfrac{q^2}{2C}$.
- La bobine stocke l’énergie **magnétique** : $W_L = \frac{1}{2}Li^2$.
- En l’absence de résistance, l’énergie totale est conservée : $W = W_C + W_L = \dfrac{Q_m^2}{2C} = \dfrac{1}{2}LI_m^2 = \text{cte}$. En dérivant $W$ par rapport au temps, on retrouve l’équation différentielle.

Le courant et la tension oscillent en **quadrature** (déphasage de $\pi/2$) : $u_C$ est maximale quand $i = 0$, et inversement. Les énergies $W_C$ et $W_L$ oscillent à la période $T_0/2$.
:::

:::exemple Un circuit LC
$L = 10$ mH, $C = 1\ \mu$F :
$$
\omega_0 = \frac{1}{\sqrt{10 \times 10^{-3} \times 10^{-6}}} = \frac{1}{\sqrt{10^{-8}}} = 10^{4}\ \text{rad·s}^{-1}
$$
$$
f_0 = \frac{10^{4}}{2\pi} = 1{,}6\ \text{kHz}
$$

C’est la fréquence d’oscillation du circuit, dans le domaine audible.
:::

:::remarque Rôle de la résistance
Si le circuit comporte une résistance $R$, l’équation devient $L\dfrac{d^2q}{dt^2} + R\dfrac{dq}{dt} + \dfrac{q}{C} = 0$ : l’énergie se dissipe par effet Joule et les oscillations sont **amorties**.
- $R$ faible : régime **pseudo-périodique**, l’amplitude décroît ; la pseudo-période $T$ est voisine de $T_0$.
- $R$ grande : régime **apériodique**, le condensateur se décharge sans osciller (le cas limite est le régime **critique**).

Pour entretenir les oscillations, on ajoute un dispositif qui compense à chaque instant l’énergie perdue (montage à « résistance négative »).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la racine : $\omega_0 = 1/\sqrt{LC}$, pas $1/LC$.
2. Confondre $\omega_0$ (rad·s$^{-1}$) et $f_0$ (Hz) : $f_0 = \omega_0/2\pi$.
3. Exprimer $C$ en $\mu$F sans conversion ($10^{-6}$).
:::

## Régime forcé d’un circuit (R, L, C)

:::definition Régime forcé
En régime forcé, le circuit (le **résonateur**) est alimenté par un **générateur sinusoïdal** (l’**excitateur**) : après une courte phase transitoire, toutes les grandeurs oscillent à la **pulsation $\omega$ imposée par le générateur**, et non à la pulsation propre.

On écrit $i(t) = I_m\cos(\omega t)$ et $u(t) = U_m\cos(\omega t + \varphi)$, où $\varphi$ est la phase de la tension par rapport à l’intensité. Les valeurs efficaces valent $I = I_m/\sqrt{2}$ et $U = U_m/\sqrt{2}$.
:::

:::formule Réactances
$$
X_L = \omega\,L \quad (\Omega),
\qquad
X_C = \frac{1}{\omega\,C} \quad (\Omega)
$$

- $X_L$ augmente avec la fréquence : la bobine s’oppose aux hautes fréquences.
- $X_C$ diminue avec la fréquence : le condensateur s’oppose aux basses fréquences.
:::

:::formule Impédance du circuit série R-L-C
$$
\boxed{Z = \sqrt{R^{2} + (X_L - X_C)^{2}} \quad (\Omega)}
$$

$$
U = Z\,I \quad (\text{valeurs efficaces}), \qquad U_m = Z\,I_m
$$

Ce résultat s’obtient par la **construction de Fresnel** : on représente $u_R$ par un vecteur de longueur $RI_m$ en phase avec $i$, $u_L$ par un vecteur $L\omega I_m$ en avance de $\pi/2$, $u_C$ par un vecteur $I_m/(C\omega)$ en retard de $\pi/2$ ; la somme donne le vecteur représentant $u$.

Déphasage entre la tension et le courant :
$$
\tan\varphi = \frac{X_L - X_C}{R}
$$

- $X_L > X_C$ : circuit **inductif**, la tension devance le courant ($\varphi > 0$).
- $X_L < X_C$ : circuit **capacitif**, le courant devance la tension ($\varphi < 0$).
:::

:::methode Régime forcé en cinq étapes
1. Lire $\omega$ de la source (ou $f$ puis $\omega = 2\pi f$).
2. Calculer $X_L = \omega L$ et $X_C = 1/(\omega C)$ avec les unités converties.
3. Calculer $Z = \sqrt{R^2 + (X_L - X_C)^2}$.
4. Calculer $I = U/Z$ et les tensions $U_R = RI$, $U_L = X_L I$, $U_C = X_C I$.
5. Déterminer le déphasage $\varphi$ et interpréter (inductif ou capacitif).
:::

:::erreur Les erreurs qui coûtent des points
1. Additionner $R$, $X_L$ et $X_C$ directement : il faut la somme vectorielle, d’où la racine carrée.
2. Oublier $\omega = 2\pi f$ quand la fréquence est donnée en Hz.
3. Mélanger valeurs maximales et valeurs efficaces : $U = ZI$ et $U_m = ZI_m$ sont vraies, mais $U_m = ZI$ est faux ($U_m = U\sqrt{2}$).
:::

## Résonance et bande passante

:::formule Résonance
La **résonance** survient quand les réactances se compensent :
$$
X_L = X_C \Rightarrow \omega_0 L = \frac{1}{\omega_0 C}
$$
$$
\boxed{\omega_0 = \frac{1}{\sqrt{LC}}}
$$

À la résonance :
- $Z = R$ (minimum) → $I = U/R$ (**maximum**) ;
- $\varphi = 0$ : le circuit est **résistif**, tension et courant sont en phase ;
- $U_L = U_C = Q\,U$ : les deux tensions, en opposition de phase, se compensent ; elles peuvent être très supérieures à la tension de la source (**surtension**).

La résonance d’intensité a lieu à la pulsation propre $\omega_0$ quelle que soit la valeur de $R$ ; plus $R$ est faible, plus la résonance est **aiguë**.
:::

:::formule Bande passante
Autour de la résonance, l’intensité reste supérieure à $I_{\max}/\sqrt{2}$ entre les **fréquences limites** $f_1$ et $f_2$ :

$$
\boxed{\Delta f = f_2 - f_1 = \frac{R}{2\pi L} = \frac{f_0}{Q}}
$$

$$
\boxed{Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}} \quad \text{(facteur de qualité)}
$$

- $Q$ grand → bande étroite → sélectivité **forte** (bon filtre).
- $Q$ petit → bande large → sélectivité **faible**.
:::

:::exemple Sélectivité d’un poste de radio
Le circuit d’accord d’un récepteur en ondes moyennes est réglé (en faisant varier $C$) sur une station à $f_0 = 1{,}0$ MHz. Avec $Q = 100$, la bande passante vaut
$$
\Delta f = \frac{f_0}{Q} = \frac{1{,}0 \times 10^{6}}{100} = 10\ \text{kHz}
$$
ce qui est de l’ordre de l’écart entre deux stations voisines (9 kHz) : le poste capte la station choisie en atténuant les autres. Plus $R$ est faible, plus $Q$ est grand, plus la bande est étroite et le poste sélectif.
:::

:::methode Lire une courbe de résonance
1. Repérer $f_0$ où $I$ est maximal : c’est $f_0 = 1/(2\pi\sqrt{LC})$.
2. Descendre à $I_{\max}/\sqrt{2}$ (soit 0,707 $I_{\max}$) : les abscisses donnent $f_1$ et $f_2$.
3. La bande passante est $\Delta f = f_2 - f_1$ ; comparer à $f_0/Q$.
4. Conclure sur la sélectivité : bande étroite = bon filtrage.
:::

:::piege « À la résonance, les tensions sont nulles »
Non : $U_L$ et $U_C$ sont égales ($U_L = U_C = QU$) et en opposition de phase ($u_L$ en avance de $\pi/2$ sur $i$, $u_C$ en retard de $\pi/2$) : elles se compensent dans la somme, pas individuellement. Le condensateur ou la bobine peut même subir une tension très supérieure à celle de la source.
:::

## Puissance moyenne et facteur de puissance

:::formule Puissance moyenne consommée
En régime sinusoïdal, seule la résistance dissipe de l’énergie :
$$
\boxed{P = U_R\,I = R\,I^{2} = U\,I\cos\varphi \quad (\text{W})}
$$

Les bobines et condensateurs idéaux (sans résistance interne) ne consomment **aucune puissance moyenne** : ils restituent l’énergie qu’ils stockent.
:::

:::formule Facteur de puissance
$$
\boxed{\cos\varphi = \frac{R}{Z} = \frac{U_R}{U}}
$$

- $\cos\varphi = 1$ : circuit purement résistif, $P = UI$ (puissance maximale).
- $\cos\varphi = 0{,}5$ : seule la moitié de $UI$ est effectivement consommée.
- Plus $\cos\varphi$ est proche de 1, plus l’installation est **efficace**.
:::

:::exemple Calcul de puissance
$U = 230$ V, $I = 5$ A, $\cos\varphi = 0{,}8$ :
$$
P = 230 \times 5 \times 0{,}8 = 920\ \text{W}
$$

Sans compensation ($\cos\varphi = 1$), la même puissance demanderait seulement $I = P/U = 4{,}0$ A : le déphasage fait circuler un courant « réactif » inutile, qui surchauffe les câbles. C’est pourquoi les usines compensent le facteur de puissance avec des condensateurs.
:::

:::remarque Applications
Les gros consommateurs (moteurs de pompes, usines, installations frigorifiques) sont surtout **inductifs** : un $\cos\varphi$ faible augmente l’intensité, donc les pertes dans les lignes. Les distributeurs d’électricité imposent un facteur de puissance minimal et facturent l’énergie réactive ; on installe des batteries de condensateurs pour relever $\cos\varphi$.
:::

:::formule Tableau récapitulatif
| Grandeur | Expression | Unité |
| --- | --- | --- |
| Réactance inductive | $X_L = \omega L$ | $\Omega$ |
| Réactance capacitive | $X_C = 1/(\omega C)$ | $\Omega$ |
| Impédance | $Z = \sqrt{R^2 + (X_L - X_C)^2}$ | $\Omega$ |
| Courant efficace | $I = U/Z$ | A |
| Déphasage | $\tan\varphi = (X_L - X_C)/R$ | rad |
| Résonance | $\omega_0 = 1/\sqrt{LC}$ | rad·s$^{-1}$ |
| Bande passante | $\Delta f = R/(2\pi L)$ | Hz |
| Facteur de qualité | $Q = \omega_0 L/R$ | sans unité |
| Puissance moyenne | $P = UI\cos\varphi$ | W |
:::

## Ce qu’il faut retenir

- Oscillations libres LC : $\ddot{q} + \dfrac{q}{LC} = 0$, $\omega_0 = 1/\sqrt{LC}$, $T_0 = 2\pi\sqrt{LC}$ ; échanges $W_C \leftrightarrow W_L$, énergie totale constante.
- Circuit RLC libre : amortissement (pseudo-périodique si $R$ faible, apériodique si $R$ grande).
- Régime forcé : pulsation imposée par le générateur ; $X_L = \omega L$, $X_C = 1/(\omega C)$, $Z = \sqrt{R^2 + (X_L - X_C)^2}$, $U = ZI$.
- Déphasage : $\tan\varphi = (X_L - X_C)/R$ ; inductif si $X_L > X_C$, capacitif sinon.
- **Résonance** : $X_L = X_C$, $\omega_0 = 1/\sqrt{LC}$, $Z = R$ minimal, $I$ maximal, $\varphi = 0$, surtension $U_C = U_L = QU$.
- Bande passante : $\Delta f = R/(2\pi L) = f_0/Q$ ; $Q = \omega_0 L/R$.
- Puissance : $P = UI\cos\varphi$ ; seul $R$ dissipe de l’énergie ; $\cos\varphi = R/Z$.
