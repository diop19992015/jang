# Repères et méthodes — BAC 2026 Physique-Chimie (séries S1 à S5)

> Formules du programme mobilisées par les deux épreuves, barème et méthodes de résolution.

## 1. Grille des épreuves (repères)

### Épreuve S1 — coefficient 8, durée 4 heures

| Exercice | Barème | Ce qui est noté |
| --- | --- | --- |
| 1 — Acides α-aminés | **3 pts** | équation de décarboxylation, formule brute, nom, Fischer L/D, formule de B, couples/pKa, prédominance, $pH_i$ |
| 2 — Dosage de l'acide méthanoïque | **3 pts** | équation du second degré, $[\mathrm{H_3O^+}]$, $C_a$ et $C_{m1}$, équation-bilan, $K_r$, relation $C_{m2}$, $V_{eq}$, toxicité, $E_R$ |
| 3 — Oscillations mécaniques | **4,75 pts** *(sujet)* / 4,5 *(corrigé)* | bilan des forces, $m$, équation différentielle, $\omega_0$, $T_0$, $m$ numérique, quantité de mouvement, $T'$, $V_s$, $V_e$ |
| 4 — Régimes transitoires et (R,L,C) | **4,75 pts** | équation de $u_R$, $U_0$, $\tau$, $r$ et $L$, $E$, équation de $i$, $U_m$, $N_1$, $\varphi_i$, $C$, $R_1$ |
| 5 — Niveaux d'énergie | **4,5 pts** | $E_n = -E_0/n^2$, $E_0$ en eV, $\sigma_{np}$, $a$ et $b$, approximation $n^3$, $n_i$, $\lambda_i$, domaine spectral |

### Épreuve S2 — coefficient 6 (S2, S2A) ou 5 (S4, S5), durée 4 heures

| Exercice | Barème | Ce qui est noté |
| --- | --- | --- |
| 1 — Chimie organique (Walo) | **4 pts** | formules de A à D, équations de A et B, noms de F et G, estérification + caractéristiques, $m_e$ |
| 2 — Dosage de l'aspirine | **4 pts** | équation, tracé de la courbe, $E$, $C_a$, $m_a$, $E_r$, prédominance, tampon |
| 3 — Satellite Sahel-Sat | **4 pts** | uniformité, $v$, $T$ + 3ᵉ loi de Kepler, conditions géostationnaires, $H$, $E_m$, $\Delta E_m$ |
| 4 — Circuit RLC (résonance) | **4 pts** | définition, $Z(f)$, $I(f)$, $f_0$, lectures $f_0$/$I_0$, $R$, $C$, $\Delta f$, $Q$ et surtension |
| 5 — Niveaux et Young | **4 pts** | $E_1$, $E_2$, $E_3$, trois $\lambda$, relation de Ritz, interférences, condition brillante, $i$, $d$ |

## 2. Acides α-aminés et pH isoélectrique (S1, exercice 1)

### Décarboxylation

$$
\mathrm{R{-}CH(NH_2){-}COOH \;\longrightarrow\; R{-}CH_2{-}NH_2 + CO_2}
$$

### Formule brute d'une amine primaire saturée non cyclique

$$
\mathrm{C_nH_{2n+3}N} \qquad M = 12n + (2n+3) + 14
$$

### Couples acide/base de l'acide α-aminé

$$
\mathrm{RH^+/R} \;:\; pK_{a1} \ (\text{COOH}), \qquad \mathrm{R/R^-} \;:\; pK_{a2} \ (\mathrm{NH_3^+})
$$

### Diagramme de prédominance et pH isoélectrique

$$
pH < pK_{a1} : \mathrm{RH^+} \quad ; \quad pK_{a1} < pH < pK_{a2} : \text{zwittérion} \quad ; \quad pH > pK_{a2} : \mathrm{R^-}
$$

$$
pH_i = \frac{pK_{a1} + pK_{a2}}{2} \qquad (\text{indépendant de } C_0)
$$

## 3. Acido-basique : acide faible et dosage (S1 ex. 2, S2 ex. 2)

### Équation du second degré pour un acide faible

$$
[\mathrm{H_3O^+}]^2 + K_a[\mathrm{H_3O^+}] - K_a C_a = 0
$$

$$
[\mathrm{H_3O^+}] = \frac{-K_a + \sqrt{K_a^2 + 4K_a C_a}}{2}
$$

### Constante de réaction de neutralisation (base forte)

$$
K_r = \frac{K_a}{K_E} \qquad (K_r > 10^4 \Rightarrow \text{réaction totale})
$$

### Équation-bilan du dosage

$$
\mathrm{AH + OH^- \;\longrightarrow\; A^- + H_2O} \qquad (\text{ou } 2\,\mathrm{AH} + \mathrm{Ca(OH)_2} \rightarrow \mathrm{(A^-)_2Ca} + 2\,\mathrm{H_2O})
$$

### À l'équivalence (base dibase : coefficient 2)

$$
C_a V_a = 2 C_b V_{eq} \;\Longrightarrow\; C_{m2} = \frac{2\,C_b\,V_{eq}\,M}{V_a}
$$

### Écart relatif

$$
E_R = \left|\frac{C_{m2} - C_{m1}}{C_{m1}}\right| \times 100
$$

### Solution tampon

Mélange d'un acide faible et de sa base conjuguée (concentrations égales ou voisines) : le **pH varie très peu** lors d'ajouts modérés.

## 4. Mécanique : oscillations et choc (S1, exercice 3)

### Équilibre du solide (A) sur plan incliné

$$
m g = m_1 g\sin\alpha + k x_0 \;\Longrightarrow\; m = \frac{m_1\sin\alpha + k x_0}{g}
$$

### Équation différentielle et période propre

$$
\ddot{x} + \frac{k}{m_1 + m}x = 0 \;\Longrightarrow\; \omega_0 = \sqrt{\frac{k}{m_1+m}}, \qquad T_0 = 2\pi\sqrt{\frac{m_1+m}{k}}
$$

### Choc mou : quantité de mouvement conservée

$$
m\vec{V_e} = (m + M)\vec{V_s} \;\Longrightarrow\; V_e = \frac{(m+M)\,V_s}{m}
$$

### Piston oscillant : période et vitesse

$$
T' = 2\pi\sqrt{\frac{m+M}{k'}}, \qquad V_s = \omega_0 X_m = \frac{2\pi}{T'}\frac{L}{2}
$$

## 5. Électricité : transitoires et résonance (S1 ex. 4, S2 ex. 4)

### Équation différentielle de $u_R$ (fermeture de K)

$$
\frac{du_R}{dt} + \frac{1}{\tau}u_R = \frac{R_0}{L}E, \qquad \tau = \frac{L}{r + R_0}
$$

### Solution et constantes

$$
u_R(t) = U_0\left(1 - e^{-t/\tau}\right), \qquad U_0 = \frac{E R_0}{R_0 + r}
$$

### Relation graphique du point de concours ($t_p = 1{,}25\tau$)

$$
r = \left(\frac{t_p}{\tau} - 1\right)R_0, \qquad L = \tau(r + R_0), \qquad E = I_0(r + R_0)
$$

### Circuit RLC série : impédance et résonance

$$
Z(f) = \sqrt{(R+r)^2 + \left(2\pi f L - \frac{1}{2\pi f C}\right)^2}, \qquad Z_{\text{res}} = R + r
$$

$$
f_0 = \frac{1}{2\pi\sqrt{LC}}, \qquad I_0 = \frac{U}{R + r}
$$

### Facteur de qualité et bande passante

$$
Q = \frac{f_0}{\Delta f} \quad (I = I_0/\sqrt{2}), \qquad U_C = Q \times U \;(\text{surtension si } U_C > U)
$$

### Déphasage

$$
\tan\varphi = \frac{2\pi f L - \dfrac{1}{2\pi f C}}{R + r} \qquad (\varphi > 0 : i \text{ en avance sur } u)
$$

## 6. Physique moderne : niveaux d'énergie (S1 ex. 5, S2 ex. 5)

### Modèle de Bohr

$$
r_n = a_0 n^2, \qquad E_n = -\frac{Ke^2}{2r_n} = -\frac{E_0}{n^2}, \qquad E_0 = \frac{Ke^2}{2a_0} = 13{,}6\ \text{eV}
$$

### Relation de Rydberg-Ritz

$$
\sigma_{np} = \frac{1}{\lambda_{np}} = R_H\left(\frac{1}{p^2} - \frac{1}{n^2}\right), \qquad R_H = \frac{E_0}{hc} = 1{,}097\times10^7\ \text{m}^{-1}
$$

### Forme affine pour $p = 2$

$$
\sigma_{n,2} = a\left(\frac{1}{n^2}\right) + b, \qquad a = -R_H, \quad b = \frac{R_H}{4}
$$

### Approximation pour $n \gg 1$

$$
\lambda_{n \to n-1} \approx \frac{n^3}{2R_H}
$$

### Énergie et longueur d'onde d'un photon

$$
E_{\text{photon}} = h\nu = \frac{hc}{\lambda} = \Delta E, \qquad 1\ \text{eV} = 1{,}6\times10^{-19}\ \text{J}
$$

## 7. Gravitation universelle (S2, exercice 3)

### Vitesse d'un satellite en orbite basse

$$
\frac{v^2}{R_T+h} = \frac{GM_T}{(R_T+h)^2}, \quad GM_T = g_0 R_T^2 \;\Longrightarrow\; v = R_T\sqrt{\frac{g_0}{R_T+h}}
$$

### Période de révolution et 3ᵉ loi de Kepler

$$
T = \frac{2\pi(R_T+h)}{R_T}\sqrt{\frac{R_T+h}{g_0}}, \qquad \frac{T^2}{(R_T+h)^3} = \frac{4\pi^2}{g_0 R_T^2} = \text{constante}
$$

### Orbite géostationnaire

$$
H = \left(\frac{T^2 g_0 R_T^2}{4\pi^2}\right)^{1/3} - R_T \qquad (T = 86\,164\ \text{s})
$$

### Énergies du satellite

$$
E_m = E_c + E_p = \frac{GM_T m}{2r} - \frac{GM_T m}{r} = -\frac{GM_T m}{2r}
$$

$$
\Delta E_m = \frac{GM_T m}{2}\left(\frac{1}{R_T+h} - \frac{1}{R_T+H}\right)
$$

## 8. Optique : interférences de Young (S2, exercice 5)

### Différence de marche et franges

$$
\delta = \frac{ax}{D} = k\lambda \;\Longrightarrow\; x_k = \frac{k\lambda D}{a}, \qquad i = \frac{\lambda D}{a}
$$

### Position d'une frange sombre et distance demandée

$$
x'_n = \left(n - \frac{1}{2}\right)\frac{\lambda D}{a} \;\Longrightarrow\; d = \left[\left(n - \frac{1}{2}\right) - k\right] i
$$

### Relation de Ritz (vérification)

$$
\frac{1}{\lambda_{31}} = \frac{1}{\lambda_{32}} + \frac{1}{\lambda_{21}}
$$

## 9. Chimie organique : dérivés de l'acide carboxylique (S2, exercice 1)

### Chlorure d'acyle

$$
\mathrm{RCOOH + SOCl_2 \;\longrightarrow\; RCOCl + HCl + SO_2}
$$

### Anhydride d'acide

$$
2\,\mathrm{RCOOH} \xrightarrow{\ P_4O_{10}/\Delta\ } \mathrm{RCOOCOR} + \mathrm{H_2O}
$$

### Estérification directe

$$
\mathrm{RCOOH + R'OH \;\rightleftharpoons\; RCOOR' + H_2O} \qquad (\text{lente, limitée, athermique})
$$

### Quantités de matière et rendement

$$
n = \frac{m}{M}, \qquad n = \frac{\rho V}{M}, \qquad m_e = \frac{r \times n_{\text{limitant}} \times M_e}{100}
$$

## 10. Méthodes et barème

- **Acides aminés (S1 ex. 1)** : $M = m/n$ → formule générale → nom officiel ; le diagramme de prédominance et le $pH_i$ sont notés séparément.
- **Dosage (S1 ex. 2, S2 ex. 2)** : équation-bilan, $K_r$ avec conclusion (total/partiel), relation littérale **avant** la valeur numérique ; écart relatif avec son unité (%).
- **Oscillations (S1 ex. 3)** : bilan des forces avant tout calcul ; la relation de quantité de mouvement est vectorielle puis scalaire ; donner $X_m = L/2$.
- **Électricité** : montrer l'équation différentielle puis sa solution ; les lectures graphiques ($\tau$, $U_m$, $N_1$, $\varphi$, $f_0$, $I_0$) sont notées séparément.
- **Physique moderne** : $E_0$ en eV, $\sigma$ en m⁻¹, $\lambda$ en nm avec conversion ; justifier le domaine spectral par la comparaison avec 400 nm.
- **Gravitation** : énoncer les 3 conditions de la géostationnarité ; écrire $GM_T = g_0R_T^2$ avant tout calcul numérique.
- **Young** : compter les interfranges **entre** les deux franges demandées (demi-franges incluses).

## 11. Conventions de rédaction

- Les résultats finaux sont **encadrés** et portent l'unité (mol/L, mg/L, mL, g, m, s, V, Ω, Hz, nm, eV, J).
- Une justification (totalité, conformité, domaine spectral, surtension) exige **une phrase** : « Par conséquent… », « Conclusion : … ».
- Les valeurs issues de lectures graphiques sont signalées comme telles ; les imprécisions du corrigé officiel (barème S1 ex. 3, $R_1 = 9{,}3\ \Omega$ sans $r$) sont signalées dans le corrigé du chapitre.
- Chaque question est indépendante : ne jamais sauter une question même si la précédente bloque.
