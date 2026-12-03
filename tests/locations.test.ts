import {test} from 'node:test';
import assert from 'node:assert/strict';
import {citySuggestions,findLocations} from '../src/lib/locations.ts';

test('new Ontario and New York cities resolve without a geocoder request',async()=>{
 // An aborted signal would reject a network request; built-in centres remain available offline.
 const signal=AbortSignal.abort();
 for(const city of ['Barrie, ON','Peterborough, ON','Kingston, ON','Sarnia, ON','Windsor, ON','Buffalo, NY','Williamsville, NY','Amherst, NY','Stratford, ON','Orillia, ON','Collingwood, ON','Belleville, ON','Cobourg, ON','Rochester, NY','Syracuse, NY','Albany, NY','Ithaca, NY','White Plains, NY','Saratoga Springs, NY','Utica, NY','Glens Falls, NY','Winnipeg, MB','Val-des-Monts, QC','Boisbriand, QC','Whitehorse, YT','Charlottetown, PE','Summerside, PE','Moncton, NB','Saint John, NB','Halifax, NS','Dartmouth, NS','Sydney, NS','Calgary, AB','Edmonton, AB','Red Deer, AB','Fort McMurray, AB','Brooks, AB','Airdrie, AB','Sherwood Park, AB','St. Albert, AB','Leduc, AB','Lethbridge, AB','Vancouver, BC','Surrey, BC','Burnaby, BC','New Westminster, BC','North Vancouver, BC','Abbotsford, BC','Langley, BC','Victoria, BC','Courtenay, BC','Kamloops, BC','Kelowna, BC','Penticton, BC','Prince George, BC','Squamish, BC','Fernie, BC','Chilliwack, BC','Vernon, BC','West Kelowna, BC','Coquitlam, BC','Campbell River, BC','Whistler, BC','Regina, SK','Saskatoon, SK','Fort Frances, ON','Sault Ste. Marie, ON','Cornwall, ON','Saguenay, QC','Saint-Georges, QC','Shawinigan, QC']){
  assert.ok(citySuggestions.includes(city));
  const hits=await findLocations(city,'en',signal);
  assert.equal(hits.length,1);
  assert.equal(hits[0].label,city);
  assert.ok(hits[0].point.every(Number.isFinite));
 }
 const [buffalo]=await findLocations('buffalo','fr',signal);
 assert.equal(buffalo.label,'Buffalo, NY');
});
