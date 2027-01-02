# Révision express — BFEM 2025 Mathématiques

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps.

## Le QCM en bref (0,75 pt par question)

| N° | Méthode | Réponse |
| --- | --- | --- |
| 1 | $\sin\widehat U=\dfrac{SR}{SU}$ dans le triangle rectangle | **C** $SU=2\sqrt3$ cm |
| 2 | Racines + coefficient de $x^2$ positif + inégalité stricte | **C** $]1\,;\dfrac32[$ |
| 3 | Translation : on **ajoute** le vecteur aux coordonnées | **A** $(2\,;0)$ |
| 4 | $a=\dfrac{g(x_2)-g(x_1)}{x_2-x_1}$ puis $b$ | **B** $2x-3$ |
| 5 | Tester le couple dans les deux équations | **B** $(1\,;-1)$ |
| 6 | Thalès : $\dfrac{LK}{LF}=\dfrac{HK}{AF}$ | **C** $x=\dfrac32$ |
| 7 | Module + racine d'un carré avant tout calcul | **B** $-6-2\sqrt3$ |
| 8 | Angle au centre = 2 × angle inscrit | **A** $\dfrac{x}{y}=2$ |

## Statistiques — la méthode en 5 gestes

1. **Classes** : amplitude 500, première classe $[8000\,;8500[$ → six classes jusqu'à $[10500\,;11000[$.
2. **Effectifs** : compter les valeurs dans chaque classe (total 50).
3. **Fréquences** : $\dfrac{n_i}{50}$ ; **fréquences cumulées décroissantes** = cumul à partir de la dernière classe.
4. **Moyenne** : centres de classes → $\dfrac{480\,500}{50}=9610$.
5. **Médiane** : $n/2=25$ → classe $[9500\,;10000[$, puis **interpolation (Thalès)** :

$$
\frac{m_e-9500}{500}=\frac{25-20}{40-20} \;\Longrightarrow\; m_e=9625
$$

**Résultats à retenir** : moyenne **9 610**, médiane **9 625**, **86 %** des points de vente entre 9000 et 10500.

## Cône — calculs numériques du sujet

$$
g=\sqrt{12^2+3{,}5^2}=12{,}5 \qquad a_L=\pi rg=137{,}38\ \text{dm}^2 \qquad v=\frac13\pi r^2h=153{,}86\ \text{dm}^3
$$

- Section à $k=\dfrac35$ : hauteur du petit cône $=12\times\dfrac35=7{,}2$ → hauteur du tronc $=4{,}8$ dm.
- Volume de la borne : $v(1-k^3)=153{,}86\times0{,}784\approx120{,}63$ dm³ $=0{,}12063$ m³.
- Masse : $100\times0{,}12063\times3000\approx36\,187{,}9$ → **36 188 kg** (par excès).
- Peinture : aire latérale de la borne $=a_L(1-k^2)=87{,}92$ dm² $=0{,}8792$ m² → 87,92 m² pour 100 bornes → **88 pots** → **440 000 F**.

## Erreurs classiques

- Oublier que $(3-2x)(1-x)$ s'écrit $+2x^2$ : les racines sont $1$ et $\dfrac32$, et le produit est négatif **entre** elles.
- Soustraire le vecteur de translation au lieu de l'ajouter : $A'(3+(-1)\,;-2+2)=(2\,;0)$, et non $(4\,;-4)$.
- Donner $1-k^2$ pour un volume (c'est $1-k^3$) et l'inverse pour une aire.
- Oublier de convertir dm³ → m³ avant la masse volumique (÷ 1000).
- Arrondir 87,92 pots à 87 : il faut **88 pots** (arrondi par excès pour la dépense).
