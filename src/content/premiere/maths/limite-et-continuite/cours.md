---
titre: Limites et continuité
accroche: Limites et opérations · Continuité et prolongement · Théorème des valeurs intermédiaires
series: L1a, L1b, L'1, L2, LA, S1, S3, STEG, STIDD
ordre: 4
duree: 45
demo: false
objectifs:
  - Limites et opérations
  - Continuité et prolongement
  - Théorème des valeurs intermédiaires
---

:::remarque À quoi ça sert au BAC ?
La limite est l’outil qui permet de parler du comportement d’une fonction « aux frontières » : à un trou, aux infinis, en un point de rupture. Elle conditionne la continuité, qui elle-même permet d’appliquer le théorème des valeurs intermédiaires (TVI) : un théorème très attendu au BAC pour **montrer l’existence d’une solution** d’une équation. Les sujets de Première en font un usage systématique, en analyse comme en géométrie.
:::

## Limite en un point

:::definition Limite en un point
Soit $f$ définie au voisinage de $a$ (ou sur $]a\,;\,b[$ par exemple). On dit que $f(x)$ tend vers $l$ quand $x$ tend vers $a$, noté
$$
\lim_{x \to a} f(x) = l,
$$
si, pour tout $\varepsilon > 0$, il existe $\eta > 0$ tel que $0 < |x - a| < \eta \Rightarrow |f(x) - l| < \varepsilon$.

Autrement dit : **on peut rendre $f(x)$ aussi proche que l’on veut de $l$ en prenant $x$ assez proche de $a$, sans prendre $x = a$**.
:::

:::remarque Limite à droite et à gauche
On note $\lim_{x \to a^+} f(x)$ la limite à droite (depuis $]a\,;\,+\infty[$ ou les valeurs $> a$) et $\lim_{x \to a^-} f(x)$ la limite à gauche.

$$
\lim_{x \to a} f(x) = l \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = l.
$$
:::

:::exemple Limite à gauche et à droite
$f(x) = \dfrac{|x|}{x}$ pour $x \neq 0$.

- Si $x > 0$, $|x| = x$ donc $f(x) = 1$ : $\lim_{x \to 0^+} f(x) = 1$.
- Si $x < 0$, $|x| = -x$ donc $f(x) = -1$ : $\lim_{x \to 0^-} f(x) = -1$.

Les deux limites latérales diffèrent : $\lim_{x \to 0} \dfrac{|x|}{x}$ **n’existe pas**.
:::

## Limites à l’infini

:::formule Limites à l’infini d’un polynôme
Si $P(x) = a_n x^n + \dots + a_0$ avec $a_n \neq 0$ :
$$
\lim_{x \to +\infty} P(x) = 
\begin{cases}
+\infty & \text{si } a_n > 0 \\
-\infty & \text{si } a_n < 0
\end{cases}
\quad \text{si } n \geq 1
$$

Pour $n$ **impair**, $\lim_{x \to -\infty} P(x)$ est l’opposé de $\lim_{x \to +\infty} P(x)$ ; pour $n$ **pair**, les deux limites sont égales.
:::

:::formule Cas rationnels (comparaison des degrés)
Pour $f(x) = \dfrac{P(x)}{Q(x)}$ :
- $\deg P < \deg Q$ : limite $0$ aux deux infinis ;
- $\deg P = \deg Q$ : limite $=$ rapport des coefficients principaux ;
- $\deg P > \deg Q$ : la limite est $\pm\infty$ (signe à étudier).
:::

:::exemple Limites rationnelles
- $\displaystyle\lim_{x \to +\infty} \frac{3x^2 + 1}{x^2 - 5} = \frac{3}{1} = 3$ (degrés égaux).
- $\displaystyle\lim_{x \to +\infty} \frac{2x + 1}{x^2 + 3} = 0$ (degré du numérateur plus petit).
- $\displaystyle\lim_{x \to +\infty} \frac{x^3}{x^2 - 1} = +\infty$ (numérateur de degré plus grand).
:::

:::methode Calculer une limite à l’infini
1. Factoriser par la plus grande puissance de $x$ présente ($x^n$ avec $n = \max(\deg P\,;\,\deg Q)$).
2. Utiliser $\dfrac{1}{x^k} \to 0$ quand $x \to +\infty$.
3. Conclure sur le rapport des coefficients principaux.
:::

:::erreur Attention à la forme $\dfrac{\infty}{\infty}$
On ne peut **jamais** écrire « $\dfrac{+\infty}{+\infty} = 1$ ». Il faut factoriser ou utiliser la règle des degrés. De même, $\infty - \infty$ n’a aucun sens : c’est une **forme indéterminée**.
:::

## Opérations sur les limites

:::formule Algèbre des limites
Si $\lim f = l$ et $\lim g = m$ (limites finies) :
- $\lim (f + g) = l + m$ ;
- $\lim (f \times g) = l \times m$ ;
- $\lim \left(\dfrac{f}{g}\right) = \dfrac{l}{m}$ si $m \neq 0$ ;
- $\lim (k f) = k l$ ;
- $\lim (f^n) = l^n$.
:::

:::formule Cas à connaître
$$
\lim_{x \to +\infty} \frac{1}{x} = 0 \qquad \lim_{x \to 0^+} \frac{1}{x} = +\infty \qquad \lim_{x \to 0^-} \frac{1}{x} = -\infty
$$
$$
\lim_{x \to +\infty} \sqrt{x} = +\infty \qquad \lim_{x \to a} \sqrt{x} = \sqrt{a} \ (a > 0)
$$
:::

:::methode Traiter une forme indéterminée
Face à $\dfrac{0}{0}$ ou $\dfrac{\infty}{\infty}$ :
1. **Rationaliser** (racines au numérateur : multiplier par le conjugué).
2. **Factoriser** et simplifier par le facteur qui s’annule (attention : $x \to a$ implique $x \neq a$, la simplification est licite).
3. **Diviser numérateur et dénominateur** par la plus grande puissance de $x$ (cas $x \to \pm\infty$).
:::

:::exemple Forme $\dfrac{0}{0}$ par rationalisation
$$
\lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x}
$$

On multiplie par le conjugué :
$$
\frac{(\sqrt{x+4} - 2)(\sqrt{x+4} + 2)}{x(\sqrt{x+4} + 2)} = \frac{x + 4 - 4}{x(\sqrt{x+4} + 2)} = \frac{1}{\sqrt{x+4} + 2}.
$$

Quand $x \to 0$, on obtient $\dfrac{1}{2 + 2} = \dfrac{1}{4}$.
:::

:::exemple Forme $\dfrac{0}{0}$ par factorisation
$$
\lim_{x \to 3} \frac{x^2 - 9}{x - 3} = \lim_{x \to 3} \frac{(x-3)(x+3)}{x-3} = \lim_{x \to 3} (x + 3) = 6.
$$

On a le droit de simplifier car $x \to 3$ implique $x \neq 3$.
:::

## Continuité

:::definition Continuité en un point
$f$ est **continue en $a$** si $a \in D_f$ et
$$
\lim_{x \to a} f(x) = f(a).
$$

Trois conditions : $f(a)$ existe, $\lim_{x \to a} f(x)$ existe, et ces deux valeurs sont égales.
:::

:::definition Continuité sur un intervalle
$f$ est continue sur un intervalle $I$ si elle est continue en **chaque point intérieur** de $I$ et continue « en un sens » aux bornes (limite finie égale à la valeur au point).

Les fonctions usuelles sont continues sur leur domaine :
- polynômes sur $\mathbb{R}$ ;
- $\dfrac{1}{x}$ sur $\mathbb{R}^*$ ; $\sqrt{x}$ sur $[0\,;\,+\infty[$ ; $\ln x$ sur $]0\,;\,+\infty[$ ;
- fonctions composées de continues : $f \circ g$ est continue là où $g$ et $f$ le sont.
:::

:::exemple Point de discontinuité
$f(x) = \dfrac{x^2 - 1}{x - 1}$ pour $x \neq 1$ : $f$ n’est pas définie en $1$, donc elle n’est pas continue en $1$.

Le **prolongement** par continuité en $1$ consiste à définir
$$
f(1) = \lim_{x \to 1} f(x) = \lim_{x \to 1} (x + 1) = 2,
$$
ce qui rend $f$ continue au point $1$.
:::

:::methode Prolonger une fonction par continuité
1. Simplifier l’expression pour lever l’indétermination.
2. Calculer $\lim_{x \to a} f(x) = l$.
3. Définir $f(a) := l$ : la fonction étendue est alors continue en $a$.
:::

:::erreur Limite existe ≠ fonction continue
Si $\lim_{x \to 2} \dfrac{1}{(x-2)^2} = +\infty$, la limite n’existe pas comme réel : ce n’est pas une limite finie. En revanche, si $\lim_{x \to 2} g(x) = 5$ mais que $g(2)$ n’est pas définie, la limite **existe** et vaut $5$ : c’est le prolongement par continuité qui complétera $g$.
:::

## Théorème des valeurs intermédiaires

:::formule Théorème des valeurs intermédiaires (TVI)
Soit $f$ continue sur un intervalle $I$ et $a, b \in I$ avec $a < b$. Pour tout réel $k$ compris **entre** $f(a)$ et $f(b)$, il existe $c \in [a\,;\,b]$ tel que
$$
f(c) = k.
$$

Si $k$ est **strictement** compris entre $f(a)$ et $f(b)$, on peut prendre $c \in \,]a\,;\,b[$.
:::

:::formule Cas d’existence de solution (très utilisé au BAC)
Si $f$ est continue sur $[a\,;\,b]$ et si $f(a)$ et $f(b)$ ont des **signes contraires**, alors il existe $c \in \,]a\,;\,b[$ tel que $f(c) = 0$.

*Fonction continue qui change de signe = racine dans l’intervalle.*
:::

:::methode Rédiger une démonstration de résolution par le TVI
1. Vérifier et **écrire** : « $f$ est continue sur $[a\,;\,b]$ » (fonction usuelle, composition de continues).
2. Calculer $f(a)$ et $f(b)$ **avec leurs signes**.
3. Conclure avec le théorème : « $f(a) < 0 < f(b)$ et $f$ continue, donc d’après le TVI, il existe $c \in \,]a\,;\,b[$ tel que $f(c) = 0$. »
4. Préciser que la solution est **unique** si $f$ est monotone sur l’intervalle.
:::

:::exemple Application du TVI
Montrer que $f(x) = x^3 - x - 1$ admet une solution de l’équation $f(x) = 0$ dans $]1\,;\,2[$.

$f$ est un polynôme, donc continue sur $\mathbb{R}$. Calculs :
$$
f(1) = 1 - 1 - 1 = -1 < 0, \quad f(2) = 8 - 2 - 1 = 5 > 0.
$$

$f(1)$ et $f(2)$ ont des signes contraires : d’après le TVI, il existe $c \in \,]1\,;\,2[$ tel que $f(c) = 0$.

De plus, $f'(x) = 3x^2 - 1 > 0$ sur $[1\,;\,2]$ : $f$ y est strictement croissante, donc la solution est **unique**.
:::

:::piege Ce que le TVI ne dit pas
Le TVI garantit l’**existence**, jamais le nombre exact de solutions. Une fonction peut s’annuler plusieurs fois dans l’intervalle. Pour l’unicité, il faut un argument supplémentaire (monotonie, équation factorisée…).
:::

## Ce qu’il faut retenir

- $\lim_{x \to a} f(x) = l$ se lit « $f(x)$ s’approche de $l$ quand $x$ s’approche de $a$ », sans considérer $f(a)$.
- La limite en $a$ existe **si et seulement si** les deux limites latérales existent et sont égales.
- À l’infini, un rapport de polynômes se traite par les **degrés** : $\deg P < \deg Q \Rightarrow 0$ ; degrés égaux $\Rightarrow$ rapport des coefficients principaux.
- Formes indéterminées $\dfrac{0}{0}$ et $\dfrac{\infty}{\infty}$ : rationaliser, factoriser ou diviser par $x^n$ — jamais de « règle » directe.
- Continuité en $a$ : $f(a)$ existe, la limite existe, et elles sont **égales** ; sinon, prolonger par continuité en posant $f(a) = l$.
- TVI : fonction continue + intervalle + valeur intermédiaire $\Rightarrow$ existence ; signes contraires aux bornes $\Rightarrow$ existence de racine.
