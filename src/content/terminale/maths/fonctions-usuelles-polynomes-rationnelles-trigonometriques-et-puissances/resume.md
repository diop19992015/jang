---
titre: "Fonctions usuelles : polynômes, rationnelles, trigonométriques et puissances"
accroche: Programme officiel — Analyse.
series: S2, S4, S5
ordre: 34
duree: 45
demo: false
statut: publie
partie: Analyse
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Polynômes
$$
P(x) = a_n x^n + \dots + a_1 x + a_0, \qquad (a_n x^n)' = n a_n x^{n-1}
$$

$P(\alpha) = 0 \iff (x-\alpha)$ facteur de $P$ ; trinôme du second degré : $\Delta = b^2-4ac$ (deux racines si $\Delta > 0$, double si $\Delta = 0$, aucune si $\Delta < 0$).
:::

:::formule Fonctions rationnelles
$$
f(x) = \frac{P(x)}{Q(x)}, \qquad \text{domaine} = \{Q(x) \neq 0\}
$$

- **Asymptote verticale** $x = \alpha$ aux racines de $Q$ qui ne sont pas celles de $P$ ;
- **asymptote horizontale** $y = 0$ si $\deg P < \deg Q$, $y = \dfrac{a}{b}$ (coefficients de tête) si $\deg P = \deg Q$ ;
- **asymptote oblique** si $\deg P = \deg Q + 1$ (division euclidienne) ;
- $\left(\dfrac{P}{Q}\right)' = \dfrac{P'Q - PQ'}{Q^2}$.
:::

:::formule Trigonométrie
$$
\sin^2\theta + \cos^2\theta = 1, \qquad \tan\theta = \frac{\sin\theta}{\cos\theta}
$$

$$
(\sin x)' = \cos x, \qquad (\cos x)' = -\sin x, \qquad (\tan x)' = \frac{1}{\cos^2 x}
$$

$\sin$ croît sur $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$ ; $\cos$ décroît sur $[0\,;\,\pi]$ ; période $2\pi$ ($\pi$ pour $\tan$).

$\cos x = \cos x_0 \iff x = \pm x_0 + 2k\pi$ ; $\sin x = \sin x_0 \iff x = x_0 + 2k\pi$ ou $x = \pi - x_0 + 2k\pi$.
:::

:::formule Puissances et limites
$$
(x^n)' = n x^{n-1} \ (n \in \mathbb{Z}^*), \qquad (x^\alpha)' = \alpha x^{\alpha-1} \ (x > 0)
$$

En $+\infty$ : $e^x \gg x^n \gg \ln x$ (toute exponentielle l'emporte sur toute puissance, qui l'emporte sur tout logarithme).

Quotient de polynômes : comparer $\deg P$ et $\deg Q$ ($<$ → limite $0$ ; $=$ → rapport des coefficients de tête ; $>$ → $\pm\infty$).
:::

## Méthode express

1. **Étudier un polynôme** : degré, dérivée, factoriser $P'$, tableau de signes, tableau de variations.
2. **Résoudre $ax^2+bx+c = 0$** : calculer $\Delta$, puis appliquer la formule (ou factoriser directement).
3. **Rationnelle** : commencer par le **domaine** (racines du dénominateur), puis asymptotes, puis dérivée quotient.
4. **Dérivée d'un quotient** : $\dfrac{P'Q - PQ'}{Q^2}$, toujours avec $Q(x)^2 > 0$ au dénominateur (le signe vient du numérateur).
5. **Équation trigonométrique** : tout ramener en $\sin$ ou $\cos$, isoler, trouver les solutions dans $[0\,;\,2\pi[$, puis ajouter $2k\pi$.
6. **Limite en $+\infty$** : comparer les degrés ou appliquer $e^x \gg x^n \gg \ln x$.

:::erreur Les erreurs qui coûtent des points
- Oublier d'exclure une racine du dénominateur : le domaine d'une rationnelle est **toujours** restreint.
- Dire « $f$ décroissante sur $\mathbb{R}\setminus\{a\}$ » alors que $f$ saute en $a$ : parler d'intervalle par intervalle.
- Oublier la **deuxième** solution trigonométrique dans $[0\,;\,2\pi[$ ($\sin x = \dfrac{1}{2}$ a aussi $x = \dfrac{5\pi}{6}$).
- Confondre $\tan' = \dfrac{1}{\cos^2 x}$ avec $\tan' = \cos^2 x$.
- Pour un quotient de polynômes en $+\infty$, conclure sans comparer les degrés.
:::

## Vocabulaire

- **Polynôme** : combinaison de puissances entières de $x$ ; **degré** = plus haute puissance.
- **Rationnelle** : quotient de deux polynômes.
- **Asymptote** : droite dont la courbe se rapproche indéfiniment (verticale, horizontale, oblique).
- **Cercle trigonométrique** : cercle de rayon $1$ servant de définition à $\sin$, $\cos$, $\tan$.
- **Période** : période $2\pi$ de $\sin$ et $\cos$, $\pi$ de $\tan$.
- **Croissances comparées** : $e^x \gg x^n \gg \ln x$ en $+\infty$.
