---
titre: Sujet type BAC — Couples acide-base, constante d’acidité et classification
difficulte: 3
type: bac
indices:
  - Sépare les trois parties : couples et $K_a$, calculs de pH, puis classification/indicateurs.
  - Vérifie toujours $K_a \ll C_0$ avant d’utiliser $[H^+] = \sqrt{K_aC_0}$.
  - Relie $K_a$ et $K_b$ par $K_a \times K_b = K_w$ dès qu’un couple est impliqué.
---

## Énoncé

On donne : $K_w = 1{,}0 \times 10^{-14}$ (mol·L$^{-1}$)$^2$, $K_a(CH_3COOH) = 1{,}8 \times 10^{-5}$, $K_a(H_2CO_3) = 4{,}3 \times 10^{-7}$, $K_a(NH_4^+) = 5{,}6 \times 10^{-10}$, $\log 1{,}34 = 0{,}13$, $\log 1{,}8 = 0{,}26$, $\log 7{,}5 = 0{,}87$.

**Partie A — Couples et constante d’acidité (4 points)**

1. Définir un couple acide-base. **(1 pt)**
2. Écrire les couples conjugués associés aux espèces suivantes : $H_2CO_3$, $HCO_3^-$, $NH_4^+$. **(1,5 pts)**
3. Écrire l’expression de $K_a$ pour l’ionisation de l’acide éthanoïque dans l’eau, puis donner sa valeur de $pK_a$. **(1,5 pts)**

**Partie B — Calculs de pH (5 points)**

4. Calculer le pH d’une solution d’acide éthanoïque à 0,10 mol·L$^{-1}$. **(2 pts)**
5. Calculer le $pH$ d’une solution de $NH_4Cl$ à 0,10 mol·L$^{-1}$. (Ce sel fournit l’ion ammonium $NH_4^+$, acide faible de $K_a = 5{,}6 \times 10^{-10}$.) **(2 pts)**
6. Justifier en une phrase : le $NH_4Cl$ est-il acide, neutre ou basique ? **(1 pt)**

**Partie C — Classification et indicateurs (3 points)**

7. Classer les espèces suivantes en acides forts ou acides faibles : $HCl$, $CH_3COOH$, $H_2CO_3$, $H_3PO_4$. **(1 pt)**
8. On titre 50 mL d’acide éthanoïque 0,1 mol·L$^{-1}$ par $NaOH$ 0,1 mol·L$^{-1}$. Indiquer le pH attendu au point d’équivalence et choisir l’indicateur adapté. **(1 pt)**
9. Expliquer pourquoi l’ion $Cl^-$ n’altère pas le pH d’une solution aqueuse alors que l’ion $CH_3COO^-$ le fait. **(1 pt)**

## Solution

**Partie A**

**1.** Un **couple acide-base** est une paire de deux espèces chimiques conjuguées, liées par transfert d’un proton $H^+$ : l’acide, en cédant son proton, donne la base conjuguée :

$$
\text{Acide} \rightleftharpoons H^+ + \text{Base conjuguée}
$$

Exemple : $CH_3COOH / CH_3COO^-$. Le couple est caractérisé par la constante $K_a$ de son acide.

**2.** En retirant un $H^+$ et en diminuant la charge de 1 :
- $H_2CO_3 \rightleftharpoons H^+ + HCO_3^-$ → couple $\boxed{H_2CO_3 / HCO_3^-}$ ;
- $HCO_3^- \rightleftharpoons H^+ + CO_3^{2-}$ → couple $\boxed{HCO_3^- / CO_3^{2-}}$ (l’hydrogénocarbonate est amphotérique) ;
- $NH_4^+ \rightleftharpoons H^+ + NH_3$ → couple $\boxed{NH_4^+ / NH_3}$.

**3.**
$$
CH_3COOH + H_2O \rightleftharpoons CH_3COO^- + H_3O^+
$$

$$
K_a = \frac{[CH_3COO^-][H_3O^+]}{[CH_3COOH]}
$$

(L’eau, solvant, ne figure pas dans l’expression.)

$$
pK_a = -\log(1{,}8 \times 10^{-5}) = 5 - \log 1{,}8 = 5 - 0{,}26 = 4{,}75
$$

**Partie B**

**4.** Acide faible : $K_a = 1{,}8 \times 10^{-5} \ll C_0 = 0{,}10$ (rapport 5 500) : l’approximation $[CH_3COOH]_{\text{éq}} \approx C_0$ est valable.

$$
[H^+] = \sqrt{K_aC_0} = \sqrt{1{,}8 \times 10^{-5} \times 0{,}10} = \sqrt{1{,}8 \times 10^{-6}} = 1{,}34 \times 10^{-3}\ \text{mol·L}^{-1}
$$

$$
\boxed{pH = -\log(1{,}34 \times 10^{-3}) = 3 - 0{,}13 = 2{,}87 \approx 2{,}9}
$$

**5.** Le $NH_4Cl$ se dissocie totalement ($NH_4Cl \rightarrow NH_4^+ + Cl^-$) ; l’ion $Cl^-$ est indifférent, seuls les ions $NH_4^+$ (acide faible) réagissent avec l’eau :

$$
NH_4^+ + H_2O \rightleftharpoons NH_3 + H_3O^+
\qquad
[H^+] = \sqrt{K_aC_0}
$$

$$
[H^+] = \sqrt{5{,}6 \times 10^{-10} \times 0{,}10} = \sqrt{5{,}6 \times 10^{-11}} = \sqrt{56 \times 10^{-12}} = 7{,}5 \times 10^{-6}\ \text{mol·L}^{-1}
$$

$$
pH = -\log(7{,}5 \times 10^{-6}) = 6 - \log 7{,}5 = 6 - 0{,}87 = 5{,}13 \approx 5{,}1
$$

(L’approximation est justifiée : $[H^+] = 7{,}5 \times 10^{-6} \ll C_0 = 0{,}10$.)

**6.** Le $NH_4Cl$ donne une solution **acide** ($pH \approx 5{,}1 < 7$) : c’est le sel d’une base faible ($NH_3$) et d’un acide fort ($HCl$). L’ion ammonium, acide conjugué de l’ammoniac, cède des protons à l’eau et produit $H_3O^+$, alors que le $Cl^-$, base conjuguée d’un acide fort, est indifférent : la solution est acide.

**Partie C**

**7.**
- **Acides forts** : $HCl$ (ionisation totale).
- **Acides faibles** : $CH_3COOH$ ($pK_a$ 4,75), $H_2CO_3$ ($pK_a$ 6,4), $H_3PO_4$ ($pK_a$ 2,1 : sa réaction avec l’eau reste partielle, c’est un acide faible, quoique plus fort que les deux autres).

**8.** À l’équivalence, toutes les molécules d’acide éthanoïque ont réagi avec la soude : il ne reste que le sel $CH_3COONa$, dont l’ion éthanoate est la base conjuguée d’un acide faible :

$$
CH_3COO^- + H_2O \rightleftharpoons CH_3COOH + OH^-
$$

Les $OH^-$ produits rendent la solution **basique** : $pH_{\text{éq}} \approx 8{,}7$ (supérieur à 7). L’indicateur adapté est la **phénolphtaléine** (zone de virage 8 – 10, comprise dans la portion verticale de la courbe). Le bleu de bromothymol (virage 6,0 – 7,6) changerait de couleur avant l’équivalence.

**9.** Le $Cl^-$ est la base conjuguée d’un **acide fort** ($HCl$, $K_a$ très grande) : sa $K_b = K_w/K_a$ est négligeable devant 1, il ne capte pas de proton de l’eau et laisse $[H_3O^+] = [OH^-] = 10^{-7}$ mol·L$^{-1}$ : **il est indifférent**. L’ion $CH_3COO^-$ est la base conjuguée d’un **acide faible** ($K_a = 1{,}8 \times 10^{-5}$) : $K_b = 10^{-14}/(1{,}8 \times 10^{-5}) = 5{,}6 \times 10^{-10}$, suffisamment grande pour que l’ion capte des protons de l’eau et libère des $OH^-$ : il **réagit avec l’eau** et rend la solution basique. C’est la **force de l’acide conjugué** qui décide si la base est indifférente ou non.

:::methode Points clés
- Définition exacte du couple et les trois couples ($H_2CO_3/HCO_3^-$, $HCO_3^-/CO_3^{2-}$, $NH_4^+/NH_3$) avec charges correctes.
- Expression de $K_a$ sans eau au dénominateur et $pK_a = 4{,}75$.
- $pH = 2{,}9$ pour l’éthanoïque, $pH \approx 5{,}1$ pour le $NH_4Cl$ (calcul $\sqrt{K_aC}$ détaillé).
- Le sel est acide (base faible + acide fort) argumenté.
- Classification correcte (seul $HCl$ est fort) ; phénolphtaléine pour pH d’équivalence ≈ 8,7.
- Explication « $K_b = K_w/K_a$ » pour comparer $Cl^-$ et $CH_3COO^-$.
:::
