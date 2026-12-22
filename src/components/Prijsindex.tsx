import Link from '@/components/TaalLink';
import type { Locale } from '@/i18n/routing';
import { prijsindex, PORTIES_PER_WEEK, type BoxSoort } from '@/lib/prijsindex';

const SOORT_LABEL: Record<'nl' | 'fr', Record<BoxSoort, string>> = {
  nl: { kookbox: 'Kookbox', snel: 'Snel koken (15 min)', 'kant-en-klaar': 'Kant-en-klaar' },
  fr: { kookbox: 'Box à cuisiner', snel: 'Rapide (15 min)', 'kant-en-klaar': 'Plats prêts' },
};

const eurNl = (n: number) => `€${n.toFixed(2).replace('.', ',')}`;
const eurFr = (n: number) => `${n.toFixed(2).replace('.', ',')} €`;

/** FAQ-items met cijfers uit de index; de gidspagina voegt ze toe aan zichtbare FAQ én FAQPage-markup. */
export function prijsindexFaq(taal: Locale): { q: string; a: string }[] {
  const fr = taal === 'fr';
  const eur = fr ? eurFr : eurNl;
  const p = prijsindex(taal);
  if (!p.goedkoopste) return [];
  return fr
    ? [
        {
          q: 'Combien coûte un box repas par portion en moyenne ?',
          a: `Le prix médian des ${p.rijen.length} box repas que nous comparons est de ${eur(p.mediaanAlles)} par portion (vérifié le ${p.gecontroleerd}). Les box à cuisiner tournent autour de ${eur(p.mediaanKoken ?? p.mediaanAlles)}, les plats prêts autour de ${eur(p.mediaanKlaar ?? p.mediaanAlles)}. La livraison et la réduction de bienvenue ne sont pas comprises.`,
        },
      ]
    : [
        {
          q: 'Wat kost een maaltijdbox gemiddeld per portie?',
          a: `De mediaanprijs van de ${p.rijen.length} maaltijdboxen die we vergelijken is ${eur(p.mediaanAlles)} per portie (gecontroleerd op ${p.gecontroleerd}). Kookboxen zitten rond ${eur(p.mediaanKoken ?? p.mediaanAlles)}, kant-en-klare maaltijden rond ${eur(p.mediaanKlaar ?? p.mediaanAlles)}. Bezorgkosten en welkomstkorting zitten daar niet in.`,
        },
      ];
}

export default function Prijsindex({ taal }: { taal: Locale }) {
  const fr = taal === 'fr';
  const eur = fr ? eurFr : eurNl;
  const p = prijsindex(taal);
  if (!p.goedkoopste) return null;
  const th: React.CSSProperties = { textAlign: 'left', padding: '10px 12px', fontSize: 12, fontWeight: 700, color: 'var(--muted)', whiteSpace: 'nowrap' };
  const td: React.CSSProperties = { padding: '10px 12px', fontSize: 14, borderTop: '1px solid var(--rule)', whiteSpace: 'nowrap' };

  return (
    <section id="prijsindex" style={{ marginBottom: 40, scrollMarginTop: 80 }}>
      <h2 style={{ fontFamily: 'Fraunces, serif', fontSize: 22, fontWeight: 900, marginBottom: 8, paddingBottom: 12, borderBottom: '2px solid var(--ink)' }}>
        {fr ? 'Indice des prix : combien coûte un box repas par portion ?' : 'Prijsindex: wat kost een maaltijdbox per portie?'}
      </h2>
      <p style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 12 }}>
        {fr ? `Vérifié le ${p.gecontroleerd} · mis à jour chaque mois` : `Gecontroleerd op ${p.gecontroleerd} · elke maand bijgewerkt`}
      </p>
      <p style={{ fontSize: 15, lineHeight: 1.7, color: '#374151', marginBottom: 16 }}>
        {fr
          ? `Livraison comprise, une semaine (2 personnes, 3 repas) coûte de ${eur(p.goedkoopste.weekprijs)} (${p.goedkoopste.naam}, ${SOORT_LABEL.fr[p.goedkoopste.soort].toLowerCase()}) à ${eur(p.duurste.weekprijs)} (${p.duurste.naam}).${p.goedkoopsteKoken && p.goedkoopsteKoken.slug !== p.goedkoopste.slug ? ` Le box à cuisiner le moins cher est ${p.goedkoopsteKoken.naam} : ${eur(p.goedkoopsteKoken.weekprijs)}.` : ''} Le prix médian par portion est de ${eur(p.mediaanAlles)}.`
          : `Inclusief bezorging kost een week (2 personen, 3 maaltijden) van ${eur(p.goedkoopste.weekprijs)} (${p.goedkoopste.naam}, ${SOORT_LABEL.nl[p.goedkoopste.soort].toLowerCase()}) tot ${eur(p.duurste.weekprijs)} (${p.duurste.naam}).${p.goedkoopsteKoken && p.goedkoopsteKoken.slug !== p.goedkoopste.slug ? ` De goedkoopste kookbox is ${p.goedkoopsteKoken.naam}: ${eur(p.goedkoopsteKoken.weekprijs)}.` : ''} De mediaanprijs per portie is ${eur(p.mediaanAlles)}.`}
      </p>
      <div style={{ overflowX: 'auto', background: 'white', border: '1px solid var(--rule)', borderRadius: 12 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th style={th}>#</th>
              <th style={th}>{fr ? 'Box repas' : 'Maaltijdbox'}</th>
              <th style={th}>{fr ? 'Type' : 'Soort'}</th>
              <th style={th}>{fr ? 'Par portion' : 'Per portie'}</th>
              <th style={th}>{fr ? 'Livraison' : 'Bezorging'}</th>
              <th style={th}>{fr ? `Semaine (${PORTIES_PER_WEEK} portions)` : `Week (${PORTIES_PER_WEEK} porties)`}</th>
              <th style={th}>{fr ? 'Wallonie' : 'Wallonië'}</th>
            </tr>
          </thead>
          <tbody>
            {p.rijen.map((r, i) => (
              <tr key={r.slug}>
                <td style={{ ...td, color: 'var(--muted)' }}>{i + 1}</td>
                <td style={{ ...td, fontWeight: 700 }}>
                  <Link href={`/aanbieder/${r.slug}`} style={{ color: 'var(--ink)', textDecoration: 'underline' }}>{r.naam}</Link>
                </td>
                <td style={td}>{SOORT_LABEL[fr ? 'fr' : 'nl'][r.soort]}</td>
                <td style={{ ...td, fontWeight: 700 }}>{eur(r.portie)}</td>
                <td style={td}>{r.bezorging === 0 ? (fr ? 'Gratuite' : 'Gratis') : eur(r.bezorging)}</td>
                <td style={td}>{eur(r.weekprijs)}</td>
                <td style={td}>{{ ja: fr ? 'Oui' : 'Ja', nee: fr ? 'Non' : 'Nee', deels: fr ? 'En partie' : 'Deels' }[r.wallonie]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul style={{ fontSize: 13, lineHeight: 1.8, color: '#4B5563', marginTop: 14, paddingLeft: 18 }}>
        {fr ? (
          <>
            <li>Prix indicatif par portion pour 2 personnes, sans réduction de bienvenue. Avec plus de personnes ou de repas, la portion revient souvent moins cher.</li>
            <li>La semaine = {PORTIES_PER_WEEK} portions (2 personnes, 3 repas) + livraison.</li>
            <li>La réduction de bienvenue ne vaut que pour les premières box des nouveaux clients et n’est donc pas reprise dans l’indice. Voir <Link href="/kortingscodes" style={{ color: '#1B4332', fontWeight: 600 }}>tous les codes promo</Link>.</li>
          </>
        ) : (
          <>
            <li>Richtprijs per portie voor 2 personen, zonder welkomstkorting. Met meer personen of maaltijden is een portie vaak goedkoper.</li>
            <li>Week = {PORTIES_PER_WEEK} porties (2 personen, 3 maaltijden) + bezorging.</li>
            <li>De welkomstkorting geldt alleen voor de eerste boxen van nieuwe klanten en zit dus niet in de index. Zie <Link href="/kortingscodes" style={{ color: '#1B4332', fontWeight: 600 }}>alle kortingscodes</Link>.</li>
          </>
        )}
      </ul>
    </section>
  );
}
