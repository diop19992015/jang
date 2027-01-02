# BFEM 2024 — Mathématiques

> Épreuve de **2 heures**, notée sur **20**. Sujet officiel du Brevet de fin d'études moyennes, session 2024 (Sénégal), avec corrigé détaillé.
>
> **Mode d'emploi** : traite d'abord le sujet dans le temps imparti, sans regarder le corrigé, puis compare tes réponses. Les énoncés sont reproduits tels qu'ils ont été donnés.

---

## Sujet du BFEM 2024

### Partie 1 — Questions à choix multiple

Chaque question propose trois réponses A, B et C dont une seule est correcte. Tu portes sur ta copie le numéro de la question suivi de la lettre choisie. Chaque bonne réponse est notée **0,75 point** ; une réponse fausse ou une absence de réponse vaut **0 point**.

| N° | Questions | A | B | C |
| --- | --- | --- | --- | --- |
| 1 | Quelle est la valeur du réel $M=\sqrt{\dfrac{2-\sqrt{3}}{2+\sqrt{3}}}$ ? | $-2-\sqrt{3}$ | $2-\sqrt{3}$ | $-2+\sqrt{3}$ |
| 2 | Quel est l'ensemble des solutions dans $\mathbb{R}$ de l'inéquation $(-4x+8)(3x-5)\geqslant 0$ ? | $\left\{\dfrac{5}{3}\,;2\right\}$ | $\left]-\infty\,;\dfrac{5}{3}\right[\cup\left]2\,;+\infty\right[$ | $\left[\dfrac{5}{3}\,;2\right]$ |
| 3 | Pour quelles valeurs de $m$ le couple $(-2\,;m^2)$ est-il solution de l'équation $-x-y+2=0$ ? | $m=-2$ ou $m=2$ | $m=-\sqrt{2}$ ou $m=\sqrt{2}$ | $m=-1$ ou $m=1$ |
| 4 | Soient $MOI$ et $MAB$ deux triangles tels que les points $M$, $O$, $A$ d'une part et $M$, $I$, $B$ d'autre part sont alignés dans cet ordre. Si $\dfrac{MA}{MO}=\dfrac{MB}{MI}$, quelle est la position relative des droites $(OI)$ et $(AB)$ ? | Elles sont sécantes. | Elles sont perpendiculaires. | Elles sont parallèles. |
| 5 | Soit $MNP$ un triangle rectangle en $M$ tel que $\sin\widehat{MPN}=\dfrac12$. Quelle est la mesure de l'angle $\widehat{MNP}$ ? | $45°$ | $30°$ | $60°$ |
| 6 | Soit $a$ un réel. Dans le plan muni d'un repère orthonormé, pour quelle valeur de $a$ les vecteurs $\overrightarrow{AB}(a\,;4)$ et $\overrightarrow{CD}(-8\,;2)$ sont-ils orthogonaux ? | $8$ | $1$ | $4$ |
| 7 | Quelle est l'expression de l'application affine $h$ telle que $h(-3)=6$ ? | $\dfrac13x^2+3$ | $-\dfrac13x-5$ | $-\dfrac13x+5$ |
| 8 | Quel est le couple solution du système $\begin{cases}2x-y-1=0\\3x+5y=21\end{cases}$ ? | $(2\,;3)$ | $(1\,;1)$ | $(7\,;0)$ |

### Partie 2 — Exercice 1 : statistiques et attribution des terres (6,5 pts)

Les données ci-dessous sont des superficies en hectares (ha) attribuées à des habitants d'une région par un Conseil Municipal.

| Classes de superficies (ha) | $\ ]0\,;10\ ]$ | $\ ]10\,;20\ ]$ | $\ ]20\,;30\ ]$ | $\ ]30\,;40\ ]$ | $\ ]40\,;50\ ]$ |
| --- | --- | --- | --- | --- | --- |
| Effectifs cumulés décroissants | 100 | 60 | 28 | 10 | 4 |

Pour que l'attribution des terres soit valable, elle doit être approuvée par le Sous-préfet, le Préfet ou le Gouverneur selon la superficie $S$ attribuée :

- le Sous-préfet approuve une superficie $S$ telle que $S \leqslant 10$ ha ;
- le Préfet approuve une superficie $S$ telle que $10\ \text{ha} < S \leqslant 50$ ha ;
- le Gouverneur approuve une superficie $S$ telle que $S > 50$ ha.

Le Conseil Municipal a besoin de la superficie moyenne $S_m$ et de la superficie médiane $S_{me}$.

1. Détermine l'intervalle contenant les superficies attribuées au plus grand nombre d'habitants de la région. *(1,5 pt)*
2. En t'appuyant sur tes connaissances en statistique, aide ce Conseil Municipal à calculer $S_m$ et $S_{me}$. *(3 pts)*
3. a) Calcule le pourcentage de personnes dont l'attribution est approuvée par le Sous-préfet. *(0,75 pt)*
   b) Calcule le pourcentage de personnes dont l'attribution est approuvée par le Préfet. *(0,75 pt)*

### Partie 3 — Exercice 2 : cercle et solide de révolution (8 pts)

On considère le cercle de centre $O$ et de rayon $R = 1{,}2$ cm. Les segments $[FA]$ et $[CE]$ sont des diamètres de ce cercle et $\widehat{OAC}=54°$.

1. Calcule $\widehat{FOC}$ et $\widehat{FEC}$. *(1 pt + 1 pt = 2 pts)*
2. Un patron d'un solide est constitué de sa base — un cercle de rayon $r$ — et d'un secteur circulaire dont la longueur de l'arc est égale au périmètre de sa base.
   a) Comment appelle-t-on ce solide ? *(0,5 pt)*
   b) Calcule l'aire latérale $A_L$ de la surface de ce solide dont le patron est représenté par la figure. *(2 pts)*
3. Un Groupement d'intérêt économique (GIE) qui s'active dans la production et la vente de jus locaux veut conserver sa production dans des boîtes de forme identique au solide précédent, à l'échelle $\dfrac{1}{10}$. Sachant que la production journalière en jus remplit un tonneau cylindrique de rayon de base $0{,}5$ m et de hauteur $1{,}5$ m, détermine le nombre maximal de boîtes que le GIE peut remplir journalièrement. *(3,5 pts)*

---

## Corrigé du BFEM 2024

### QCM

| N° | Réponse | Justification |
| --- | --- | --- |
| 1 | **B** | $M=\sqrt{\dfrac{(2-\sqrt{3})^2}{4-3}}=\sqrt{(2-\sqrt{3})^2}$. Comme $2-\sqrt{3}>0$, on a $M=2-\sqrt{3}$. |
| 2 | **C** | Racines : $\dfrac{5}{3}$ et $2$. Le coefficient de $x^2$ est négatif ($-12$) : le produit est positif ou nul **entre** les racines, bornes comprises, d'où $\left[\dfrac{5}{3}\,;2\right]$. |
| 3 | **A** | $-(-2)-m^2+2=0$ donne $m^2=4$, soit $m=\pm 2$. |
| 4 | **C** | Les points sont dans le même ordre : $\dfrac{MA}{MO}=\dfrac{MB}{MI}$ est la condition de la **réciproque du théorème de Thalès**, donc $(OI)\parallel(AB)$. |
| 5 | **C** | $\sin\widehat{MPN}=\dfrac12$ donne $\widehat{MPN}=30°$. Triangle rectangle en $M$ : $\widehat{MNP}=90°-30°=60°$. |
| 6 | **B** | Orthogonalité : $a\times(-8)+4\times 2=0$, soit $-8a+8=0$, donc $a=1$. |
| 7 | **C** | La réponse A n'est pas affine. $-\dfrac13\times(-3)+5=1+5=6$ ✓, alors que $-\dfrac13\times(-3)-5=-4$ ✗. |
| 8 | **A** | $(2\,;3)$ : $2\times2-3-1=0$ ✓ et $3\times2+5\times3=21$ ✓. |

### Exercice 1 — corrigé

**1.** On retrouve les effectifs de chaque classe par différence d'effectifs cumulés décroissants :

$$
100-60=40,\quad 60-28=32,\quad 28-10=18,\quad 10-4=6,\quad 4.
$$

L'effectif le plus grand (40) correspond à la classe $\ ]0\,;10\ ]$ : c'est la **classe modale**, donc les superficies attribuées au plus grand nombre d'habitants sont comprises entre 0 et 10 ha.

**2.** Les classes-milieux sont $5$, $15$, $25$, $35$ et $45$ ha.

**Moyenne** (l'effectif total vaut 100) :

$$
S_m=\frac{40\times5+32\times15+18\times25+6\times35+4\times45}{100}=\frac{200+480+450+210+180}{100}=\frac{1520}{100}=15{,}2\ \text{ha}.
$$

**Médiane** : la médiane correspond à l'effectif cumulé décroissant $\dfrac{100}{2}=50$. Or l'effectif cumulé vaut 60 pour 10 ha et 28 pour 20 ha : la médiane se trouve dans la classe $\ ]10\,;20\ ]$. Par interpolation (théorème de Thalès) :

$$
\frac{S_{me}-10}{20-10}=\frac{60-50}{60-28}\quad\Longrightarrow\quad S_{me}=10+\frac{10}{32}\times10=10+3{,}125=13{,}125\ \text{ha}.
$$

**3. a)** $S\leqslant 10$ ha : ce sont les 40 personnes de la classe $\ ]0\,;10\ ]$, soit $\dfrac{40}{100}=40\,\%$ des personnes.

**b)** $10<S\leqslant 50$ ha : ce sont les $60$ personnes restantes ($100-40$), soit $\dfrac{60}{100}=60\,\%$. Aucune attribution ne dépasse 50 ha : le Gouverneur n'intervient jamais.

### Exercice 2 — corrigé

**1.** $OA=OC$ (rayons du même cercle) : le triangle $OAC$ est isocèle en $O$, donc $\widehat{OCA}=\widehat{OAC}=54°$ et

$$
\widehat{AOC}=180°-2\times54°=72°.
$$

$F$, $O$, $A$ sont alignés ($[FA]$ est un diamètre) : $\widehat{FOC}=180°-72°=108°$.

Les angles inscrits $\widehat{FEC}$ et $\widehat{FAC}$ interceptent le même arc $\overset{\frown}{FC}$, donc $\widehat{FEC}=\widehat{FAC}=\widehat{OAC}=54°$ (l'angle au centre $\widehat{FOC}=108°$ est le double de l'angle inscrit $\widehat{FEC}$ qui intercepte le même arc).

**2. a)** Un solide dont le patron est une base circulaire et un secteur circulaire est un **cône de révolution**.

**b)** Le secteur employé est le **grand secteur** : son angle vaut

$$
\alpha=360°-108°=252°.
$$

La longueur de son arc égale le périmètre de la base, donc $2\pi r=\dfrac{\alpha}{360°}\times 2\pi R$, soit

$$
r=R\times\frac{\alpha}{360°}=1{,}2\times\frac{252}{360}=1{,}2\times0{,}7=0{,}84\ \text{cm}.
$$

Aire latérale du cône = aire du secteur :

$$
A_L=\pi rR=\pi\times0{,}84\times1{,}2=1{,}008\pi\ \text{cm}^2\approx3{,}17\ \text{cm}^2.
$$

**3.** La boîte est le cône **agrandi d'un rapport 10** (échelle $\dfrac{1}{10}$) :

- rayon : $r'=8{,}4$ cm, génératrice : $g'=12$ cm ;
- hauteur : $h'=\sqrt{12^2-8{,}4^2}=\sqrt{144-70{,}56}=\sqrt{73{,}44}\approx8{,}57$ cm.

Volume d'une boîte :

$$
v=\frac13\pi r'^2h'=\frac13\pi\times70{,}56\times8{,}57\approx633{,}2\ \text{cm}^3.
$$

Volume du tonneau (unités en cm, $1\ \text{m}^3=1\ 000\ 000\ \text{cm}^3$) :

$$
V=\pi\times0{,}5^2\times1{,}5=0{,}375\pi\ \text{m}^3\approx1{,}178\ \text{m}^3\approx1\ 178\ 097\ \text{cm}^3.
$$

Nombre maximal de boîtes :

$$
n=\frac{V}{v}\approx\frac{1\ 178\ 097}{633{,}2}\approx1860{,}5.
$$

Le GIE peut remplir au maximum **1 860 boîtes** par jour (on prend la partie entière : la 1861e boîte ne serait pas remplie).

---

*Source : sujet officiel de la session 2024 (Direction des Examens et Concours, Sénégal) ; corrigé rédigé et vérifié pour Kayjang.*
