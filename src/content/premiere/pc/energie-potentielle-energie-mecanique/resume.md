---
titre: P3. Énergie potentielle. Énergie mécanique
accroche: Énergie potentielle de pesanteur et élastique · Conservation de l’énergie mécanique · Dégradation de l’énergie
series: S1, S2, S3, S4, S5
ordre: 14
duree: 60
demo: false
objectifs:
  - Énergie potentielle de pesanteur et élastique
  - Conservation de l’énergie mécanique
  - Dégradation de l’énergie
---

## L’essentiel du chapitre

:::formule Les énergies à connaître
$$
E_p = mgh \qquad E_{pe} = \frac{1}{2} k x^{2} \qquad E_c = \frac{1}{2} m v^{2}
$$

| Grandeur | Unité SI |
| --- | --- |
| $m$ (masse) | $\\mathrm{kg}$ |
| $g$ | $\\mathrm{m \\cdot s^{-2}}$ ($\\approx 9{,}8$) |
| $h$, $x$ | $\\mathrm{m}$ |
| $v$ | $\\mathrm{m \\cdot s^{-1}}$ |
| $k$ | $\\mathrm{N \\cdot m^{-1}}$ |
| $E_p$, $E_{pe}$, $E_c$, $E_m$ | $\\mathrm{J}$ |
:::

:::formule Énergie mécanique
$$
E_m = E_c + E_p
$$

Sans frottements : $E_{m,1} = E_{m,2}$ (constante). Avec frottements : $E_m$ diminue, l’énergie passe en **énergie interne**.
:::

:::formule Conservation : schéma d’usage
$$
\underbrace{\frac{1}{2}mv_1^{2} + mgh_1}_{\text{point 1}} = \underbrace{\frac{1}{2}mv_2^{2} + mgh_2}_{\text{point 2}}
$$

Ex. chute libre sans vitesse initiale : $mgh = \\frac{1}{2}mv^2 \\Rightarrow v = \\sqrt{2gh}$.
:::

:::formule Rendement
$$
\eta = \frac{E_{\text{utile}}}{E_{\text{fournie}}} \times 100\ \mathrm{\%} < 100\ \mathrm{\%}
$$
:::

## Méthode express

1. Choisir le niveau $h = 0$ et les deux points du trajet.
2. Écrire $E_{m,A} = E_{m,B}$ (si pas de frottement).
3. Remplacer chaque terme : $mgh$, $\\frac{1}{2}mv^2$, $\\frac{1}{2}kx^2$ (SI !).
4. Résoudre l’inconnue unique, avec l’unité.
5. Si frottements : $E_{m,1} = E_{m,2} + W_{\\text{frottements}}$ ou utiliser $\\eta$.

:::erreur Les erreurs qui coûtent des points
1. Oublier les unités SI (cm → m, km/h → m/s).
2. Dire que $E_m$ augmente en montant : elle est **constante** sans frottement ($E_p \\uparrow$, $E_c \\downarrow$).
3. Utiliser la longueur totale du ressort au lieu de la déformation $x$.
4. Confondre énergie mécanique (conservée) et énergie totale (y compris la chaleur).
5. Oublier le $\\frac{1}{2}$ dans $E_c$.
:::

## Vocabulaire

- **Énergie potentielle** : énergie liée à la position ($E_p$) ou à la configuration ($E_{pe}$).
- **Énergie cinétique** : énergie du mouvement, $\\frac{1}{2}mv^2$.
- **Énergie mécanique** : somme $E_c + E_p$.
- **Force conservative** : force dont le travail ne dépend que des points (pesanteur, élastique).
- **Frottement** : force non conservative → dégradation en chaleur.
- **Rendement** : rapport utile/fourni, en pourcentage.
- **Niveau de repère** : hauteur arbitraire où $h = 0$.
