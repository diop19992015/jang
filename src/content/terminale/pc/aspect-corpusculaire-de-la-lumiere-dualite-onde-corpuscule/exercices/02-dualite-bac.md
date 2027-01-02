---
titre: Sujet type BAC — Effet photoélectrique et dualité onde-corpuscule
difficulte: 3
type: bac
indices:
  - Compare d’abord l’énergie du photon à la fonction de travail.
  - Utilise $E(\text{eV}) = 1240/\lambda(\text{nm})$ pour gagner du temps.
  - Réponds aux questions de rédaction par des phrases complètes et précisément justifiées.
---

## Énoncé

On donne : $h = 6{,}63 \times 10^{-34}$ J·s, $c = 3{,}00 \times 10^{8}$ m·s$^{-1}$, $e = 1{,}60 \times 10^{-19}$ C, $1\ \text{eV} = 1{,}60 \times 10^{-19}$ J.

Une lampe éclaire une cathode de travail d’extraction $W = 2{,}25$ eV. On utilise successivement trois lumières monochromatiques : A ($\lambda_A = 400$ nm), B ($\lambda_B = 550$ nm) et C ($\lambda_C = 750$ nm).

**Partie A — Énergies des photons (4 points)**

1. Calculer l’énergie d’un photon de chaque lumière, en eV. **(2 pts)**
2. Déterminer la longueur d’onde seuil $\lambda_0$ de la cathode. **(2 pts)**

**Partie B — Photoélectrons (4 points)**

3. Pour chacune des trois lumières, dire si des photoélectrons sont émis. Justifier. **(1,5 pt)**
4. Calculer l’énergie cinétique maximale et le potentiel de freinage correspondant pour la lumière A. **(2,5 pts)**

**Partie C — Interprétation (4 points)**

5. La lampe A est ensuite doublée d’intensité (même longueur d’onde) : que deviennent le courant et l’énergie cinétique maximale ? Justifier. **(2 pts)**
6. Expliquer pourquoi l’effet photoélectrique ne peut pas s’expliquer par le modèle ondulatoire classique. **(2 pts)**

## Solution

**Partie A**

**1.** On utilise $E(\text{eV}) = 1240/\lambda(\text{nm})$ :

$$
E_A = \frac{1240}{400} = 3{,}1\ \text{eV}
$$
$$
E_B = \frac{1240}{550} = 2{,}254\ \text{eV}
$$
$$
E_C = \frac{1240}{750} = 1{,}7\ \text{eV}
$$

**2.** La longueur d’onde seuil correspond à $h\nu_0 = W$, soit $hc/\lambda_0 = W$ :
$$
\lambda_0 = \frac{hc}{W} = \frac{1240}{2{,}25} = 551\ \text{nm}
$$

La cathode émet donc pour toute lumière de longueur d’onde **inférieure ou égale à 551 nm** (du violet au vert).

**Partie B**

**3.**
- **Lumière A** (400 nm $<$ 551 nm) : $E_A = 3{,}1$ eV $> W$ → **émission** des photoélectrons.
- **Lumière B** (550 nm, à peine inférieure à 551 nm) : $E_B = 2{,}254$ eV, à peine supérieure à $W = 2{,}25$ eV → **émission**, mais les électrons ont une énergie cinétique presque nulle (environ 0,004 eV).
- **Lumière C** (750 nm $>$ 551 nm) : $E_C = 1{,}7$ eV $< W$ → **aucune émission**, quelle que soit l’intensité.

**4.** Pour la lumière A :
$$
E_c^{\max} = E_A - W = 3{,}1 - 2{,}25 = 0{,}85\ \text{eV}
$$
$$
E_c^{\max} = 0{,}85 \times 1{,}60 \times 10^{-19} = 1{,}4 \times 10^{-19}\ \text{J}
$$

Potentiel de freinage (tension qui arrête les photoélectrons les plus rapides) :
$$
e\,U_0 = E_c^{\max} \Rightarrow U_0 = \frac{E_c^{\max}}{e} = 0{,}85\ \text{V}
$$

**Partie C**

**5.** Doubler l’intensité signifie émettre **deux fois plus de photons par seconde** à énergie inchangée. Le nombre de photoélectrons émis par seconde double : le **courant photoélectrique est doublé**. En revanche, l’énergie de chaque photon reste $E_A = 3{,}1$ eV, donc l’énergie cinétique maximale des photoélectrons **reste identique** (0,85 eV). L’intensité contrôle le nombre de porteurs, la fréquence contrôle leur énergie.

**6.** Selon le modèle ondulatoire, l’énergie reçue par un électron dépend de l’**intensité** (amplitude de l’onde) et s’accumulerait progressivement : une lumière intense devrait finir par arracher des électrons, après un délai d’accumulation, et leur énergie devrait croître avec l’intensité. Or l’expérience montre le contraire : il existe un **seuil de fréquence** indépendant de l’intensité, l’émission est **instantanée** et l’énergie cinétique dépend uniquement de la fréquence. L’échange d’énergie se fait donc par quanta de $h\nu$ — les photons — ce que seul le modèle d’Einstein explique. C’est la preuve de l’aspect **corpusculaire** de la lumière, qui complète l’aspect ondulatoire révélé par les interférences et la diffraction : c’est la **dualité onde-corpuscule** de la lumière.

:::methode Points clés
- Les trois énergies en eV avec la formule $1240/\lambda$.
- $\lambda_0 = 551$ nm calculée et utilisée comme critère.
- Les trois conclusions justifiées par la comparaison $E$ vs $W$.
- $E_c^{\max}$ et $U_0$ avec les unités.
- Les deux idées de 5 (courant doublé, $E_c^{\max}$ inchangée) et le raisonnement en 6 (seuil + instantané + indépendance vis-à-vis de l’intensité).
:::
