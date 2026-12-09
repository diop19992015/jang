# Formules du BFEM 2023

> Les formules mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Racines et module (QCM 1-2, exercice 1)

$$
\sqrt{u^2}=|u| \qquad \sqrt{\frac{a}{b}}=\frac{\sqrt a}{\sqrt b} \qquad \sqrt{a^2b}=a\sqrt b
$$

Exemple : $3\sqrt2>3$ donc $\sqrt{(3-3\sqrt2)^2}=3\sqrt2-3$.

$$
E=3\sqrt2-3+5\sqrt2-28\sqrt2+3=-20\sqrt2
$$

## 2. Inverses (exercice 1, question 2)

$$
p\times q=1 \;\Longleftrightarrow\; q=\frac1p
$$

Exemple : $(\sqrt3+2)(6\sqrt3-10)=18+2\sqrt3-20=2\sqrt3-2$, donc

$$
p\times q=\frac{2\sqrt3-2}{2\sqrt3-2}=1
$$

## 3. Encadrement (exercice 1, question 3)

$$
1{,}732<\sqrt3<1{,}733 \;\Rightarrow\; 10{,}392<6\sqrt3<10{,}398 \;\Rightarrow\; 0{,}39<x<0{,}40
$$

Signe : $(6\sqrt3)^2=108>100=10^2$ donc $x>0$, d'où $y=\sqrt{x^2}=x$.

## 4. Statistiques et cercle (QCM 4-5, 10)

| Notion | Formule |
| --- | --- |
| Médiane d'une série de 10 valeurs | moyenne des 5e et 6e valeurs rangées |
| Angle au centre / angle inscrit | $\widehat{AOB}=2\times\widehat{ACB}$ (même arc) |
| Angle d'un triangle isocèle en $O$ | $\widehat{AOC}=180°-2\times\widehat{OAC}$ |

Exemple : $\widehat{ACB}=180°-55°-80°=45°$ → $\widehat{AOB}=90°$.

## 5. Affine et vecteurs (QCM 6-7)

$$
g(x)=ax+b \qquad a=\frac{g(x_2)-g(x_1)}{x_2-x_1}
$$

Exemple : $a=\dfrac{1-2}{1-\frac12}=-2$, puis $g(1)=-2+b=1$ donne $b=3$, donc $g(x)=-2x+3$.

Relation de Chasles : $\overrightarrow{GA}-\overrightarrow{GF}=\overrightarrow{FA}$… en réarrangeant,

$$
\vec U=\overrightarrow{FG}+\overrightarrow{GA}+\overrightarrow{AM}+\overrightarrow{ME}+\overrightarrow{EF}=\overrightarrow{FF}=\vec0
$$

## 6. Pyramide (exercice 2)

| Recherche | Formule |
| --- | --- |
| Volume | $V=\dfrac13\times\text{Aire de la base}\times h$ |
| Arête inclinée | $SN=\sqrt{SM^2+MN^2}$ |
| Réciproque de Thalès | $\dfrac{SI}{SM}=\dfrac{SJ}{SN}\Rightarrow(IJ)\parallel(MN)$ |
| Longueur de section | $IJ=k\times MN$ avec $k=\dfrac{SI}{SM}$ |
| Volume réduit | $V_2=k^3V_1$ |
| Volume de tronc | $V_1-V_2$ |

Exemple repris du corrigé : $k=0{,}8$ → $V_2=0{,}512\times55=28{,}16$ cm³ et tronc $=26{,}84$ cm³.

## 7. Échelles et interprétation

$$
\text{longueur}\times k,\quad \text{aire}\times k^2,\quad \text{volume}\times k^3 \quad (k=5)
$$

$$
m=\frac{26{,}84\times125}{1400}\ \text{kg}\approx2{,}3964\ \text{kg}=2396\ \text{g (par défaut)}
$$
