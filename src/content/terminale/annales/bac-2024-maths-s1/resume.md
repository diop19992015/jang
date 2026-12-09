# Révision express — BAC 2024 Mathématiques (S1, S3)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps. Durée : 4 h, coef. 8.

## Structure du sujet et barème

| Partie | Contenu | Points |
| --- | --- | --- |
| Exercice 1 | Géométrie dans l'espace (cube d'arête 1) | **4 pts** |
| Exercice 2 | Arithmétique : PGCD, Bézout, bases, marché | **5 pts** |
| Problème A | Familles $f_n$, limites, variations, suites | **5,5 pts** |
| Problème B | $\varphi(t)=\sqrt{t(2-t)}$, $\ln\varphi$, bijection, $G$ | **3,25 pts** |
| Problème C | Intégrales $F_n$, aire, cercle | **2,25 pts** |

## Exercice 1 — la recette du cube

1. Repère $(O\,;\,\overrightarrow{OA},\overrightarrow{OC},\overrightarrow{OG})$ : $A(1;0;0)$, $C(0;1;0)$, $G(0;0;1)$, $E(1;1;1)$.
2. $\overrightarrow{AG}\wedge\overrightarrow{AC} = (-1;-1;-1)$ → plan $(AGC) : x+y+z-1=0$.
3. $\overrightarrow{OE} = -(\overrightarrow{AG}\wedge\overrightarrow{AC})$ → $(OE) \perp (AGC)$.
4. $I$ sur $(OE)$ : $I(\alpha;\alpha;\alpha)$ et $3\alpha-1=0$ → $\alpha = \dfrac{1}{3}$.
5. $V_{OAGC} = \dfrac{1}{6}\cdot IO \cdot \|\overrightarrow{AG}\wedge\overrightarrow{AC}\| = \dfrac{1}{6}$.
6. $s(A)=C$, $s'(C)=G$ → $(s'\circ s)(A)=G$ ; composée de 2 réflexions de plans sécants = rotation d'axe $(OI)$ ; $|\theta| = \dfrac{2\pi}{3}$.

## Exercice 2 — arithmétique

- $\text{PGCD}(57370\,;\,104275) = 5$ (Euclide) → $57370x+104275y=5$ est résoluble.
- $11474x+20855y=1$ : solution $(3059\,;\,-1683)$ vérifiée par calcul ; **théorème de Gauss** (20855 et 11474 premiers entre eux) :

$$
S = \{(3059 + 20855k\,;\;-1683 - 11474k)\},\; k \in \mathbb{Z}
$$

- Vrai/Faux : P1 **Vrai**, P2 **Faux** (base 7 → chiffres 0 à 6), P3 **Vrai** ($E=14$ en base 16), P4 **Vrai**.
- Marché : $S_1 = 4096x+8y+32770$ (base 8), $S_2 = 16807x+343y+2404$ (base 7).
- Dépenser tout le montant (prix 5 F) → $S_1 \equiv 0[5]$ et $S_2 \equiv 0[5]$ → **$x=6$, $y=3$** → $S_1 = 57370$, $S_2 = 104275$ → **11474** et **20855** articles.

## Problème A — $f_n(x) = e^{(n+1/2)x}\sqrt{2-e^x}$

| Étape | Résultat clé |
| --- | --- |
| Domaine | $D_{f_n} = \;]-\infty\,;\,\ln 2]$, limites aux bornes : **0** et **0** |
| Points fixes communs | $A(0\,;\,1)$ et $B(\ln 2\,;\,0)$ (polynôme en $n$ nul ⇔ coefficients nuls) |
| $C_{n+1}$ vs $C_n$ | $f_{n+1}-f_n = e^{(n+1/2)x}\sqrt{2-e^x}(e^x-1)$ : en dessous sur $]-\infty;0]$, au-dessus sur $[0;\ln 2]$ |
| Dérivée | $f_n'(x) = \dfrac{4n+2-2(n+1)e^x}{2\sqrt{2-e^x}}\,e^{(n+1/2)x}$ |
| Maximum | en $x=\ln\frac{2n+1}{n+1}$, valeur $\alpha_n = \left(\dfrac{2n+1}{n+1}\right)^{n+1/2}\sqrt{\dfrac{1}{n+1}}$ |
| Suites | $U_n=\ln\frac{2n+1}{n+1} \to \ln 2$ ; $\ln(V_n)\to+\infty$ donc $V_n \to +\infty$ |

**Erreurs classiques** : oublier $\sqrt{2-e^x}$ dans la dérivée (produit !) ; mal résoudre $4n+2-2(n+1)e^x \geqslant 0$ ; confondre croissance et décroissance de part et d'autre du maximum.

## Problème B — de $\varphi$ à $G$

$$
\varphi(t) = \sqrt{t(2-t)}, \qquad g(t) = \ln\varphi(t) = \frac{1}{2}\ln(2t - t^2)
$$

1. $\varphi(e^t) = f_0(t)$ : remplacer $e^t$ dans $f_0$ et factoriser $e^t = (\sqrt{e^t})^2$.
2. $g(t)=g(\beta)$ → $(t-\beta)(2-t-\beta)=0$ → solutions **$\beta$** et **$2-\beta$**.
3. Donc **symétrie orthogonale d'axe $x=1$** pour $C_g$.
4. $g'(t) = \dfrac{1-t}{2t-t^2}$ : croissante sur $]0;1]$, décroissante sur $[1;2[$.
5. $h = g_{|]0;1]}$ bijection de $]0;1]$ sur $J = \;]-\infty\,;\,0]$ et $h^{-1}(t) = 1 - \sqrt{1-e^{2t}}$.
6. $G(t) = h^{-1}(g(t)) = 1 - |t-1|$ : $G(t)=t$ sur $]0;1]$, $G(t)=2-t$ sur $]1;2[$.

## Problème C — intégrales

- $\varphi_n(t) = t^n\sqrt{t(2-t)}$ sur $[0;2]$ ; $F_n(\theta) = \displaystyle\int_0^{1+\sin\theta}\varphi_n(t)\,dt$ existe car $0 \leqslant 1+\sin\theta \leqslant 2$.
- $F_n = \psi_n \circ U$ avec $U(\theta)=1+\sin\theta$ → $F_n'(\theta) = \cos\theta \cdot \varphi_n(1+\sin\theta)$ :

$$
F_0'(\theta) = \cos^2\theta, \qquad F_n'(\theta) = \cos^2\theta\,(1+\sin\theta)^{n} \;(n > 0)
$$

- $F_0(\theta) = \dfrac{\theta}{2} + \dfrac{\sin 2\theta}{4} + \dfrac{\pi}{4}$ ; $F_1(\theta) = F_0(\theta) - \dfrac{\cos^3\theta}{3}$.
- Aire : $I = F_0(0) - F_1(0) = \dfrac{1}{3}$, avec $U_a = 16\ \text{cm}^2$ → $\mathcal{A} = \boxed{\dfrac{16}{3}\ \text{cm}^2}$.
- $(\Gamma)$ : $y^2 = 2x - x^2 \Leftrightarrow (x-1)^2 + y^2 = 1$ → cercle de centre $\Omega(1\,;\,0)$ et de rayon **1**.

## Erreurs classiques du sujet

- Calculer $V_{OAGC}$ sans $IO$ : la formule officielle est $V = \frac{1}{6}\,IO\,\|\overrightarrow{AG}\wedge\overrightarrow{AC}\|$.
- Oublier le **mod 5** : « dépenser tout le montant » = montant multiple de 5.
- Écrire $g'(t)$ sans simplifier : $g'(t) = \frac{1-t}{2t-t^2}$ suffit pour le signe.
- Dans $G$, s'arrêter à $1-|t-1|$ (le corrigé accorde le point, mais la forme par morceaux est demandée).
- En partie C, oublier $U_a = 16\ \text{cm}^2$ (unité graphique 4 cm) dans l'aire.
