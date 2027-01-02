## Oscillations libres

:::formule Circuit LC sans résistance
$$
\omega_0 = \frac{1}{\sqrt{LC}} \quad (\text{rad·s}^{-1}),
\qquad
f_0 = \frac{1}{2\pi\sqrt{LC}} \quad (\text{Hz}),
\qquad
T_0 = 2\pi\sqrt{LC} \quad (\text{s})
$$

| Grandeur | Unité SI |
| --- | --- |
| $L$ | henry (H) |
| $C$ | farad (F) |
| $\omega_0$ | rad·s$^{-1}$ |
| $f_0$ | Hz |
:::

:::formule Équation différentielle et solution
$$
\frac{d^{2}q}{dt^{2}} + \omega_0^{2}\,q = 0, \qquad q(t) = Q_m\cos(\omega_0 t + \varphi), \qquad I_m = \omega_0 Q_m
$$
:::

:::formule Énergie du circuit LC
$$
W_{\text{tot}} = \frac{1}{2}C u_C^{2} + \frac{1}{2}L i^{2} = \text{cte} \quad (\text{J})
$$

$u_C$ et $i$ sont en déphasage de $\pi/2$ : quand l’énergie du condensateur est maximale, celle de la bobine est nulle, et inversement.
:::

:::remarque Cas amorti (RLC libre)
Avec une résistance $R$, l’énergie se dissipe : l’amplitude décroît comme $e^{-\alpha t}$ avec $\alpha = R/(2L)$. Le régime reste oscillant si $R < 2\sqrt{L/C}$.
:::

## Régime forcé

:::formule Réactances
$$
X_L = \omega\,L \quad (\Omega),
\qquad
X_C = \frac{1}{\omega\,C} \quad (\Omega),
\qquad
\omega = 2\pi f
$$
:::

:::formule Impédance et courant (série R-L-C)
$$
\boxed{Z = \sqrt{R^{2} + (X_L - X_C)^{2}}} \quad (\Omega)
$$

$$
I = \frac{U}{Z} \quad (\text{A}),
\qquad
U_R = R I, \qquad U_L = X_L I, \qquad U_C = X_C I
$$

| Grandeur | Unité SI |
| --- | --- |
| $Z$ | ohm ($\Omega$) |
| $U$, $I$ | V, A (valeurs efficaces) |
:::

:::formule Déphasage
$$
\tan\varphi = \frac{X_L - X_C}{R}
$$

| Cas | Signe | Comportement |
| --- | --- | --- |
| $X_L > X_C$ | $\varphi > 0$ | inductif : tension en avance |
| $X_L < X_C$ | $\varphi < 0$ | capacitif : courant en avance |
| $X_L = X_C$ | $\varphi = 0$ | résistif : en phase |
:::

:::remarque Tension du générateur
Dans un circuit série, les tensions efficaces ne s’ajoutent pas algébriquement :
$$
U = \sqrt{U_R^{2} + (U_L - U_C)^{2}}
$$
C’est la somme vectorielle, comme pour l’impédance.
:::

## Résonance

:::formule Conditions de résonance
$$
X_L = X_C \Rightarrow \omega_0 L = \frac{1}{\omega_0 C}
\;\Rightarrow\;
\boxed{\omega_0 = \frac{1}{\sqrt{LC}}}
$$

À la résonance :
$$
Z_{\min} = R, \qquad I_{\max} = \frac{U}{R}, \qquad \varphi = 0
$$
$$
U_L = U_C = Q\,U \quad (\text{effet de tension})
$$
:::

:::formule Facteur de qualité et bande passante
$$
\boxed{Q = \frac{\omega_0 L}{R} = \frac{1}{R}\sqrt{\frac{L}{C}}}
$$

$$
\boxed{\Delta f = f_2 - f_1 = \frac{R}{2\pi L} = \frac{f_0}{Q}}
$$

| Grandeur | Unité |
| --- | --- |
| $Q$ | sans unité |
| $\Delta f$ | Hz |
| $f_1$, $f_2$ (fréquences limites) | Hz |
:::

:::remarque Lire la courbe de résonance
On place $I$ en ordonnée et $f$ en abscisse. $I_{\max}$ se lit à $f_0$ ; les fréquences limites correspondent à $I_{\max}/\sqrt{2} \approx 0{,}707\,I_{\max}$. Plus la courbe est aiguë, plus $Q$ est grand et le circuit sélectif.
:::

## Puissance

:::formule Puissance moyenne
$$
\boxed{P = U_R\,I = R\,I^{2} = U\,I\cos\varphi} \quad (\text{W})
$$

$$
\cos\varphi = \frac{R}{Z} = \frac{U_R}{U}
$$

Seule la résistance dissipe de l’énergie ; $L$ et $C$ idéaux restituent leur stock : $P_L = P_C = 0$.
:::

:::formule Puissance apparente et réactive
$$
S = U\,I \quad (\text{VA}),
\qquad
P = S\cos\varphi \quad (\text{W}),
\qquad
Q_{\text{réact}} = S\sin\varphi \quad (\text{var})
$$

Exemple : $U = 230$ V, $I = 10$ A, $\cos\varphi = 0{,}8$ :
$$
P = 230 \times 10 \times 0{,}8 = 1{,}8 \times 10^{3}\ \text{W} = 1{,}8\ \text{kW}
$$
:::

:::remarque Intérêt du facteur de puissance
Un $\cos\varphi$ faible impose un courant plus élevé pour la même puissance utile : pertes $R I^2$ dans les lignes, câbles surdimensionnés. On compense avec des **condensateurs**, qui fournissent la puissance réactive consommée par les récepteurs inductifs (moteurs), afin de ramener $\cos\varphi$ proche de 1.
:::
