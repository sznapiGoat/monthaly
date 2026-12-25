const NB = String.fromCharCode(0xa0);

/** Česká a slovenská typografie: jednopísmenná předložka nebo spojka (a, i, k, o, s, u, v, z) nezůstane na konci
 *  řádku a číslo se neoddělí od jednotky ani od znaku ×. Dřív se nedělitelné mezery psaly do dat ručně. */
export function nbsp(text: string): string {
  return text
    .replace(/(?<=^|[\s(„"])([AaIiKkOoSsUuVvZz]) /g, `$1${NB}`)
    .replace(/(\d) (?=(?:m²|m|km|ks|t|Kč|€|%|×|dn[yůií]|den|deň|let|rok[yůov]*|týdn[yůi]|týždn[eiov]*|hod)(?!\p{L}))/gu, `$1${NB}`)
    .replace(/× (?=\d)/g, `×${NB}`);
}

/** `nbsp` na všechny texty v datech (do hloubky). Adresy, slugy a čísla neobsahují mezery, takže je nezmění. */
export function typoDeep<T>(value: T): T {
  if (typeof value === "string") return nbsp(value) as T;
  if (Array.isArray(value)) return value.map(typoDeep) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, typoDeep(v)])) as T;
  }
  return value;
}

/** Je v nadpisu slovo, které se na mobilu nevejde na řádek (třeba „Poľnohospodárske“)? Pak dostane menší písmo, slova se nedělí. */
export const hasLongWord = (text: unknown) => typeof text === "string" && /\p{L}{13,}/u.test(text);
