# Révision express — BAC 2025 Mathématiques (série L)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps : 3 h, coefficient 2, 20 points.

## Le déroulé du sujet

| Partie | Points | Contenu |
| --- | --- | --- |
| Exercice 1 | **5** | 5 items QCM **à justifier** (limites, dérivée, suite, composée, primitive) |
| Exercice 2 | **5** | Modélisation : chiffre d'affaires d'un groupement de femmes (régression) |
| Problème | **10** | Étude complète de $f(x) = x e^x - 1$ + aire par primitive |

## Les 5 réponses du QCM (avec la justification)

| Item | Réponse | Justification en une ligne |
| --- | --- | --- |
| 1 | **a** | $e^x \to 0$ et $-x \to +\infty$ : la limite en $-\infty$ est $+\infty$ |
| 2 | **b** | $(x^2\ln x)' = 2x\ln x + x = x(\ln x^2 + 1)$ |
| 3 | **a** | $u_n = 4/2^n \Rightarrow u_{10} = 4/1024 = 1/256$ |
| 4 | **c** | $(g\circ f)(x) = \dfrac{2x^2+1-2}{2x^2+1+1} = \dfrac{2x^2-1}{2(x^2+1)}$ |
| 5 | **b** | $F(x) = \dfrac{x^4}{4} + x^3 + x^2 + x + 2$ avec $F(0) = 2$ |

## L'exercice de modélisation (le tableau à retenir)

| x (points de vente) | 10 | 20 | 40 | 70 | 100 |
| --- | --- | --- | --- | --- | --- |
| y (milliers de F) | 37,5 | 61,5 | 97,5 | 180 | 270,4 |

$$
\bar{x} = 48, \quad \bar{y} = 129{,}38, \quad b = \frac{S_{xy}}{S_{xx}} = \frac{14093{,}8}{5480} \approx 2{,}57, \quad a \approx 5{,}93
$$

$$
y \approx 5{,}93 + 2{,}57\,x \;\Rightarrow\; y(120) \approx 314{,}55 \text{ milliers de F} \approx 314\,550 \text{ FCFA}
$$

**Étapes obligatoires** : nuage de points → modèle choisi **et justifié** → $S_{xx}$, $S_{xy}$ → a et b à $10^{-2}$ → substitution $x = 120$.

## Le problème : $f(x) = x e^x - 1$

| Étape | Résultat |
| --- | --- |
| $D_f$ | $\mathbb{R}$ |
| $\lim_{x \to -\infty} f$ | $-1$ → asymptote horizontale $y = -1$ |
| $\lim_{x \to +\infty} f$ et $f(x)/x$ | $+\infty$ et $+\infty$ → **pas d'asymptote oblique** |
| $f'(x)$ | $e^x(1+x)$ : négatif avant $-1$, positif après |
| Minimum | $f(-1) = -1 - \dfrac{1}{e} \approx -1{,}37$ |
| Tangente en 0 | $y = x - 1$ |
| Primitive | $F(x) = x e^x - e^x - x$ |
| Aire $[1\,;\ln 4]$ | $6\ln 2 - 3 \approx 1{,}16$ unités² → $\times 4 \approx 4{,}64\ \text{cm}^2$ |

## L'erreur qui coûte des points : l'unité du repère

Le repère a ici une **unité de 2 cm** :

$$
1 \text{ unité}^2 = 2 \times 2 = 4\ \text{cm}^2
$$

Donc $\mathcal{A}_{\text{cm}^2} = 4 \times \text{(valeur de l'intégrale)}$. Dans le sujet 2024, l'unité était 1 cm : la conversion était inutile. **Regarde toujours l'unité graphique avant de conclure.**

## Erreurs classiques

- Item 1 : croire que $\lim_{x \to -\infty}(e^x - x) = 0$ (on oublie que $-x \to +\infty$).
- Item 2 : écrire $f'(x) = 2x\ln x$ en oubliant la dérivée du facteur $x^2$.
- Item 5 : prendre la dérivée au lieu de la primitive.
- Exercice 2 : donner une réponse sans justifier le modèle, ou arrondir avant la dernière étape.
- Problème : confondre $\lim_{x \to -\infty} e^x = 0$ avec la limite de f ; oublier d'interpréter graphiquement.
- Aire : $F(\ln 4) = 3\ln 4 - 4$ (attention, $e^{\ln 4} = 4$) et $F(1) = -1$.
