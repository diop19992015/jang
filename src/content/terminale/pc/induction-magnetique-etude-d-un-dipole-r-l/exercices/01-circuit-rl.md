---
titre: Circuit R-L : constante de temps et établissement du courant
difficulte: 1
type: entrainement
indices:
  - Convertis les milli-henries en henries avant de calculer $\tau$.
  - Applique $i(t) = (\mathcal{E}/R)(1 - e^{-t/\tau})$.
  - Compare toujours ton résultat à $i_{\infty} = \mathcal{E}/R$.
---

## Énoncé

On considère un circuit série composé d’un générateur de fem constante $\mathcal{E} = 24$ V, d’une résistance $R = 12\ \Omega$ et d’une bobine d’inductance $L = 0{,}60$ H. On suppose que le courant est nul à $t = 0$.

1. Calculer le courant final (régime permanent) $i_{\infty}$.
2. Calculer la constante de temps $\tau$ du circuit.
3. Calculer le courant à $t = \tau$ et à $t = 3\tau$.
4. Combien de temps faut-il pour considérer que le régime permanent est atteint ?
5. Calculer l’énergie emmagasinée dans la bobine une fois le régime permanent atteint.

## Solution

**1. Courant final.**

En régime permanent, la bobine ne s’oppose plus aux variations de courant ($\mathrm{d}i/\mathrm{d}t = 0$) : elle se comporte comme un conducteur. Le courant est alors limité par la résistance seule :
$$
i_{\infty} = \frac{\mathcal{E}}{R} = \frac{24}{12} = 2{,}0 \ \text{A}.
$$

**2. Constante de temps.**

$$
\tau = \frac{L}{R} = \frac{0{,}60}{12} = 0{,}050 \ \text{s} = 50 \ \text{ms}.
$$

Vérification dimensionnelle : $[\text{H}]/[\Omega] = (\text{V·s·A}^{-1})/(\text{V·A}^{-1}) = \text{s}$. ✓

**3. Courants demandés.**

À $t = \tau$ :
$$
i(\tau) = i_{\infty}\left(1 - e^{-1}\right) = 2{,}0 \times (1 - 0{,}368) = 2{,}0 \times 0{,}632 = 1{,}26 \ \text{A}.
$$

À $t = 3\tau$ :
$$
i(3\tau) = 2{,}0 \times \left(1 - e^{-3}\right) = 2{,}0 \times (1 - 0{,}050) = 2{,}0 \times 0{,}950 = 1{,}9 \ \text{A}.
$$

Après trois constantes de temps, le courant a atteint 95 % de sa valeur finale.

**4. Durée de l’établissement.**

On considère le régime permanent atteint après environ $5\tau$ (le courant dépasse alors 99 % de sa valeur finale) :
$$
t \approx 5\tau = 5 \times 0{,}050 = 0{,}25 \ \text{s}.
$$

Le courant met environ **0,25 s** à se stabiliser, ce qui est rapide mais mesurable.

**5. Énergie emmagasinée.**

$$
W = \frac{1}{2}L\,i_{\infty}^{2} = \frac{1}{2} \times 0{,}60 \times (2{,}0)^{2} = 0{,}30 \times 4{,}0 = 1{,}2 \ \text{J}.
$$

:::remarque À l’ouverture
Si l’on ouvre brutalement le circuit, cette énergie de 1,2 J est libérée en un temps très bref : une surtension apparaît et peut provoquer une étincelle aux contacts. C’est pourquoi on protège les circuits inductifs par une diode de roue libre.
:::
