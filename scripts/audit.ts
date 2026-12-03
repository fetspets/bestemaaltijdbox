// Maandelijkse controle van de site-inhoud: `npm run audit`.
// Zoekt wat elke maand met de hand misliep: verouderde datums en jaartallen,
// afgelopen acties en sponsoring, kapotte interne links en te lange SEO-teksten.
// Exitcode 1 bij FOUT, 0 als er enkel LET OP/INFO is.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { aanbieders } from '../src/lib/aanbieders';
import { acties } from '../src/lib/acties';
import { sponsoringen } from '../src/lib/sponsoring';
import { blogPosts, type BlogPost } from '../src/lib/blog';
import { blogFr } from '../src/lib/teksten/blog.fr';
import { LAATST_GECONTROLEERD_ISO, JAAR } from '../src/lib/site';

type Niveau = 'FOUT' | 'LET OP' | 'INFO';
const meldingen: { niveau: Niveau; tekst: string }[] = [];
const meld = (niveau: Niveau, tekst: string) => meldingen.push({ niveau, tekst });

const vandaag = new Date(process.env.AUDIT_DATUM ?? new Date().toISOString().slice(0, 10));
const dagenTot = (iso: string) => Math.round((new Date(iso).getTime() - vandaag.getTime()) / 86400000);
const jaarNu = String(vandaag.getFullYear());

// 1. Controledatum en jaartal
const leeftijd = -dagenTot(LAATST_GECONTROLEERD_ISO);
if (leeftijd > 35) meld('FOUT', `LAATST_GECONTROLEERD_ISO (${LAATST_GECONTROLEERD_ISO}) is ${leeftijd} dagen oud: werk src/lib/site.ts bij.`);
if (JAAR !== jaarNu) meld('FOUT', `JAAR in titels en H1 is ${JAAR}, het is ${jaarNu}: zet LAATST_GECONTROLEERD_ISO op de controledatum.`);

// 2. Acties en sponsoring
for (const a of acties) {
  const d = dagenTot(a.tot);
  if (d < 0) meld('INFO', `Actie ${a.id} is afgelopen sinds ${a.tot}: kan uit src/lib/acties.ts en uit teksten die ernaar verwijzen.`);
  else if (d <= 7) meld('LET OP', `Actie ${a.id} loopt af op ${a.tot} (over ${d} dagen).`);
}
for (const s of sponsoringen) {
  const d = dagenTot(s.eindDatum);
  if (d >= 0 && d <= 45) meld('LET OP', `Sponsoring ${s.partnerSlug} loopt af op ${s.eindDatum} (over ${d} dagen): verlenging of nieuwe sponsor regelen.`);
}

// 3. Aanbieders
const slugs = new Set(aanbieders.map(a => a.slug));
for (const a of aanbieders) {
  if (a.status === 'active' && !(a as { affiliateUrl?: string }).affiliateUrl) meld('FOUT', `Actieve aanbieder ${a.slug} heeft geen affiliateUrl.`);
}

// 4. Blogs (NL en FR samengevoegd)
const blogSlugs = new Set(blogPosts.map(p => p.slug));
const gezien = new Set<string>();
for (const p of blogPosts) {
  if (gezien.has(p.slug)) meld('FOUT', `Dubbele blogslug: ${p.slug}.`);
  gezien.add(p.slug);
}
for (const slug of Object.keys(blogFr)) if (!blogSlugs.has(slug)) meld('FOUT', `Franse blogtekst zonder Nederlandse blog: ${slug}.`);

const controleerBlog = (p: BlogPost, taal: 'nl' | 'fr') => {
  const w = `${taal.toUpperCase()} blog ${p.slug}`;
  if (p.metaTitle.length > 70) meld('LET OP', `${w}: metaTitle is ${p.metaTitle.length} tekens (Google toont er ±60).`);
  if (p.metaDescription.length > 170) meld('LET OP', `${w}: metaDescription is ${p.metaDescription.length} tekens (Google toont er ±155).`);
  for (const r of p.relatedSlugs ?? []) if (!slugs.has(r) && !blogSlugs.has(r)) meld('FOUT', `${w}: relatedSlug "${r}" is geen aanbieder of blog.`);
  for (const l of p.relatedLinks ?? []) {
    const m = l.href.match(/^\/blog\/([^/#?]+)/);
    if (m && !blogSlugs.has(m[1])) meld('FOUT', `${w}: link naar /blog/${m[1]} bestaat niet.`);
  }
  for (const b of p.content) {
    if (b.type === 'cta' && b.slug && !slugs.has(b.slug)) meld('FOUT', `${w}: CTA naar onbekende aanbieder "${b.slug}".`);
    const tekst = JSON.stringify(b);
    for (const m of tekst.matchAll(/href=\\"(?:\/fr)?\/blog\/([a-z0-9-]+)/g)) if (!blogSlugs.has(m[1])) meld('FOUT', `${w}: inline link naar /blog/${m[1]} bestaat niet.`);
    for (const m of tekst.matchAll(/\/ga\/([a-z0-9-]+)/g)) if (!slugs.has(m[1])) meld('FOUT', `${w}: /ga/${m[1]} hoort bij geen aanbieder.`);
  }
};
for (const p of blogPosts) {
  controleerBlog(p, 'nl');
  if (blogFr[p.slug]) controleerBlog({ ...p, ...blogFr[p.slug] } as BlogPost, 'fr');
}

// 5. Verlopen datums en oude jaartallen in teksten
const MAANDEN: Record<string, number> = {
  januari: 1, februari: 2, maart: 3, april: 4, mei: 5, juni: 6, juli: 7, augustus: 8, september: 9, oktober: 10, november: 11, december: 12,
  janvier: 1, 'février': 2, mars: 3, avril: 4, juin: 6, juillet: 7, 'août': 8, septembre: 9, octobre: 10, novembre: 11, 'décembre': 12,
};
const bestanden = (dir: string): string[] =>
  readdirSync(dir).flatMap(f => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? bestanden(p) : /\.(ts|tsx|json)$/.test(f) ? [p] : [];
  });
const deadline = /\b(?:tot en met|tot|t\/m|t\.e\.m\.|uiterlijk|vóór|voor|jusqu'au|jusqu’au|avant le)\s+(\d{1,2})(?:er)?\s+([a-zéû]+)\s+(20\d\d)/gi;
const oudJaarInTitel = /(titel|metaTitle|title|kop|h1)\W[^\n]*\b(20\d\d)\b/i;
for (const f of [...bestanden('src'), ...bestanden('messages')]) {
  const regels = readFileSync(f, 'utf8').split('\n');
  regels.forEach((regel, i) => {
    if (/^\s*\/\//.test(regel)) return; // commentaar
    for (const m of regel.matchAll(deadline)) {
      // "van 21 tot 27 november" / "du 21 au 27" is een periode uit het verleden, geen deadline.
      if (/(?:van|du)\s+\d{1,2}(?:er)?\s*$/i.test(regel.slice(0, m.index))) continue;
      const maand = MAANDEN[m[2].toLowerCase()];
      if (!maand) continue;
      const iso = `${m[3]}-${String(maand).padStart(2, '0')}-${m[1].padStart(2, '0')}`;
      if (dagenTot(iso) < 0) meld('LET OP', `${f}:${i + 1}: deadline "${m[0]}" is voorbij.`);
    }
    const j = regel.match(oudJaarInTitel);
    if (j && j[2] < jaarNu && !/gepubliceerd|datumISO|copyright/i.test(regel)) meld('LET OP', `${f}:${i + 1}: titel met oud jaartal ${j[2]}.`);
  });
}

// Rapport
const volgorde: Niveau[] = ['FOUT', 'LET OP', 'INFO'];
console.log(`Audit bestemaaltijdbox.be — ${vandaag.toISOString().slice(0, 10)}\n`);
for (const n of volgorde) {
  const lijst = meldingen.filter(m => m.niveau === n);
  if (!lijst.length) continue;
  console.log(`${n} (${lijst.length})`);
  for (const m of lijst) console.log(`  - ${m.tekst}`);
  console.log();
}
if (!meldingen.length) console.log('Niets gevonden.');
process.exit(meldingen.some(m => m.niveau === 'FOUT') ? 1 : 0);
