---
titre: Limites en un point, latérales et à l’infini
difficulte: 1
type: entrainement
indices:
  - Pour les limites latérales de $\dfrac{1}{x-2}$, regarde le signe de $x - 2$ de chaque côté de $2$.
  - Pour la limite à l’infini, divise numérateur et dénominateur par $x^2$.
  - Pour $\dfrac{x^2-4}{x-2}$, factorise le numérateur avant de conclure.
---

## Énoncé

On considère la fonction $f$ définie sur $\mathbb{R} \setminus \{2\}$ par
$$
f(x) = \frac{x^2 - 4}{x - 2}.
$$

1. Calculer $\lim\limits_{x \to 2} f(x)$ en factorisant le numérateur.
2. Calculer $f(3)$ et $f(1{,}9)$, puis interpréter le résultat de la question 1.

Soit $g$ définie sur $\mathbb{R} \setminus \{2\}$ par $g(x) = \dfrac{1}{x - 2}$.

3. Calculer $\lim\limits_{x \to 2^+} g(x)$ et $\lim\limits_{x \to 2^-} g(x)$. Que peut-on dire de $\lim\limits_{x \to 2} g(x)$ ?

4. Calculer les limites suivantes :
   - $\lim\limits_{x \to +\infty} \dfrac{3x^2 + 5}{2x^2 - 1}$ ;
   - $\lim\limits_{x \to +\infty} \dfrac{4x + 1}{x^2 - 3}$ ;
   - $\lim\limits_{x \to 0} \dfrac{\sin 5x}{x}$.

## Solution

**1.** On factorise le numérateur (différence de carrés) :
$$
x^2 - 4 = (x - 2)(x + 2).
$$
Donc, pour $x \neq 2$ (ce qui est le cas dans la limite, on ne s'intéresse pas à la valeur en $2$) :
$$
f(x) = \frac{(x - 2)(x + 2)}{x - 2} = x + 2.
$$
Dès lors,
$$
\boxed{\lim_{x \to 2} f(x) = \lim_{x \to 2} (x + 2) = 4}
$$

*(Remarque : $f$ n'est pas définie en $2$, mais sa limite existe bien et vaut $4$ — c'est le modèle d'un « trou » à combler.)*

**2.** Calculs :
$$
f(3) = 3 + 2 = 5, \qquad f(1{,}9) = 1{,}9 + 2 = 3{,}9.
$$

Quand $x$ se rapproche de $2$ (par la droite comme par la gauche), $f(x) = x + 2$ se rapproche de $4$ : pour $x = 3$, on a $5$ (écart $1$) et pour $x = 1{,}9$, on a $3{,}9$ (écart $0{,}1$). Plus $x$ est proche de $2$, plus $f(x)$ est proche de $4$ : la limite $4$ est cohérente.

**3.** Pour $x \to 2^+$ : $x > 2$, donc $x - 2 > 0$ et petit : $\dfrac{1}{x - 2}$ est un très grand positif.
$$
\lim_{x \to 2^+} g(x) = +\infty
$$

Pour $x \to 2^-$ : $x < 2$, donc $x - 2 < 0$ et petit en valeur absolue : $\dfrac{1}{x - 2}$ est un très grand négatif.
$$
\lim_{x \to 2^-} g(x) = -\infty
$$

Les deux limites latérales existent mais sont **infinies et de signes contraires** : $\lim\limits_{x \to 2} g(x)$ **n'existe pas**. La droite $x = 2$ est une **asymptote verticale** de $g$.

**4.** *Limite à l'infini $\dfrac{3x^2 + 5}{2x^2 - 1}$ :* les degrés sont égaux, on divise par $x^2$ :
$$
\frac{3x^2 + 5}{2x^2 - 1} = \frac{3 + \frac{5}{x^2}}{2 - \frac{1}{x^2}} \xrightarrow[x \to +\infty]{} \frac{3 + 0}{2 - 0} = \boxed{\frac{3}{2}}
$$

*Limite $\dfrac{4x + 1}{x^2 - 3}$ :* ici $\deg$ numérateur $= 1 < 2 = \deg$ dénominateur :
$$
\frac{4x + 1}{x^2 - 3} = \frac{\frac{4}{x} + \frac{1}{x^2}}{1 - \frac{3}{x^2}} \xrightarrow[x \to +\infty]{} \frac{0 + 0}{1 - 0} = \boxed{0}
$$

*Limite $\dfrac{\sin 5x}{x}$ en $0$ :* en $0$, $\sin 5x \sim 5x$ (équivalent), donc
$$
\frac{\sin 5x}{x} \sim \frac{5x}{x} = 5 \quad \Rightarrow \quad \boxed{\lim_{x \to 0} \frac{\sin 5x}{x} = 5}
$$

:::remarque Trois techniques, trois situations
- **Factoriser** quand on reconnaît une factorisation ($\frac{0}{0}$) ;
- **diviser** par la plus grande puissance quand $x \to \infty$ ;
- **utiliser un équivalent** quand une fonction usuelle est en jeu ($\sin x \sim x$).
:::
