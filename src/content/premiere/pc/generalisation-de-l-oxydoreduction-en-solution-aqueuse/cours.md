---
titre: C9. Généralisation de l’oxydoréduction en solution aqueuse
accroche: Autres couples en solution · Dosage par oxydoréduction
series: S1, S2, S3, S4, S5, STIDD
ordre: 31
duree: 50
demo: false
statut: publie
objectifs:
  - Autres couples en solution
  - Dosage par oxydoréduction
partie: Électrochimie
source: https://samacours.com/programmes/premiere/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre sort du couple simple « ion métallique/métal » : les réactions redox du quotidien et du laboratoire mettent en jeu des **ions polyatomiques** ($\mathrm{MnO_4^-}$, $\mathrm{I_2}$, $\mathrm{Fe^{3+}/Fe^{2+}}$) et se déroulent en **solution aqueuse**, où interviennent $\mathrm{H^+}$ et $\mathrm{H_2O}$. Le BAC en tire deux sujets récurrents : **équilibrer** une demi-équation en milieu acide (2 points) et **résoudre un dosage** par liqueur titrée (3 à 5 points) — avec systématiquement des **unités** : mol·L⁻¹, mL convertis en litres, résultats en g·L⁻¹.
:::

## Les couples en solution aqueuse

:::definition Autres couples redox
Au-delà de $\mathrm{M^{n+}/M}$, de nombreux couples interviennent en solution aqueuse : ils mettent en jeu des **ions polyatomiques**, des **non-métaux** et souvent le **milieu acide** ($\mathrm{H^+}$) ou basique ($\mathrm{OH^-}$).
:::

:::formule Les couples à connaître
| Couple $\mathrm{Ox/Red}$ | Demi-équation de réduction | Remarque |
| --- | --- | --- |
| $\mathrm{Fe^{3+}/Fe^{2+}}$ | $\mathrm{Fe^{3+} + e^- \rightarrow Fe^{2+}}$ | solution jaune orangé → vert pâle |
| $\mathrm{I_2/I^-}$ | $\mathrm{I_2 + 2\,e^- \rightleftharpoons 2\,I^-}$ | base de l’**iodométrie** |
| $\mathrm{Br_2/Br^-}$ | $\mathrm{Br_2 + 2\,e^- \rightleftharpoons 2\,Br^-}$ | |
| $\mathrm{Cl_2/Cl^-}$ | $\mathrm{Cl_2 + 2\,e^- \rightleftharpoons 2\,Cl^-}$ | |
| $\mathrm{MnO_4^-/Mn^{2+}}$ | $\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- \rightarrow Mn^{2+} + 4\,H_2O}$ | **milieu acide**, solution mauve → incolore |
| $\mathrm{Cr_2O_7^{2-}/Cr^{3+}}$ | $\mathrm{Cr_2O_7^{2-} + 14\,H^+ + 6\,e^- \rightarrow 2\,Cr^{3+} + 7\,H_2O}$ | orange → vert |
| $\mathrm{H_2O_2/H_2O}$ | $\mathrm{H_2O_2 + 2\,H^+ + 2\,e^- \rightarrow 2\,H_2O}$ | $\mathrm{H_2O_2}$ = **oxydant** |
| $\mathrm{H_2O_2/O_2}$ | $\mathrm{H_2O_2 \rightarrow O_2 + 2\,H^+ + 2\,e^-}$ | $\mathrm{H_2O_2}$ = **réducteur** |
:::

:::remarque Le perhydrole, un « duel »
Le $\mathrm{H_2O_2}$ peut être **à la fois oxydant et réducteur** : il réagit avec le $\mathrm{KMnO_4}$ (il se comporte alors en réducteur) et avec l’$\mathrm{I_2}$ (il se comporte en oxydant). C’est l’espèce **en présence** qui détermine son rôle — d’où l’importance d’écrire les deux couples avant de conclure.
:::

:::methode Équilibrer une demi-équation en milieu acide
1. Équilibrer l’atome **autre que O et H**.
2. Équilibrer l’**oxygène** en ajoutant $\mathrm{H_2O}$ du côté déficient.
3. Équilibrer l’**hydrogène** en ajoutant $\mathrm{H^+}$ du côté déficient.
4. Équilibrer la **charge** en ajoutant $e^-$ (du côté le plus positif).
5. Vérifier : atomes **et** charge identiques des deux côtés.
:::

:::exemple $\mathrm{MnO_4^- \rightarrow Mn^{2+}}$ (milieu acide)
$$
\mathrm{MnO_4^- + 8\,H^+ + 5\,e^- \rightarrow Mn^{2+} + 4\,H_2O}
$$

Vérification : 1 Mn, 4 O, 8 H de chaque côté ; charge à gauche $-1 + 8 - 5 = +2$ = charge à droite $+2$ ✓.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier les $\mathrm{H_2O}$ et les $\mathrm{H^+}$ : une demi-équation en milieu acide contient **obligatoirement** de l’eau et des protons si l’espèce contient de l’oxygène.
2. Équilibrer les charges **sans** avoir équilibré les atomes.
3. Confondre $\mathrm{Fe^{3+}/Fe^{2+}}$ (1 électron) et $\mathrm{Fe^{2+}/Fe}$ (2 électrons).
4. Oublier que le permanganomètre est **auto-indicé** : la disparition de la teinte mauve marque le point d’équivalence.
:::

## Le dosage par oxydoréduction

:::definition Dosage par liqueur titrée
Un **dosage redox** consiste à faire réagir complètement l’espèce à doser avec une **solution titrée** (concentration exactement connue), jusqu’au **point d’équivalence**, puis à déduire la quantité de matière par les **rapports stœchiométriques** de l’équation équilibrée.
:::

:::formule Les formules du dosage
$$
n = c \times V \qquad \left( \text{mol} = \text{mol}\cdot\text{L}^{-1} \times \text{L} \right)
$$

$$
c = \frac{n}{V} \qquad \text{et} \qquad m = n \times M \qquad (\text{avec } M \text{ en g}\cdot\text{mol}^{-1})
$$

$$
c_1 V_1 = c_2 V_2 \qquad \text{(dilution)}
$$

**Conversion indispensable** : $1\ \mathrm{mL} = 10^{-3}\ \mathrm{L}$ → $25\ \mathrm{mL} = 0{,}025\ \mathrm{L}$.
:::

:::methode Résoudre un dosage en cinq étapes
1. **Écrire et équilibrer** l’équation de réaction complète (atomes, charges, électrons).
2. Calculer $n$ de la liqueur titrée : $n = c \times V$ (**V en litres**).
3. Passer au **rapport stœchiométrique** de l’équation (ex. 1 $\mathrm{MnO_4^-}$ ↔ 5 $\mathrm{Fe^{2+}}$).
4. En déduire $n$ de l’espèce à doser.
5. Calculer la grandeur demandée : $c = n/V$, $m = n \times M$, $m/V$ en g·L⁻¹ — **toujours avec l’unité**.
:::

:::exemple Dosage classique : $\mathrm{Fe^{2+}}$ par $\mathrm{KMnO_4}$
$$
\mathrm{MnO_4^- + 8\,H^+ + 5\,Fe^{2+} \rightarrow Mn^{2+} + 4\,H_2O + 5\,Fe^{3+}}
$$

On verse $V = 25\ \mathrm{mL} = 0{,}025\ \mathrm{L}$ d’une solution de $\mathrm{KMnO_4}$ à $c = 0{,}02\ \mathrm{mol\cdot L^{-1}}$ :

$$
n(\mathrm{MnO_4^-}) = 0{,}02 \times 0{,}025 = 5 \times 10^{-4}\ \mathrm{mol}
$$

$$
n(\mathrm{Fe^{2+}}) = 5 \times n(\mathrm{MnO_4^-}) = 2{,}5 \times 10^{-3}\ \mathrm{mol}
$$

Pour un prélèvement de $20\ \mathrm{mL}$ : $c(\mathrm{Fe^{2+}}) = \dfrac{2{,}5 \times 10^{-3}}{0{,}020} = 0{,}125\ \mathrm{mol\cdot L^{-1}}$.
:::

:::formule Le tableau de stœchiométrie, indispensable
| Étape | Équation / formule | Résultat |
| --- | --- | --- |
| 1. Réaction | $\mathrm{MnO_4^- + 8H^+ + 5Fe^{2+} \rightarrow Mn^{2+} + 4H_2O + 5Fe^{3+}}$ | rapport 1 : 5 |
| 2. Liqueur | $n = 0{,}02 \times 0{,}025$ | $5 \times 10^{-4}$ mol |
| 3. Passer au dosage | $n(\mathrm{Fe^{2+}}) = 5 \times 5 \times 10^{-4}$ | $2{,}5 \times 10^{-3}$ mol |
| 4. Concentration | $c = n / 0{,}020$ | $0{,}125\ \mathrm{mol\cdot L^{-1}}$ |
:::

:::piege Les pièges du dosage
1. **mL non convertis** en litres : $n = 0{,}02 \times 25$ est faux — 25 mL = 0,025 L.
2. Oublier le **rapport stœchiométrique** (le dosage redox ne se limite pas à $n_1 = n_2$ : il faut lire l’équation).
3. Confondre volume **prélevé** (20 mL) et volume **versé** (25 mL) : le calcul se fait avec le volume de la liqueur, puis on applique au prélèvement.
4. Répondre sans **unité** (mol·L⁻¹, g·L⁻¹, mL).
:::

## Couleurs et point d’équivalence

:::formule Repères visuels des redox courants
| Espèce | Couleur | Observation au dosage |
| --- | --- | --- |
| $\mathrm{MnO_4^-}$ | **mauve** | disparition de la teinte = point d’équivalence (auto-indication) |
| $\mathrm{Fe^{3+}}$ | jaune | disparaît en $\mathrm{Fe^{2+}}$ incolore |
| $\mathrm{I_2}$ (en $\mathrm{I^-}$) | brun → incolore | base de l’**iodométrie**, amidon en indicateur |
| $\mathrm{Cl_2}$ | jaune-vert | décoloration si réducteur ajouté |
:::

:::remarque Dosage et vie courante
Le chlore est dosé dans l’eau potable par un réactif réducteur (auto-colorimétrie de l’eau de Dakar) ; le fer des eaux de forage est dosé par permanganométrie ; la vitamine C est dosée par iodométrie. À chaque fois, la méthode est la même : **réaction équilibrée + n = cV + rapport stœchiométrique**.
:::

## Ce qu’il faut retenir

- En solution aqueuse, les couples sont souvent **polyatomiques** et **acides** : $\mathrm{MnO_4^-/Mn^{2+}}$, $\mathrm{Fe^{3+}/Fe^{2+}}$, $\mathrm{I_2/I^-}$, $\mathrm{H_2O_2/H_2O}$.
- Équilibrage en milieu acide : **atomes → $\mathrm{H_2O}$ (O) → $\mathrm{H^+}$ (H) → $e^-$ (charge)**.
- Dosage : $n = c \times V$ avec $V$ en **litres**, puis **rapport stœchiométrique**, puis grandeur demandée **avec unité**.
- Le permanganate est **auto-indiqué** : la disparition du mauve marque le point d’équivalence.
- Le rapport $1\ \mathrm{MnO_4^-} \leftrightarrow 5\ \mathrm{Fe^{2+}}$ vient de l’équation (5 $e^-$ échangés) : ne jamais le deviner.
- Dilution : $c_1 V_1 = c_2 V_2$ ; masse : $m = n \times M$.
- Toujours vérifier le **bilan d’atomes, de charges et d’électrons** avant d’utiliser une équation dans un calcul.
