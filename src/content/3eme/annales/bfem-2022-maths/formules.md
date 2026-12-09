# Formules du BFEM 2022

> Les formules mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Trigonométrie (QCM 1-2)

| Notion | Formule |
| --- | --- |
| Angles complémentaires | $\widehat A+\widehat B=90° \Rightarrow \cos\widehat A=\sin\widehat B$ |
| Sinus dans un triangle rectangle | $\sin(\text{angle})=\dfrac{\text{côté opposé}}{\text{hypoténuse}}$ |

Exemple : $\sin30°=\dfrac{MN}{MP}$ avec $MN=6$ cm → $MP=\dfrac{6}{0{,}5}=12$ cm.

## 2. Vecteurs (QCM 4-5)

$$
\vec u(u_1\,;u_2),\ \vec v(v_1\,;v_2) :
\begin{cases}
\text{colinéaires} &\Leftrightarrow u_1v_2-u_2v_1=0\\[4pt]
\text{orthogonaux} &\Leftrightarrow u_1v_1+u_2v_2=0
\end{cases}
$$

Exemple : $\vec u\binom{-3}{1}$, $\vec v\binom{2}{y}$ colinéaires → $(-3)y-2=0$ → $y=-\dfrac23$.

## 3. Équations et inéquations (exercice 1)

Équation réduite :

$$
7x^2=4 \;\Longrightarrow\; x=\pm\frac{2\sqrt7}{7}
$$

Inéquation produit $a(x-\alpha)(x-\beta)\leqslant0$ :

$$
a>0 \Rightarrow \text{solution entre les racines (bornes comprises)} \quad;\quad a<0 \Rightarrow \text{hors des racines}
$$

Exemple : $2(x-3)(2x+3)\leqslant0$ → racines $3$ et $-\dfrac32$, $a=+4>0$ → $S=\left[-\dfrac32\,;3\right]$.

Rationalisation pour l'encadrement :

$$
-1{,}733<-\sqrt3<-1{,}732 \;\Longrightarrow\; 1{,}267<3-\sqrt3<1{,}268 \;\Longrightarrow\; 1{,}26<3-\sqrt3<1{,}27
$$

## 4. Modélisation (exercice 2)

$$
\begin{cases}x+y=10\\2x+5y=32\end{cases}
\qquad\qquad
\begin{cases}x+y>12\\2x+5y\leqslant36\end{cases}
$$

Résolution par substitution : $y=10-x$ → $x=6$, $y=4$.

## 5. Pyramides (exercice 3)

| Recherche | Formule |
| --- | --- |
| Volume | $V=\dfrac13\mathcal Bh$ |
| Aire de la base à retrouver | $\mathcal B=\dfrac{3V}{h}$ |
| Coefficient de réduction | $k=\dfrac{\text{côté section}}{\text{côté base}}$ |
| Réduction des volumes | $V_2=k^3V_1$ |
| Volume d'un tronc | $V_{\text{tronc}}=V_1-V_2=V_1(1-k^3)$ |

Exemple repris du corrigé : $V_1=32$ dm³, $SO=6$ dm → $\mathcal B=16$ dm², $k=\dfrac34$,

$$
V_2=\frac{27}{64}\times32=13{,}5\ \text{dm}^3 \qquad V_{\text{borne}}=18{,}5\ \text{dm}^3=0{,}0185\ \text{m}^3
$$

## 6. Interprétation du résultat

$$
n_{\max}=\frac{1{,}85}{0{,}0185}=100\ \text{bornes}
$$
