# Formules du BFEM 2025

> Les formules mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Trigonométrie (QCM 1)

$$
\sin(\text{angle})=\frac{\text{côté opposé}}{\text{hypoténuse}}
$$

Exemple : $\sin\widehat{RUS}=\dfrac{SR}{SU}=\dfrac{\sqrt3}{2}$ avec $SR=3$ → $SU=\dfrac{3}{\sqrt3/2}=2\sqrt3$ cm.

## 2. Inéquation produit (QCM 2)

$$
(3-2x)(1-x)<0 \;\Longrightarrow\; \text{racines } 1 \text{ et } \frac32,\ a=+2>0 \;\Longrightarrow\; x\in\left]1\,;\frac32\right[
$$

## 3. Applications affines et translations (QCM 3-4)

$$
g(x)=ax+b \qquad a=\frac{g(x_2)-g(x_1)}{x_2-x_1}
$$

Exemple : $a=\dfrac{3-(-1)}{3-1}=2$, $g(1)=2+b=-1$ → $b=-3$ → $g(x)=2x-3$.

Translation : $A'(x+u_1\,;y+u_2)$ → $A'(3-1\,;-2+2)=(2\,;0)$.

## 4. Thalès (QCM 6)

$$
\frac{LK}{LF}=\frac{HK}{AF} \;\Longrightarrow\; \frac{6}{6+x}=\frac45 \;\Longrightarrow\; 24+4x=30 \;\Longrightarrow\; x=\frac32
$$

## 5. Module et racine d'un carré (QCM 7)

$$
|3\sqrt2-5|=5-3\sqrt2 \qquad \sqrt{(1-\sqrt2)^2}=\sqrt2-1
$$

$$
M=5-3\sqrt2+3(\sqrt2-1)-8-2\sqrt3=-6-2\sqrt3
$$

## 6. Statistiques (exercice 1)

Effectifs, fréquences :

$$
f_i=\frac{n_i}{50} \qquad \text{F. c. décroissantes}=\sum_{j\geqslant i}f_j
$$

Moyenne (centres $m_i$) :

$$
\bar x=\frac{\sum n_i m_i}{50}=\frac{480\,500}{50}=9610
$$

Médiane par interpolation (Thalès) :

$$
\frac{m_e-x_k}{x_{k+1}-x_k}=\frac{\frac n2-N_k}{N_{k+1}-N_k}
\;\longrightarrow\;
\frac{m_e-9500}{10000-9500}=\frac{25-20}{40-20}
\;\longrightarrow\;
m_e=9625
$$

## 7. Cône et tronc (exercice 2)

| Grandeur | Formule |
| --- | --- |
| Génératrice | $g=\sqrt{r^2+h^2}$ |
| Aire latérale | $a_L=\pi r g$ |
| Volume | $v=\dfrac13\pi r^2h$ |
| Hauteur du tronc | $h\,(1-k)$ |
| Volume du tronc | $v\,(1-k^3)$ |
| Aire latérale du tronc | $a_L\,(1-k^2)$ |

Exemple repris du corrigé : $r=3{,}5$ dm, $h=12$ dm → $g=12{,}5$, $a_L=137{,}38$ dm², $v=153{,}86$ dm³, $k=\dfrac35$ :

$$
h_{\text{tronc}}=12-7{,}2=4{,}8\ \text{dm} \qquad v_{\text{borne}}=153{,}86\times0{,}784\approx120{,}63\ \text{dm}^3
$$

## 8. Interprétation (masse et dépense)

$$
m_{\text{total}}=100\times0{,}12063\times3000\approx36\,188\ \text{kg (par excès)}
$$

$$
\text{Pots}=\left\lceil100\times0{,}8792\right\rceil=88 \qquad \text{Dépense}=88\times5000=440\,000\ \text{F}
$$
