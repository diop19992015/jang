---
titre: P3. Applications des bases de la dynamique
accroche: Mouvement dans le champ de pesanteur · Particule dans un champ électrique uniforme · Mouvements sur un plan incliné ou circulaires
series: S1, S2, S3, S4, S5, STIDD
ordre: 13
duree: 90
demo: false
statut: publie
objectifs:
  - Mouvement dans le champ de pesanteur
  - Particule dans un champ électrique uniforme
  - Mouvements sur un plan incliné ou circulaires
partie: Physique — Cinématique et dynamique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre applique le **théorème du centre d’inertie** $\sum \vec{F}_{\text{ext}} = m\,\vec{a}_G$ à des situations classiques : chute et tir vertical, projectile (mouvement parabolique), particule chargée dans un champ $\vec{E}$ uniforme, plan incliné et mouvement circulaire uniforme. La méthode est toujours la même : **préciser le système et le référentiel (galiléen), faire le bilan des forces, choisir les axes et projeter**, puis intégrer pour obtenir les équations horaires.
:::

## Mouvement dans le champ de pesanteur

### La chute libre

:::formule Chute libre (axe vertical vers le bas, $t = 0$ au lâcher)
$$
\sum F_y = mg = m\,a \Rightarrow a = g
$$

$$
v(t) = g\,t, \qquad y(t) = \frac{1}{2} g\,t^2, \qquad v^2 = 2\,g\,y
$$

Conditions : on néglige les frottements de l’air, le mobile part du repos ($v_0 = 0$).
:::

:::exemple Une pierre lâchée d’un toit
De la hauteur $h = 20$ m :
$$
t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \times 20}{9{,}81}} = 2{,}02 \ \text{s}, \qquad
v = \sqrt{2gh} = \sqrt{2 \times 9{,}81 \times 20} = 19{,}8 \ \text{m·s}^{-1} \ (\approx 71 \ \text{km·h}^{-1}).
$$
:::

### Le tir vertical

:::formule Tir vers le haut (axe vers le haut)
$$
v(t) = v_0 - g\,t, \qquad y(t) = v_0 t - \frac{1}{2} g t^2
$$

$$
H_{\max} = \frac{v_0^2}{2g}, \qquad t_{\text{montée}} = \frac{v_0}{g}
$$

Au sommet, $v = 0$ mais l’accélération reste $\vec{g}$ : c’est une erreur classique de croire que $a = 0$ au sommet.
:::

:::erreur Deux erreurs fréquentes
1. Dire que le mobile « n’est soumis à aucune force » au sommet du tir : il est toujours soumis à son poids.
2. Oublier que, pour un retour au point de lancement, la durée de descente est égale à la durée de montée : $t_{\text{total}} = 2v_0/g$, et la vitesse de retour vaut $v_0$ (vers le bas).
:::

### Le projectile (mouvement parabolique)

:::formule Décomposition du mouvement
Un mobile lancé avec $\vec{v}_0$ faisant l’angle $\theta$ avec l’horizontale, dans le champ de pesanteur :

- axe $Ox$ horizontal : aucune force, $\sum F_x = 0 \Rightarrow v_x = v_0\cos\theta$ (**MRU**) ;
- axe $Oy$ vertical : $\sum F_y = -mg \Rightarrow a_y = -g$ (**MRUV**) :

$$
x(t) = v_0\cos\theta \cdot t, \qquad
y(t) = v_0\sin\theta \cdot t - \frac{1}{2} g t^2
$$

$$
\text{Trajectoire : } y = x\tan\theta - \frac{g\,x^{2}}{2v_0^{2}\cos^{2}\theta} \quad \text{(équation parabolique)}
$$
:::

:::methode Résoudre un problème de projectile
1. Placer l’origine des temps au lancer et choisir les axes (horizontal / vertical).
2. Décomposer $\vec{v}_0$ : $v_{0x} = v_0\cos\theta$, $v_{0y} = v_0\sin\theta$.
3. Écrire les deux équations horaires séparément (une par axe).
4. Utiliser le fait que le mobile **revient au niveau du lancer** ($y = 0$) pour trouver $t$ ou la portée.
5. Reconstituer la vitesse finale : $v = \sqrt{v_x^2 + v_y^2}$, $\tan\alpha = v_y/v_x$.
:::

:::formule Flèche et portée (retour au niveau du lancer)
Au sommet, $v_y = 0$ : la **flèche** (hauteur maximale) et la **portée** valent
$$
h_{\max} = \frac{v_0^{2}\sin^{2}\theta}{2g}, \qquad D = \frac{v_0^{2}\sin 2\theta}{g}
$$
La portée est maximale pour $\theta = 45°$ : $D_{\max} = v_0^2/g$.
:::

:::exemple Portée d’un tir
Lancer à $v_0 = 20$ m·s$^{-1}$ avec $\theta = 30°$ :
$$
T = \frac{2v_0\sin\theta}{g} = \frac{2 \times 20 \times 0{,}5}{9{,}81} = 2{,}04 \ \text{s}, \qquad
D = v_0\cos\theta \cdot T = 17{,}3 \times 2{,}04 = 35{,}3 \ \text{m}.
$$
On vérifie avec $D = v_0^2\sin 60°/g = 400 \times 0{,}866/9{,}81 = 35{,}3$ m.
:::

:::remarque Le projectile est l’équivalent mécanique du champ uniforme
Quel que soit le mobile (ballon, goutte, particule), soumis à une force constante, sa trajectoire est une **parabole** si la vitesse initiale n’est pas colinéaire à la force (sinon, elle est rectiligne). C’est ce que subit une charge dans un champ électrique uniforme, avec $g$ remplacé par $a = |q|E/m$.
:::

## Particule dans un champ électrique uniforme

:::formule Force électrique
Une particule de charge $q$ placée dans un champ électrique uniforme $\vec{E}$ est soumise à la force de Coulomb :

$$
\vec{F} = q\,\vec{E}
$$

| Grandeur | Unité SI |
| --- | --- |
| $E$ (champ électrique) | V·m$^{-1}$ = N·C$^{-1}$ |
| $q$ (charge) | coulomb (C) |
| $F$ | newton (N) |
| $e = 1{,}60 \times 10^{-19}$ C | charge élémentaire |
:::

:::formule Accélération d’une particule chargée
$$
\sum \vec{F} = q\vec{E} = m\,\vec{a} \Rightarrow \vec{a} = \frac{q}{m}\,\vec{E}
$$

Pour un électron ($q = -e$) dans un champ dirigé vers le haut, l’accélération est dirigée vers le bas :
$$
a = \frac{eE}{m_e}, \qquad m_e = 9{,}11 \times 10^{-31} \ \text{kg}
$$
:::

:::exemple Électron dans un condensateur plan
Un condensateur plan crée un champ uniforme $E = 5{,}0 \times 10^{3}$ V·m$^{-1}$. L’accélération d’un électron :
$$
a = \frac{1{,}60 \times 10^{-19} \times 5{,}0 \times 10^{3}}{9{,}11 \times 10^{-31}} = 8{,}8 \times 10^{14} \ \text{m·s}^{-2}.
$$

S’il entre horizontalement (sans vitesse verticale) et traverse en $t = 1{,}0$ ns, il subit une déviation verticale
$$
y = \frac{1}{2} a t^2 = \frac{1}{2} \times 8{,}8 \times 10^{14} \times (10^{-9})^2 = 4{,}4 \times 10^{-4} \ \text{m} = 0{,}44 \ \text{mm}.
$$
:::

:::formule Champ entre les plaques et accélération par une tension
Entre deux plaques parallèles distantes de $d$ et soumises à la tension $U$, le champ est uniforme, perpendiculaire aux plaques, dirigé de la plaque positive vers la plaque négative :
$$
E = \frac{U}{d}
$$

Une particule de charge $q$ accélérée entre deux points de tension $U$ gagne l’énergie cinétique (théorème de l’énergie cinétique) :
$$
\Delta E_c = |q|\,U \qquad \Rightarrow \qquad v = \sqrt{\frac{2|q|U}{m}} \ \text{(départ au repos)}
$$
:::

:::formule Déviation d’un faisceau d’électrons
Un électron entre en $O$ avec $\vec{v}_0$ horizontale, entre des plaques de longueur $\ell$ :
$$
x = v_0 t, \qquad y = \frac{eE}{2m_e v_0^{2}}\,x^{2} \quad (\text{parabole})
$$

À la sortie ($x = \ell$), il poursuit en ligne droite. Sur un écran placé à la distance $D$ du **milieu** des plaques, la déviation vaut :
$$
Y = \frac{eE\ell D}{m_e v_0^{2}}
$$
Elle est proportionnelle à la tension appliquée : c’est le principe de l’oscilloscope à tube cathodique.
:::

:::remarque Analogie mécanique — électricité
| Mécanique (pesanteur) | Électrique (champ uniforme) |
| --- | --- |
| $g$ (m·s$^{-2}$) | $a = qE/m$ (m·s$^{-2}$) |
| chute libre | électron lancé horizontalement |
| trajectoire parabolique | trajectoire parabolique |
| $P = mg$ | $F = qE$ |
:::

## Mouvement sur un plan incliné

:::formule Rappel des projections (plan d’angle $\alpha$)
$$
N = mg\cos\alpha, \qquad f = \mu\,mg\cos\alpha
$$

$$
\text{Descente : } ma = mg\sin\alpha - f, \qquad
\text{Montée : } ma = -mg\sin\alpha - f
$$

Le bloc glisse si $\tan\alpha > \mu$ ; s’il descend, $a = g(\sin\alpha - \mu\cos\alpha)$.
:::

:::exemple Montée d’un véhicule sur une pente
Un bus de $10^{4}$ kg monte une pente de $\alpha = 5°$ à vitesse constante : $\sum F = 0$ donc
$$
F_{\text{moteur}} = mg\sin\alpha = 10^{4} \times 9{,}81 \times 0{,}087 = 8{,}5 \times 10^{3} \ \text{N}.
$$
(On a négligé les frottements.) La puissance développée par le moteur est $P = Fv$ : elle augmente avec la vitesse et la pente.
:::

## Mouvement circulaire uniforme

:::formule Force centripète
En mouvement circulaire uniforme de rayon $r$ et de vitesse tangentielle $v$, la force nette est dirigée vers le centre :

$$
\sum F_{\text{radial}} = m\,\frac{v^{2}}{r} = m\,\omega^{2} r
$$

$$
\omega = \frac{2\pi}{T} = 2\pi f, \qquad v = \omega r = \frac{2\pi r}{T}
$$

| Grandeur | Unité |
| --- | --- |
| $\omega$ (pulsation) | rad·s$^{-1}$ |
| $T$ (période) | s |
| $f$ (fréquence) | Hz = s$^{-1}$ |
:::

:::formule Les applications classiques
| Situation | Force centripète assurée par… |
| --- | --- |
| Voiture dans un virage | frottement des pneus sur la chaussée : $\mu mg \geq mv^2/r$ |
| Virage relevé (sans frottement) | composante horizontale de la réaction : $\tan\alpha = v^2/(rg)$ |
| Satellite en orbite | force de gravitation : $G\frac{Mm}{r^2} = m\frac{v^2}{r}$ |
| Pendule conique | composante horizontale de la tension : $\tan\alpha = v^2/(rg)$ |
| Centrifugeuse | réaction de la paroi, dirigée vers l’axe |
:::

:::methode Résoudre un virage
1. Identifier quelle force assure la centripète (frottement, réaction, tension…).
2. Écrire $F_{\text{centripète}} = m v^2/r$.
3. Ajouter l’équation verticale ($N = mg$ en plan horizontal).
4. Comparer $v^2/r$ à $\mu g$ pour dire si la voiture **tient le virage** ou dérape.
:::

:::exemple Limite de vitesse dans un virage
Virage de rayon $r = 50$ m sur chaussée mouillée ($\mu = 0{,}40$) :
$$
v_{\max} = \sqrt{\mu g r} = \sqrt{0{,}40 \times 9{,}81 \times 50} = 14 \ \text{m·s}^{-1} \approx 50 \ \text{km·h}^{-1}.
$$

Au-delà, la force centripète nécessaire dépasse l’adhérence : la voiture **dérape** vers l’extérieur. C’est la raison des limitations de vitesse dans les virages, plus sévères par temps de pluie.
:::

:::piege « La force centrifuge »
Il n’existe pas de force centrifuge dans le référentiel galiléen du sol : dans ce référentiel, la voiture tourne parce que les pneus **poussent vers l’intérieur**. La « force centrifuge » n’apparaît que comme force d’inertie dans le référentiel **tournant** lié à la voiture.
:::

## Ce qu’il faut retenir

- **Chute libre** : $a = g$, $v = gt$, $h = \frac{1}{2}gt^2$ ; au sommet, $v = 0$ mais $a = g$.
- **Tir vertical** : $H = v_0^2/2g$, symétrie montée/descente.
- **Projectile** : MRU horizontal + MRUV vertical → trajectoire **parabolique** ; portée max pour $\theta = 45°$.
- **Charge dans un champ** : $\vec{F} = q\vec{E}$, $a = |q|E/m$, $E = U/d$ : même traitement que le projectile avec $g \to a$ ; accélération par une tension : $\Delta E_c = |q|U$.
- **Plan incliné** : $N = mg\cos\alpha$, $f = \mu N$, glissement si $\tan\alpha > \mu$.
- **Mouvement circulaire uniforme** : $\sum F = mv^2/r$ vers le centre ; $v = \omega r$, $\omega = 2\pi/T$.
- Dans un virage, la limite d’adhérence est $v_{\max} = \sqrt{\mu g r}$.
