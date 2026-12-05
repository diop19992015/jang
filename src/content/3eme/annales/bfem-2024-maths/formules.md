# Formules du BFEM 2024

> Les formules mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Calcul littéral

**Rationalisation** (question 1) :

$$
\sqrt{\frac{a-b}{a+b}} = \sqrt{\frac{(a-b)^2}{a^2-b^2}}
$$

Avec $a=2$, $b=\sqrt{3}$ : $a^2-b^2=1$, donc $M=\sqrt{(2-\sqrt{3})^2}=2-\sqrt{3}$.

## 2. Inéquation du second degré (question 2)

$$
ax^2+bx+c \geqslant 0 \;\Longrightarrow\; \text{signe constant hors des racines si } a>0, \text{ entre les racines si } a<0
$$

Exemple : $(-4x+8)(3x-5)\geqslant 0$ → racines $2$ et $\frac{5}{3}$, coefficient de $x^2$ négatif → **entre** les racines : $\left[\frac{5}{3}\,;2\right]$.

## 3. Géométrie

| Notion | Formule |
| --- | --- |
| Somme des angles d'un triangle | $\widehat{A}+\widehat{B}+\widehat{C}=180°$ |
| Réciproque de Thalès | $\dfrac{MA}{MO}=\dfrac{MB}{MI}$ avec points alignés dans le même ordre $\Rightarrow (OI)\parallel(AB)$ |
| Angle inscrit / angle au centre | $\widehat{\text{au centre}} = 2\times\widehat{\text{inscrit}}$ (même arc) |
| Orthogonalité de deux vecteurs | $\overrightarrow{u}(a\,;b)$ et $\overrightarrow{v}(c\,;d)$ orthogonaux $\Leftrightarrow ac+bd=0$ |
| Angle d'un triangle rectangle | $\sin(\text{angle}) = \dfrac{\text{côté opposé}}{\text{hypoténuse}}$ |

## 4. Statistiques (exercice 1)

Effectifs par différence d'effectifs cumulés :

$$
n_i = N_i - N_{i+1}
$$

Moyenne (classes-milieux $m_i$) :

$$
S_m = \frac{\sum n_i m_i}{\sum n_i} \quad\text{→ ici } S_m=\frac{1520}{100}=15{,}2\ \text{ha}
$$

Médiane par interpolation :

$$
\frac{S_{me}-x_k}{x_{k+1}-x_k}=\frac{N_k-\frac{n}{2}}{N_k-N_{k+1}} \quad\text{→ ici } S_{me}=10+\frac{10}{32}\times10=13{,}125\ \text{ha}
$$

## 5. Cercle (exercice 2)

$$
\widehat{AOC}=180°-2\times\widehat{OAC} \qquad \widehat{FOC}=180°-\widehat{AOC}
$$

## 6. Cône de révolution (exercice 2)

$$
r = R\times\frac{\alpha}{360°} \qquad A_L = \pi r R \qquad V = \frac13\pi r^2 h
$$

Exemple : $R=1{,}2$ cm, $\alpha=252°$ → $r=0{,}84$ cm, $A_L=1{,}008\pi\approx3{,}17$ cm².

Échelle $\dfrac{1}{10}$ : $r'=8{,}4$ cm, $g'=12$ cm, $h'=\sqrt{g'^2-r'^2}\approx8{,}57$ cm, $v\approx633{,}6$ cm³.

## 7. Interprétation des résultats

$$
n_{\max}=\left\lfloor\frac{V}{v}\right\rfloor = \left\lfloor\frac{1\,178\,097}{633{,}6}\right\rfloor = 1860\ \text{boîtes}
$$
