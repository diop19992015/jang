---
titre: Sujet type BAC — Mouvements et vitesse
difficulte: 3
type: bac
annee: 2023
indices:
  - Convertis toutes les durées en secondes et les distances en mètres avant de calculer.
  - v = d/Δt ; d = v·Δt ; 1 km/h = 1/3,6 m/s.
  - Distingue bien module (nombre) et vecteur (module + direction + sens) pour conclure.
---

## Énoncé

**Contexte.** Lors d’un voyage Dakar–Saint-Louis, un autocar quitte Dakar à $8\ \mathrm{h}\,00$ et arrive à Saint-Louis à $12\ \mathrm{h}\,00$. La distance parcourue est $d = 290\ \mathrm{km}$. À mi-chemin, le car s’arrête $30\ \mathrm{min}$ à Kaolack. On assimile les portions de route à des mouvements rectilignes.

**Partie A — Vitesse moyenne du trajet** (4 points)

1. Calculer la durée totale du voyage en secondes. (1 pt)
2. Calculer la vitesse moyenne globale du voyage en $\mathrm{m/s}$, puis en $\mathrm{km/h}$. (2 pts)
3. Que représente cette vitesse moyenne par rapport aux arrêts et aux ralentissements ? Justifier en une phrase. (1 pt)

**Partie B — Portion Kaolack** (3 points)

4. Entre $9\ \mathrm{h}\,00$ et $11\ \mathrm{h}\,00$, le car parcourt les $130\ \mathrm{km}$ qui séparent le dernier arrêt de ville du suivant (arrêt de $30\ \mathrm{min}$ compris dans cette plage horaire). Calculer la vitesse moyenne du car sur cette portion en $\mathrm{km/h}$. (1,5 pt)
5. Convertir ce résultat en $\mathrm{m/s}$. (0,5 pt)
6. Le conducteur affiche un compteur constant à $100\ \mathrm{km/h}$ sur cette portion. Le mouvement est-il uniforme au sens du vecteur vitesse ? Justifier précisément. (1 pt)

**Partie C — Mouvement des roues** (3 points)

7. Chaque roue du car exécute un mouvement de type translation ou rotation ? Justifier. (1 pt)
8. La circonférence d’une roue est $C = 3{,}5\ \mathrm{m}$. Combien de tours la roue effectue-t-elle quand le car roule à $v = 90\ \mathrm{km/h}$ pendant $2\ \mathrm{min}$ ? (1,5 pt)
9. Quel type de trajectoire décrivait un point du bord de la roue par rapport au sol pendant ce mouvement ? (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Durée totale.**

Départ $8\ \mathrm{h}\,00$, arrivée $12\ \mathrm{h}\,00$ :

$$
\Delta t = 4\ \mathrm{h} = 4 \times 3600 = 14\,400\ \mathrm{s}
$$

**2. Vitesse moyenne globale.**

Convertir la distance : $d = 290\ \mathrm{km} = 290\,000\ \mathrm{m}$.

$$
v = \frac{d}{\Delta t} = \frac{290\,000}{14\,400} \approx 20{,}1\ \mathrm{m/s}
$$

En $\mathrm{km/h}$ :

$$
v = \frac{290\ \mathrm{km}}{4\ \mathrm{h}} = 72{,}5\ \mathrm{km/h}
$$

(Cohérent : $20{,}1 \times 3{,}6 \approx 72{,}5\ \mathrm{km/h}$ ✓.)

**3. Sens de la vitesse moyenne.**

La vitesse moyenne ($72{,}5\ \mathrm{km/h}$) est un rapport **distance totale / durée totale** : elle lisse les phases rapides, les ralentissements et l’arrêt de $30\ \mathrm{min}$ — le car n’a pas roulé à $72{,}5\ \mathrm{km/h}$ en continu, il roulait plus vite pendant les portions de route.

**4. Vitesse sur la portion.**

Durée : de $9\ \mathrm{h}\,00$ à $11\ \mathrm{h}\,00$ → $\Delta t = 2\ \mathrm{h}$ (dont $30\ \mathrm{min}$ d’arrêt, mais pour la vitesse moyenne on prend la durée totale de la portion et la distance totale).

$$
v = \frac{d}{\Delta t} = \frac{130}{2} = 65\ \mathrm{km/h}
$$

**5. Conversion en $\mathrm{m/s}$.**

$$
v = \frac{65}{3{,}6} \approx 18{,}1\ \mathrm{m/s}
$$

**6. Mouvement uniforme ?**

Non. Le mouvement n’est **uniforme au sens du vecteur vitesse** que si $\vec{v}$ est constant : module, direction **et** sens fixes. Ici le car s’arrête $30\ \mathrm{min}$ (module nul puis variable), ce qui change sans cesse le vecteur vitesse ; en plus, la route n’étant pas parfaitement rectiligne, la direction peut varier. Même à compteur « constant », l’arrêt suffit à prouver que $\vec{v}$ n’est pas constant.

**7. Type de mouvement des roues.**

La roue exécute une **rotation** : elle tourne autour d’un axe fixe (l’essieu) et chaque point de la roue décrit un cercle autour de cet axe. (Par rapport au sol, la roue subit en plus la translation du car : mouvement combiné.)

**8. Nombre de tours.**

Convertir : $v = 90\ \mathrm{km/h} = 90/3{,}6 = 25\ \mathrm{m/s}$ et $\Delta t = 2\ \mathrm{min} = 120\ \mathrm{s}$.

Distance parcourue :

$$
d = v \cdot \Delta t = 25 \times 120 = 3000\ \mathrm{m}
$$

Nombre de tours :

$$
N = \frac{d}{C} = \frac{3000}{3{,}5} \approx 857\ \text{tours}
$$

La roue effectue environ $857$ tours.

**9. Trajectoire d’un point du bord.**

Par rapport au sol, un point du bord de la roue décrit une **courbe appelée cycloïde** (une succession d’arcs dont les pointes touchent la route) : c’est une trajectoire **curviligne**, ni rectiligne ni circulaire — le mouvement du point combine la rotation autour de l’essieu et la translation du car.

:::methode Ce que le correcteur attend
- Les **conversions écrites** : $4\ \mathrm{h} = 14\,400\ \mathrm{s}$, $290\ \mathrm{km} = 290\,000\ \mathrm{m}$, $90\ \mathrm{km/h} = 25\ \mathrm{m/s}$.
- La formule **posée puis remplacée** avec unités à chaque résultat.
- La réponse à la question 6 fondée sur les **trois** caractéristiques du vecteur (pas seulement le module).
- La rotation justifiée par « **axe fixe** / cercles » et la cycloïde identifiée comme curviligne.
:::

:::erreur Pièges classiques
1. Oublier de retirer ou non l’arrêt : pour la vitesse moyenne, on prend toujours distance totale ÷ durée totale, sans « corriger » l’arrêt.
2. Donner $72{,}5$ comme vitesse en $\mathrm{m/s}$ (oublier $3{,}6$).
3. Dire que le mouvement est uniforme parce que le compteur est constant (l’arrêt prouve le contraire).
4. Affirmer que la roue fait une translation (elle tourne bien autour de l’essieu).
:::
