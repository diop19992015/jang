# Repères et méthodes — BAC 2025 Mathématiques (S1, S3)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve (repères)

| Partie | Barème (sujet) | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 — probabilités | **4,75 pts** | probabilités totales, conditionnelles, Bernoulli |
| Exercice 2 — isométries | **4,25 pts** | compositions de réflexions, réciproque d'équivalence |
| Problème A | **2 pts** | points invariants, décomposition d'une application |
| Problème B | **3,25 pts** | récurrence sur des affixes, équations de droites |
| Problème C | **3,25 pts** | variations, asymptotes, tangentes horizontales, alignement |
| Problème D | **2,5 pts** | dérivée, volume de révolution, suite géométrique d'aires |

Durée : **4 heures** ; coefficient **8**.

## 2. Formules de probabilités (Exercice 1)

### Probabilités totales

$$
P(A_2) = P(A_2 \mid A_1)P(A_1) + P(A_2 \mid B_1)P(B_1) = 0,2\alpha + 0,8(1 - \alpha)
$$

### Probabilité conditionnelle

$$
P_{B_2}(B_1) = \frac{P(B_1 \cap B_2)}{P(B_2)} = \frac{0,5 \times 0,2}{0,5 \times 0,8 + 0,5 \times 0,2} = 0,2
$$

### Schéma de Bernoulli : « un seul athlète heureux »

$$
p_n = C_n^1 (0,5)^n + C_n^{n-1} (0,5)^n = \frac{n}{2^{n-1}}
$$

### Etude de suite

$$
p_{n+1} - p_n = \frac{1 - n}{2^n} < 0 \;(n \geqslant 3), \qquad p_n \xrightarrow[n \to +\infty]{} 0
$$

## 3. Formules de géométrie dans l'espace (Exercice 2)

### Composition de deux réflexions

$$
S_P \circ S_{P_1} = \text{rotation d'axe } (P) \cap (P_1) \text{ et d'angle } 2 \times \text{(angle des plans)}
$$

### Cas des plans perpendiculaires

$$
S_P \circ S_{P_1} = R_1, \qquad S_{P_2} \circ S_P = R_2, \qquad S_{P_2} \circ S_{P_1} = \text{demi-tour d'axe } (\Delta)
$$

### Équivalence établie par le sujet

$$
R_1 \circ R_2 = R_2 \circ R_1 \;\Longleftrightarrow\; (\Delta_1) \perp (\Delta_2)
$$

## 4. Formules du plan complexe (Problème A et B)

### Application $F_{a,b}$

$$
z' = a\bar{z} + ib \;\Longleftrightarrow\; \begin{cases} x' = ax \\ y' = b - ay \end{cases}
$$

### Points invariants

$$
x(a - 1) = 0 \text{ et } y(1 + a) = b \;\Longrightarrow\;
\begin{cases} a = 1 : \text{ droite } y = \dfrac{b}{2} \\ a = -1,\, b \neq 0 : \varnothing \\ a = -1,\, b = 0 : \text{ droite } x = 0 \\ \text{sinon} : \Omega\left(\dfrac{ib}{1+a}\right) \end{cases}
$$

### Décomposition

$$
F_{a,b} = S_{\Delta} \circ h, \qquad \Delta : y = \frac{b}{a + 1}, \qquad h : \text{homothétie de centre } \frac{ib}{1 + a} \text{ et de rapport } a
$$

### Application $G_{c,d}$

$$
z' = cz + id \;\Longrightarrow\;
\begin{cases} c = 1 : \text{ translation de vecteur d'affixe } id \\ c \neq 1 : \text{ homothétie de centre } \dfrac{id}{1 - c} \text{ et de rapport } c \end{cases}
$$

### Affixes des suites

$$
u_n = a^n + ib\left(\frac{1 - (-a)^n}{1 + a}\right), \qquad v_n = c^n + id\left(\frac{c^n - 1}{c - 1}\right)
$$

### Équations de droites

$$
(D_1) : y = \frac{b}{1 + a}(x + 1), \qquad (D_2) : y = \frac{b}{1 + a}(-x + 1), \qquad (\Delta) : y = \frac{d}{1 - c}(-x + 1)
$$

## 5. Formules d'analyse (Problème C et D)

### Famille de courbes

$$
\Phi_n(x) = x e^{\frac{2^{n-1}}{x}} - 2^{n-1} - 1, \qquad \Phi_n'(x) = \left(1 - \frac{2^{n-1}}{x}\right)e^{\frac{2^{n-1}}{x}}
$$

### Asymptote commune

$$
\Phi_n(x) - (x - 1) = x\left(e^{\frac{2^{n-1}}{x}} - 1\right) - 2^{n-1} \xrightarrow[t = \frac{2^{n-1}}{x} \to 0]{} 2^{n-1} - 2^{n-1} = 0
$$

### Points de tangente horizontale

$$
S_n\left(2^{n-1}\,;\;2^{n-1}(e - 1) - 1\right), \qquad \det\left(\overrightarrow{BS_n},\, \overrightarrow{BS_{n+1}}\right) = 0
$$

### Volume de révolution

$$
\mathcal{V} = \int_{1}^{2} \pi\left(h_1(x)\right)^{2} dx \times u_v, \qquad K(x) = \frac{1}{3}(x - 1)^{3} + 2(e - 2)(x - \ln x) - \frac{(e - 2)^{2}}{x}
$$

### Aire entre $h_n$ et $y = x - 1$

$$
\mathcal{A}_n = \int_{2^{n-1}}^{2^{n}} \left(h_n(x) - (x - 1)\right) dx = 4^{n-1}(e - 1)\ln 2, \qquad \mathcal{A}_{n+1} = 4\mathcal{A}_n
$$

## 6. Méthodes et barème

- **Probabilités** : écrire systématiquement les données ($P(A_1)$, $P(A_2 \mid A_1)$, …) avant tout calcul ; une probabilité conditionnelle se termine toujours par une fraction numérotée.
- **Isométries** : chaque composition se justifie par « rotation d'axe = intersection des plans, angle = deux fois l'angle des plans » ; la réciproque exige de prouver $A \neq B$.
- **Plan complexe** : traduire immédiatement $z' = a\bar{z} + ib$ en système sur $(x', y')$ — c'est la clé de tout le problème.
- **Récurrence** : initialisation explicite au rang 1, hypothèse d'hérédité, conclusion « Donc… ».
- **Courbes** : dérivée → signe → tableau → asymptotes (verticale, oblique) → tracé ; jamais l'inverse.
- **Aires et volumes** : toujours préciser les bornes, l'unité graphique ($u_v$, $u_a$) et l'unité finale ($\text{cm}^3$, $\text{cm}^2$).

## 7. Conventions de rédaction

- Les résultats clés sont **encadrés** : $\alpha = 0,5$, $n = 12$, $(\Delta_1) \perp (\Delta_2)$, $\mathcal{A}_{n+1} = 4\mathcal{A}_n$.
- Une décomposition s'écrit dans l'ordre de la composition : $F_{a,b} = S_{\Delta} \circ h$ signifie « $h$ d'abord, puis $S_{\Delta}$ ».
- Les suites géométriques se concluent toujours par « raison » et « premier terme ».
