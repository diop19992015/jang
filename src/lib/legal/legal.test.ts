import assert from "node:assert/strict";
import test from "node:test";

import { offres } from "@/lib/billing/plans";
import { editeur, lienWhatsapp } from "@/lib/legal/editeur";
import { PAGES_LEGALES, sectionsLegales } from "@/lib/legal/textes";

test("contact : lu dans l'environnement, lien WhatsApp utilisable", () => {
  const vide = editeur({});
  assert.deepEqual(vide, { nom: "", adresse: "", email: "", whatsapp: "" });
  assert.equal(editeur({ LEGAL_NOM: " Awa Diop " }).nom, "Awa Diop");
  assert.equal(lienWhatsapp("+221 70 000 00 00"), "https://wa.me/221700000000");
  assert.equal(lienWhatsapp(""), null);
});

test("les conditions affichent les vrais prix et les vraies limites", () => {
  const env = { PRIX_PREMIUM_30: "1750" };
  const texte = JSON.stringify(
    sectionsLegales("conditions", {
      offres: offres(env),
      gratuit: { jour: 7, mois: 70 },
      premium: { jour: 31, mois: 610 },
    }),
  );
  assert.match(texte, /1.750 FCFA pour 30 jours/);
  assert.match(texte, /7 messages par jour et 70 par mois/);
  assert.match(texte, /31 messages par jour et 610 par mois/);
});

test("aucune page vide", () => {
  for (const page of PAGES_LEGALES) {
    const sections = sectionsLegales(page, { offres: offres({}), gratuit: null, premium: null });
    assert.ok(sections.length > 0 && sections.every((section) => section.blocs.length > 0), page);
  }
});
