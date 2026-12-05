---
titre: Sujet type BAC — Polynômes et fractions rationnelles
difficulte: 3
type: bac
annee: 2023
indices:
  - Utilise P(a) = 0 pour repérer un facteur avant de diviser.
  - Division euclidienne : divise les têtes, multiplie, soustrais, redescends.
  - Simplifie en factorisant entièrement, en gardant les exclusions.
---

## Énoncé

On considère le polynôme :

$$
P(x)=x^3-2x^2-5x+6
$$

**Partie A — Zéros et factorisation**

1. Calculer $P(1)$ et en déduire que $(x-1)$ est un facteur de $P$.
2. Effectuer la division euclidienne de $P(x)$ par $(x-1)$ et écrire $P$ sous la forme $(x-1)Q(x)$.
3. Factoriser complètement $P(x)$.

**Partie B — Fraction rationnelle**

On considère la fonction :

$$
f(x)=\frac{P(x)}{x^2-1}
$$

4. Déterminer l’ensemble de définition de $f$.
5. Simplifier $f$ et donner son expression réduite.
6. Calculer $f(3)$ puis $f(-1)$ si cela a un sens.

**Partie C — Division euclidienne et mise en situation**

7. Effectuer la division euclidienne de $x^3$ par $(x^2+1)$ : quotient, reste, puis écrire $f(x)$ sous la forme $Q(x)+\dfrac{R(x)}{D(x)}$.

8. Un entrepreneur dakarois modélise son coût total (en milliers de FCFA) par :

$$
C(n)=\frac{n^3-2n^2-5n+6}{n-1} \qquad (n>1 \text{ entier})
$$

a) Simplifier l’expression de $C(n)$.
b) Calculer $C(4)$ et interpréter.

## Solution

**Partie A**

**1.** 

$$
P(1)=1-2-5+6=0
$$

$P(1)=0$, donc d’après le théorème du facteur associé, $(x-1)$ est bien un facteur de $P$.

**2.** Division de $x^3-2x^2-5x+6$ par $(x-1)$ :

- $x^3:x=x^2$ → $x^2(x-1)=x^3-x^2$ ; reste : $(-2x^2)-(-x^2)=-x^2$ ; on redescend : $-x^2-5x$ ;
- $-x^2:x=-x$ → $-x(x-1)=-x^2+x$ ; reste : $-5x-x=-6x$ ; on redescend : $-6x+6$ ;
- $-6x:x=-6$ → $-6(x-1)=-6x+6$ ; reste : $0$.

Donc $Q(x)=x^2-x-6$ et :

$$
P(x)=(x-1)(x^2-x-6)
$$

**3.** On factorise le trinôme $x^2-x-6$ : deux nombres de somme $-1$ et de produit $-6$ : $-3$ et $2$.

$$
P(x)=(x-1)(x-3)(x+2)
$$

Vérification : $(x-3)(x+2)=x^2-x-6$ ✔ puis $(x-1)(x^2-x-6)=x^3-2x^2-5x+6$ ✔

**Partie B**

**4.** Le dénominateur ne doit pas être nul : $x^2-1\neq0$, soit $x\neq1$ et $x\neq-1$.

$$
D_f=\mathbb{R}\setminus\{-1\,;1\}
$$

**5.** Factorisation complète :

$$
f(x)=\frac{(x-1)(x-3)(x+2)}{(x-1)(x+1)}=\frac{(x-3)(x+2)}{x+1}
$$

soit, en développant le numérateur :

$$
f(x)=\frac{x^2-x-6}{x+1}, \qquad x\neq-1 \text{ et } x\neq1
$$

Les valeurs $x=1$ et $x=-1$ restent exclues, même si $x=1$ disparaît de l’expression réduite.

**6.** 

$$
f(3)=\frac{(3-3)(3+2)}{3+1}=\frac{0\times5}{4}=0
$$

$3$ appartient bien à l’ensemble de définition : $f(3)=0$.

$f(-1)$ : la valeur $-1$ n’appartient pas à l’ensemble de définition (elle annule le dénominateur d’origine) : **$f(-1)$ n’a pas de sens**.

**Partie C**

**7.** Division de $x^3$ par $x^2+1$ :

- $x^3:x^2=x$ → $x(x^2+1)=x^3+x$ ; reste : $x^3-(x^3+x)=-x$ ;
- $\deg(-x)=1<2=\deg(x^2+1)$ : la division est terminée.

Donc quotient $Q(x)=x$, reste $R(x)=-x$, et :

$$
x^3=x(x^2+1)-x
$$

On fait de même avec le dénominateur de $f$, $x^2-1$, dont le degré est 2 < 3 = $\deg P$ :

- $x^3:x^2=x$ → $x(x^2-1)=x^3-x$ ; reste : $(x^3-2x^2-5x+6)-(x^3-x)=-2x^2-4x+6$ ;
- $-2x^2:x^2=-2$ → $-2(x^2-1)=-2x^2+2$ ; reste : $(-2x^2-4x+6)-(-2x^2+2)=-4x+4$.

$\deg(-4x+4)=1<2$ : la division est terminée, avec quotient $x-2$ et reste $-4x+4$. Donc :

$$
f(x)=x-2+\frac{-4x+4}{x^2-1}, \qquad x\neq\pm1
$$

Vérification : $(x-2)(x^2-1)=x^3-2x^2-x+2$ ; en ajoutant le reste $-4x+4$ : $x^3-2x^2-5x+6=P(x)$ ✔

**8.** a) Pour $n>1$, le dénominateur $n-1$ est non nul et la factorisation de la partie A, $P(x)=(x-1)(x^2-x-6)$, s’applique :

$$
C(n)=\frac{(n-1)(n^2-n-6)}{n-1}=n^2-n-6, \qquad n>1
$$

(Valeur exclue d’origine : $n=1$.)

b) 

$$
C(4)=16-4-6=6
$$

**Interprétation :** le coût total est de **6 milliers de FCFA** (soit 6 000 FCFA) pour $n=4$ : le modèle réduit à un trinôme du second degré $n^2-n-6$, qui croît rapidement avec $n$.

:::remarque Ce que le correcteur attend
- Utilisation du théorème du facteur associé avec le calcul de $P(1)$ (1 point).
- Division euclidienne complète avec reste nul (1,5 point).
- Factorisation complète en trois facteurs (1 point).
- Ensemble de définition avec les deux exclusions après simplification (1,5 points).
- Expression réduite correcte en gardant les exclusions (1 point).
- Forme quotient + reste et interprétation économique (1,5 points).
:::
