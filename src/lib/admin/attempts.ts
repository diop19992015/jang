/**
 * Limitation des tentatives de connexion auteur (par IP, en mémoire).
 *
 * Suffisant pour une seule instance ; sur plusieurs instances la limite est
 * par instance, ce qui reste un frein réel à la force brute. Le mot de passe
 * auteur doit de toute façon faire 12 caractères minimum en production.
 */

const MAX_FAILURES = 5;
const WINDOW_MS = 15 * 60 * 1000;

export class AttemptLimiter {
  private failures = new Map<string, { count: number; since: number }>();

  constructor(
    private readonly max = MAX_FAILURES,
    private readonly windowMs = WINDOW_MS,
    private readonly now: () => number = Date.now,
  ) {}

  allowed(key: string): boolean {
    const entry = this.failures.get(key);
    if (!entry) return true;
    if (this.now() - entry.since > this.windowMs) {
      this.failures.delete(key);
      return true;
    }
    return entry.count < this.max;
  }

  fail(key: string): void {
    const entry = this.failures.get(key);
    if (!entry || this.now() - entry.since > this.windowMs) {
      this.failures.set(key, { count: 1, since: this.now() });
    } else {
      entry.count += 1;
    }
  }

  succeed(key: string): void {
    this.failures.delete(key);
  }
}

export const loginAttempts = new AttemptLimiter();
