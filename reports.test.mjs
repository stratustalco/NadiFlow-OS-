import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync } from 'node:fs';
import { webcrypto } from 'node:crypto';
import { mapPath } from './basemap.mjs';

const source = readFileSync(new URL('./device-reports.js', import.meta.url), 'utf8');
const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
const model = html.slice(html.indexOf('const MODEL ='), html.indexOf('const glyphs='));
function fixture() {
  const store = new Map();
  const ctx = vm.createContext({crypto:webcrypto, structuredClone,
    localStorage:{ getItem:k=>store.get(k) || null, setItem:(k,v)=>store.set(k,v)}});
  const reports = vm.runInContext(source + '\ndeviceReports', ctx);
  const pilot = vm.runInContext(model + '\nMODEL', ctx);
  const create = () => reports.update({type:'report',title:'Training observation',category:pilot.domains[0],
    locality:'Practice area',note:'Fictional site observation',place:0,ownerId:'forged'},pilot).result;
  const remove = r => reports.update({type:'delete', id:r.id,version:r.version},pilot);
  return {reports,pilot,store,create,remove};
}
test('only the owning account can delete a submitted report, including after workflow changes', () => {
  const {reports,pilot,store,create,remove}=fixture();
  reports.open('alice');
  const r=create();
  assert.equal(r.ownerId,'account:alice');
  const changed=reports.update({type:'advance',id:r.id,version:1,note:'Verified fictional report'},pilot).result;
  assert.throws(()=>remove(r),/changed/);
  const saved=store.get(reports.key);
  reports.open('bob');
  store.set(reports.key,saved); // Even if the record is visible to this account.
  assert.equal(reports.owns(changed),false);
  assert.throws(()=>remove(changed),/owner/);
  assert.equal(store.get(reports.key),saved);
  reports.open('alice');
  assert.equal(remove(changed).records.some(x=>x.id===r.id),false);
  assert.throws(()=>remove(changed),/owner/);
});
test('guest reports survive reload; fixtures and unowned legacy guest submissions cannot be deleted', () => {
  const {reports,pilot,store,create,remove}=fixture();
  reports.open(null);
  const r=create();
  reports.open(null);
  assert.ok(reports.owns(r));
  assert.throws(()=>remove(pilot.seed()[0]),/owner/);
  const records=JSON.parse(store.get(reports.key));
  delete records.at(-1).ownerId;
  store.set(reports.key,JSON.stringify(records));
  assert.throws(()=>remove(r),/owner/);
  reports.open('legacy-account');
  store.set(reports.key,JSON.stringify(records));
  assert.equal(remove(r).records.length,pilot.seed().length);
});
test('map requests are limited to supported styles and valid coordinates', () => {
  const path=q=>mapPath(new URLSearchParams(q));
  assert.ok(path('kind=national').endsWith('960x420@2x'));
  for(const kind of ['hybrid','satellite','dark']) assert.ok(path({kind,z:'3',x:'5',y:'2'}).endsWith('/3/5/2'));
  for(const q of ['kind=dark&z=3&x=8&y=0','kind=invalid&z=1&x=1&y=0','kind=dark','kind=dark&z=-1&x=0&y=0']) assert.equal(path(q),null);
});
