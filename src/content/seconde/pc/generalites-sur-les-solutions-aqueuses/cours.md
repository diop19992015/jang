---
titre: C6. Généralités sur les solutions aqueuses
accroche: Soluté, solvant, rôle de l’eau · Concentrations et solubilité · Préparation et dilution
series: S1, S2, S3, S4, S5, STIDD
ordre: 31
duree: 40
demo: false
objectifs:
  - Soluté, solvant, rôle de l’eau
  - Concentrations et solubilité
  - Préparation et dilution
---

:::remarque À quoi ça sert au BAC ?
La solution aqueuse est le milieu de toutes les manipulations de chimie au BAC S : calculer une concentration, préparer une solution à la fiole jaugée, réaliser une dilution avec $C_1V_1 = C_2V_2$, interpréter une courbe de solubilité… Chaque sujet de chimie mobilise ces bases : les y maîtriser, c’est sécuriser 3 à 5 points de manipulation et de calcul.
:::

## Soluté, solvant et rôle de l’eau

:::definition Solution
Une **solution** (ou dissolution) est un **mélange homogène** constitué d’un **soluté** (substance dissoute) et d’un **solvant** (substance qui dissout). Dans une **solution aqueuse**, le solvant est **l’eau**.
:::

:::formule Les trois types de solutions aqueuses
| Soluté | Exemple | État du soluté initial |
| --- | --- | --- |
| Corps **solides** dissous | $\mathrm{NaCl}$ (sel), sucre, $\mathrm{CuSO_4}$ | solide |
| Corps **liquides** dissous | vinaigre (acide acétique dans l’eau) | liquide |
| Corps **gazeux** dissous | $\mathrm{CO_2}$ de l’eau pétillante, $\mathrm{O_2}$ des lacs | gaz |
:::

:::remarque Pourquoi l’eau est-elle le « solvant universel » ?
Les molécules d’eau $\mathrm{H_2O}$ sont **polaires** : la partie positive de l’hydrogène attire les **anions** ($\mathrm{Cl^-}$, $\mathrm{OH^-}$), la partie négative de l’oxygène attire les **cations** ($\mathrm{Na^+}$, $\mathrm{Cu^{2+}}$). L’eau **sépare les ions** du réseau cristallin et les **hydrate** : c’est la **dissociation électrolytique** des ions cristallisés.

$$
\mathrm{NaCl(s) \xrightarrow{H_2O} Na^+(aq) + Cl^-(aq)}
$$

Le sel se retrouve en **ions hydratés**, libres dans l’eau — d’où la conductivité des solutions salines.
:::

:::exemple Préparer de l’eau de mer diluée
Une solution de $\mathrm{NaCl}$ à $30\ \mathrm{g/L}$ : $30\ \mathrm{g}$ de sel (soluté) dissous dans de l’eau (solvant) pour obtenir $1\ \mathrm{L}$ de solution homogène — sel de mer, eau, toujours la même concentration à chaque cuillerée : c’est l’**homogénéité**.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre **soluté** et **solvant** : le soluté est celui qui **se** dissout, le solvant celui qui **dissout**.
2. Oublier l’unité : concentration massique en $\mathrm{g/L}$, concentration molaire en $\mathrm{mol/L}$ (jamais d’unité « sans nom »).
3. Croire que la solution « perd » du soluté : une dissolution homogène garde la **même concentration** partout (sauf précipité au fond = non homogène).
:::

## Les concentrations

:::formule Concentration massique
$$
C = \frac{m}{V}
$$

- $C$ : concentration massique en **grammes par litre** ($\mathrm{g/L}$) ;
- $m$ : masse de soluté en grammes ($\mathrm{g}$) ;
- $V$ : volume de **solution** (pas de solvant seul !) en litres ($\mathrm{L}$).

Déduites : $m = C \cdot V$ et $V = m/C$.
:::

:::formule Concentration molaire
$$
c = \frac{n}{V}
$$

- $c$ : concentration molaire en **moles par litre** ($\mathrm{mol/L}$) ;
- $n$ : quantité de matière de soluté en moles ($\mathrm{mol}$) ;
- $V$ : volume de solution en litres ($\mathrm{L}$).

Lien avec la masse : $n = m/M$ donc :

$$
c = \frac{m}{M \cdot V} \qquad \text{et} \qquad C = c \cdot M
$$

($M$ : masse molaire en $\mathrm{g/mol}$ ; $C$ en $\mathrm{g/L}$, $c$ en $\mathrm{mol/L}$.)
:::

:::methode Calculer une concentration
1. **Vérifier les unités** : volumes en $\mathrm{L}$ ($1\ \mathrm{L} = 1000\ \mathrm{mL}$), masses en $\mathrm{g}$.
2. Identifier le type demandé : $C = m/V$ (grammes par litre) ou $c = n/V$ (moles par litre).
3. Si $c$ est demandé et que l’on a une masse : $n = m/M$ (calculer $M$ avec le tableau périodique) puis $c = n/V$.
4. Résultat **avec son unité** et vérification d’ordre de grandeur (ex. : $c = 1\ \mathrm{mol/L}$ pour un solide courant).
:::

:::exemple Deux expressions d’une même solution
Solution de $\mathrm{NaCl}$ : $M(\mathrm{NaCl}) = 23 + 35{,}5 = 58{,}5\ \mathrm{g/mol}$.
- $m = 5{,}85\ \mathrm{g}$ dans $V = 0{,}5\ \mathrm{L}$ :
$$
C = \frac{5{,}85}{0{,}5} = 11{,}7\ \mathrm{g/L} \qquad
n = \frac{5{,}85}{58{,}5} = 0{,}1\ \mathrm{mol} \Rightarrow c = \frac{0{,}1}{0{,}5} = 0{,}2\ \mathrm{mol/L}
$$

C’est la même solution, exprimée en deux unités ($C = c \cdot M : 0{,}2 \times 58{,}5 = 11{,}7\ \mathrm{g/L}$ ✓).
:::

:::erreur Les erreurs qui coûtent des points
1. Diviser par le volume de **solvant ajouté** au lieu du volume de **solution** (erreur classique : $V$ = fiole jaugée !).
2. Oublier $n = m/M$ quand on passe de $\mathrm{g/L}$ à $\mathrm{mol/L}$.
3. Volume en $\mathrm{mL}$ non converti en $\mathrm{L}$ : $500\ \mathrm{mL} = 0{,}5\ \mathrm{L}$, pas $500$.
4. Donner $C$ en $\mathrm{g}$ (sans le litre) : concentration = rapport à un **volume**.
:::

## La solubilité

:::definition Solubilité
La **solubilité** $S$ d’un corps est la **masse maximale de soluté** qui peut être dissoute par unité de volume de solution (ou par $100\ \mathrm{g}$ d’eau) à une **température donnée**. Elle s’exprime en $\mathrm{g/L}$ (ou $\mathrm{g/100\ g}$ d’eau).
:::

:::formule Types de solutions selon la saturation
| Solution | État |
| --- | --- |
| **Non saturée** | $m < m_{\max}$ : il reste de la capacité de dissolution (on peut encore dissoudre) |
| **Saturée** | $m = m_{\max}$ : le soluté est à sa limite, en équilibre avec le soluté non dissous |
| **Sursaturée** | $m > m_{\max}$ (solution obtenue par **refroidissement** d’une solution chaude) : état **instable**, le soluté cristallise au moindre trouble |
:::

:::remarque Influence de la température
Pour la plupart des solides, la solubilité **augmente avec la température** (plus de sel se dissout dans l’eau chaude) ; pour les gaz, elle **diminue** (l’eau pétillante est lessivée à chaud — d’où le gaz qui s’échappe quand on chauffe une boisson).
:::

:::exemple Interpréter une courbe de solubilité
Sur la courbe du nitrate de potassium, $S = 30\ \mathrm{g/100\ g}$ d’eau à $20°\mathrm{C}$ et $S = 120\ \mathrm{g}$ à $80°\mathrm{C}$ : si l’on dissout $50\ \mathrm{g}$ dans $100\ \mathrm{g}$ d’eau à $20°\mathrm{C}$, seuls $30\ \mathrm{g}$ passent en solution : les $20\ \mathrm{g}$ restants sont un **dépôt** — la solution est **saturée**.
:::

:::piege Refroidir une solution saturée
Une solution saturée à $80°\mathrm{C}$ contient **plus** de soluté qu’une solution saturée à $20°\mathrm{C}$ : si on la laisse refroidir sans agiter, elle devient **sursaturée** (instable). Le moindre choc fait **cristalliser** l’excès — c’est le principe de la **cristallisation** (raffinage du sel de mer au Sénégal !).
:::

## Préparation et dilution

:::methode Préparer une solution à la fiole jaugée
1. **Peser** la masse $m$ de soluté calculée ($m = C \cdot V$ ou $m = c \cdot V \cdot M$).
2. **Dissoudre** dans un bécher avec un volume d’eau **inférieur** au volume final (agiter jusqu’à disparition complète).
3. **Transvaser** dans la **fiole jaugée**, en rinçant bécher et spatule (les rinçures contiennent du soluté : sans eux, la concentration est faussée à la baisse).
4. **Compléter** à la **marque de jauge** (graduée) avec le solvant (eau distillée), bouchon, **homogénéiser** en retournant.
5. La solution est alors exactement au volume $V$ indiqué : sa concentration vaut $m/V$.
:::

:::formule Dilution d’une solution
Diluer = **ajouter du solvant** : la quantité de soluté $n$ ne change pas ($n$ conservé), seul le volume augmente :

$$
c_1 \cdot V_1 = c_2 \cdot V_2
$$

- $c_1$, $V_1$ : concentration et volume de la solution **initiale** (solution mère) ;
- $c_2$, $V_2$ : concentration et volume de la solution **obtenue** (après dilution).

($C_1V_1 = C_2V_2$ fonctionne aussi avec des concentrations massiques.)
:::

:::methode Diluer en 4 étapes
1. Identifier les **trois** données sur les quatre ($c_1$, $V_1$, $c_2$, $V_2$).
2. Écrire $c_1 V_1 = c_2 V_2$ (quantité de soluté conservée).
3. Calculer l’inconnue : $c_2 = c_1V_1/V_2$ ou $V_1 = c_2V_2/c_1$.
4. **Volume d’eau à ajouter** = $V_2 - V_1$ (ne pas confondre volume final et volume ajouté !).
:::

:::exemple Dilution d’acide
Diluer $50\ \mathrm{mL}$ d’une solution à $c_1 = 2\ \mathrm{mol/L}$ jusqu’à $V_2 = 500\ \mathrm{mL}$ :

$$
c_2 = \frac{c_1 V_1}{V_2} = \frac{2 \times 0{,}050}{0{,}500} = 0{,}2\ \mathrm{mol/L}
$$

Eau ajoutée : $500 - 50 = 450\ \mathrm{mL}$. (Toujours verser l’**eau** vers l’acide et jamais l’inverse !)
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre **volume d’eau ajouté** ($V_2 - V_1$) et **volume final** ($V_2$).
2. Appliquer $c_1V_1 = c_2V_2$ en **rajoutant** du soluté (la dilution n’en ajoute **jamais**).
3. Oublier les **rinçures** lors d’une préparation à la fiole jaugée (concentration trop faible).
4. Oublier l’unité ou les conversions $\mathrm{mL} \to \mathrm{L}$.
:::

## Ce qu’il faut retenir

- **Solution** = soluté + solvant (eau pour les solutions aqueuses), **homogène** ; l’eau dissout les ions grâce à sa polarité (dissociation : $\mathrm{NaCl} \rightarrow \mathrm{Na^+} + \mathrm{Cl^-}$).
- **Concentration massique** $C = m/V$ ($\mathrm{g/L}$) ; **concentration molaire** $c = n/V$ ($\mathrm{mol/L}$) ; lien : $C = c \cdot M$, $n = m/M$.
- **Solubilité** $S$ : masse maximale à dissolution à une température donnée ; saturée ($=$), non saturée ($<$), sursaturée ($>$, instable) ; $S$ augmente avec $T$ (solides), diminue (gaz).
- **Préparation** : peser → dissoudre → transférer → **rincer** → compléter à la jauge.
- **Dilution** : $c_1V_1 = c_2V_2$ (soluté conservé) ; eau ajoutée $= V_2 - V_1$.
- Toujours : volumes en $\mathrm{L}$, masses en $\mathrm{g}$, résultats avec **unité**.
