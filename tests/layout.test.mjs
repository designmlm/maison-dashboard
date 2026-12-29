/** Minimal DOM/Hass stubs, for component logic only; no CSS/rendering assertions. */
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
class Element {
  constructor(){this.nodes=[];this.attrs={};this.classList={toggle:(key,v)=>this.attrs[key]=v};}
  attachShadow(){return this.shadowRoot=new Shadow();}
  append(child){this.nodes.push(child);}
  setAttribute(k,v){this.attrs[k]=v;}
}
class Shadow extends Element {
  set innerHTML(v){this.elements={};for(const k of ['main','h1','.brand p','.clock','.clock p','time','.header-slot','.grid'])this.elements[k]=new Element();}
  querySelector(k){return this.elements[k];}
}
globalThis.HTMLElement=Element;
globalThis.document={createElement:()=>new Element()};
globalThis.window={};
const registry=new Map();
globalThis.customElements={get:n=>registry.get(n),define:(n,c)=>registry.set(n,c)};
const normal=async()=>({createCardElement(c){if(c.type==='fail-test')throw Error('test failure');return new Element();}});
window.loadCardHelpers=normal;
await import('../www/maison-layout.js');
const Cls=registry.get('maison-layout');
const el=new Cls();
const Rail=registry.get('maison-scene-rail');
assert.throws(()=>new Rail().setConfig({initial:'invalid'}),/initial/);
const c=JSON.parse(await readFile(new URL('./demo-config.json',import.meta.url)));
assert.throws(()=>el.setConfig({columns:[]}),/three/);
assert.throws(()=>el.setConfig({...c,header_cards:[{}]}),/header_cards/);
assert.throws(()=>el.setConfig({...c,time_zone:'Invalid/Zone'}),RangeError);
assert.throws(()=>el.setConfig({...c,layout:'typo'}),/flow or bento/);
for (const layout of [undefined,'flow']) {
  el.setConfig({...c,layout});await el.ready;
  assert.equal(el.shadowRoot.querySelector('main').attrs.bento,false);
}
el.setConfig({...c,columns:[c.columns[0].concat({type:'markdown'}),...c.columns.slice(1)]});
await el.ready;
assert.equal(el.shadowRoot.querySelector('main').attrs.bento,false);
assert.equal(el.childrenHA.length,8);
el.hass={version:1};el.setConfig(c);await el.ready;
assert.equal(el.shadowRoot.querySelector('main').attrs.bento,true);
assert.equal(el.childrenHA.length,7);
assert.deepEqual(el.shadowRoot.querySelector('.grid').nodes.map(x=>x.nodes.length),[2,2,2]);
assert(el.childrenHA.every(x=>x.hass.version===1));
el.hass={version:2};assert(el.childrenHA.every(x=>x.hass.version===2));
assert(el.shadowRoot.querySelector('time').textContent.length);
el.setConfig({...c,title:'<unsafe>',contrast:true,show_clock:false});await el.ready;
assert.equal(el.shadowRoot.querySelector('h1').textContent,'<unsafe>');
assert.equal(el.shadowRoot.querySelector('main').attrs.contrast,true);
assert.equal(el.shadowRoot.querySelector('.clock').hidden,true);
el.setConfig({...c,columns:[[{type:'fail-test'}],...c.columns.slice(1)]});await el.ready;
assert.equal(el.childrenHA.length,5);
assert.match(el.shadowRoot.querySelector('.grid').nodes[0].nodes[0].nodes[0].textContent,/test failure/);
let resolve;
window.loadCardHelpers=()=>new Promise(r=>resolve=r);
el.setConfig(c);const old=el.ready;
window.loadCardHelpers=normal;el.setConfig(c);await el.ready;resolve(await normal());await old;
assert.equal(el.childrenHA.length,7);
el.connectedCallback();assert(el.timer);el.disconnectedCallback();assert.equal(el.timer,null);
console.log('PASS: layout validation, child creation/order, hass propagation, local clock, contrast, safe text, error isolation, stale mount, timer cleanup (mock DOM).');
