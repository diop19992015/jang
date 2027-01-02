---
titre: Équations différentielles linéaires
accroche: Premier et second ordre à coefficients constants · Équations avec second membre · Liens avec les sciences physiques
series: S2, S4, S5
ordre: 39
duree: 45
demo: false
statut: publie
objectifs:
  - Premier et second ordre à coefficients constants
  - Équations avec second membre
  - Liens avec les sciences physiques
partie: Analyse
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
L'équation différentielle est le **langage des lois d'évolution** : décroissance radioactive, charge d'un condensateur, oscillations d'un pendule ou d'un circuit $LC$ se traduisent toutes par une équation à résoudre. Au BAC, la résolution d'une équation du premier ordre (par la formule ou par la méthode des solutions particulières) et du second ordre (équation caractéristique) tombe régulièrement, souvent en **lien avec la partie physique** du programme de PC.
:::

## Rappels : équation différentielle et solution

:::definition Équation différentielle
Une **équation différentielle** lie une fonction $y$ à ses dérivées $y'$, $y''$,…. La **résolution** consiste à trouver toutes les fonctions $y$ (les **solutions**) vérifiant l'équation.

- **Ordre** : plus haute dérivée qui apparaît (1 si $y'$ seulement, 2 si $y''$ apparaît).
- **Linéaire** : $y$ et ses dérivées n'apparaissent qu'au premier degré, sans produit entre elles.
- **Coefficients constants** : les coefficients de $y$, $y'$, $y''$ sont des réels fixes.
:::

:::remarque Solution générale et condition initiale
L'ensemble des solutions comporte une **constante libre** par ordre (une constante $k$ pour l'ordre 1, deux $k_1, k_2$ pour l'ordre 2). Une **condition initiale** ($y(x_0) = y_0$) fixe la ou les constantes et isole une **solution particulière**.
:::

:::methode Les deux modes de résolution
- **Sens algébrique** : reconnaître le type de l'équation (premier ou second ordre, second membre ou non) puis appliquer la formule correspondante.
- **Lecture graphique** (complément) : pour $y' = f(x\,;\,y)$, on place en chaque point $M(x\,;\,y)$ un petit segment de pente $f(x\,;\,y)$ ; c'est le **champ de pentes**. Les courbes des solutions sont tangentes en chacun de leurs points au segment placé en ce point ; une condition initiale désigne celle qui passe par un point donné.
:::

## Équations différentielles linéaires du premier ordre

:::formule Équation homogène $y' + a\,y = 0$
Pour $a \in \mathbb{R}$, les solutions sont

$$
y(x) = k\,e^{-ax}, \qquad k \in \mathbb{R}.
$$

Cas fondamental $y' = \lambda y$ (croissance/décroissance exponentielle) : $y(x) = y(0)\,e^{\lambda x}$.
:::

:::formule Équation $y' + a\,y = b$ ($a \neq 0$, $b$ réel)
1. Une **solution particulière** constante : $y_p = \dfrac{b}{a}$ (car $y_p' = 0$ et $a y_p = b$).
2. La **solution générale** :

$$
y(x) = k\,e^{-ax} + \frac{b}{a}, \qquad k \in \mathbb{R}.
$$
:::

:::exemple Résolution complète
Résoudre $y' - 2y = 4$.

Ici $a = -2$ et $b = 4$. Solution particulière constante : $y_p = \dfrac{b}{a} = \dfrac{4}{-2} = -2$ (vérification : $y_p' - 2y_p = 0 + 4 = 4$ ✓).

Solution générale :

$$
y(x) = k\,e^{2x} - 2, \qquad k \in \mathbb{R}.
$$

Si l'on impose $y(0) = 1$ : $1 = k - 2$, donc $k = 3$ et $y(x) = 3e^{2x} - 2$.
:::

:::formule Équation $y' + a\,y = b(x)$ (second membre variable, complément)
Dans les sujets, une solution particulière est en général suggérée (on en donne la forme). Pour information, la solution générale est :

$$
y(x) = e^{-ax}\left(k + \int e^{ax}\,b(x)\,dx\right).
$$

On vérifie en dérivant : le produit $e^{-ax}\times(\dots)$ donne bien $-a e^{-ax}(k + \int \dots) + e^{-ax} \times e^{ax}b(x) = -ay + b(x)$.
:::

:::methode Méthode des solutions particulières (à retenir)
1. Trouver **une** solution particulière $y_p$ adaptée au second membre (constante si $b$ est constant).
2. Écrire le **général de l'homogène** : $k e^{-ax}$.
3. Additionner : $y = y_p + y_{\text{homogène}}$.
4. Utiliser la condition initiale pour fixer $k$, puis **vérifier** en dérivant.
:::

:::erreur Erreurs qui coûtent des points
- Oublier la constante $k$ : « $y = -2$ » pour $y' - 2y = 4$ n'est qu'**une** solution.
- Mauvais signe dans l'exposant : $y' + ay = 0$ donne $e^{-ax}$, pas $e^{ax}$.
- Fixer la condition initiale **avant** d'avoir écrit la solution générale.
:::

## Équations différentielles linéaires du second ordre

:::formule Équation homogène $y'' + p\,y' + q\,y = 0$
On résout l'**équation caractéristique**

$$
X^2 + pX + q = 0.
$$

Soit $\Delta = p^2 - 4q$ son discriminant et $r_1$, $r_2$ ses racines :

- $\Delta > 0$ (deux racines réelles distinctes) : $y(x) = k_1 e^{r_1 x} + k_2 e^{r_2 x}$ ;
- $\Delta = 0$ (racine double $r$) : $y(x) = (k_1 + k_2 x)\,e^{rx}$ ;
- $\Delta < 0$ (racines conjuguées $\alpha \pm i\beta$) : $y(x) = e^{\alpha x}\big(k_1\cos(\beta x) + k_2\sin(\beta x)\big)$.
:::

:::exemple Trois cas types
- $y'' - 3y' + 2y = 0$ : $X^2 - 3X + 2 = 0$ a pour racines $1$ et $2$, donc $y = k_1 e^x + k_2 e^{2x}$.
- $y'' - 4y' + 4y = 0$ : $X^2 - 4X + 4 = (X-2)^2$, racine double $2$, donc $y = (k_1 + k_2 x)e^{2x}$.
- $y'' + 4y = 0$ : $X^2 + 4 = 0$ a pour racines $\pm 2i$ ($\alpha = 0$, $\beta = 2$), donc

$$
y = k_1\cos(2x) + k_2\sin(2x).
$$
:::

:::formule Second membre constant $y'' + p\,y' + q\,y = B$ (avec $q \neq 0$)
On cherche une solution **constante** $y_p = \dfrac{B}{q}$ (alors $y_p' = y_p'' = 0$). La solution générale est

$$
y = y_p + y_{\text{homogène}},
$$

où $y_{\text{homogène}}$ est celle du paragraphe précédent.
:::

:::exemple Équation avec second membre
Résoudre $y'' + y = 2$.

- Homogène $y'' + y = 0$ : $X^2 + 1 = 0$, racines $\pm i$, solutions $k_1\cos x + k_2\sin x$.
- Solution particulière constante : $y_p = \dfrac{2}{1} = 2$ (vérification : $0 + 2 = 2$ ✓).

Solution générale :

$$
y(x) = k_1\cos x + k_2\sin x + 2.
$$

Avec $y(0) = 3$ et $y'(0) = 0$ : $k_1 + 2 = 3$ donc $k_1 = 1$ ; $y' = -k_1\sin x + k_2\cos x$ donne $k_2 = 0$. Donc $y(x) = \cos x + 2$.
:::

:::methode Méthode en 4 étapes (second ordre)
1. Écrire l'équation sous la forme canonique $y'' + p y' + q y = B$.
2. Résoudre l'équation caractéristique et écrire $y_{\text{homogène}}$ selon $\Delta$.
3. Si $B \neq 0$, ajouter la solution particulière $\dfrac{B}{q}$ (constante, $q \neq 0$).
4. Imposer les conditions initiales pour fixer $k_1$ et $k_2$, puis vérifier.
:::

## Liens avec les sciences physiques

:::exemple Radioactivité (loi de décroissance)
Le nombre $N$ d'atomes radioactifs satisfait $N' = -\lambda N$ avec $\lambda > 0$ :

$$
N(t) = N_0\,e^{-\lambda t}, \qquad N_0 = N(0).
$$

La demi-vie $T$ ($N(T) = \dfrac{N_0}{2}$) vaut $T = \dfrac{\ln 2}{\lambda}$.
:::

:::exemple Charge d'un condensateur (circuit $RC$)
Dans un circuit $RC$ alimenté par une force électromotrice $E$, l'intensité $i = q'$ et la loi des mailles donne $E = R q' + \dfrac{q}{C}$, c'est-à-dire

$$
q' + \frac{1}{RC}\,q = \frac{E}{R}.
$$

C'est une équation linéaire du premier ordre avec $a = \dfrac{1}{RC}$ et $b = \dfrac{E}{R}$ : la solution particulière constante (régime permanent) est $q_p = \dfrac{b}{a} = RC \times \dfrac{E}{R} = CE$ (charge finale), et avec $q(0) = 0$,

$$
q(t) = CE\left(1 - e^{-t/RC}\right).
$$

Au bout d'une durée $\tau = RC$ (constante de temps), $q(\tau) = CE(1 - e^{-1}) \approx 0{,}63\,CE$ : le condensateur est chargé à environ $63\,\%$.
:::

:::exemple Oscillations ($y'' + \omega^2 y = 0$)
Pour un pendule élastique (ressort de raideur $k$, masse $m$), un pendule simple aux petites oscillations ou un circuit $LC$, l'équation est $y'' + \omega^2 y = 0$ avec respectivement $\omega^2 = \dfrac{k}{m}$, $\omega^2 = \dfrac{g}{\ell}$ ou $\omega^2 = \dfrac{1}{LC}$. Les racines caractéristiques sont $\pm i\omega$, donc

$$
y(t) = k_1\cos(\omega t) + k_2\sin(\omega t) = A\cos(\omega t + \varphi),
$$

mouvement **périodique** de pulsation $\omega$, période $T = \dfrac{2\pi}{\omega}$. Le cas $\Delta < 0$ est exactement le cas des **oscillations**.
:::

:::piege Repérer le sens physique
À l'écriture de $y' = \lambda y$, vérifier le signe de $\lambda$ : $\lambda > 0$ = croissance exponentielle (population sans limite), $\lambda < 0$ = décroissance (radioactivité, refroidissement). Un signe inversé fait changer totalement l'interprétation — et les points de la question de rédaction.
:::

## Ce qu'il faut retenir

- Ordre 1, $y' + ay = 0$ : $y = k e^{-ax}$ ; $y' = \lambda y$ : $y = y(0)e^{\lambda x}$.
- Ordre 1, $y' + ay = b$ ($a \neq 0$) : $y = k e^{-ax} + \dfrac{b}{a}$ ; second membre variable : $y = e^{-ax}\left(k + \int e^{ax}b(x)dx\right)$.
- Ordre 2 homogène : équation caractéristique $X^2 + pX + q = 0$ ; les trois cas $\Delta > 0$, $\Delta = 0$, $\Delta < 0$ (le cas $\Delta < 0$ donne $\cos$ et $\sin$).
- Second membre constant $B$ : ajouter la constante $\dfrac{B}{q}$ ($q \neq 0$) à la solution homogène.
- Une condition initiale fixe une constante ; deux conditions initiales en fixent deux.
- Physique : radioactivité et $RC$ = premier ordre ; pendule et $LC$ = second ordre à $\Delta < 0$.
