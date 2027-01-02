---
titre: Quiz — Étude de fonction
demo: false
---

## Question

Quel est le domaine de définition de $f(x) = \dfrac{1}{x(x-2)}$ ?

- [ ] $\mathbb{R}$
- [ ] $]2\,;\,+\infty[$
- [x] $\mathbb{R} \setminus \{0\,;\,2\}$
- [ ] $]0\,;\,2[$

> Il faut que le dénominateur soit non nul : $x(x-2) \neq 0$, donc $x \neq 0$ et $x \neq 2$. Le domaine est $\mathbb{R} \setminus \{0\,;\,2\}$, soit $]-\infty\,;\,0[ \cup \,]0\,;\,2[ \cup \,]2\,;\,+\infty[$.

## Question

La fonction $f(x) = \dfrac{2x}{1 + x^2}$ est :

- [ ] paire
- [x] impaire
- [ ] ni paire ni impaire
- [ ] périodique

> Le domaine $\mathbb{R}$ est symétrique, et $f(-x) = \dfrac{-2x}{1 + (-x)^2} = \dfrac{-2x}{1+x^2} = -f(x)$. La fonction est impaire : sa courbe est symétrique par rapport à l'origine.

## Question

Soit $f(x) = \dfrac{x+3}{x-1}$. Quelle est l'asymptote verticale de sa courbe ?

- [ ] $y = 1$
- [ ] $y = 0$
- [ ] $x = -3$
- [x] $x = 1$

> Le dénominateur s'annule en $x = 1$ (pas le numérateur), et $\lim_{x \to 1^+} f(x) = +\infty$, $\lim_{x \to 1^-} f(x) = -\infty$ : la droite $x = 1$ est asymptote **verticale**. La droite $y = 1$ est, elle, asymptote **horizontale** (limite en $\pm\infty$).

## Question

$f(x) = \dfrac{x^4 + 1}{x^2}$. Que peut-on dire de la courbe de $f$ en $\pm\infty$ ?

- [ ] Elle admet l'axe des abscisses comme asymptote horizontale.
- [x] Elle admet la parabole $y = x^2$ comme parabole asymptote.
- [ ] Elle admet une asymptote oblique d'équation $y = x$.
- [ ] Elle est constante en $\pm\infty$.

> En divisant : $f(x) = x^2 + \dfrac{1}{x^2}$, donc $f(x) - x^2 = \dfrac{1}{x^2} \to 0$ en $\pm\infty$ : l'écart vertical avec la parabole $y = x^2$ tend vers zéro : cette parabole est asymptote à la courbe. Il n'y a pas d'asymptote oblique, car $\dfrac{f(x)}{x} \to \pm\infty$.

## Question

À quelle condition une fonction peut-elle être paire ou impaire ?

- [ ] Son domaine contient $0$
- [x] Son domaine est symétrique par rapport à $0$ : $x\in D_f\Rightarrow -x\in D_f$
- [ ] Elle est dérivable
- [ ] Elle est positive

> C'est la condition préalable ; on compare ensuite $f(-x)$ à $f(x)$ et à $-f(x)$.

## Question

La fonction $h(x)=\dfrac{x+1}{x-1}$ est :

- [ ] paire
- [ ] impaire
- [x] ni paire ni impaire, car son domaine n'est pas symétrique
- [ ] paire et impaire

> $D_h=\mathbb{R}\setminus\{1\}$ contient $-1$ mais pas $1$.

## Question

Quelle est la symétrie de la courbe d'une fonction paire ?

- [x] Symétrie par rapport à l'axe des ordonnées
- [ ] Symétrie par rapport à l'origine
- [ ] Symétrie par rapport à l'axe des abscisses
- [ ] Aucune

> $f(-x)=f(x)$ : les points $(x\,;f(x))$ et $(-x\,;f(x))$ sont symétriques par rapport à $(Oy)$.

## Question

Quelle est l'asymptote horizontale en $\pm\infty$ de la courbe de $f(x)=\dfrac{2x+1}{x-1}$ ?

- [ ] $y=1$
- [x] $y=2$
- [ ] $x=1$
- [ ] $y=-1$

> Même degré au numérateur et au dénominateur : la limite est le rapport des coefficients dominants, $\dfrac21=2$.

## Question

Pour $f(x)=\dfrac{1}{x(x-2)}$, que vaut $\lim\limits_{x\to0^+}f(x)$ ?

- [ ] $+\infty$
- [x] $-\infty$
- [ ] $0$
- [ ] $\dfrac12$

> Pour $x>0$ proche de $0$, $x>0$ et $x-2<0$ : le dénominateur est négatif et tend vers $0$.

## Question

Quelle est l'asymptote oblique de la courbe de $f(x)=\dfrac{x^2}{x-1}$ ?

- [ ] $y=x$
- [x] $y=x+1$
- [ ] $y=x-1$
- [ ] Il n'y en a pas

> $\dfrac{x^2}{x-1}=x+1+\dfrac{1}{x-1}$ et $\dfrac{1}{x-1}\to0$ en $\pm\infty$.

## Question

Avec $f(x)=x+1+\dfrac{1}{x-1}$, où se situe la courbe par rapport à l'asymptote $y=x+1$ pour $x>1$ ?

- [x] Au-dessus
- [ ] Au-dessous
- [ ] Sur l'asymptote
- [ ] On ne peut pas savoir

> $f(x)-(x+1)=\dfrac{1}{x-1}>0$ pour $x>1$.

## Question

Quelle est la dérivée de $f(x)=\dfrac{x^2}{x-1}$ ?

- [ ] $\dfrac{2x}{x-1}$
- [x] $\dfrac{x(x-2)}{(x-1)^2}$
- [ ] $\dfrac{x^2-2x}{x-1}$
- [ ] $\dfrac{3x^2-2x}{(x-1)^2}$

> $f'(x)=\dfrac{2x(x-1)-x^2}{(x-1)^2}=\dfrac{x^2-2x}{(x-1)^2}$.

## Question

On sait que $f(x)=\dfrac{x^2}{x-1}$ a un maximum local $0$ en $0$ et un minimum local $4$ en $2$, avec $f(x)\leq0$ pour $x<1$. Combien de solutions a l'équation $f(x)=5$ ?

- [ ] $0$
- [ ] $1$
- [x] $2$
- [ ] $3$

> Sur $]1\,;2[$, $f$ décroît de $+\infty$ à $4$ ; sur $]2\,;+\infty[$, elle croît de $4$ à $+\infty$ : la valeur $5$ est atteinte une fois sur chaque intervalle.

## Question

Si $\lim\limits_{x\to+\infty}f(x)=+\infty$ et $\lim\limits_{x\to+\infty}\dfrac{f(x)}{x}=+\infty$, que présente la courbe ?

- [ ] Une asymptote oblique
- [x] Une branche parabolique de direction $(Oy)$
- [ ] Une asymptote horizontale
- [ ] Une branche parabolique de direction $(Ox)$

> C'est le cas de $x\mapsto x^2$ : la courbe « monte plus vite » que toute droite.

## Question

Si $\lim\limits_{x\to+\infty}f(x)=+\infty$ et $\lim\limits_{x\to+\infty}\dfrac{f(x)}{x}=0$, que présente la courbe ?

- [ ] Une branche parabolique de direction $(Oy)$
- [x] Une branche parabolique de direction $(Ox)$
- [ ] Une asymptote horizontale $y=0$
- [ ] Une asymptote verticale

> C'est le cas de $x\mapsto\sqrt x$ : elle tend vers $+\infty$, mais plus lentement que toute droite non horizontale.

## Question

À quelle condition le point $\Omega(a\,;b)$ est-il centre de symétrie de la courbe de $f$ ?

- [ ] $f(a)=b$
- [x] $f(2a-x)+f(x)=2b$ pour tout $x$ du domaine (avec $2a-x$ dans le domaine)
- [ ] $f(a+x)=f(a-x)$
- [ ] $f'(a)=0$

> La condition $f(a+x)=f(a-x)$ traduit une symétrie par rapport à la **droite** $x=a$.

## Question

Une courbe peut-elle couper son asymptote verticale ?

- [ ] Oui, toujours
- [x] Non, jamais
- [ ] Oui, en un seul point
- [ ] Oui, si la fonction est paire

> Si $x=a$ est asymptote verticale, $f$ n'est pas définie en $a$ (ou y tend vers l'infini) : la courbe ne touche pas cette droite.

## Question

Dans quel ordre mène-t-on habituellement une étude de fonction ?

- [ ] Courbe, dérivée, domaine, limites
- [x] Domaine, limites et asymptotes, dérivée et variations, courbe
- [ ] Dérivée, domaine, courbe, limites
- [ ] Limites, courbe, domaine, dérivée

> On ne peut calculer limites et dérivée qu'une fois le domaine connu ; la courbe vient en dernier.

## Question

Quel est le domaine de définition de $f(x)=\ln(x-3)$ ?

- [ ] $[3\,;+\infty[$
- [x] $]3\,;+\infty[$
- [ ] $\mathbb{R}\setminus\{3\}$
- [ ] $]-\infty\,;3[$

> L'argument du logarithme doit être strictement positif : $x-3>0$.

## Question

Quel est le domaine de définition de $f(x)=\sqrt{4-x}$ ?

- [x] $]-\infty\,;4]$
- [ ] $[4\,;+\infty[$
- [ ] $]-\infty\,;4[$
- [ ] $\mathbb{R}$

> Il faut $4-x\geq0$, soit $x\leq4$ ; la valeur $4$ est autorisée car $\sqrt0=0$.
