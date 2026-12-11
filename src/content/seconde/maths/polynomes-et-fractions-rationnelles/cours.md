---
titre: Polynômes et fractions rationnelles
accroche: Degré, zéro et factorisation par x − a · Fractions rationnelles · Division euclidienne
series: S1, S2, S3, S4, S5, STIDD
ordre: 22
duree: 45
demo: false
statut: publie
objectifs:
  - Degré, zéro et factorisation par x − a
  - Fractions rationnelles
  - Division euclidienne
partie: Activités numériques
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le calcul avec les polynômes et les fractions rationnelles est un socle : factorisation, simplification et division euclidienne y reviennent dans presque tous les exercices (souvent en méthode du facteur multiplicatif ou dans les études de fonctions). Un exercice court de ce type est régulièrement proposé et se traite en quelques minutes si la procédure est maîtrisée.
:::

## Polynômes : degrés et coefficients

:::definition Polynôme
Un polynôme $P$ de variable $x$ est une expression de la forme :

$$
P(x)=a_nx^n+a_{n-1}x^{n-1}+\dots+a_1x+a_0
$$

où $a_n,\dots,a_0$ sont des réels appelés **coefficients**.
:::

:::formule Degré et coefficient directeur
Le **degré** de $P$, noté $\deg(P)$, est le plus grand indice tel que le coefficient est non nul. Le coefficient $a_n$ est le **coefficient directeur**.

Exemples :
- $P(x)=3x^2-2x+5$ : $\deg(P)=2$, coefficient directeur 3 ;
- $Q(x)=-4x^3+x$ : $\deg(Q)=3$, coefficient directeur $-4$ ;
- $R(x)=7$ : $\deg(R)=0$ (constante non nulle) ; $R(x)=0$ : degré non défini (ou $-\infty$).
:::

:::erreur Attention
Le degré n’est pas le nombre de termes : $5x^2+x^{10}$ a pour degré 10, pas 2. Et attention aux coefficients nuls en tête : $0x^3+2x-1$ est de degré 1.
:::

:::formule Opérations sur les degrés
$$
\deg(P+Q)\leq\max(\deg P,\deg Q), \qquad \deg(P\times Q)=\deg P+\deg Q
$$
:::

## Zéros et factorisation par $x-a$

:::definition Zéro d’un polynôme
Un réel $a$ est un **zéro** de $P$ si $P(a)=0$.
:::

:::formule Théorème du facteur associé
$a$ est zéro de $P$ si et seulement si $(x-a)$ est un **facteur** de $P$ : il existe un polynôme $Q$ tel que :

$$
P(x)=(x-a)\times Q(x)
$$
:::

:::methode Factoriser par $x-a$
1. Essayer des valeurs simples ($\pm1$, $\pm2$, $\pm3$…) pour trouver un zéro $a$ (calcul rapide de $P(a)$).
2. Effectuer la division euclidienne de $P(x)$ par $(x-a)$ : le quotient donne $Q$.
3. Vérifier : $(x-a)\times Q(x)=P(x)$.

Exemple : $P(x)=x^2-3x+2$. $P(1)=1-3+2=0$, donc $x-1$ est facteur : $x^2-3x+2=(x-1)(x-2)$.
:::

:::exemple Racine double
$P(x)=x^2-2x+1$ : $P(1)=0$ donc $x-1$ facteur, et $P(x)=(x-1)^2$. La racine 1 est **double**.
:::

:::remarque Lien avec le second degré
Pour un trinôme $ax^2+bx+c$, factoriser revient à trouver les racines $x_1$, $x_2$ et écrire $a(x-x_1)(x-x_2)$. Si $\Delta<0$, aucune factorisation en facteurs réels du premier degré.
:::

## Division euclidienne

:::definition Division euclidienne
Pour tout polynôme $P$ et tout polynôme non nul $D$, il existe un unique couple $(Q\,;R)$ tel que :

$$
P=D\times Q+R \qquad \text{avec} \qquad \deg(R)<\deg(D)
$$

$Q$ est le **quotient**, $R$ le **reste**.
:::

:::methode Division à la main (degré 2 par degré 1)
1. Diviser le terme de plus haut degré de $P$ par celui de $D$ : premier terme de $Q$.
2. Multiplier $D$ par ce terme, soustraire de $P$.
3. Recommencer avec le nouveau polynôme (on « redescend » d’un degré) jusqu’à obtenir un reste de degré strictement inférieur.

Exemple : $P(x)=x^2+5x+6$ divisé par $D(x)=x+2$ :
- $x^2:x=x$ → $Q_1=x$ ; $x(x+2)=x^2+2x$ ; reste $3x+6$ ;
- $3x:x=3$ → $Q_2=3$ ; $3(x+2)=3x+6$ ; reste $0$.

Donc $x^2+5x+6=(x+2)(x+3)$.
:::

:::formule Division avec reste non nul
Si $P(x)=x^2+3x+1$ est divisé par $x-1$ : $Q(x)=x+4$ et $R=5$, car :

$$
x^2+3x+1=(x-1)(x+4)+5
$$

Vérification : $(x-1)(x+4)+5=x^2+3x-4+5=x^2+3x+1$ ✔
:::

:::remarque Cas particulier
$P(x)$ divisé par $(x-a)$ : le reste est $P(a)$ (théorème du reste). C’est la méthode la plus rapide pour calculer un reste.
:::

## Fractions rationnelles

:::definition Fraction rationnelle
Une fraction rationnelle est un quotient de deux polynômes :

$$
f(x)=\frac{P(x)}{Q(x)}, \qquad Q(x)\neq0
$$

L’ensemble de définition exclut les zéros de $Q$.
:::

:::methode Simplifier une fraction rationnelle
1. **Factoriser** complètement le numérateur et le dénominateur.
2. **Annuler** les facteurs communs.
3. Préciser l’ensemble de définition d’origine (les valeurs annulées restent exclues).

Exemple :

$$
\frac{x^2-4}{x^2+4x+4}=\frac{(x-2)(x+2)}{(x+2)^2}=\frac{x-2}{x+2}, \quad x\neq-2
$$
:::

:::erreur Attention
On ne peut annuler que des **facteurs**, jamais des termes : $\dfrac{x^2+4}{x+4}$ ne se simplifie pas. Et après simplification, $x=-2$ reste exclu de l’ensemble de définition.
:::

:::methode Écrire sous forme de somme (division)
Si $\deg(P)\geq\deg(Q)$, effectuer la division euclidienne :

$$
\frac{P(x)}{Q(x)}=Q_{\text{euclid}}(x)+\frac{R(x)}{Q(x)}
$$

C’est utile pour étudier l’asymptote horizontale ou oblique d’une fonction du type $\dfrac{x^2+1}{x-1}=x+1+\dfrac{2}{x-1}$.
:::

:::exemple Calcul d’une valeur
$\dfrac{P(x)}{x-2}$ avec $P(x)=x^2+3x-10$ : $P(2)=4+6-10=0$, donc $x-2$ est facteur, le quotient est $x+5$ et la fraction vaut $x+5$ (pour $x\neq2$).
:::

## Vocabulaire du chapitre

- **Polynôme** : somme de termes de la forme $a_kx^k$.
- **Degré** : plus grand exposant de coefficient non nul.
- **Coefficient directeur** : coefficient du terme de plus haut degré.
- **Zéro / racine** : valeur annulant le polynôme.
- **Facteur** : polynôme dont le produit donne le polynôme.
- **Division euclidienne** : $P=DQ+R$ avec $\deg R<\deg D$.
- **Fraction rationnelle** : quotient de deux polynômes.

## Ce qu’il faut retenir

- Degré = plus grand exposant à coefficient non nul ; $\deg(P\times Q)=\deg P+\deg Q$.
- $P(a)=0 \iff (x-a)$ est facteur de $P$.
- Division euclidienne : $P=D\times Q+R$ avec $\deg R<\deg D$ ; reste de $P$ divisé par $(x-a)$ : $P(a)$.
- Simplifier une fraction rationnelle : factoriser puis annuler les facteurs communs, en gardant les exclusions.
- Si $\deg P\geq\deg Q$, la division euclidienne sépare la partie entière (utile pour les asymptotes).
