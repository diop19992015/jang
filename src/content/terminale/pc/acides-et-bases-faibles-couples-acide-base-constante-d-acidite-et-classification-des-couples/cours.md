---
titre: C7. Acides et bases faibles – couples acide-base – constante d’acidité et classification des couples
accroche: Couple acide-base · Constante d’acidité Ka et pKa · Classification des couples
series: S1, S2, S3, S4, S5, STIDD
ordre: 32
duree: 80
demo: false
statut: publie
objectifs:
  - Couple acide-base
  - Constante d’acidité Ka et pKa
  - Classification des couples
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est le **cœur théorique** du programme acido-basique : la notion de **couple**, la grandeur $K_a$ et son logarithme $pK_a$, la classification acides forts / faibles et bases fortes / faibles. Le BAC y puise des questions de définition (« définir couple, $K_a$, $pK_a$ »), des calculs de $[H^+]$ par $\sqrt{K_aC}$, des comparaisons de force acide par lecture des $pK_a$ et des exercices d’**ordre de grandeur**. Sans ce chapitre, les dosages (C6, C8) n’ont pas de sens : c’est lui qui explique **pourquoi** certains acides ne s’ionisent que partiellement.

:::

## La notion de couple

:::definition Couple acide-base (conjugaison)
Un **couple acide-base** est une paire de deux espèces chimiques liées par la perte ou le gain d’un proton $H^+$ :

$$
\boxed{\text{Acide} \rightleftharpoons H^+ + \text{Base conjuguée}}
$$

- L’**acide** devient **base conjuguée** en perdant un proton.
- La **base** devient **acide conjugué** en gagnant un proton.

Exemples : $CH_3COOH / CH_3COO^-$, $NH_4^+ / NH_3$, $H_2O / OH^-$, $H_3O^+ / H_2O$.
:::

:::formule Règles de repérage
| Acide | Retirer un $H^+$ → Base conjuguée |
| --- | --- |
| $HCl$ | $Cl^-$ |
| $H_2SO_4$ | $HSO_4^-$ |
| $CH_3COOH$ | $CH_3COO^-$ |
| $NH_4^+$ | $NH_3$ |
| $H_2O$ | $OH^-$ |
| $H_3O^+$ | $H_2O$ |

**Toute espèce peut être acide ou base selon le couple** : l’eau est base conjuguée de $H_3O^+$ et acide conjugué de $OH^-$ (amphotérisme).
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre acide **et** base conjuguée d’un même couple (le couple, c’est la **paire**).
2. Proposer $HCl / Cl^- H^+$ : le proton n’est pas une espèce du couple, on écrit $HCl / Cl^-$.
3. Oublier la charge en passant d’une espèce à l’autre : $-1$ de plus pour la base conjuguée.
:::

:::remarque Réaction entre deux couples
Toute réaction acido-basique est un **transfert de proton du couple acide vers le couple base** :

$$
\boxed{\text{Acide}_1 + \text{Base}_2 \rightleftharpoons \text{Base}_1 + \text{Acide}_2}
$$

La réaction est d’autant plus favorisée que l’acide 1 est plus fort que l’acide 2 (le proton va vers la base la plus forte). C’est l’écriture obligatoire de toute réaction acido-basique au BAC.
:::

## Constante d’acidité

:::formule Ionisation d’un acide faible
Pour un acide faible $HA$ :

$$
HA + H_2O \rightleftharpoons H_3O^+ + A^-
$$

$$
\boxed{K_a = \frac{[H_3O^+][A^-]}{[HA]}}
\qquad
\boxed{pK_a = -\log K_a}
$$

$K_a$ est l’**expression d’équilibre** de l’ionisation (l’eau, solide purifiant, n’y figure pas). $K_a$ adimensionnelle en écriture relative (on la note sans unité au BAC).
:::

:::formule Comparaison d’acides forts et faibles
| Type | $K_a$ | $pK_a$ | Ionisation |
| --- | --- | --- | --- |
| Acide **très fort** ($HClO_4$) | $\gg 1$ | < 0 | totale |
| Acide **faible** ($CH_3COOH$) | $10^{-5}$ | 4,75 | partielle |
| Eau | $10^{-14}$ | 14 | très faible |
| Espèce neutre ($CH_4$) | $\approx 0$ | $\infty$ | nulle |

**Plus $K_a$ est grand (plus $pK_a$ est petit), plus l’acide est fort** — il cède plus facilement son proton.
:::

:::exemple Tableau de force acide
| Acide | Formule | $K_a$ | $pK_a$ |
| --- | --- | --- | --- |
| acide perchlorique | $HClO_4$ | $\gg 1$ | < 0 |
| acide chlorhydrique | $HCl$ | $10^{6}$ | −6 |
| acide phosphorique | $H_3PO_4$ | $7{,}5 \times 10^{-3}$ | 2,1 |
| acide éthanoïque | $CH_3COOH$ | $1{,}8 \times 10^{-5}$ | 4,75 |
| acide carbonique | $H_2CO_3$ | $4{,}3 \times 10^{-7}$ | 6,4 |
| hydrogénocarbonate | $HCO_3^-$ | $5{,}6 \times 10^{-11}$ | 10,3 |
| ammonium | $NH_4^+$ | $5{,}6 \times 10^{-10}$ | 9,3 |

À retenir par cœur : $CH_3COOH$ ($pK_a = 4{,}75$) et $NH_4^+$ ($pK_a = 9{,}3$).
:::

:::methode Calculer le pH d’une acide faible
1. Écrire l’ionisation et $K_a$.
2. Poser $x = [H_3O^+]$ ; si $K_a \ll C_0$ (règle : $C_0/K_a > 100$), alors $[HA]_{\text{éq}} \approx C_0$.
3. Résoudre $x^2/C_0 = K_a$, soit $\boxed{[H^+] = \sqrt{K_aC_0}}$.
4. $pH = -\log x$ ; vérifier $x \ll C_0$ (sinon, résoudre l’équation exacte).
:::

:::exemple Application
Éthanoïque 0,1 mol·L$^{-1}$ :

$$
[H^+] = \sqrt{1{,}8 \times 10^{-5} \times 0{,}1} = \sqrt{1{,}8 \times 10^{-6}} = 1{,}3 \times 10^{-3}
\Rightarrow pH = 2{,}9
$$

Un acide fort à 0,1 mol·L$^{-1}$ donnerait pH = 1 : la différence fort/faible est **un facteur 10 à 100** en $[H^+]$.
:::

:::piege « Un acide faible ne conduit pas le courant »
Faux : un acide faible **ionise partiellement**, il fournit donc des ions (conductivité faible mais non nulle). Ce qui change, c’est le **degré d’ionisation** $\alpha = [H^+]/C_0$ : 0,013 pour l’éthanoïque à 0,1 mol·L$^{-1}$, mais 1 pour le $HCl$.
:::

## Bases faibles

:::formule Constante de basicité
Pour une base faible $B$ :

$$
B + H_2O \rightleftharpoons BH^+ + OH^-
$$

$$
\boxed{K_b = \frac{[BH^+][OH^-]}{[B]}}
\qquad
\boxed{[OH^-] = \sqrt{K_bC_0}} \quad (K_b \ll C_0)
$$

Exemple : $NH_3$ à 0,1 mol·L$^{-1}$, $K_b = 1{,}8 \times 10^{-5}$ → $[OH^-] = 1{,}3 \times 10^{-3}$ → $pOH = 2{,}9$ → $pH = 11{,}1$.
:::

:::formule Relation entre les deux constantes d’un couple
Un couple $HA / A^-$ est défini par $K_a$ de $HA$ **et** $K_b$ de $A^-$ :

$$
\boxed{K_a \times K_b = K_w = 10^{-14}} \quad (25\ ^\circ C)
$$

$$
\boxed{pK_a + pK_b = 14}
$$

Exemple : $pK_a(CH_3COOH) = 4{,}75$ → $pK_b(CH_3COO^-) = 9{,}25$ : l’ion éthanoate est une base très faible.

**Conséquence majeure : plus l’acide est fort, plus sa base conjuguée est faible.**
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser $\sqrt{K_aC}$ **sans vérifier** $K_a \ll C_0$ (faux pour un acide fort ou très dilué).
2. Oublier que $\sqrt{K_aC}$ donne $[H^+]$ (acide) ou $[OH^-]$ (base) — pas le pH directement.
3. Mélanger $K_a$ de l’acide et $K_b$ de la **base conjuguée** : ce sont deux constantes différentes reliées par $K_w$.
:::

## Classification des couples

:::formule Grille de classification
| | Acide fort | Acide faible |
| --- | --- | --- |
| **Base forte** | réaction totale (C6) | réaction totale, mais équilibre du sel acide |
| **Base faible** | réaction totale | réaction **partielle** (équilibre) |

Quatre situations de dosage (chacune un chapitre différent) :
1. acide fort / base forte → équivalence pH 7 (C6) ;
2. acide fort / base faible → équivalence pH < 7 ;
3. acide faible / base forte → équivalence pH > 7 (C8) ;
4. acide faible / base faible → équivalence selon les $pK_a$, $pK_b$.
:::

:::formule Choisir l’indicateur selon la nature
| Dosage | $pH_{\text{éq}}$ | Indicateur |
| --- | --- | --- |
| acide fort / base forte | 7 | bleu de bromothymol, tournesol |
| acide fort / base faible | $< 7$ (sel acide) | orange ou rouge de méthyle |
| acide faible / base forte | $> 7$ (sel basique) | **phénolphtaléine** |

Le principe reste le même : **zone de virage dans la portion verticale** de la courbe.
:::

:::remarque Force de base et $K_b$
Comparer les bases, c’est comparer leurs $K_b$ (ou $pK_b$) :
- $NaOH$, $KOH$ : bases fortes ($K_b \gg 1$, dissociation totale) ;
- $NH_3$ : base faible ($K_b = 1{,}8 \times 10^{-5}$) ;
- $CH_3COO^-$ : base faible ($K_b = 5{,}6 \times 10^{-10}$) — bien plus faible que l’ammoniac, car c’est la conjuguée d’un acide plus fort.

Une solution de $Na_2CO_3$ est basique parce que $CO_3^{2-}$ est la base conjuguée de $HCO_3^-$ ($pK_a = 10{,}3$) : sa $K_b = K_w/K_a$ est assez grande pour hydrolyser l’eau — c’est l’explication du **caractère basique des sels de carbonate**, très au programme.
:::

:::remarque Au Sénégal
- Le **vinaigre** (éthanoïque ~0,1 M, pH ≈ 2,9) : acide faible, donc non corrosif à usage alimentaire — contrairement au $HCl$ du même pH ? Non : à pH 2,9, le vinaigre contient 90 % de molécules non ionisées, qui peuvent diffuser ; l’acidité « totale » se mesure par titrage.
- Le **bicarbonate** ($HCO_3^-$, $pK_a = 10{,}3$ pour la forme basique et 6,4 pour $H_2CO_3$) sert d’antiacide et de base dans la pâtisserie : c’est un couple classique des exemples locaux.
- **Lait et sang** sont tamponnés (voir C8) par leurs couples $H_2CO_3/HCO_3^-$ et $H_2PO_4^-/HPO_4^{2-}$.
:::

## Ce qu’il faut retenir

- Couple : paire acide / base conjuguée liée par transfert de $H^+$ ; toute réaction acido-basique = transfert d’un proton du couple acide 1 vers le couple base 2.
- $K_a = [H_3O^+][A^-]/[HA]$ ; $pK_a = -\log K_a$ ; **$pK_a$ petit ⇔ acide fort**.
- Acide fort : ionisation totale, $[H^+] = C$ ; acide faible : $[H^+] = \sqrt{K_aC_0}$ (si $K_a \ll C_0$).
- Base faible : $[OH^-] = \sqrt{K_bC_0}$ ; $pOH = -\log[OH^-]$, $pH = 14 - pOH$.
- Couple : $K_a \times K_b = K_w$ et $pK_a + pK_b = 14$ ; conjuguée d’un acide fort = base très faible (inerte).
- Amphotérisme de l’eau : $H_3O^+/H_2O$ et $H_2O/OH^-$.
- Indicateur selon le pH d’équivalence du couple de titrage (7 / < 7 / > 7).
- Repères : $CH_3COOH$ $pK_a = 4{,}75$, $NH_4^+$ $pK_a = 9{,}3$, $H_2CO_3$ $pK_a = 6{,}4$.
