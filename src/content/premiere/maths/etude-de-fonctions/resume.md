---
titre: Étude de fonctions
accroche: Asymptotes et symétries · Fonctions polynômes, rationnelles, irrationnelles, trigonométriques
series: S1, S3, STIDD
ordre: 33
duree: 45
demo: false
objectifs:
  - Asymptotes et symétries
  - Fonctions polynômes, rationnelles, irrationnelles, trigonométriques
---

## L’essentiel du chapitre

:::formule Les trois asymptotes
| Type | Condition | Exemple |
| --- | --- | --- |
| Verticale $x = a$ | $\lim_{x \to a^\pm} f = \pm\infty$ | $f(x) = \dfrac{1}{x - 1}$ : $x = 1$ |
| Horizontale $y = L$ | $\lim_{x \to \pm\infty} f = L$ | $f(x) = \dfrac{2x+1}{x-3}$ : $y = 2$ |
| Oblique $y = \alpha x + \beta$ | $f(x) - (\alpha x + \beta) \to 0$ | division euclidienne |
:::

:::formule Symétries
- **Paire** : $f(-x) = f(x)$ → symétrie par rapport à l’axe des ordonnées.
- **Impaire** : $f(-x) = -f(x)$ → symétrie par rapport à l’origine.
- Droite $x = a$ : $f(2a - x) = f(x)$ ; point $(a\,;\,b)$ : $f(2a - x) = 2b - f(x)$.

Condition préalable : $D_f$ doit être **symétrique**.
:::

:::formule Limites aux infinis — rappels
- $\lim_{x \to \pm\infty} a_n x^n = \pm\infty$ (terme dominant du polynôme).
- $\lim_{x \to \pm\infty} \dfrac{p}{q}$ : rapport des coefficients dominants si $\deg p = \deg q$ ; $0$ si $\deg p < \deg q$ ; $\pm\infty$ si $\deg p > \deg q$ (asymptote oblique si l’écart vaut $1$).
- $\lim_{x \to \pm\infty} \dfrac{\sin x}{x} = 0$ et $\lim_{x \to +\infty} \dfrac{\ln x}{x} = 0$.
:::

:::formule Les quatre familles
| Famille | Domaine | Points clés |
| --- | --- | --- |
| Polynôme | $\mathbb{R}$ | pas d’asymptote, limites aux infinis par le dominant |
| Rationnelle | $q(x) \neq 0$ | pôles (asymptotes verticales), trous à simplifier, division euclidienne |
| Irrationnelle $\sqrt{u}$ | $u(x) \geq 0$ | bornes **incluses**, limite nulle aux bornes |
| Trigonométrique | selon la fonction | bornées ($\sin$, $\cos$), périodiques ; $\tan$ : asymptotes en $\dfrac{\pi}{2} + k\pi$ |
:::

## Méthode express

1. **Domaine** + vérifier s’il est symétrique (pour la parité).
2. **Limites** aux bornes du domaine et aux infinis.
3. **Asymptotes** : verticales là où la limite est infinie ; horizontales/obliques aux infinis (division euclidienne).
4. **Dérivée** factorisée → signe → variations → extremums.
5. **Symétries** : $f(-x)$ vs $f(x)$, ou $f(2a - x)$.
6. **Tableau de variations complet** (limites comprises) puis **tracé** avec asymptotes en pointillé.

:::erreur Les erreurs qui coûtent des points
1. Étude faite sans domaine, ou domaine avec des bornes mal classées (ouvert/fermé).
2. Asymptote verticale donnée pour un simple trou ($\frac{x^2-4}{x-2}$ n’a pas d’asymptote en $2$).
3. Parité conclue sans vérifier que $D_f$ est symétrique de $0$.
4. Oublier une limite aux infinis du type $x \to -\infty$ (les deux sens peuvent différer).
5. Tracer la courbe sans aucune asymptote ni valeur aux points remarquables.
:::

## Vocabulaire

- **Asymptote verticale** : droite $x = a$ que la courbe approche quand $x \to a$ avec $|f| \to +\infty$.
- **Asymptote horizontale / oblique** : comportement de $f$ quand $x \to \pm\infty$.
- **Trou** : point d’exclusion du domaine là où numérateur et dénominateur s’annulent.
- **Parité** : symétrie de la courbe par rapport à l’axe des ordonnées (paire) ou à l’origine (impaire).
- **Terme dominant** : monôme de plus haut degré, qui commande les limites aux infinis.
- **Division euclidienne** : écriture $p = \alpha q + r$ servant à lire l’asymptote oblique.
