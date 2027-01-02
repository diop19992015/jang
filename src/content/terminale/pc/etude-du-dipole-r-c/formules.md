## Constante de temps

:::formule Constante de temps du dipôle R-C
$$
\boxed{\tau = R\,C}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Constante de temps | $\tau$ | seconde (s) |
| Résistance | $R$ | ohm ($\Omega$) |
| Capacité | $C$ | farad (F) |

$1\ \Omega \cdot 1\ \text{F} = 1\ \text{s}$. Conversions : $1\ \mu\text{F} = 10^{-6}$ F, $1\ \text{nF} = 10^{-9}$ F, $1\ \text{k}\Omega = 10^{3}\ \Omega$, $1\ \text{M}\Omega = 10^{6}\ \Omega$.
:::

:::remarque Lire $\tau$ sur un graphique
En charge, à $t = \tau$, $u_C$ atteint 63 % de sa valeur finale. En décharge, à $t = \tau$, $u_C$ est tombée à 37 % de sa valeur initiale. La tangente à l'origine coupe l'asymptote à $t = \tau$. Après $5\tau$, on considère le régime permanent atteint.

Équations différentielles : $RC\,\dfrac{du_C}{dt} + u_C = \mathcal{E}$ (charge) et $RC\,\dfrac{du_C}{dt} + u_C = 0$ (décharge).
:::

## Charge

:::formule Mise sous tension ($u_C(0) = 0$)
$$
u_C(t) = \mathcal{E}\left(1 - e^{-t/\tau}\right) \quad (\text{V})
$$

$$
i(t) = \frac{\mathcal{E}}{R}\,e^{-t/\tau} \quad (\text{A}),
\qquad
i_{\max} = \frac{\mathcal{E}}{R} \ \text{à } t = 0
$$

| Grandeur | Unité SI |
| --- | --- |
| $\mathcal{E}$ (fem) | V |
| $i$ | A |
:::

:::formule Tableau de charge
| $t$ | $u_C/\mathcal{E}$ | $i/i_{\max}$ |
| --- | --- | --- |
| $0$ | 0 | 1 |
| $\tau$ | 0,632 | 0,368 |
| $2\tau$ | 0,865 | 0,135 |
| $3\tau$ | 0,950 | 0,050 |
| $5\tau$ | 0,993 | 0,007 |
:::

## Décharge

:::formule Décharge dans $R$ ($u_C(0) = U_0$)
$$
u_C(t) = U_0\,e^{-t/\tau} \quad (\text{V})
$$

$$
i(t) = -\frac{U_0}{R}\,e^{-t/\tau} \quad (\text{A})
$$

Le signe négatif du courant indique qu'il circule en sens inverse du sens de charge : le condensateur restitue son énergie à la résistance (qui la dissipe en chaleur).
:::

:::formule Énergie restituée
$$
W = \frac{1}{2}\,C\,U_0^{2} \quad (\text{J})
$$

Exemple : $C = 100\ \mu\text{F}$ chargé à 12 V : $W = \frac{1}{2} \times 10^{-4} \times 144 = 7{,}2 \times 10^{-3}$ J.
:::

## Énergie et filtre

:::formule Énergie du condensateur
$$
W = \frac{1}{2}\,C\,u_C^{2} = \frac{1}{2}\,\frac{q^{2}}{C} \quad (\text{J})
$$
:::

:::formule Fréquence de coupure d’un filtre RC
$$
f_c = \frac{1}{2\pi\,R\,C} \quad (\text{Hz})
$$

- $f \ll f_c$ : le signal passe (atténuation faible).
- $f \gg f_c$ : le signal est fortement atténué.

C’est le filtre **passe-bas** : il atténue les hautes fréquences (bruit, parasite).
:::

:::remarque Comparaison R-C / R-L
| | Circuit R-C | Circuit R-L |
| --- | --- | --- |
| Constante de temps | $\tau = RC$ | $\tau = L/R$ |
| Grandeur d’état | $u_C$ | $i$ |
| Charge | $u_C \to \mathcal{E}$ | $i \to \mathcal{E}/R$ |
| Formule | $1 - e^{-t/\tau}$ | $1 - e^{-t/\tau}$ |
| Énergie | $\frac{1}{2}Cu_C^2$ | $\frac{1}{2}Li^2$ |
:::
