import { actieveActie, type WelkomstVervanging } from './acties';

// Loopt er een HelloFresh-actie met een andere welkomstkorting (bv. KitchenAid:
// tot €65 i.p.v. €70), dan worden alle teksten van de site tijdens de looptijd
// aangepast: bedragen, verdeling over box 1-3 en geldigheid in dagen. De
// bron-teksten blijven de gewone welkomstkorting beschrijven, zodat alles na
// de actie vanzelf terugvalt.
//
// Alle "€70" op de site gaan over de HelloFresh-welkomstkorting en losse
// "€45" over Foodprepper (3 × €15). Daarom wordt €45 alleen vervangen als deel
// van de reeks 45-15-10, nooit alleen.

const SP = '[ \\u00a0\\u202f]';

function maakVervangingen(w: WelkomstVervanging): Array<[RegExp, string | ((...m: string[]) => string)]> {
  const [o1, o2, o3] = w.verdeling.oud;
  const [n1, n2, n3] = w.verdeling.nieuw;
  const geenGetal = '(?![\\d,.]?\\d)';
  return [
    // NL: €45 … €15 … €10
    [new RegExp(`€(${SP}?)${o1}${geenGetal}([^€]{1,40}?)€(${SP}?)${o2}${geenGetal}([^€]{1,40}?)€(${SP}?)${o3}${geenGetal}`, 'g'),
      (_m, s1, t1, s2, t2, s3) => `€${s1}${n1}${t1}€${s2}${n2}${t2}€${s3}${n3}`],
    // FR: 45 € … 15 € … 10 €
    [new RegExp(`(?<![\\d,.])${o1}(${SP}?€[^€]{1,40}?)(?<![\\d,.])${o2}(${SP}?€[^€]{1,40}?)(?<![\\d,.])${o3}(?=${SP}?€)`, 'g'),
      (_m, t1, t2) => `${n1}${t1}${n2}${t2}${n3}`],
    // FR zonder € tussen: "45 €, 15 € puis 10 €" valt al onder het vorige.
    [new RegExp(`€(${SP}?)${w.totaal.oud}${geenGetal}`, 'g'), (_m, s) => `€${s}${w.totaal.nieuw}`],
    [new RegExp(`(?<![\\d,.])${w.totaal.oud}(${SP}?€)`, 'g'), (_m, s) => `${w.totaal.nieuw}${s}`],
    [new RegExp(`(?<!\\d)${w.dagen.oud} (dagen|jours)`, 'g'), (_m, d) => `${w.dagen.nieuw} ${d}`],
  ];
}

/** De vervanging van de lopende HelloFresh-actie, of undefined. */
function lopendeVervanging(now: Date = new Date()): WelkomstVervanging | undefined {
  return actieveActie('hellofresh', now)?.welkomstkorting;
}

/** Past één tekst aan aan de lopende HelloFresh-actie (anders ongewijzigd). */
export function hfTekst(tekst: string, now: Date = new Date()): string {
  const w = lopendeVervanging(now);
  return w ? vervang(tekst, w) : tekst;
}

function vervang(tekst: string, w: WelkomstVervanging): string {
  let uit = tekst;
  for (const [re, door] of maakVervangingen(w)) uit = uit.replace(re, door as (...m: string[]) => string);
  return uit;
}

function diep<T>(waarde: T, w: WelkomstVervanging): T {
  if (typeof waarde === 'string') return vervang(waarde, w) as T;
  if (Array.isArray(waarde)) return waarde.map(v => diep(v, w)) as T;
  if (waarde && typeof waarde === 'object' && Object.getPrototypeOf(waarde) === Object.prototype) {
    const uit: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(waarde)) uit[k] = diep(v, w);
    return uit as T;
  }
  return waarde;
}

// Cache per bronobject: de deep-map over alle blogteksten is niet gratis.
const cache = new WeakMap<object, { sleutel: string; waarde: unknown }>();

/**
 * Past alle tekstvelden in `data` aan aan de lopende HelloFresh-actie. Zonder
 * actie met afwijkende welkomstkorting krijg je exact hetzelfde object terug.
 */
export function hfData<T>(data: T, now: Date = new Date()): T {
  const w = lopendeVervanging(now);
  if (!w || !data || typeof data !== 'object') return data;
  const sleutel = JSON.stringify(w);
  const hit = cache.get(data as object);
  if (hit && hit.sleutel === sleutel) return hit.waarde as T;
  const waarde = diep(data, w);
  cache.set(data as object, { sleutel, waarde });
  return waarde;
}
