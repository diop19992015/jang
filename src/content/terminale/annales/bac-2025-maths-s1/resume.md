# Révision express — BAC 2025 Mathématiques (S1, S3)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps. Durée : 4 h, coef. 8.

## Structure du sujet et barème

| Partie | Contenu | Points |
| --- | --- | --- |
| Exercice 1 | Probabilités : stades A et B, athlètes « heureux » | **4,75 pts** (sujet) |
| Exercice 2 | Demi-tours $R_1, R_2$ : $R_1 \circ R_2 = R_2 \circ R_1$ | **4,25 pts** |
| Problème A | $F_{a,b}(z) = a\bar{z} + ib$ : invariants, décomposition | **2 pts** |
| Problème B | Suites $(M_n)$ et $(N_n)$, récurrence, droites | **3,25 pts** |
| Problème C | Courbes $\mathcal{C}_n$, asymptote, tangentes $S_n$ | **3,25 pts** |
| Problème D | $h_n$, volume de révolution, aire géométrique | **2,5 pts** |

## Exercice 1 — probabilités (le plus rapide à gagner)

1. **Formule des probabilités totales** : $P(A_2) = 0,2\alpha + 0,8(1-\alpha) = -0,6\alpha + 0,8$ ; $P(A_1)=P(A_2) \Rightarrow \boxed{\alpha = 0,5}$.
2. Même stade les 2 jours : $0,1 + 0,1 = \boxed{0,2}$.
3. Déjà vu au stade B la veille : $\dfrac{0,5 \times 0,2}{0,5 \times 0,8 + 0,5 \times 0,2} = \boxed{0,2}$.
4. $n \geqslant 3$ athlètes : deux athlètes heureux = **impossible** (probabilité 0).
5. Schéma de Bernoulli ($p = 0,5$) :

$$
p_n = C_n^1(0,5)^n + C_n^{n-1}(0,5)^n = \frac{n}{2^{n-1}}
$$

6. $p_{n+1} - p_n = \dfrac{1-n}{2^n} < 0$ pour $n \geqslant 3$ → **strictement décroissante**, converge vers **0**.
7. $p_{10} \approx 0,019$ ; $p_{12} = \dfrac{3}{512} \approx 0,0059 > 0,005$ ; $p_{13} \approx 0,0031$ → plus grand $n$ : $\boxed{12}$.

## Exercice 2 — les demi-tours commutent

**Récette (sens direct)** : réflexions dans des plans sécants → rotation d'angle double de l'angle des plans.

$$
S_P \circ S_{P_1} = R_1,\quad S_{P_2} \circ S_P = R_2 \;\Longrightarrow\; R_2 \circ R_1 = S_{P_2} \circ S_{P_1} = \text{demi-tour d'axe } (\Delta)
$$

**Réciproque** : $B = R_2(A)$, $(AB) \perp (\Delta_2)$ ; $R_1(B) = R_2(R_1(A)) = R_1(R_2(A)) = B$ → $B \in (\Delta_1)$ → $(AB) = (\Delta_1)$ → $(\Delta_1) \perp (\Delta_2)$.

$$
\boxed{R_1 \circ R_2 = R_2 \circ R_1 \;\Longleftrightarrow\; (\Delta_1) \perp (\Delta_2)}
$$

**Erreur classique** : oublier que $A \neq B$ (sinon $A \in (\Delta_2)$), ce qui permet d'affirmer $(AB) = (\Delta_1)$.

## Problème A — $F_{a,b}(z) = a\bar{z} + ib$

| Élément | Résultat |
| --- | --- |
| Coordonnées | $x' = ax$, $y' = b - ay$ |
| $a = 1$ | points invariants : droite $y = \dfrac{b}{2}$ |
| $a = -1,\, b \neq 0$ | **aucun** point invariant |
| $a = -1,\, b = 0$ | droite $x = 0$ |
| $a \neq \pm 1$ | point $\Omega\left(\dfrac{ib}{1+a}\right)$ |
| Décomposition | $F_{a,b} = S_{\Delta} \circ h$ avec $\Delta : y = \dfrac{b}{a+1}$, $h$ homothétie de centre $\Omega$ et rapport $a$ |
| $G_{c,d}(z) = cz + id$ | $c = 1$ : translation $id$ ; $c \neq 1$ : homothétie de centre $\dfrac{id}{1-c}$ et rapport $c$ |

## Problème B — suites de points

$$
u_n = a^n + ib\left(\frac{1 - (-a)^n}{1 + a}\right), \qquad v_n = c^n + id\left(\frac{c^n - 1}{c - 1}\right)
$$

- $u_2 = a^2 + ib(1-a)$, $v_2 = c^2 + id(1+c)$ : toujours **récurrence directe** $u_{n+1} = a\overline{u_n} + ib$.
- $(D_1) : y = \dfrac{b}{1+a}(x+1)$ et $(D_2) : y = \dfrac{b}{1+a}(-x+1)$ se renvoient l'une l'autre ; $M_{2n} \in (D_2)$, $M_{2n+1} \in (D_1)$.
- Tous les $N_n$ sont sur $(\Delta) : y = \dfrac{d}{1-c}(-x+1)$ passant par $B\left(\dfrac{id}{1-c}\right)$.

## Problème C — la famille $\mathcal{C}_n$

$$
\Phi_n(x) = x e^{\frac{2^{n-1}}{x}} - 2^{n-1} - 1, \qquad \Phi_n'(x) = \left(1 - \frac{2^{n-1}}{x}\right)e^{\frac{2^{n-1}}{x}}
$$

- $\Phi_1$ : croissante sur $]-\infty\,;0[$ et $[1\,;+\infty[$, décroissante sur $]0\,;1]$ ; $\Phi_1' = \left(1 - \dfrac{1}{x}\right)e^{1/x}$.
- Asymptote **commune** à toutes les courbes : $y = x - 1$ (posant $t = 2^{n-1}/x$).
- $\mathcal{C}_1$ : asymptote verticale $x = 0$ à droite, demi-tangente horizontale en $(0\,;-2)$.
- Tangentes horizontales : $S_n\left(2^{n-1}\,;\;2^{n-1}(e-1)-1\right)$ ; $\det(\overrightarrow{BS_n},\overrightarrow{BS_{n+1}}) = 0$ → $B(0\,;-1)$, $S_n$, $S_{n+1}$ alignés.

## Problème D — $h_n$ et aires

$$
h_n(x) = x - 1 + 4^{n-1}\left(e - \frac{2}{x}\right), \qquad h_1'(x) = 1 - \frac{e-2}{x^{2}}
$$

- $h_1$ : croissante sur $]-\infty\,;-\sqrt{e-2}] \cup [\sqrt{e-2}\,;+\infty[$, décroissante entre (sauf en 0).
- Volume entre $x=1$ et $x=2$ : $\mathcal{V} = \pi[K(2)-K(1)] \times u_v$ avec $K(x) = \dfrac{1}{3}(x-1)^3 + 2(e-2)(x - \ln x) - \dfrac{(e-2)^2}{x}$.
- $G_{2,1} : (x,y) \mapsto (2x\,;\;1+2y)$ transforme $\mathcal{H}_n$ en $\mathcal{H}_{n+1}$.
- Aires :

$$
\mathcal{A}_n = 4^{n-1}(e - 1)\ln 2, \qquad \boxed{\mathcal{A}_{n+1} = 4\mathcal{A}_n}
$$

Suite géométrique de raison **4** et de premier terme $(e-1)\ln 2$.

## Erreurs classiques du sujet

- Confondre $P(B_1 \mid B_2)$ et $P(B_1 \cap B_2)$ : toujours diviser par $P(B_2)$.
- Dans l'exercice 2, écrire $S_P \circ S_{P_1}$ comme une rotation d'angle quelconque : l'angle est **deux fois** l'angle des plans ($= \pi$ ici).
- Récurrence sur $u_n$ : ne pas prendre le conjugué $\overline{u_n}$ (les termes $ib$ changent de signe).
- Oublier $2^{n-1}$ (et non $2n-1$) dans l'exposant de $\Phi_n$ : c'est ce qui rend l'asymptote commune possible.
- En partie D, écrire $\int 1/x\,dx = \ln x$ sans préciser les bornes $2^{n-1}$ et $2^n$ : c'est elles qui donnent $\ln 2$.
