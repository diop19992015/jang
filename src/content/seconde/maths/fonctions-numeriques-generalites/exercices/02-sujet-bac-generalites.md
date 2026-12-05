---
titre: Sujet type BAC — Étude générale d'une fonction
difficulte: 3
type: bac
annee: 2023
indices:
  - Détermine d'abord l'ensemble de définition avant toute autre étape.
  - Teste la parité en développant soigneusement f(-x).
  - Utilise la courbe pour résoudre les inéquations et donne les intervalles.
---

## Énoncé

On considère la fonction $f$ définie sur son ensemble de définition par :

$$
f(x)=\frac{6}{x^2-4}+1
$$

**Partie A — Ensemble de définition**

1. Déterminer l’ensemble de définition $D$ de $f$.
2. Écrire $D$ sous forme d’une réunion d’intervalles.

**Partie B — Parité**

3. Calculer $f(-x)$ et conclure sur la nature de $f$ (paire, impaire, ni l’un ni l’autre).

**Partie C — Étude graphique**

4. On donne le tableau de valeurs suivant :

| $x$ | $-4$ | $-3$ | $-2{,}5$ | $-1{,}5$ | $-1$ | $0$ | $1$ | $1{,}5$ | $2{,}5$ | $3$ | $4$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $f(x)$ | $1{,}5$ | $2{,}2$ | $3{,}7$ | $-2{,}4$ | $-1$ | $-0{,}5$ | $-1$ | $-2{,}4$ | $3{,}7$ | $2{,}2$ | $1{,}5$ |

Représenter graphiquement la courbe de $f$ en utilisant les asymptotes $x=-2$, $x=2$ et $y=1$.

5. Résoudre graphiquement l’équation $f(x)=2$, puis vérifier la solution par le calcul.
6. Résoudre graphiquement l’inéquation $f(x)>1$.

**Partie D — Mise en situation**

7. Le gain journalier (en milliers de FCFA) d’une petite entreprise de livraison à Dakar est modélisé par $G(t)=\dfrac{6}{t^2-4}+1$, où $t$ est le nombre de jours écoulés ($t>2$). Déterminer pour quels nombres de jours le gain dépasse 1 millier de FCFA, et interpréter.

## Solution

**Partie A**

**1.** La fonction contient un dénominateur $x^2-4$ : il ne doit pas être nul.

$$
x^2-4\neq0 \iff x\neq2 \text{ et } x\neq-2
$$

$$
D=\mathbb{R}\setminus\{-2\,;2\}
$$

**2.** Sous forme d’union d’intervalles :

$$
D=]-\infty\,;-2[\cup]-2\,;2[\cup]2\,;+\infty[
$$

**Partie B**

**3.** 

$$
f(-x)=\frac{6}{(-x)^2-4}+1=\frac{6}{x^2-4}+1=f(x)
$$

La fonction vérifie $f(-x)=f(x)$ sur un ensemble de définition symétrique : **$f$ est paire**. Sa courbe est symétrique par rapport à l’axe des ordonnées — on le constate dans le tableau : $f(-1)=f(1)=-1$, $f(-3)=f(3)=2{,}2$, etc.

**Partie C**

**4.** La courbe se compose de trois branches :

- une branche centrale sur $]-2\,;2[$, avec un maximum en $O(0\,;-0{,}5)$, qui s’écroule vers $-\infty$ quand $x$ s’approche de $-2$ ou de $2$ ;
- deux branches extérieures, symétriques, qui descendent depuis $+\infty$ au voisinage de $x=\pm2$ et s’approchent de l’asymptote horizontale $y=1$ quand $x\to\pm\infty$ (car $\dfrac{6}{x^2-4}\to0$).

Les asymptotes verticales sont $x=-2$ et $x=2$, l’asymptote horizontale $y=1$.

**5.** Graphiquement, l’horizontale $y=2$ coupe les deux branches extérieures en deux points d’abscisses opposées, environ $-3{,}2$ et $3{,}2$.

Vérification par le calcul :

$$
f(x)=2 \iff \frac{6}{x^2-4}+1=2 \iff \frac{6}{x^2-4}=1 \iff x^2-4=6 \iff x^2=10
$$

$$
x=\sqrt{10} \approx3,16 \quad \text{ou} \quad x=-\sqrt{10}\approx-3,16
$$

La lecture graphique est donc confirmée : les solutions sont $\{-\sqrt{10}\,;\sqrt{10}\}$.

**6.** Graphiquement, la courbe est au-dessus de l’horizontale $y=1$ sur les deux branches extérieures, c’est-à-dire pour $x<-2$ ou $x>2$.

Vérification algébrique :

$$
f(x)>1 \iff \frac{6}{x^2-4}+1>1 \iff \frac{6}{x^2-4}>0 \iff x^2-4>0
$$

(car 6 est positif, le quotient est positif si et seulement si le dénominateur l’est), soit $x<-2$ ou $x>2$ :

$$
x\in]-\infty\,;-2[\cup]2\,;+\infty[
$$

**Partie D**

**7.** Pour $t>2$, résoudre $G(t)>1$ revient, comme en question 6, à $t^2-4>0$, soit $t>2$ (le domaine l’impose déjà) :

$$
G(t)>1 \text{ pour tout } t>2
$$

**Interprétation :** dès le troisième jour d’activité, le gain journalier dépasse toujours 1 000 FCFA. Il se rapproche de ce seuil d’autant plus que le temps passe (asymptote $y=1$), sans jamais l’atteindre : l’activité reste rentable au fil des jours.

:::remarque Ce que le correcteur attend
- Ensemble de définition avec les exclusions et l’union d’intervalles (1,5 points).
- Parité démontrée par le calcul de $f(-x)$ (1 point).
- Courbe avec asymptotes et symétrie (1,5 points).
- Équation résolue graphiquement puis vérifiée par le calcul (1 point).
- Inéquation avec intervalles exacts et interprétation économique (1,5 points).
:::
