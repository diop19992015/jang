## Célérité et grandeurs d’onde

:::formule Relation fondamentale
$$
v = \\lambda f = \\frac{\\lambda}{T}
$$

| Grandeur | Symbole | Unité SI | Relation |
| --- | --- | --- | --- |
| Célérité | $v$ | $\\mathrm{m \\cdot s^{-1}}$ | $v = \\lambda f$ |
| Longueur d’onde | $\\lambda$ | $\\mathrm{m}$ | $\\lambda = vT = v/f$ |
| Fréquence | $f$ | $\\mathrm{Hz}$ | $f = 1/T = v/\\lambda$ |
| Période | $T$ | $\\mathrm{s}$ | $T = 1/f = \\lambda/v$ |
:::

:::formule Conversions utiles
$$
1\\ \\mathrm{kHz} = 10^{3}\\ \\mathrm{Hz} \\qquad 1\\ \\mathrm{MHz} = 10^{6}\\ \\mathrm{Hz} \\qquad 1\\ \\mathrm{cm} = 10^{-2}\\ \\mathrm{m}
$$

Ex. : $f = 2{,}4\\ \\mathrm{MHz} = 2{,}4 \\times 10^{6}\\ \\mathrm{Hz}$ ; $\\lambda = 3 \\times 10^{8} / 2{,}4 \\times 10^{6} = 125\\ \\mathrm{m}$.
:::

:::formule Repères de célérité
| Milieu | Célérité |
| --- | --- |
| Son dans l’air ($20\\degree\\mathrm{C}$) | $\\approx 340\\ \\mathrm{m \\cdot s^{-1}}$ |
| Son dans l’eau | $\\approx 1500\\ \\mathrm{m \\cdot s^{-1}}$ |
| Lumière dans le vide | $= 3{,}00 \\times 10^{8}\\ \\mathrm{m \\cdot s^{-1}}$ |
| Onde sur une corde tendue | selon tension et masse linéique |
:::

:::remarque Fréquences et longueurs d’onde
- Voix humaine : $f \\approx 100$ à $1000\\ \\mathrm{Hz}$ → $\\lambda \\approx 0{,}3$ à $3{,}4\\ \\mathrm{m}$ dans l’air.
- Onde radio FM ($100\\ \\mathrm{MHz}$) : $\\lambda = 3\\ \\mathrm{m}$.
- La fréquence $f$ est **conservée** au passage d’un milieu à l’autre : c’est $v$ (donc $\\lambda$) qui change.
:::

## Double périodicité

:::formule Les deux périodes
$$
T = \\frac{1}{f} \\qquad \\text{(en un point, axe des temps)}
$$

$$
\\lambda = v \\cdot T \\qquad \\text{(à un instant, axe des positions)}
$$

| Graphique | Grandeur mesurée entre deux maxima |
| --- | --- |
| $y(t)$, axe des temps | $T$ (s) |
| $y(x)$, axe des positions | $\\lambda$ (m) |
:::

:::formule Exemple de lecture
Sur $y(t)$ : deux maxima à $t = 0{,}01\\ \\mathrm{s}$ et $t = 0{,}05\\ \\mathrm{s}$ :

$$
T = 0{,}05 - 0{,}01 = 0{,}04\\ \\mathrm{s} \\qquad f = \\frac{1}{0{,}04} = 25\\ \\mathrm{Hz}
$$

Si $v = 10\\ \\mathrm{m \\cdot s^{-1}}$ :

$$
\\lambda = vT = 10 \\times 0{,}04 = 0{,}40\\ \\mathrm{m}
$$
:::

:::remarque Ce que « double périodicité » signifie
Le profil spatial de l’onde se répète toutes les $\\lambda$ **et** l’oscillation temporelle en chaque point se répète toutes les $T$ : les deux descriptions sont liées par $v$. Une onde progressive n’est donc jamais « unique » : elle est régulière dans l’espace ET dans le temps.
:::

## Interférences mécaniques

:::formule Principe de superposition
$$
y_{\\text{totale}}(x, t) = y_1(x, t) + y_2(x, t)
$$

| Déphasage / écart de marche | Résultat |
| --- | --- |
| $\\Delta r = n\\lambda$ ($n \\in \\mathbb{Z}$) | **Renforcement** : $y = y_1 + y_2$ |
| $\\Delta r = (n + \\tfrac{1}{2})\\lambda$ | **Affaiblissement** : $y = |y_1 - y_2|$ |
| Amplitudes égales et $\\Delta r = (n + \\tfrac{1}{2})\\lambda$ | **Annulation** : $y = 0$ |
:::

:::formule Exemple chiffré
Deux ondes d’amplitude $A_1 = 3\\ \\mathrm{cm}$ et $A_2 = 2\\ \\mathrm{cm}$ :

- En phase : $A_{\\text{tot}} = 3 + 2 = 5\\ \\mathrm{cm}$ (renforcement).
- En opposition : $A_{\\text{tot}} = 3 - 2 = 1\\ \\mathrm{cm}$ (affaiblissement).
- Si $A_1 = A_2$ et opposition : $A_{\\text{tot}} = 0$ (annulation).
:::

:::remarque Conditions des interférences stables
- Mêmes **fréquences** et même **nature** (mécaniques toutes les deux).
- Sources **cohérentes** (en phase stable).
- Sinon : les déphasages varient au hasard, aucun pattern stable n’est observable.
:::

## Contrôles rapides

:::remarque Vérifications et ordres de grandeur
- $v = \\lambda f$ : $100\\ \\mathrm{m} \\times 3\\ \\mathrm{Hz} = 300\\ \\mathrm{m \\cdot s^{-1}}$ (ordre du son) ✓.
- Unités : $\\mathrm{m \\cdot Hz = m \\cdot s^{-1}}$ ✓.
- Si $f$ double et $v$ inchangé : $\\lambda$ est divisée par 2.
- Superposition : $y_{\\text{tot}}$ peut être plus grand OU plus petit que $y_1$ et $y_2$.
- Après la rencontre : chaque onde poursuit sa route inchangée.
- Une onde progressive transporte de l’**énergie**, pas de la **matière**.
:::
