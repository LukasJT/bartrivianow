import { zones, type Locale } from '../data/regions.ts';
import type { Point } from './events.ts';
import type { Town } from './towns.ts';
import venueTowns from '../data/venue-towns.json' with { type: 'json' };

export interface SearchLocation {
  label: string;
  point: Point;
}

const key = (value:string) => value.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().trim();
const streetKey = (value:string) => key(value).replace(/[.,]/g,' ').replace(/\bst\b/g,'street')
  .replace(/\bave\b/g,'avenue').replace(/\brd\b/g,'road').replace(/\s+/g,' ').trim();
const supportedCities = [
  ['Toronto', 'ON', zones.gta[2], zones.gta[3]],
  ['Hamilton', 'ON', zones.horseshoe[2], zones.horseshoe[3]],
  ['Kitchener', 'ON', 43.4516, -80.4925],
  ['Waterloo', 'ON', 43.4643, -80.5204],
  ['London', 'ON', zones.london[2], zones.london[3]],
  ['Ottawa', 'ON', zones.ottawa[2], zones.ottawa[3]],
  ['Cornwall', 'ON', zones.cornwall[2], zones.cornwall[3]],
  ['Montréal', 'QC', zones.montreal[2], zones.montreal[3]],
  ['Thunder Bay', 'ON', zones.thunderbay[2], zones.thunderbay[3]],
  ['Sudbury', 'ON', zones.sudbury[2], zones.sudbury[3]],
  ['North Bay', 'ON', zones.northbay[2], zones.northbay[3]],
  ['Timmins', 'ON', zones.timmins[2], zones.timmins[3]],
  ['Barrie', 'ON', zones.simcoe[2], zones.simcoe[3]],
  ['Peterborough', 'ON', zones.kawarthas[2], zones.kawarthas[3]],
  ['Kingston', 'ON', zones.kingston[2], zones.kingston[3]],
  ['Sarnia', 'ON', zones.sarnia[2], zones.sarnia[3]],
  ['Petrolia', 'ON', 42.8821, -82.1513],
  ['Windsor', 'ON', zones.windsor[2], zones.windsor[3]],
  ['Tecumseh', 'ON', 42.3111, -82.8831],
  ['Emeryville', 'ON', 42.2989, -82.7572],
  ['Harrow', 'ON', 42.0334, -82.9165],
  ['Buffalo', 'NY', zones.buffalo[2], zones.buffalo[3]],
  ['Williamsville', 'NY', 42.9639, -78.7378],
  ['Amherst', 'NY', 42.9784, -78.7998],
  ['Stratford', 'ON', zones.stratford[2], zones.stratford[3]],
  ['Orillia', 'ON', 44.6082, -79.4197],
  ['Collingwood', 'ON', 44.5010, -80.2169],
  ['Belleville', 'ON', 44.1628, -77.3832],
  ['Cobourg', 'ON', 43.9598, -78.1652],
  ['Rochester', 'NY', zones.rochester[2], zones.rochester[3]],
  ['Syracuse', 'NY', zones.centralny[2], zones.centralny[3]],
  ['Albany', 'NY', zones.capitalny[2], zones.capitalny[3]],
  ['Ithaca', 'NY', zones.fingerlakes[2], zones.fingerlakes[3]],
  ['White Plains', 'NY', zones.hudsonvalley[2], zones.hudsonvalley[3]],
  ['Saratoga Springs', 'NY', 43.0831, -73.7851],
  ['Utica', 'NY', 43.1009, -75.2327],
  ['Glens Falls', 'NY', 43.3095, -73.6434],
  ['Winnipeg', 'MB', zones.winnipeg[2], zones.winnipeg[3]],
  ['Val-des-Monts', 'QC', 45.6500, -75.6667],
  ['Boisbriand', 'QC', 45.6129, -73.8389],
  ['Whitehorse', 'YT', zones.whitehorse[2], zones.whitehorse[3]],
  ['Charlottetown', 'PE', zones.pei[2], zones.pei[3]],
  ['Summerside', 'PE', 46.3934, -63.7902],
  ['Moncton', 'NB', zones.moncton[2], zones.moncton[3]],
  ['Saint John', 'NB', zones.saintjohn[2], zones.saintjohn[3]],
  ['Halifax', 'NS', zones.halifax[2], zones.halifax[3]],
  ['Dartmouth', 'NS', 44.6713, -63.5772],
  ['Sydney', 'NS', zones.capebreton[2], zones.capebreton[3]],
  ['Calgary', 'AB', zones.calgary[2], zones.calgary[3]],
  ['Edmonton', 'AB', zones.edmonton[2], zones.edmonton[3]],
  ['Red Deer', 'AB', zones.reddeer[2], zones.reddeer[3]],
  ['Fort McMurray', 'AB', zones.fortmcmurray[2], zones.fortmcmurray[3]],
  ['Brooks', 'AB', zones.brooks[2], zones.brooks[3]],
  ['Airdrie', 'AB', 51.2917, -114.0144],
  ['Sherwood Park', 'AB', 53.5413, -113.2958],
  ['St. Albert', 'AB', 53.6305, -113.6256],
  ['Leduc', 'AB', 53.2594, -113.5492],
  ['Lethbridge', 'AB', zones.lethbridge[2], zones.lethbridge[3]],
  ['Vancouver', 'BC', zones.vancouver[2], zones.vancouver[3]],
  ['Surrey', 'BC', 49.1913, -122.849],
  ['Burnaby', 'BC', 49.2488, -122.9805],
  ['New Westminster', 'BC', 49.2057, -122.911],
  ['North Vancouver', 'BC', 49.3200, -123.0724],
  ['Abbotsford', 'BC', zones.fraservalley[2], zones.fraservalley[3]],
  ['Langley', 'BC', 49.1044, -122.6604],
  ['Victoria', 'BC', zones.victoria[2], zones.victoria[3]],
  ['Courtenay', 'BC', zones.comoxvalley[2], zones.comoxvalley[3]],
  ['Kamloops', 'BC', zones.kamloops[2], zones.kamloops[3]],
  ['Kelowna', 'BC', zones.okanagan[2], zones.okanagan[3]],
  ['Penticton', 'BC', 49.4991, -119.5937],
  ['Prince George', 'BC', zones.princegeorge[2], zones.princegeorge[3]],
  ['Squamish', 'BC', zones.seatosky[2], zones.seatosky[3]],
  ['Fernie', 'BC', zones.elkvalley[2], zones.elkvalley[3]],
  ['Chilliwack', 'BC', 49.1579, -121.9515],
  ['Vernon', 'BC', 50.267, -119.272],
  ['West Kelowna', 'BC', 49.8625, -119.5833],
  ['Coquitlam', 'BC', 49.2838, -122.7932],
  ['Campbell River', 'BC', zones.campbellriver[2], zones.campbellriver[3]],
  ['Whistler', 'BC', 50.1163, -122.9574],
  ['Regina', 'SK', zones.regina[2], zones.regina[3]],
  ['Saskatoon', 'SK', zones.saskatoon[2], zones.saskatoon[3]],
  ['Fort Frances', 'ON', zones.rainyriver[2], zones.rainyriver[3]],
  ['Sault Ste. Marie', 'ON', zones.sault[2], zones.sault[3]],
  ['Saguenay', 'QC', zones.saguenay[2], zones.saguenay[3]],
  ['Saint-Georges', 'QC', zones.beauce[2], zones.beauce[3]],
  ['Shawinigan', 'QC', zones.mauricie[2], zones.mauricie[3]],
] as const;

// Every other town with a pinned venue, centred on its venues (generated by `node tools/catalog.ts towns`).
const otherTowns = (venueTowns as Town[]).filter(([name, code])=>
  !supportedCities.some(([city, province])=>key(city)===key(name)&&province===code));

export const citySuggestions = [...supportedCities, ...otherTowns].map(([name, province]) => name+', '+province);
// Geocoder categories for populated places, e.g. "City", "Urban Community", "Unincorporated area", "Locality".
const locality = /(?:city|ville|town|municipal|village|community|communaut|hamlet|hameau|populated|lieu habit|suburb|quartier|neighbou|arrondissement|borough|unincorporated|non organis|locality|localit|urban|settlement)/i;

export async function findLocations(query:string, lang:Locale, signal:AbortSignal):Promise<SearchLocation[]> {
  const [city, province] = key(query).split(',').map(part=>part.trim());
  const local = supportedCities.find(([name, code])=>key(name)===city&&(!province||key(code)===province));
  if (local) return [{label:local[0]+', '+local[1],point:[local[2],local[3]]}];
  const towns = otherTowns.filter(([name, code])=>key(name)===city&&(!province||key(code)===province));
  if (towns.length) return towns.map(([name, code, lat, lng])=>({label:name+', '+code,point:[lat,lng]}));

  const addressNumber = /^\d+\b/.exec(query)?.[0];
  const provider = new URL('https://geolocator.api.geo.ca/');
  provider.search = new URLSearchParams({q:query, lang, keys:addressNumber?'locate,nominatim':'geonames,locate,nominatim'}).toString();
  const response = await fetch(provider, {signal, referrerPolicy:'no-referrer'});
  if (!response.ok) throw new Error('Location lookup unavailable');
  const raw:unknown = await response.json();
  if (!Array.isArray(raw)) throw new Error('Invalid geolocator response');

  const candidates:SearchLocation[] = [];
  for (const item of raw) {
    if (typeof item?.name!=='string'||typeof item.category!=='string'
        ||!Number.isFinite(item.lat)||!Number.isFinite(item.lng)
        ||Math.abs(item.lat)>90||Math.abs(item.lng)>180) continue;
    if (addressNumber ? !new RegExp('^'+addressNumber+'\\b').test(item.name)
      : !locality.test(item.category)) continue;
    if (!addressNumber && !key(item.name).startsWith(city)) continue;
    const name:string = item.name;
    const region = typeof item.province==='string' ? item.province : '';
    const label = region&&!key(name).includes(key(region)) ? name+', '+region : name;
    candidates.push({label, point:[item.lat,item.lng]});
  }
  const street = streetKey(query.split(',')[0]);
  const exactStreet = addressNumber && candidates.filter(option=>streetKey(option.label).startsWith(street+' '));
  const results:SearchLocation[] = [];
  for (const option of exactStreet&&exactStreet.length?exactStreet:candidates) {
    if (results.some(result=>key(result.label)===key(option.label)
        ||(Math.abs(result.point[0]-option.point[0])<.001&&Math.abs(result.point[1]-option.point[1])<.001))) continue;
    results.push(option);
    if (results.length===5) break;
  }
  return results;
}
