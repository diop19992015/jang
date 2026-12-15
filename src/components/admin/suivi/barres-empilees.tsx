import type { Barre } from "@/lib/suivi/indicateurs";

const nombre = new Intl.NumberFormat("fr-FR");

/**
 * Questions par période, empilées par fournisseur (Gemini en bas, DeepSeek
 * au-dessus). Rendu côté serveur en HTML : survol et focus clavier affichent
 * le détail de chaque barre ; le tableau reprend toutes les valeurs.
 */
export function BarresEmpilees({
  titre,
  barres,
  etiquette,
  etiquetteLongue,
  graduation,
}: {
  titre: string;
  barres: Barre[];
  /** Étiquette courte sous l'axe (une sur `graduation`). */
  etiquette: (debut: Date) => string;
  /** Étiquette complète (infobulle, tableau). */
  etiquetteLongue: (debut: Date) => string;
  graduation: number;
}) {
  const max = Math.max(1, ...barres.map((b) => b.gemini + b.deepseek));
  const total = barres.reduce((s, b) => s + b.gemini + b.deepseek, 0);
  // Graduation ronde au-dessus du maximum.
  const pas = 10 ** Math.floor(Math.log10(max));
  const haut = Math.ceil(max / pas) * pas;

  return (
    <section className="glass rounded-2xl p-4" aria-label={titre}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
          {titre}
        </h2>
        <ul className="flex items-center gap-3 text-[0.72rem] text-ink-soft">
          <li className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[var(--serie-gemini)]" aria-hidden="true" />
            Gemini
          </li>
          <li className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[var(--serie-deepseek)]" aria-hidden="true" />
            DeepSeek
          </li>
        </ul>
      </div>

      {total === 0 ? (
        <p className="mt-6 pb-4 text-center text-[0.8rem] text-ink-muted">
          Aucune question sur cette période.
        </p>
      ) : (
        <div className="mt-4 flex gap-2">
          <div className="flex h-40 flex-col justify-between text-right font-mono text-[0.62rem] text-ink-muted">
            <span>{nombre.format(haut)}</span>
            <span>0</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="relative flex h-40 items-end gap-[2px] border-b border-line">
              <div className="pointer-events-none absolute inset-x-0 top-0 border-t border-dashed border-line" />
              {barres.map((barre, index) => {
                const debut = new Date(barre.debut);
                // Aux extrémités, l'infobulle s'aligne sur le bord pour rester dans le cadre.
                const position =
                  index < 3
                    ? "left-0"
                    : index >= barres.length - 3
                      ? "right-0"
                      : "left-1/2 -translate-x-1/2";
                const somme = barre.gemini + barre.deepseek;
                const libelle = `${etiquetteLongue(debut)} : ${nombre.format(somme)} questions (Gemini ${nombre.format(barre.gemini)}, DeepSeek ${nombre.format(barre.deepseek)}${barre.erreurs ? `, ${nombre.format(barre.erreurs)} en erreur` : ""})`;
                return (
                  <div
                    key={barre.debut}
                    tabIndex={0}
                    aria-label={libelle}
                    className="group relative flex h-full min-w-0 flex-1 flex-col justify-end outline-none"
                  >
                    {/* Zone de survol pleine hauteur, plus large que la barre. */}
                    <div className="flex flex-col justify-end gap-[2px] rounded-t-[4px] group-hover:opacity-80 group-focus-visible:opacity-80">
                      {barre.deepseek > 0 && (
                        <div
                          className="rounded-t-[4px] bg-[var(--serie-deepseek)]"
                          style={{ height: `${(barre.deepseek / haut) * 160}px` }}
                        />
                      )}
                      {barre.gemini > 0 && (
                        <div
                          className={`bg-[var(--serie-gemini)] ${barre.deepseek > 0 ? "" : "rounded-t-[4px]"}`}
                          style={{ height: `${(barre.gemini / haut) * 160}px` }}
                        />
                      )}
                    </div>
                    <div
                      role="tooltip"
                      className={`pointer-events-none absolute bottom-full ${position} z-10 mb-2 hidden w-max max-w-[14rem] rounded-xl border border-line bg-[var(--bg-elevated)] px-3 py-2 text-[0.72rem] text-ink shadow-lg group-hover:block group-focus-visible:block`}
                    >
                      <p className="font-semibold">{etiquetteLongue(debut)}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-ink-soft">
                        <span className="h-2 w-2 rounded-sm bg-[var(--serie-gemini)]" aria-hidden="true" />
                        Gemini <span className="ml-auto font-mono text-ink">{nombre.format(barre.gemini)}</span>
                      </p>
                      <p className="flex items-center gap-1.5 text-ink-soft">
                        <span className="h-2 w-2 rounded-sm bg-[var(--serie-deepseek)]" aria-hidden="true" />
                        DeepSeek <span className="ml-auto font-mono text-ink">{nombre.format(barre.deepseek)}</span>
                      </p>
                      {barre.erreurs > 0 && (
                        <p className="text-ink-soft">
                          Erreurs <span className="font-mono text-ink">{nombre.format(barre.erreurs)}</span>
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-1 flex gap-[2px] font-mono text-[0.6rem] text-ink-muted">
              {barres.map((barre, index) => (
                <span key={barre.debut} className="min-w-0 flex-1 overflow-visible whitespace-nowrap">
                  {index % graduation === 0 ? etiquette(new Date(barre.debut)) : ""}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      <details className="mt-3 text-[0.74rem] text-ink-soft">
        <summary className="cursor-pointer text-ink-muted hover:text-ink">Voir le tableau</summary>
        <div className="mt-2 max-h-60 overflow-auto">
          <table className="w-full text-left">
            <thead className="text-ink-muted">
              <tr>
                <th className="py-1 font-medium">Période</th>
                <th className="py-1 text-right font-medium">Gemini</th>
                <th className="py-1 text-right font-medium">DeepSeek</th>
                <th className="py-1 text-right font-medium">Erreurs</th>
              </tr>
            </thead>
            <tbody className="font-mono">
              {barres.map((barre) => (
                <tr key={barre.debut} className="border-t border-line">
                  <td className="py-1 font-sans">{etiquetteLongue(new Date(barre.debut))}</td>
                  <td className="py-1 text-right">{nombre.format(barre.gemini)}</td>
                  <td className="py-1 text-right">{nombre.format(barre.deepseek)}</td>
                  <td className="py-1 text-right">{nombre.format(barre.erreurs)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </section>
  );
}
