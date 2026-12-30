"use client";

import { useId, useState } from "react";

const nombre = new Intl.NumberFormat("fr-FR");

export interface Point {
  t: number;
  valeur: number;
}

/**
 * Courbe en direct (une série) : ligne de 2 px, réticule et infobulle au
 * survol. Couleur : `--serie-1` (définie par la page).
 */
export function CourbeDirecte({
  titre,
  points,
  unite,
  vide,
}: {
  titre: string;
  points: Point[];
  unite: string;
  vide: string;
}) {
  const [survol, setSurvol] = useState<number | null>(null);
  const id = useId();
  const largeur = 300;
  const hauteur = 90;
  const max = Math.max(1, ...points.map((p) => p.valeur));
  const haut = max <= 5 ? 5 : Math.ceil(max * 1.15);
  const x = (i: number) => (points.length <= 1 ? largeur : (i / (points.length - 1)) * largeur);
  const y = (v: number) => hauteur - (v / haut) * hauteur;
  const chemin = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.valeur).toFixed(1)}`).join("");
  const actif = survol !== null ? points[survol] : points.at(-1);
  const heure = new Intl.DateTimeFormat("fr-FR", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <section className="glass rounded-2xl p-4" aria-labelledby={`${id}-titre`}>
      <div className="flex items-baseline justify-between gap-2">
        <h2 id={`${id}-titre`} className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          {titre}
        </h2>
        {actif && (
          <p className="font-mono text-[0.78rem] text-ink">
            {nombre.format(actif.valeur)} {unite}
            <span className="ml-2 text-ink-muted">{heure.format(actif.t)}</span>
          </p>
        )}
      </div>
      {points.length < 2 ? (
        <p className="py-8 text-center text-[0.78rem] text-ink-muted">{vide}</p>
      ) : (
        <div className="mt-3 flex gap-2">
          <div className="flex h-[90px] flex-col justify-between text-right font-mono text-[0.6rem] text-ink-muted">
            <span>{nombre.format(haut)}</span>
            <span>0</span>
          </div>
          <svg
            viewBox={`0 0 ${largeur} ${hauteur}`}
            preserveAspectRatio="none"
            className="h-[90px] min-w-0 flex-1 overflow-visible"
            role="img"
            aria-label={`${titre} : ${actif ? `${nombre.format(actif.valeur)} ${unite}` : ""}`}
            onPointerMove={(event) => {
              const rect = event.currentTarget.getBoundingClientRect();
              const ratio = (event.clientX - rect.left) / rect.width;
              setSurvol(Math.max(0, Math.min(points.length - 1, Math.round(ratio * (points.length - 1)))));
            }}
            onPointerLeave={() => setSurvol(null)}
          >
            <line x1="0" x2={largeur} y1={hauteur} y2={hauteur} stroke="var(--border)" vectorEffect="non-scaling-stroke" />
            <line x1="0" x2={largeur} y1="0" y2="0" stroke="var(--border)" strokeDasharray="3 3" vectorEffect="non-scaling-stroke" />
            <path d={`${chemin}L${largeur},${hauteur}L0,${hauteur}Z`} fill="var(--serie-1)" opacity="0.12" />
            <path d={chemin} fill="none" stroke="var(--serie-1)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
            {survol !== null && (
              <line
                x1={x(survol)}
                x2={x(survol)}
                y1="0"
                y2={hauteur}
                stroke="var(--text-muted)"
                strokeDasharray="2 2"
                vectorEffect="non-scaling-stroke"
              />
            )}
          </svg>
        </div>
      )}
    </section>
  );
}

export interface Colonne {
  cle: string;
  libelle: string;
  libelleCourt: string;
  valeur: number;
}

/** Barres d'une seule série (30 jours) : survol, focus clavier et tableau. */
export function Colonnes({
  titre,
  colonnes,
  format = (v) => nombre.format(v),
  total,
}: {
  titre: string;
  colonnes: Colonne[];
  format?: (valeur: number) => string;
  total?: string;
}) {
  const max = Math.max(1, ...colonnes.map((c) => c.valeur));
  const pas = 10 ** Math.floor(Math.log10(max));
  const haut = Math.ceil(max / pas) * pas;
  const somme = colonnes.reduce((t, c) => t + c.valeur, 0);

  return (
    <section className="glass rounded-2xl p-4" aria-label={titre}>
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">{titre}</h2>
        {total && <p className="font-mono text-[0.76rem] text-ink">{total}</p>}
      </div>
      {somme === 0 ? (
        <p className="py-10 text-center text-[0.78rem] text-ink-muted">Pas encore de données.</p>
      ) : (
        <div className="mt-3 flex gap-2">
          <div className="flex h-28 flex-col justify-between text-right font-mono text-[0.6rem] text-ink-muted">
            <span>{format(haut)}</span>
            <span>0</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative flex h-28 items-end gap-[2px] border-b border-line">
              <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-line" />
              {colonnes.map((colonne, index) => {
                const position =
                  index < 3 ? "left-0" : index >= colonnes.length - 3 ? "right-0" : "left-1/2 -translate-x-1/2";
                return (
                  <div
                    key={colonne.cle}
                    tabIndex={0}
                    aria-label={`${colonne.libelle} : ${format(colonne.valeur)}`}
                    className="group relative flex h-full min-w-0 flex-1 items-end outline-none"
                  >
                    {colonne.valeur > 0 && (
                      <div
                        className="w-full rounded-t-[4px] bg-[var(--serie-1)] group-hover:opacity-80 group-focus-visible:opacity-80"
                        style={{ height: `${Math.max(2, (colonne.valeur / haut) * 112)}px` }}
                      />
                    )}
                    <div
                      role="tooltip"
                      className={`pointer-events-none absolute bottom-full ${position} z-10 mb-2 hidden w-max rounded-xl border border-line bg-[var(--bg-elevated)] px-3 py-2 text-[0.72rem] text-ink shadow-lg group-hover:block group-focus-visible:block`}
                    >
                      <p className="font-semibold">{colonne.libelle}</p>
                      <p className="font-mono">{format(colonne.valeur)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-1 flex gap-[2px] font-mono text-[0.6rem] text-ink-muted">
              {colonnes.map((colonne, index) => (
                <span key={colonne.cle} className="min-w-0 flex-1 overflow-visible whitespace-nowrap">
                  {index % 7 === 0 ? colonne.libelleCourt : ""}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
      <details className="mt-2 text-[0.72rem] text-ink-soft">
        <summary className="cursor-pointer text-ink-muted hover:text-ink">Voir le tableau</summary>
        <div className="mt-2 max-h-48 overflow-auto">
          <table className="w-full text-left">
            <tbody className="font-mono">
              {colonnes.map((colonne) => (
                <tr key={colonne.cle} className="border-t border-line">
                  <td className="py-1 font-sans">{colonne.libelle}</td>
                  <td className="py-1 text-right">{format(colonne.valeur)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
