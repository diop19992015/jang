# Repères et méthodes — BAC 2025 Physique-Chimie (séries S1 à S5)

> Formules du programme mobilisées par les deux épreuves, barème et méthodes de résolution.

## 1. Grille des épreuves (repères)

### Épreuve S1 — coefficient 8, durée 4 heures

| Exercice | Barème | Ce qui est noté |
| --- | --- | --- |
| 1 — Cinétique de l'acide méthanoïque | **2,75 pts** | définition, vitesses, $k$, équation différentielle, $t_{1/2}$, comparaison |
| 2 — Peptides et acides aminés | **3,25 pts** | formules de (A1) à (A4), nom, amine B, condensation, amphion, prédominance |
| 3 — Satellite Gaindesat-1A | **5 pts** | schéma, uniformité, $V$, $T$, $E_c$, $E_m$, $\Delta E$, site, $V_0^2 = a + b\cos^2\lambda$, $V_0$ |
| 4 — Circuit RL et oscilloscope | **5 pts** | équation différentielle, solution, $u_B(t)$, branchements, $E$, $\tau$, $r = 0{,}26R$, $R$, $r$, énergies |
| 5 — Datation Rb-Sr | **4 pts** | désintégration, $N^*(\mathrm{Sr})$, $N(\mathrm{Sr})$, $v = au + b$, $a_A$, $a_B$, $t_A$, $t_B$, C14 |

### Épreuve S2 — coefficient 6 (S2, S2A) ou 5 (S4, S5), durée 4 heures

| Exercice | Barème | Ce qui est noté |
| --- | --- | --- |
| 1 — Éthanoate de 3-méthylbutyle | **4 pts** | formule et groupe caractéristique, réactifs, équation, $n_A$, $n_B$, catalyseur, $r_1$, $r_2$ |
| 2 — Dosage de l'éthylamine | **4 pts** | équation, courbe, $E$, $C_B$, pKa, tampon, espèces, pKa théorique, comparaison |
| 3 — Tremplin | **4 pts** | $v_M$, $R$, loi de Newton, $\vec{v_O}$, $\vec{a}$, trajectoire, durée, $L$ |
| 4 — Circuit RLC | **4 pts** | résonance, $L$, $U = R_1I_0$, montage, courbe, $\varphi$, capacitif, $R_1$, $U$ |
| 5 — Young et photoélectrique | **4 pts** | observations, $x$, $d$, $\lambda$, laser, définition, $E_{ph}$, $E_{c\max}$, $W_0$, métal |

## 2. Cinétique chimique (S1, exercice 1)

### Vitesse volumique de disparition

$$
v_d(\mathrm{AH}) = -\frac{d[\mathrm{AH}]}{dt}
$$

### Loi de vitesse (ordre 1)

$$
v(\mathrm{AH}) = k\,[\mathrm{AH}] \qquad (k \text{ en s}^{-1})
$$

### Équation différentielle et solution

$$
\frac{d[\mathrm{AH}]}{dt} + k[\mathrm{AH}] = 0 \;\Longrightarrow\; [\mathrm{AH}] = C_0\, e^{-kt}
$$

### Temps de demi-réaction

$$
\frac{C_0}{2} = C_0 e^{-k t_{1/2}} \;\Longrightarrow\; t_{1/2} = \frac{\ln 2}{k}
$$

### Coefficient $k$ par lecture de pente

$$
k = \frac{\Delta v(\mathrm{AH})}{\Delta[\mathrm{AH}]}
$$

## 3. Chimie organique : acides aminés, peptides, esters (S1 ex. 2, S2 ex. 1)

### Décarboxylation d'un acide α-aminé

$$
\mathrm{RCH(NH_2)COOH \;\longrightarrow\; RCH_2NH_2 + CO_2}
$$

### Formule brute d'une amine primaire saturée non cyclique

$$
\mathrm{C_nH_{2n+3}N} \qquad r = \frac{m(\mathrm{H})}{m(\mathrm{C})} = \frac{2n+3}{12n}
$$

### Condensation (liaison peptidique)

$$
\mathrm{H_2N{-}A{-}COOH + H_2N{-}B{-}COOH \;\longrightarrow\; H_2N{-}A{-}CO{-}NH{-}B{-}COOH + H_2O}
$$

### Estérification directe

$$
\mathrm{RCOOH + R'OH \;\rightleftharpoons\; RCOOR' + H_2O}
$$

Caractéristiques : **lente, limitée (réversible), athermique** ; $\mathrm{H_2SO_4}$ = catalyseur.

### Quantités de matière et rendement

$$
n = \frac{m}{M} \qquad n = \frac{\rho V}{M} \qquad r = \frac{n(\text{obtenu})}{n(\text{prévu})}
$$

Un réactif en excès déplace l'équilibre vers les produits → **rendement augmenté**.

### Zwittérion : diagramme de prédominance

$$
pK_{a1} < pH < pK_{a2} \;\Longrightarrow\; \text{l'amphion (zwittérion) est l'espèce majoritaire}
$$

## 4. Mécanique : satellite et tremplin (S1 ex. 3, S2 ex. 3)

### Orbite circulaire (TCI)

$$
\frac{KMm}{r^2} = m\frac{V^2}{r} \;\Longrightarrow\; V = \sqrt{\frac{KM}{R+h}}, \qquad T = \frac{2\pi(R+h)}{V}
$$

### Énergies (référence à l'infini)

$$
E_c = \frac{1}{2}m\left(\frac{2\pi R}{T_0}\right)^2\cos^2\lambda, \qquad E_p = -\frac{KMm}{r}, \qquad E_m = -\frac{KMm}{2r}
$$

### Énergie de mise en orbite et vitesse de lancement

$$
\Delta E = -\frac{KMm}{2r} + \frac{KMm}{R} - \frac{2\pi^2 mR^2}{T_0^2}\cos^2\lambda
$$

$$
V_0^2 = KM\left(\frac{2}{R} - \frac{1}{R+h}\right) - \frac{4\pi^2R^2}{T_0^2}\cos^2\lambda = a + b\cos^2\lambda
$$

### Piste curviligne : TEC puis TCI

$$
\frac{1}{2}m v_M^2 = mgr\sin\theta \;\Longrightarrow\; v_M = \sqrt{2gr\sin\theta}
$$

$$
R - P\sin\theta = m\frac{v_M^2}{r} \;\Longrightarrow\; R = 3mg\sin\theta \qquad (\text{en B : } R = 3mg)
$$

### Chute libre avec vitesse initiale oblique

$$
\left\{\begin{aligned} x &= v_0 t \cos\alpha \\ y &= -\frac{1}{2}gt^2 + v_0 t \sin\alpha \end{aligned}\right. \;\Longrightarrow\; y = -\frac{g}{2v_0^2\cos^2\alpha}\,x^2 + x\tan\alpha
$$

$$
v_O = \sqrt{v_D^2 - 2gh} \qquad (\text{montée de D en O})
$$

## 5. Acido-basique : dosage pH-métrique (S2, exercice 2)

### Équation de dosage (amine + HCl)

$$
\mathrm{C_2H_5NH_2 + (H_3O^+ + Cl^-) \;\longrightarrow\; C_2H_5NH_3^+ + Cl^- + H_2O}
$$

### À l'équivalence

$$
C_B V_B = C_A V_{A\text{éq}} \;\Longrightarrow\; C_B = \frac{C_A V_{A\text{éq}}}{V_B}
$$

### À la demi-équivalence

$$
V_{A_{1/2}} = \frac{V_{A\text{éq}}}{2} \;\Longrightarrow\; pH = pK_a
$$

### Concentrations à l'équivalence (électroneutralité + conservation)

$$
[\mathrm{H_3O^+}] + [\mathrm{C_2H_5NH_3^+}] = [\mathrm{OH^-}]
$$

$$
C_B = [\mathrm{C_2H_5NH_3^+}] + [\mathrm{C_2H_5NH_2}]
$$

### pKa Henderson-Hasselbalch

$$
pK_a = pH - \log\frac{[\mathrm{B}]}{[\mathrm{BH^+}]}
$$

### Solution tampon

Solution dont le pH varie très peu lors d'un ajout modéré d'acide, de base ou d'eau.

## 6. Électricité : circuit RL (S1 ex. 4) et résonance RLC (S2 ex. 4)

### Équation différentielle de $u_R$ (fermeture de K)

$$
\frac{du_R}{dt} + \beta u_R = \gamma, \qquad \beta = \frac{R+r}{L}, \quad \gamma = \frac{RE}{L}
$$

### Solution et constantes

$$
u_R(t) = A\left(1 - e^{-t/\tau}\right), \qquad A = \frac{RE}{R+r}, \quad \tau = \frac{L}{R+r}
$$

$$
u_B(t) = \left(r + R e^{-t/\tau}\right) I_p, \qquad I_p = \frac{E}{R+r}
$$

### Relations graphiques

$$
t_1 = \tau: \quad r = R\left(1 - \frac{2}{e}\right) = 0{,}26R, \qquad E = u_{R\infty} + u_{B\infty}
$$

### Énergies

$$
\mathcal{E}_{\text{magn}} = \frac{1}{2}Li^2 = \frac{1}{2}L\frac{u_R^2}{R^2}, \qquad \mathcal{E}_J = \int_0^\tau (R+r)i^2\,dt
$$

### Résonance d'intensité (S2)

$$
\omega_0 = \frac{1}{\sqrt{LC}} \;\Longrightarrow\; L = \frac{1}{4\pi^2 N_0^2 C}, \qquad U = R_1 I_0
$$

### Déphasage et résistance à une fréquence donnée

$$
\tan\varphi = \frac{L\omega - \dfrac{1}{C\omega}}{R_1} \;\Longrightarrow\; R_1 = \frac{1}{2\pi C N_1} - 2\pi L N_1 \quad (\varphi = -\pi/4)
$$

## 7. Optique : fentes de Young et photoélectricité (S2, exercice 5)

### Différence de marche et franges brillantes

$$
\delta = \frac{ax}{D} = k\lambda \;\Longrightarrow\; x = \frac{k\lambda D}{a}
$$

### Distance entre deux franges (5ᵉ et 3ᵉ)

$$
d = x_5 - x_{-3} = \frac{8\lambda D}{a} \;\Longrightarrow\; \lambda = \frac{ad}{8D}
$$

### Effet photoélectrique

$$
E_{ph} = \frac{hc}{\lambda}, \qquad E_{c\max} = \frac{1}{2}m_e V_{\max}^2, \qquad W_0 = E_{ph} - E_{c\max}
$$

$$
1\ \text{eV} = 1{,}6\times10^{-19}\ \text{J}
$$

## 8. Datation : rubidium-strontium (S1, exercice 5)

### Désintégration $\beta^-$ et décroissance

$$
\mathrm{^{87}_{37}Rb \;\longrightarrow\; ^{87}_{38}Sr + ^{\ \ 0}_{-1}e}, \qquad N(\mathrm{Rb}) = N_0(\mathrm{Rb})\,e^{-\lambda t}
$$

### Nombre de noyaux formés puis total

$$
N^*(\mathrm{Sr}) = N_0(\mathrm{Rb}) - N(\mathrm{Rb}) = N(\mathrm{Rb})\left(e^{\lambda t} - 1\right)
$$

$$
N(\mathrm{Sr}) = N(\mathrm{Rb})\left(e^{\lambda t} - 1\right) + N_0(\mathrm{Sr})
$$

### Droite d'étalonnage et âge

$$
v = au + b, \qquad a = e^{\lambda t} - 1, \qquad t = \frac{\ln(a+1)}{\lambda}
$$

## 9. Méthodes et barème

- **Cinétique (S1 ex. 1)** : poser la définition, calculer $k$ avec les unités (s⁻¹), montrer l'intégration puis encadrer $t_{1/2}$.
- **Organique (S1 ex. 2, S2 ex. 1)** : chaque formule demande **une justification** (carbone asymétrique, noyau aromatique, rapport $r$) ; équations-bilans équilibrées.
- **Mécanique (S1 ex. 3, S2 ex. 3)** : écrire le **bilan des forces** et la loi utilisée (TEC/TCI/principe de l'inertie) avant tout calcul ; donner les **caractéristiques d'un vecteur** (direction, sens, intensité) avec leur unité.
- **Électricité** : montrer l'équation différentielle, puis sa solution **avec les constantes** ; les lectures graphiques ($E$, $\tau$, courbes) sont notées séparément.
- **Optique (S2 ex. 5)** : compter les franges **sur la figure** (5ᵉ et 3ᵉ de part et d'autre de O → 8) ; photoélectrique entièrement en eV.
- **Datation (S1 ex. 5)** : justifier chaque étape par les lois de conservation ; donner l'âge avec son unité (années) et une phrase de conclusion.

## 10. Conventions de rédaction

- Les résultats finaux sont **encadrés** et portent l'unité (mol/L, mL, %, m, s, V, Ω, nm, eV, ans).
- Une justification (caractéristiques, conclusion) exige **une phrase** : « Par conséquent… », « Conclusion : … ».
- Les valeurs issues de lectures graphiques sont signalées comme telles ; le corrigé officiel contenant une imprécision (granite A : $\Delta u$, $V_0$ imprimée à tort) est signalé dans le corrigé du chapitre.
- Chaque question est indépendante : ne jamais sauter une question même si la précédente bloque.
