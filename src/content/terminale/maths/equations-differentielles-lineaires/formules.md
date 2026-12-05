## Premier ordre

:::formule Équation homogène
$$
y' + a\,y = 0 \iff y(x) = k\,e^{-ax}
$$
:::

:::formule Croissance et décroissance exponentielles
$$
y' = \lambda y \iff y(x) = y(0)\,e^{\lambda x}
$$

$\lambda > 0$ : croissance ; $\lambda < 0$ : décroissance.
:::

:::formule Second membre constant
$$
y' + a\,y = b \quad (a \neq 0) \iff y(x) = k\,e^{-ax} + \frac{b}{a}
$$
:::

:::formule Second membre variable
$$
y' + a\,y = b(x) \iff y(x) = e^{-ax}\left(k + \int e^{ax}\,b(x)\,dx\right)
$$
:::

:::remarque Méthode des solutions particulières
$y = \underbrace{y_p}_{\text{une solution}} + \underbrace{y_h}_{\text{générale de l'homogène}}$. Pour $b$ constant, $y_p$ est la constante $\dfrac{b}{a}$.
:::

## Second ordre

:::formule Équation caractéristique
$$
y'' + p\,y' + q\,y = 0 \longrightarrow X^2 + pX + q = 0, \qquad \Delta = p^2 - 4q
$$
:::

:::formule Solution selon le discriminant
$$
\Delta > 0 : \ y = k_1 e^{r_1 x} + k_2 e^{r_2 x}
$$

$$
\Delta = 0 : \ y = (k_1 + k_2 x)\,e^{rx}
$$

$$
\Delta < 0 : \ y = e^{\alpha x}\big(k_1\cos(\beta x) + k_2\sin(\beta x)\big), \ \text{racines } \alpha \pm i\beta
$$
:::

:::formule Second membre constant (ordre 2)
$$
y'' + p\,y' + q\,y = B \ (q \neq 0) \Rightarrow y = \frac{B}{q} + y_{\text{homogène}}
$$
:::

:::remarque Cas remarquables
- $y'' + \omega^2 y = 0$ ($p = 0$, $q = \omega^2 > 0$) : $\Delta = -4\omega^2 < 0$, solutions $k_1\cos\omega x + k_2\sin\omega x = A\cos(\omega x + \varphi)$.
- $y'' - k^2 y = 0$ ($q = -k^2 < 0$) : racines $\pm k$, solutions $k_1 e^{kx} + k_2 e^{-kx}$.
:::

## Conditions initiales

:::formule Fixer les constantes
- 1 condition $y(x_0) = y_0$ : fixe $k$ (ordre 1).
- 2 conditions $y(x_0) = y_0$ et $y'(x_0) = y_1$ : fixent $k_1$ et $k_2$ (ordre 2).
:::

:::remarque Vérification systématique
Remplacer la solution trouvée dans l'équation et vérifier que l'égalité est vraie pour tout $x$ : la vérification vaut des points au correcteur et démasque les erreurs de signe.
:::

## Applications physiques

:::formule Décroissance radioactive
$$
N' = -\lambda N \Rightarrow N(t) = N_0\,e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}
$$
:::

:::formule Charge d'un condensateur (circuit $RC$)
$$
q' + \frac{1}{RC}\,q = \frac{E}{R} \Rightarrow q(t) = CE\left(1 - e^{-t/RC}\right), \quad \tau = RC
$$
:::

:::formule Oscillateur ($y'' + \omega^2 y = 0$)
$$
y(t) = A\cos(\omega t + \varphi), \qquad \omega = \sqrt{\frac{k}{m}} \text{ (ressort)}, \qquad \omega = \frac{1}{\sqrt{LC}} \text{ (circuit } LC)
$$
:::

## À mémoriser absolument

- $y' + ay = 0 \Rightarrow ke^{-ax}$ ; $y' + ay = b \Rightarrow ke^{-ax} + \dfrac{b}{a}$.
- Ordre 2 : équation caractéristique, trois cas de discriminant.
- $\Delta < 0 \Rightarrow \cos$ et $\sin$ (le cas des oscillations).
- Toujours écrire la solution **générale** avant d'utiliser la condition initiale, et vérifier en dérivant.
- Un ordre = une constante = une condition initiale.
