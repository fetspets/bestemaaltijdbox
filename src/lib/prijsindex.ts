// Prijsindex: prijs per portie van alle actieve maaltijdboxen.
// Alle cijfers komen uit src/lib/aanbieders.ts, zodat de maandelijkse audit
// ze bijwerkt door de aanbiedersdata aan te passen. Niets hier hardcoderen.
import type { Locale } from '@/i18n/routing';
import { aanbiedersVoor } from '@/lib/teksten';
import { berekenWeekprijs } from '@/lib/gidsen';
import { LAATST_GECONTROLEERD_ISO } from '@/lib/site';

export type BoxSoort = 'kookbox' | 'snel' | 'kant-en-klaar';

/** Soort box per aanbieder (redactioneel; prijzen staan in aanbieders.ts). Onbekend = kookbox. */
const SOORT: Record<string, BoxSoort> = {
  foodprepper: 'snel',
  factor: 'kant-en-klaar',
  'crowd-cooks': 'kant-en-klaar',
  foodmaker: 'kant-en-klaar',
};

export const PORTIES_PER_WEEK = 6; // 2 personen × 3 maaltijden

export interface PrijsindexRij {
  slug: string;
  naam: string;
  soort: BoxSoort;
  portie: number;
  bezorging: number;
  weekprijs: number;
  wallonie: 'ja' | 'nee' | 'deels';
  welkomst?: string;
}

const mediaan = (w: number[]) => {
  const s = [...w].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};

export function prijsindex(taal: Locale) {
  const rijen: PrijsindexRij[] = aanbiedersVoor(taal)
    .filter(a => a.status === 'active')
    .map((a): PrijsindexRij => {
      const bezorging = a.gratisBezorging ? 0 : (a.bezorgkosten ?? 0);
      return {
        slug: a.slug,
        naam: a.naam,
        soort: SOORT[a.slug] ?? 'kookbox',
        portie: a.prijsPerPortie,
        bezorging,
        weekprijs: berekenWeekprijs(a, PORTIES_PER_WEEK),
        wallonie: a.levergebied === 'heel-belgie' ? 'ja' : a.levergebied === 'gedeeltelijk' ? 'deels' : 'nee',
        welkomst: a.kortingsCode?.bedragKort,
      };
    })
    .sort((x, y) => x.weekprijs - y.weekprijs);

  const koken = rijen.filter(r => r.soort !== 'kant-en-klaar').map(r => r.portie);
  const klaar = rijen.filter(r => r.soort === 'kant-en-klaar').map(r => r.portie);
  return {
    rijen,
    // Rangschikking op weekprijs inclusief bezorging: dat is wat je echt betaalt.
    goedkoopste: rijen[0],
    duurste: rijen[rijen.length - 1],
    goedkoopsteKoken: rijen.find(r => r.soort !== 'kant-en-klaar'),
    mediaanAlles: mediaan(rijen.map(r => r.portie)),
    mediaanKoken: koken.length ? mediaan(koken) : undefined,
    mediaanKlaar: klaar.length ? mediaan(klaar) : undefined,
    gecontroleerd: new Date(`${LAATST_GECONTROLEERD_ISO}T12:00:00`).toLocaleDateString(taal === 'fr' ? 'fr-BE' : 'nl-BE', { day: 'numeric', month: 'long', year: 'numeric' }),
  };
}
