import type { Catalog } from './events.ts';

/** [town, province code, latitude, longitude] */
export type Town = [string, string, number, number];

/**
 * Search centres for every town that has a pinned venue: the mean of that town's venue pins.
 * Lets a typed town resolve without the geocoder (which misses US towns and some Canadian ones).
 */
export function venueTowns(catalog:Pick<Catalog,'venues'>):Town[] {
  const groups=new Map<string,{city:string,province:string,points:[number,number][]}>();
  for (const venue of catalog.venues) {
    if (!venue.point) continue;
    const id=venue.city+'|'+venue.province;
    const group=groups.get(id)??{city:venue.city,province:venue.province,points:[]};
    group.points.push(venue.point);
    groups.set(id,group);
  }
  const round=(n:number)=>Math.round(n*1e4)/1e4;
  return [...groups.values()]
    .map(({city,province,points}):Town=>[city,province,
      round(points.reduce((sum,p)=>sum+p[0],0)/points.length),
      round(points.reduce((sum,p)=>sum+p[1],0)/points.length)])
    .sort((a,b)=>a[1].localeCompare(b[1])||a[0].localeCompare(b[0]));
}
