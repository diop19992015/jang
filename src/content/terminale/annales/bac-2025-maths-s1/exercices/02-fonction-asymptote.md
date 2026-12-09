---
titre: Sujet type BAC — Étude de fonction et asymptote oblique (d'après BAC 2025)
difficulte: 3
type: bac
annee: 2025
indices:
  - La dérivée d'un produit se traite avec (u v)' = u'v + uv' et la dérivée de e^{1/x}.
  - Pour l'asymptote, calcule lim (φ(x) − x) : remplace u = 1/x pour reconnaître (e^u − 1)/u.
  - Attention : en 0 le comportement n'est pas le même à gauche et à droite.
---

## Énoncé

**Sujet type BAC — Exercice (4 points). Séries S1, S3.**

On considère la fonction $\Phi$ définie sur $\mathbb{R}^{*}$ par

$$
\Phi(x) = x\,e^{\frac{1}{x}} - 2.
$$

1. Déterminer l'ensemble de définition de $\Phi$. *(0,5 pt)*
2. Calculer $\Phi'(x)$, étudier son signe et dresser le tableau de variations de $\Phi$. *(1,5 pt)*
3. Montrer que la droite d'équation $y = x - 1$ est asymptote à la courbe de $\Phi$ en $+\infty$ **et** en $-\infty$. *(1 pt)*
4. Décrire le comportement de $\Phi$ en $0^+$ et en $0^-$, puis tracer soigneusement la courbe. *(1 pt)*

## Solution

**1.** L'exposant $\dfrac{1}{x}$ impose $x \neq 0$ ; aucune autre condition :

$$
D_\Phi = \mathbb{R}^{*} = \,]-\infty\,;0[\ \cup\ ]0\,;+\infty[
$$

**2.** $\Phi$ est produit de $u(x) = x$ et $v(x) = e^{1/x}$, avec $v'(x) = e^{1/x} \cdot \left(-\dfrac{1}{x^2}\right)$ :

$$
\Phi'(x) = e^{1/x} + x \cdot e^{1/x} \cdot \left(-\frac{1}{x^2}\right) = e^{1/x}\left(1 - \frac{1}{x}\right)
$$

$$
\boxed{\Phi'(x) = e^{1/x}\,\frac{x - 1}{x}}
$$

$e^{1/x} > 0$ pour tout $x \in \mathbb{R}^{*}$ : **le signe de $\Phi'$ est celui de $\dfrac{x-1}{x}$**.

| $x$ | $-\infty$ | $]-\infty\,;0[$ | $0$ | $]0\,;1[$ | $1$ | $]1\,;+\infty[$ | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\dfrac{x-1}{x}$ |  | $+$ | ind. | $-$ | $0$ | $+$ |  |
| $\Phi'(x)$ |  | $+$ | ind. | $-$ | $0$ | $+$ |  |
| $\Phi(x)$ | $-\infty$ | $\nearrow$ |  | $\searrow$ | $e - 2 \approx 0{,}72$ | $\nearrow$ | $+\infty$ |

- **croissante** sur $]-\infty\,;0[$ et sur $]1\,;+\infty[$ ;
- **décroissante** sur $]0\,;1[$ ;
- **minimum local (et global sur $]0\,;+\infty[$) : $\Phi(1) = e - 2 \approx 0{,}72$.**

**3. Asymptote oblique $y = x - 1$.**

Il faut montrer $\lim\limits_{x \to \pm\infty} \big(\Phi(x) - x\big) = -1$ et $\lim\limits_{x \to \pm\infty} \dfrac{\Phi(x)}{x} = 1$.

**Coefficient directeur :**

$$
\frac{\Phi(x)}{x} = \frac{x\,e^{1/x} - 2}{x} = e^{1/x} - \frac{2}{x} \xrightarrow[x \to \pm\infty]{} 1 - 0 = 1
$$

(car $1/x \to 0$ donc $e^{1/x} \to 1$, et $2/x \to 0$).

**Ordonnée à l'origine :** posons $u = \dfrac{1}{x}$, qui tend vers $0$ quand $x \to \pm\infty$ :

$$
\Phi(x) - x = x\,e^{1/x} - 2 - x = x\left(e^{1/x} - 1\right) - 2 = \frac{e^{u} - 1}{u} - 2
$$

Or $\lim\limits_{u \to 0} \dfrac{e^{u} - 1}{u} = 1$ (limite remarquable), donc

$$
\lim_{x \to \pm\infty} \big(\Phi(x) - x\big) = 1 - 2 = -1
$$

$$
\boxed{y = x - 1 \text{ est asymptote à } (\mathcal{C}_\Phi) \text{ en } +\infty \text{ et en } -\infty}
$$

**4. Comportement en 0.**

*En $0^+$ :* posons $t = \dfrac{1}{x} \to +\infty$ :

$$
x\,e^{1/x} = \frac{e^{t}}{t} \xrightarrow[t \to +\infty]{} +\infty
$$

(car $e^t$ l'emporte sur $t$), donc $\Phi(x) \to +\infty$ : **la droite $x = 0$ est une asymptote verticale sur la droite**.

*En $0^-$ :* $t = \dfrac{1}{x} \to -\infty$, donc $e^{t} \to 0$ et $x\,e^{1/x} = \dfrac{e^t}{t} \to 0$ :

$$
\lim_{x \to 0^-} \Phi(x) = 0 - 2 = -2
$$

**Pas d'asymptote à gauche :** la courbe « arrive » au point limite $(0\,;\,-2)$ qui n'appartient pas au graphe (trou).

**Tracé :**

- à gauche de $x = 0$ : courbe croissante depuis $-\infty$ (asymptote $y = x - 1$ en $-\infty$) jusqu'au point limite $(0\,;\,-2)$ — trait interrompu à ce point ;
- à droite de $x = 0$ : descente de $+\infty$ le long de l'asymptote verticale $x = 0$ jusqu'au minimum $A(1\,;\,e-2) \approx (1\,;\,0{,}72)$, puis remontée en suivant l'asymptote $y = x - 1$ ;
- l'asymptote $y = x - 1$ se trace en pointillé des deux côtés.

**Erreurs classiques** : oublier la dérivée de l'exposant $(-1/x^2)$ ; confondre les deux comportements en $0$ ; écrire que $x = 0$ est une asymptote verticale **des deux côtés** alors qu'à gauche la limite vaut $-2$ ; négliger $e^{1/x} \to 1$ en $+\infty$.
