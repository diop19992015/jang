# Révision express — BAC 2026 Mathématiques (S2, S4, S5)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps. Durée : 4 h, coef. 5.

## Structure du sujet et barème

| Partie | Contenu | Points |
| --- | --- | --- |
| Exercice 1 | Complexes : polynôme $P$, barycentre $D$, cercle, cosinus et sinus exacts | **6 pts** |
| Exercice 2 | Sondage : probabilités totales, confirmation de l'agent | **4 pts** |
| Problème A | $g(x) = \dfrac{e^x}{1+2e^x} - \ln(1+2e^x)$ : variations, $g < 0$ | **1,5 pt** |
| Problème B | Fonction par morceaux $f$ : continuité, dérivabilité, asymptotes, tableau, tracé | **7,5 pts** |
| Problème C | Bijection $h$ sur $]-\infty\,;\,-1[$ et courbe réciproque | **1 pt** |

## Exercice 1 — complexes et géométrie

| Question | Résultat clé |
| --- | --- |
| 1a | $P(3i) = 0$ |
| 1b | $g(z) = z^2 + (-4-8i)z - 9 + 20i$ |
| 1c | $\Delta' = -3-4i = (1-2i)^2$ → racines $3+2i$ et $1+6i$ |
| 2a | $AB = BC = \sqrt{10}$, $AC = 2\sqrt{5}$ → triangle $ABC$ **rectangle isocèle en $B$** |
| 2b | $z_D = z_A - z_B + z_C = 4+5i$ (poids $1-1+1 = 1$) |
| 2c | $\dfrac{z_A - z_D}{z_C - z_D} = i$ → $\vert \cdot\vert  = 1$, $\arg = \dfrac{\pi}{2}$ → triangle $DAC$ **rectangle isocèle en $D$** |
| 3 | cercle de centre $K(2\,;\,4)$ (milieu de $[AC]$) et de rayon $\sqrt{5}$ ; $KD = \sqrt{5}$ |
| 4 | $Z = \dfrac{3-3\sqrt{3}}{4} + \dfrac{-3-3\sqrt{3}}{4}i$, $\vert Z\vert = \dfrac{3\sqrt{2}}{2}$, $\arg Z = -\dfrac{7\pi}{12}$ |
| 4c | $\cos\dfrac{-7\pi}{12} = \dfrac{\sqrt{2}-\sqrt{6}}{4}$, $\sin\dfrac{-7\pi}{12} = -\dfrac{\sqrt{2}+\sqrt{6}}{4}$ |

**Méthode** : pour la nature d'un triangle à partir d'affixes, calcule les trois distances (Pythagore pour la nature) ; pour l'angle, analyse le quotient des affixes relatives.

## Exercice 2 — le sondage (à retenir par cœur)

$$
p(A_2) = p(A_1)\,p(A_2/A_1) + p(B_1)\,p(A_2/B_1) = 0{,}47 \times 0{,}9 + 0{,}53 \times 0{,}2 = \boxed{0{,}529}
$$

**On confirme l'agent** : 529 chances sur 1000. Barème : traduction des données 1,5 pt + formule des probabilités totales 1,5 pt + interprétation 1 pt.

## Problème A — la fonction $g$

| Étape | Résultat |
| --- | --- |
| Limite en $-\infty$ | $0 - \ln 1 = 0$ |
| Dérivée | $g'(x) = -\dfrac{e^x + 4e^{2x}}{(1+2e^x)^2} < 0$ sur $\mathbb{R}$ |
| Variations | strictement décroissante, de $0$ vers $-\infty$ |
| Conséquence | $g(\mathbb{R}) = \,]-\infty\,;\,0[$ donc $g(x) < 0$ **pour tout $x$** |

## Problème B — la fonction $f$

$$
f(x) = \begin{cases} e^{-2x}\ln(1 + 2e^{x}) & x \geqslant 0 \\[4pt] x + \ln\left|\dfrac{3x-3}{x+1}\right| & x < 0 \end{cases}
$$

| Question | Résultat clé |
| --- | --- |
| Définition | $D_f = \mathbb{R} \setminus \{-1\}$ |
| En 0 | continue, $f(0) = \ln 3 \simeq 1{,}10$ |
| Sans valeur absolue | $x < -1 : x + \ln\frac{3x-3}{x+1}$ ; $-1 < x < 0 : x + \ln\frac{-3x+3}{x+1}$ |
| Dérivabilité | $f'_g(0) = -1$ (demi-tangente à gauche) ; $f'_d(0) = -2\ln 3 + \frac{2}{3} \simeq -1{,}53$ → **non dérivable en 0** |
| Limite en $+\infty$ | $t = 1+2e^x$ : $f = \dfrac{4t}{(t-1)^2}\times\dfrac{\ln t}{t} \to 0$ → asymptote $y = 0$ |
| En $-\infty$ | $f \to -\infty$ ; asymptote oblique $y = x + \ln 3$ |
| En $-1$ | $f \to +\infty$ → asymptote verticale $x = -1$ |
| Dérivée $x>0$ | $f'(x) = 2e^{-2x}g(x) < 0$ (car $g < 0$) |
| Dérivée $x<0$ | $f'(x) = \dfrac{x^2+1}{x^2-1}$ : positif si $x < -1$, négatif si $-1 < x < 0$ |
| Tableau | croissante sur $]-\infty\,;\,-1[$, décroissante sur $]-1\,;\,0[$ puis sur $]0\,;\,+\infty[$ ; maximum « en 0 » : $\ln 3$ |

## Problème C — la réciproque

- $h = f_{|]-\infty\,;\,-1[}$ : continue et strictement croissante → bijection de $]-\infty\,;\,-1[$ sur $\mathbb{R}$.
- $(C_{h^{-1}})$ : image par la symétrie d'axe $y = x$.
- Asymptotes de $(C_{h^{-1}})$ : $\boxed{y = x - \ln 3}$ (image de $y = x + \ln 3$) et $\boxed{y = -1}$ (image de $x = -1$, devenue **horizontale**).

## Erreurs classiques du sujet

- Oublier que $1 + 2e^x > 0$ toujours : la seule restriction de définition vient de $x + 1 \neq 0$.
- Poser le signe de $\dfrac{3x-3}{x+1}$ sans distinguer $x < -1$ et $-1 < x < 0$ (les deux cas changent le signe de la fraction).
- Comparer $f'_g(0)$ et $f'_d(0)$ : il faut les calculer **séparément** avant de conclure.
- En dérivant $e^{-2x}\ln(1+2e^x)$, oublier le $-2$ du produit ou le facteur $e^{-2x}$.
- Écrire $f'(x) = \dfrac{x^2+1}{x^2-1}$ et oublier que le numérateur est **toujours positif** : le signe vient du dénominateur.
- Dans le changement de variable, écrire $e^{-2x} = \dfrac{4}{(t-1)^2}$ au lieu de $\dfrac{1}{\left(\frac{t-1}{2}\right)^2}$.
