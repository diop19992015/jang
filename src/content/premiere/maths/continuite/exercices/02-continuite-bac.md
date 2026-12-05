---
titre: Sujet type BAC — Continuité, prolongement et théorème des valeurs intermédiaires
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour la continuité en $x = 0$, compare la limite de $\dfrac{\sin 2x}{x}$ et la valeur à poser.
  - Pour le théorème de Bolzano, utilise $g(x) = e^x + x - 4$ sur un intervalle où les signes sont contraires.
  - Pour l'unicité, étudie le sens de variation de $g$.
---

## Énoncé

On considère la fonction $f$ définie sur $\mathbb{R} \setminus \{0\}$ par
$$
f(x) = \frac{\sin 2x}{x}.
$$

**Partie A — Continuité et prolongement**

1. Calculer $\lim\limits_{x \to 0} f(x)$.
2. $f$ est-elle continue en $0$ ? Justifier.
3. On pose $f(0) = k$. Déterminer la valeur de $k$ pour que $f$ soit continue en $0$, puis préciser l'ensemble de continuité de la fonction prolongée.

**Partie B — Existence et unicité d'une solution**

On considère la fonction $g$ définie par
$$
g(x) = e^x + x - 4.
$$

4. Justifier que $g$ est continue sur $[1\,;2]$.
5. Calculer $g(1)$ et $g(2)$, puis montrer que l'équation $g(x) = 0$ admet au moins une solution dans $[1\,;2]$.
6. Montrer que cette solution est **unique** dans $[1\,;2]$.

**Partie C — Application du TVI à une équation**

7. Montrer que l'équation $x + \cos x = 2$ admet au moins une solution dans $[0\,;\pi]$.

## Solution

**Partie A**

**1.** En $0$, $\sin 2x \sim 2x$ (équivalent de $\sin u$ en $u = 0$). Donc, pour $x \neq 0$ :
$$
f(x) = \frac{\sin 2x}{x} \sim \frac{2x}{x} = 2.
$$
$$
\boxed{\lim_{x \to 0} f(x) = 2}
$$

*(1 point)*

**2.** $f(0)$ n'est **pas définie** (le dénominateur s'annule en $0$). Or pour être continue en $0$, il faudrait que $f(0)$ existe et vaut la limite. Donc
$$
\boxed{f \text{ n'est pas continue en } 0}
$$

*(1 point)*

**3.** Posons $f(0) = k$. La fonction prolongée sera continue en $0$ si et seulement si $\lim\limits_{x \to 0} f(x) = f(0)$, c'est-à-dire
$$
\boxed{k = 2}
$$

Les fonctions $\sin 2x$ et $x$ sont continues, le quotient est défini pour $x \neq 0$ : $f$ est continue sur $\mathbb{R} \setminus \{0\}$. Avec le prolongement $f(0) = 2$, la fonction est continue sur **tout $\mathbb{R}$**.

*(1 point)*

**Partie B**

**4.** $g(x) = e^x + x - 4$ est somme de $x \mapsto e^x$ (continue sur $\mathbb{R}$), $x \mapsto x$ (polynomiale) et d'une constante : $g$ est continue sur $\mathbb{R}$, donc en particulier sur $[1\,;2]$.

*(1 point)*

**5.**
$$
g(1) = e^1 + 1 - 4 = e - 3 \approx 2{,}72 - 3 = -0{,}28 < 0
$$
$$
g(2) = e^2 + 2 - 4 = e^2 - 2 \approx 7{,}39 - 2 = 5{,}39 > 0
$$

$g$ est continue sur $[1\,;2]$ et $g(1)$, $g(2)$ sont de **signes contraires** ($g(1) \times g(2) < 0$). D'après le **théorème des valeurs intermédiaires** (Bolzano), il existe $c \in [1\,;2]$ tel que
$$
\boxed{g(c) = 0}
$$
c'est-à-dire $e^c + c - 4 = 0$ : l'équation admet au moins une solution dans $[1\,;2]$.

*(2 points — 1 point pour les calculs, 1 point pour l'application du TVI avec l'intervalle)*

**6.** On a
$$
g'(x) = e^x + 1 > 0 \quad \text{pour tout } x \in \mathbb{R}
$$
(dérivée de $e^x$ : $e^x > 0$ ; dérivée de $x$ : $1$). Donc $g$ est **strictement croissante** sur $\mathbb{R}$, donc sur $[1\,;2]$.

Une fonction strictement croissante s'annule **au plus une fois** : si $g(c_1) = g(c_2) = 0$ avec $c_1 < c_2$, alors $g(c_1) < g(c_2)$, contradiction. La solution est donc **unique**.

$$
\boxed{\text{Solution unique dans } [1\,;2]}
$$

*(2 points — 1 point pour la dérivée et le sens de variation, 1 point pour l'argument d'unicité)*

**Partie C**

**7.** Posons $h(x) = x + \cos x - 2$. On veut montrer que $h(x) = 0$ admet une solution dans $[0\,;\pi]$.

$h$ est somme de $x$ (continue), de $\cos x$ (continue) et de $-2$ (constante) : $h$ est continue sur $\mathbb{R}$, donc sur $[0\,;\pi]$.

Calculs aux extrémités :
$$
h(0) = 0 + \cos 0 - 2 = 0 + 1 - 2 = -1 < 0
$$
$$
h(\pi) = \pi + \cos \pi - 2 = \pi - 1 - 2 = \pi - 3 \approx 0{,}14 > 0
$$

$0$ est compris entre $h(0) = -1$ et $h(\pi) = \pi - 3 > 0$ : d'après le TVI, il existe $c \in [0\,;\pi]$ tel que
$$
\boxed{h(c) = 0 \iff c + \cos c = 2}
$$

L'équation admet au moins une solution dans $[0\,;\pi]$.

*(2 points — 1 point pour la fonction auxiliaire et la continuité, 1 point pour les signes et la conclusion)*

:::methode Ce que le correcteur attend
- Le prolongement par continuité : **limite calculée**, condition $\lim = f(0)$ écrite, valeur de $k$ donnée.
- Le TVI : fonction continue **énoncée**, intervalle **précisé**, valeurs aux extrémités **calculées**, signes contraires **mentionnés**, conclusion incluant $c \in [a\,;b]$.
- L'unicité : par la **monotonie** ($g' > 0$), jamais par le TVI.
- Les valeurs approchées de $e$, $\pi$ utilisées avec **prudence** (signe de $\pi - 3$ : dire $\pi > 3$).
:::
