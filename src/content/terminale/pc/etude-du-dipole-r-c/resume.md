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

## L’essentiel du chapitre

:::formule Rappels condensateur
$$
q = C\,u_C \qquad W = \frac{1}{2}C u_C^{2} \quad (\text{J})
$$
$[C] = \text{farad (F)}$ ; $1\ \mu\text{F} = 10^{-6}$ F.
:::

:::formule Charge ($u_C(0) = 0$)
Équation différentielle : $RC\,\dfrac{du_C}{dt} + u_C = \mathcal{E}$ (décharge : second membre nul).
$$
u_C(t) = \mathcal{E}\left(1 - e^{-t/\tau}\right),
\qquad
i(t) = \frac{\mathcal{E}}{R}\,e^{-t/\tau},
\qquad
\tau = R C
$$
:::

:::formule Décharge ($u_C(0) = U_0$)
$$
u_C(t) = U_0\,e^{-t/\tau},
\qquad
i(t) = -\frac{U_0}{R}\,e^{-t/\tau},
\qquad
\tau = RC
$$
:::

:::formule Valeurs clés de $\tau$
| $t$ | $u_C$ en charge | $u_C$ en décharge |
| --- | --- | --- |
| $\tau$ | $0{,}63\,\mathcal{E}$ | $0{,}37\,U_0$ |
| $3\tau$ | $0{,}95\,\mathcal{E}$ | $0{,}05\,U_0$ |
| $5\tau$ | $0{,}99\,\mathcal{E}$ | $0{,}007\,U_0$ |
:::

## Méthode express

1. Identifier **charge** ($1 - e^{-t/\tau}$, croissance vers $\mathcal{E}$) ou **décharge** ($e^{-t/\tau}$, décroissance vers 0).
2. Convertir les unités : $\mu\text{F} \to 10^{-6}$ F, $\text{k}\Omega \to 10^{3}\ \Omega$.
3. Calculer $\tau = RC$ en secondes.
4. Écrire $u_C(t)$ puis $i(t)$.
5. Calculer à l'instant demandé ; vérifier $0 \leq u_C \leq \mathcal{E}$.
6. Si on demande la durée d'établissement : $t \approx 3\tau$ à $5\tau$.

:::erreur Les erreurs qui coûtent des points
1. Inverser les formules de charge et de décharge.
2. Oublier les conversions ($\mu$F, kΩ) : $\tau$ doit être en secondes.
3. Écrire $\tau = R/C$ : c'est $\tau = RC$ (vérifier les unités).
4. Croire que le courant est constant pendant la charge : il décroît exponentiellement.
5. Confondre tension et courant en régime permanent : $u_C = \mathcal{E}$ mais $i = 0$.
:::

## Vocabulaire

- **Condensateur** : deux conducteurs isolés stockant de l'énergie ($W = \frac{1}{2}Cu_C^2$).
- **Capacité $C$** : en farads, mesure la charge stockée par volt.
- **Charge** : montée exponentielle de $u_C$ vers $\mathcal{E}$.
- **Décharge** : descente exponentielle de $u_C$ vers 0, courant inversé.
- **Constante de temps $\tau = RC$** : temps pour atteindre 63 % (ou perdre 63 %) ; abscisse du point où la tangente à l'origine coupe l'asymptote.
- **Régime transitoire** : phase d'établissement ($t < 5\tau$).
- **Régime permanent** : état final, $i = 0$, $u_C = \mathcal{E}$.
- **Filtre RC** : circuit atténuant certaines fréquences, $f_c = 1/(2\pi RC)$.
