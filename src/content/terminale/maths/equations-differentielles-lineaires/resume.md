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

## L'essentiel du chapitre

:::formule Premier ordre homogène
$$
y' + a\,y = 0 \iff y(x) = k\,e^{-ax}, \qquad y' = \lambda y \iff y(x) = y(0)\,e^{\lambda x}
$$
:::

:::formule Premier ordre avec second membre constant
$$
y' + a\,y = b \ (a \neq 0) \iff y(x) = k\,e^{-ax} + \frac{b}{a}
$$

La constante $y_p = \dfrac{b}{a}$ est une **solution particulière** ; on l'ajoute à la solution générale de l'homogène.
:::

:::formule Premier ordre, second membre variable
$$
y' + a\,y = b(x) \iff y(x) = e^{-ax}\left(k + \int e^{ax}\,b(x)\,dx\right)
$$
:::

:::formule Second ordre homogène — équation caractéristique
$$
y'' + p\,y' + q\,y = 0 \quad \longrightarrow \quad X^2 + pX + q = 0
$$

- $\Delta > 0$, racines $r_1 \neq r_2$ : $y = k_1 e^{r_1 x} + k_2 e^{r_2 x}$ ;
- $\Delta = 0$, racine $r$ : $y = (k_1 + k_2 x)e^{rx}$ ;
- $\Delta < 0$, racines $\alpha \pm i\beta$ : $y = e^{\alpha x}\big(k_1\cos\beta x + k_2\sin\beta x\big)$.
:::

:::formule Second ordre avec second membre constant
$$
y'' + p\,y' + q\,y = B \ (q \neq 0) \Rightarrow y = \frac{B}{q} + y_{\text{homogène}}
$$
:::

:::formule Repères physiques
- Radioactivité : $N' = -\lambda N$ donc $N = N_0 e^{-\lambda t}$, demi-vie $T = \dfrac{\ln 2}{\lambda}$.
- Circuit $RC$ : $q' + \dfrac{q}{RC} = \dfrac{E}{R}$ donc $q = CE\left(1 - e^{-t/RC}\right)$.
- Ressort, pendule simple (petites oscillations), circuit $LC$ : $y'' + \omega^2 y = 0$ donc $y = A\cos(\omega t + \varphi)$, période $T = \dfrac{2\pi}{\omega}$.
:::

## Méthode express

1. **Identifier l'ordre** : $y'$ seul → premier ordre ; $y''$ → second ordre. Vérifier la forme canonique ($y' + ay = b$, $y'' + py' + qy = B$).
2. **Premier ordre** : solution particulière constante $y_p = \dfrac{b}{a}$, homogène $ke^{-ax}$, somme des deux.
3. **Second ordre homogène** : écrire l'équation caractéristique, calculer $\Delta$, donner la solution selon les trois cas.
4. **Second membre constant (ordre 2)** : ajouter $\dfrac{B}{q}$ à la solution homogène.
5. **Conditions initiales** : remplacer $x$ (ou $t$) par $x_0$ pour fixer $k$ (1 condition) ou $k_1, k_2$ (2 conditions).
6. **Vérifier** en dérivant la solution trouvée et en la replaçant dans l'équation.

:::erreur Les erreurs qui coûtent des points
- Oublier la constante $k$ (ou $k_2$) : la solution doit être **générale** avant d'utiliser la condition initiale.
- Exposant de signe erroné : $y' + ay = 0$ donne $e^{-ax}$, et $y' - 2y = 4$ donne $e^{2x}$.
- Cas $\Delta < 0$ : écrire $e^{\alpha x}$ devant **et** garder $\beta$ dans le cosinus et le sinus ($\cos(\beta x)$, pas $\cos x$).
- Confondre les solutions : une équation du second ordre a **deux** constantes, il faut **deux** conditions.
:::

## Vocabulaire

- **Équation différentielle** : relation entre $y$ et ses dérivées.
- **Ordre** : plus haute dérivée présente ($y'$ → 1, $y''$ → 2).
- **Linéaire à coefficients constants** : $y$, $y'$, $y''$ au premier degré, coefficients réels fixes.
- **Solution générale** : famille de solutions avec constantes libres ; **solution particulière** : une solution précise.
- **Équation caractéristique** : $X^2 + pX + q = 0$ de l'équation homogène du second ordre.
- **Champ de pentes** : représentation graphique des pentes $y' = f(x\,;\,y)$ ; les solutions sont les courbes tangentes.
- **Condition initiale** : valeur $y(x_0) = y_0$ fixant les constantes.
