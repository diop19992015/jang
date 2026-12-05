---
titre: Sujet type BAC — Plan d’étude et résolution graphique
difficulte: 3
type: bac
annee: 2023
indices:
  - Le domaine impose $x > 0$ (logarithme) : la parité n’est pas directement applicable, réfléchis à la fonction réciproque ou à la forme de la courbe.
  - Pour la dérivée, écris $f(x) = \ln x + \dfrac{4}{x}$ et dérive terme à terme.
  - Le minimum de $f$ se trouve en résolvant $f'(x) = 0$ : donne la valeur exacte $f(4)$.
---

## Énoncé

Soit $f$ la fonction définie par
$$
f(x) = \ln x + \frac{4}{x}, \qquad D_f = \,]0\,;\,+\infty[.
$$

**Partie A — Étude de $f$**

1. Calculer $\lim_{x \to 0^+} f(x)$ et $\lim_{x \to +\infty} f(x)$.
2. Calculer $f'(x)$, puis résoudre l’équation $f'(x) = 0$.
3. Dresser le tableau de variations de $f$ sur $]0\,;\,+\infty[$.
4. En déduire la valeur minimale de $f$ sur $D_f$.

**Partie B — Résolutions graphiques**

5. D’après le tableau, dire combien de solutions admet l’équation $f(x) = 4$ sur $D_f$, et interpréter.
6. Résoudre graphiquement l’inéquation $f(x) \geq 4$, puis vérifier par le calcul que $x = 1$ est une solution de $f(x) = 4$.

**Partie C — Existence**

7. Soit $g(x) = e^x - 2x - 1$ sur $[0\,;\,2]$. Justifier l’existence d’une solution de $g(x) = 0$ dans $]0\,;\,2[$, puis montrer que $x = 0$ en est aussi une et préciser le nombre total de solutions sur $[0\,;\,2]$.

## Solution

**Partie A**

**1.** *Limite en $0^+$ :* $\ln x \to -\infty$ quand $x \to 0^+$, et $\dfrac{4}{x} \to +\infty$. On a une forme $-\infty + \infty$ : on factorise $x$ (petit positif) :
$$
f(x) = \ln x + \frac{4}{x} = \frac{x \ln x + 4}{x}.
$$
Or $x \ln x \to 0$ quand $x \to 0^+$ (limite classique : $\lim_{x \to 0^+} x \ln x = 0$). Donc $x \ln x + 4 \to 4 > 0$ et $x \to 0^+$, d’où
$$
\lim_{x \to 0^+} f(x) = \frac{4}{0^+} = +\infty.
$$

*Limite à l’infini :* $\ln x \to +\infty$ et $\dfrac{4}{x} \to 0$, donc
$$
\lim_{x \to +\infty} f(x) = +\infty.
$$

$$
\boxed{\lim_{x \to 0^+} f(x) = +\infty \qquad \lim_{x \to +\infty} f(x) = +\infty}
$$

*(2 points)*

**2.** $f$ est dérivable sur $]0\,;\,+\infty[$ :
$$
f'(x) = \frac{1}{x} - \frac{4}{x^2} = \frac{x - 4}{x^2}.
$$

Le dénominateur $x^2 > 0$ sur $D_f$ : le signe de $f'$ est celui de $x - 4$. Donc $f'(x) = 0 \iff x = 4$.

$$
\boxed{x = 4}
$$

*(1 point)*

**3.** Tableau de variations :

| $x$ | $0$ | | $4$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | $+\infty$ | $\searrow$ | $\ln 4 + 1$ | $\nearrow$ | $+\infty$ |

$f$ est strictement décroissante sur $]0\,;\,4[$ et strictement croissante sur $]4\,;\,+\infty[$.

*(1 point)*

**4.** Le minimum est atteint au seul point stationnaire $x = 4$ (changement de signe de $f'$ de $-$ à $+$) :
$$
f(4) = \ln 4 + \frac{4}{4} = \ln 4 + 1.
$$
Donc
$$
\boxed{f(x) \geq \ln 4 + 1 \approx 2{,}39 \ \text{pour tout } x > 0}
$$
avec égalité si et seulement si $x = 4$.

*(1 point)*

**Partie B**

**5.** On cherche le nombre de solutions de $f(x) = 4$. D’après le tableau, $f$ décroît de $+\infty$ (en $0^+$) à $\ln 4 + 1 \approx 2{,}39$, puis croît de $\ln 4 + 1$ à $+\infty$.

Comme $4 > \ln 4 + 1$, l’horizontale $y = 4$ coupe la courbe **deux fois** : une fois sur $]0\,;\,4[$ et une fois sur $]4\,;\,+\infty[$. L’équation $f(x) = 4$ admet donc **deux solutions**.

*(1 point)*

**6.** Graphiquement, $f(x) \geq 4$ correspond aux abscisses où la courbe est au-dessus (ou sur) l’horizontale $y = 4$ : les deux solutions $a$ et $b$ de $f(x) = 4$ (avec $a < 4 < b$) délimitent deux intervalles, $]0\,;\,a]$ sur la branche décroissante et $[b\,;\,+\infty[$ sur la branche croissante.

*Vérification à $x = 1$ :*
$$
f(1) = \ln 1 + \frac{4}{1} = 0 + 4 = 4.
$$

Donc $x = 1$ est bien une solution (elle appartient à la branche décroissante, $1 < 4$). Comme $f$ est strictement décroissante sur $]0\,;\,4[$, cette solution est **unique** sur ce parcours : $a = 1$.

$$
\boxed{f(x) \geq 4 \iff x \in \,]0\,;\,1] \ \cup \ [b\,;\,+\infty[ \ \text{avec} \ b > 4}
$$

*(2 points — 1 point pour l’interprétation graphique, 1 point pour la vérification de $f(1) = 4$)*

**Partie C**

**7.** $g(x) = e^x - 2x - 1$ est continue sur $\mathbb{R}$ (somme de continues), donc sur $[0\,;\,2]$. Calculs :
$$
g(0) = e^0 - 0 - 1 = 1 - 1 = 0,
$$
$$
g(2) = e^2 - 5 \approx 7{,}39 - 5 = 2{,}39 > 0.
$$

Donc $x = 0$ est **déjà** une solution. Pour en trouver une autre, calculons $g(1) = e - 3 \approx 2{,}72 - 3 = -0{,}28 < 0$.

Ainsi $g(1) < 0$ et $g(2) > 0$ : signes contraires et $g$ continue sur $[1\,;\,2]$, d’après le **théorème des valeurs intermédiaires** il existe $c \in \,]1\,;\,2[$ tel que $g(c) = 0$.

Le nombre total de solutions sur $[0\,;\,2]$ est donc d’au moins **deux** : $x = 0$ et $c \in \,]1\,;\,2[$. (Une étude complète de $g' (x) = e^x - 2$ montrerait que $g$ décroît sur $[0\,;\,\ln 2]$ puis croît : le nombre exact est **deux**.)

$$
\boxed{\text{Au moins deux solutions : } x = 0 \text{ et un } c \in \,]1\,;\,2[}
$$

*(2 points — 1 point pour $g(1) \cdot g(2) < 0$ et le TVI, 1 point pour la remarque $g(0) = 0$)*

:::methode Ce que le correcteur attend
- Les deux limites de $f$ calculées et **mises au tableau**.
- La dérivée correcte avec résolution de $f'(x) = 0$ et tableau de variations complet.
- La valeur minimale $\ln 4 + 1$ **exacte** (pas seulement une valeur approchée).
- Le nombre de solutions obtenu par **croisement du tableau avec l’horizontale** $y = 4$, puis vérification algébrique.
- Le TVI utilisé avec continuité, deux valeurs signées et l’existence de $g(0) = 0$ remarquée.
:::
