/** A standalone layout shell adapted from the supplied wall-panel design.
 * No entity lookup, service calls, private paths or feature-card dependencies.
 */
const CSS = `
:host{display:block;container-type:inline-size}
*{box-sizing:border-box;min-width:0}
main{
 --gap:14px;--pad:16px;--ink:#fff8ea;--muted:#fff2df;--gold:#f3c36f;
 --maison-accent:var(--gold);--maison-accent-ink:#3f2c17;
 --maison-control-on:#d7a553;--maison-control-on-edge:#ffdfab;
 --maison-control-off:#8a735c;--maison-control-off-edge:#ddc7aa;
 --maison-control-soft:#fff3dc26;--maison-control-rail:#63493229;
 --maison-control-radius:999px;
 --primary-color:var(--maison-accent);--accent-color:var(--maison-accent);
 --state-active-color:var(--maison-accent);--ha-color-fill-primary-loud-resting:var(--maison-accent);
 --ha-color-on-primary-loud:var(--maison-accent-ink);
 --switch-checked-color:var(--maison-control-on);
 --switch-checked-track-color:var(--maison-control-on);
 --switch-checked-button-color:#fff;
 --switch-unchecked-track-color:var(--maison-control-off);
 --switch-unchecked-button-color:#fff;
 --wash:linear-gradient(135deg,#cab291,#bfa788 56%,#b39a7d);
 --glint:radial-gradient(ellipse at 80% 3%,#fff3d23d,transparent 68%);
 --background:linear-gradient(135deg,#bca88d,#ad967c 53%,#9a846f);
 --shadow:inset 0 0 0 1px #fff1d744,inset 0 1px 2px #fff6e459,0 7px 17px -10px #51372068;
 --grain:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='grain' x='0' y='0' width='100%25' height='100%25' color-interpolation-filters='sRGB'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.78' numOctaves='3' seed='7' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .24 0 0 0 0 .16 0 0 0 0 .10 .075 .145 .03 0 -.07'/%3E%3C/filter%3E%3Cpath fill='%23fff' filter='url(%23grain)' d='M0 0h180v180H0z'/%3E%3C/svg%3E");
 color:var(--ink);background:var(--background);min-height:100dvh;
 font:400 14px/1.4 MaisonDMSans,system-ui,sans-serif;text-shadow:0 1px 2px #4a2f1c66;
 display:flex;flex-direction:column;justify-content:center;padding:12px 1.4%;
 --primary-text-color:var(--ink);--secondary-text-color:var(--muted);
 --ha-color-text-primary:var(--ink);--ha-color-text-secondary:var(--muted);
}
.wrap{width:100%;max-width:1490px;margin:auto}
header{display:grid;grid-template-columns:1fr minmax(0,min(58%,735px)) 1fr;gap:var(--gap);align-items:center;margin-bottom:20px}
.brand{display:flex;align-items:center;gap:12px}
.brandmark{display:grid;place-items:center;width:48px;height:48px;border-radius:12px;background:var(--gold);color:#3f2c17;font-size:26px;text-shadow:none;flex:none}
h1,time{font-size:35px;line-height:1;letter-spacing:-.065em;font-weight:600;margin:0}
time{font-size:34px;font-weight:300}.clock{text-align:right}
p{margin:3px 0 0;color:var(--muted)}
.header-slot{display:flex;gap:4px;align-items:center;flex-wrap:wrap;justify-content:center;border-radius:50px;background:#eee0ca32;padding:5px 8px}
.header-slot:empty{background:transparent}
.header-slot:where(:has(>maison-scene-rail)){background:#63493229;padding:5px 6px}
@container(max-width:540px){.header-slot:where(:has(>maison-scene-rail)){border-radius:24px;padding:4px}}
.header-slot>*{flex:1}
.grid{display:grid;grid-template-columns:1.08fr 1fr .92fr;gap:var(--gap);align-items:start}
.col{display:flex;flex-direction:column;gap:var(--gap)}
article{border-radius:24px;padding:var(--pad);background:var(--grain),var(--wash);box-shadow:var(--shadow)}
article.feature{background:var(--grain),var(--glint),var(--wash)}
article,.header-slot{--ha-card-background:transparent;--card-background-color:transparent;--ha-card-box-shadow:none;--ha-card-border-width:0px}
article>*,.header-slot>*{display:block}
.error{color:inherit;overflow-wrap:anywhere}
:where(button,a,input,select,textarea):focus-visible{outline:2px solid #442f20;outline-offset:2px}
main.contrast{--ink:#fff8ea;--muted:#fff2df;--wash:linear-gradient(135deg,#69503c,#5d4736);--glint:none;--background:linear-gradient(135deg,#69503c,#5d4736)}
main.contrast .header-slot{background:#5d4736}
@media(prefers-contrast:more){main{--ink:#fff8ea;--muted:#fff2df;--wash:linear-gradient(135deg,#69503c,#5d4736);--glint:none;--background:linear-gradient(135deg,#69503c,#5d4736)}.header-slot{background:#5d4736}}
@media(prefers-reduced-motion:reduce){*{scroll-behavior:auto!important}}
@container(max-width:1180px){main{--pad:13px;--gap:10px;font-size:13px}header{margin-bottom:14px}}
@container(max-width:1030px){main{--pad:10px;font-size:12px}}
@container(max-width:880px){main{padding:16px;justify-content:start;--pad:14px;font-size:14px}.wrap{margin:0 auto}header{grid-template-columns:1fr 1fr}.header-slot{grid-area:2/1/3/3}.header-slot:empty{display:none}.grid{grid-template-columns:1fr 1fr}.col:last-child{grid-column:1/-1;display:grid;grid-template-columns:1fr 1fr}}
@container(max-width:710px){.grid,.col:last-child{grid-template-columns:1fr}main{padding:10px;font-size:13px}.brand{gap:6px}.brandmark{width:39px;height:39px}h1,time{font-size:26px}.clock p{font-size:12px}}
@container(max-width:385px){main{--pad:10px;font-size:12px}}
@container(min-width:1181px){main{padding-block:12px 34px}.col:first-child{gap:16px}}
/* Pair the first two columns without changing DOM or keyboard order. */
@supports (grid-template-rows:subgrid){
 @container (width > 710px){
  .bento .grid{align-items:stretch}
  .bento .col:nth-child(-n+2){display:grid;grid-row:1/3;grid-template-rows:subgrid;gap:var(--gap)}
  .bento article{overflow-wrap:anywhere}
 }
 @container (width > 880px){
  main.bento{padding-block:12px;min-height:0;justify-content:start}
  .bento .wrap{display:flex;flex-direction:column;min-height:max(680px,calc(100dvh - var(--header-height,0px) - 24px))}
  .bento header{flex:none;margin-bottom:var(--gap)}
  .bento .grid{flex:1 0 480px;min-height:0;grid-template-rows:minmax(0,13fr) minmax(0,7fr)}
  .bento .col{min-height:0}
  .bento .col:last-child{display:grid;grid-row:1/3;grid-template-rows:minmax(0,1.15fr) minmax(0,1fr)}
  .bento article{min-height:0;overflow:auto;scrollbar-width:thin}
 }
}
`;
const fontURL = new URL('./dm-sans.woff2', import.meta.url);
if (typeof FontFace === 'function' && document.fonts) {
  const face = new FontFace('MaisonDMSans', `url("${fontURL.href}")`, {weight:'100 900'});
  face.load().then(f => document.fonts.add(f)).catch(() => {});
}

// The sample rail deliberately keeps all state in this card instance.
const scenes = [
  ['morning','Good Morning','M2 17h20M6 21h12M6 17a6 6 0 0 1 12 0M12 2v5m-3-3 3-3 3 3M3 9l2 2m16-2-2 2'],
  ['day','Day','M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1'],
  ['evening','Evening','M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z'],
  ['off','Lights off','M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8ZM9 20h6m-4 2h2'],
  ['holidays','Holidays','M5 6h14a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2ZM9 6V3h6v3M8 6v15m8-15v15']
];

class MaisonSceneRail extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
  }
  setConfig(config) {
    const initial=config.initial ?? 'evening';
    if (!scenes.some(([key])=>key===initial && key!=='holidays')) {
      throw new Error('Scene preview initial must be morning, day, evening or off.');
    }
    this.preset=initial;
    this.away=false;
    this.shadowRoot.innerHTML=`
      <style>
        :host{display:block;container-type:inline-size}
        .rail{display:flex;gap:4px}
        button{display:flex;flex:1;align-items:center;justify-content:center;gap:6px;min-width:0;
          min-height:44px;padding:4px;border:0;border-radius:99px;background:transparent;
          color:inherit;font:inherit;font-weight:600;line-height:1.15;text-shadow:inherit;cursor:pointer}
        button:first-child{flex:1.42}
        button:nth-child(2){flex:.72}
        svg{width:18px;height:18px;flex:none}
        button:enabled:hover{background:#ffffff21}
        button[aria-pressed=true],button[aria-pressed=true]:hover{
          background:var(--maison-accent,#f3c36f);color:var(--maison-accent-ink,#3f2c17);
          text-shadow:none;box-shadow:inset 0 1px 0 #fff6}
        button:focus-visible{outline:2px solid #fff;outline-offset:1px;box-shadow:inset 0 0 0 2px #402809}
        button:disabled{opacity:.62;cursor:default}
        @container(max-width:600px){button{font-size:12px;gap:3px}svg{width:15px;height:15px}}
        @container(max-width:480px){svg{display:none}.rail{gap:2px}button{padding:3px 1px;font-size:clamp(11px,3.3cqw,13px)}}
        @container(max-width:300px){.rail{display:grid;grid-template-columns:repeat(6,1fr)}
          button{grid-column:span 2;font-size:12px}button:nth-child(n+4){grid-column:span 3}}
      </style>
      <div class="rail" role="group" aria-label="Scene preview" title="Preview only · No devices are controlled">
        ${scenes.map(([key,label,path])=>`<button type="button" value="${key}">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>
          <span>${label}</span></button>`).join('')}
      </div>`;
    this.buttons=this.shadowRoot.querySelectorAll('button');
    for (const button of this.buttons) {
      button.onclick=()=>{
        if (button.value==='holidays') this.away=!this.away;
        else this.preset=button.value;
        this.paint();
      };
    }
    this.paint();
  }
  paint() {
    for (const button of this.buttons) {
      button.disabled=this.away && button.value!=='holidays';
      button.setAttribute('aria-pressed',String(button.value===(this.away?'holidays':this.preset)));
    }
  }
}
if(!customElements.get('maison-scene-rail'))customElements.define('maison-scene-rail',MaisonSceneRail);

class MaisonLayout extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this.childrenHA = [];
    this.generation = 0;
  }
  setConfig(config) {
    if (!Array.isArray(config.columns) || config.columns.length !== 3 ||
        config.columns.some(c => !Array.isArray(c) || !c.length || c.some(x => !x || typeof x.type !== 'string'))) {
      throw new Error('Maison layout requires exactly three non-empty arrays of card configurations.');
    }
    if (config.header_cards !== undefined && (!Array.isArray(config.header_cards) ||
        config.header_cards.some(x=>!x || typeof x.type!=='string'))) throw new Error('header_cards must be an array of card configurations.');
    if (config.layout !== undefined && !['flow','bento'].includes(config.layout)) {
      throw new Error('Maison layout must be flow or bento.');
    }
    const tz = config.time_zone;
    new Intl.DateTimeFormat(config.locale||undefined,tz===undefined?{}:{timeZone:tz}).format();
    this.config = config;
    this.render();
  }
  render() {
    const version = ++this.generation;
    this.childrenHA = [];
    this.shadowRoot.innerHTML = `<style>${CSS}</style><main><div class="wrap"><header><div class="brand"><div class="brandmark" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 10 12 2l9 8v11h-7v-7h-4v7H3Z"/></svg></div><div><h1></h1><p></p></div></div><div class="header-slot"></div><div class="clock"><time></time><p></p></div></header><div class="grid"></div></div></main>`;
    const q=s=>this.shadowRoot.querySelector(s);
    q('main').classList.toggle('contrast',this.config.contrast===true);
    const bento=this.config.layout==='bento' && this.config.columns.every(cards=>cards.length===2);
    q('main').classList.toggle('bento',bento);
    q('h1').textContent=this.config.title ?? 'Maison';
    q('.brand p').textContent=this.config.subtitle ?? 'Home controls';
    q('.clock').hidden=this.config.show_clock===false;
    this.tick();
    const mounts=[];
    for (const card of this.config.header_cards??[]) mounts.push([q('.header-slot'),card]);
    for (const [i,cards] of this.config.columns.entries()) {
      const col=document.createElement('section');col.className='col';
      col.setAttribute('aria-label',`Column ${i+1}`);q('.grid').append(col);
      for(const [j,card] of cards.entries()){
        const surface=document.createElement('article');
        if(i===0&&j===0)surface.className='feature';
        col.append(surface);mounts.push([surface,card]);
      }
    }
    this.ready=this.mount(mounts,version);
  }
  async mount(mounts,version) {
    let helpers;
    try {
      if(typeof window.loadCardHelpers!=='function')throw new Error('Home Assistant card helpers are unavailable.');
      helpers=await window.loadCardHelpers();
    } catch(error) {
      if(version===this.generation)this.showError(this.shadowRoot.querySelector('.grid'),error);
      return;
    }
    for(const [parent,config] of mounts) {
      if(version!==this.generation)return;
      try {
        const child=helpers.createCardElement(config);
        if(this._hass)child.hass=this._hass;
        parent.append(child);this.childrenHA.push(child);
      } catch(error) { this.showError(parent,error); }
    }
  }
  showError(parent,error) {
    const message=document.createElement('p');message.className='error';message.setAttribute('role','alert');
    message.textContent='Card unavailable: '+(error?.message||'Unknown error');parent.append(message);
  }
  set hass(value) {this._hass=value;for(const child of this.childrenHA)child.hass=value;}
  get hass(){return this._hass;}
  getCardSize(){return 10;}
  tick() {
    if(!this.config)return;
    const clock=this.shadowRoot.querySelector('time'),date=this.shadowRoot.querySelector('.clock p');
    if(!clock||this.config.show_clock===false)return;
    const n=new Date(),opts=this.config.time_zone?{timeZone:this.config.time_zone}:{};
    clock.textContent=n.toLocaleTimeString(this.config.locale||undefined,{...opts,hour:'2-digit',minute:'2-digit',hour12:false});
    clock.dateTime=n.toISOString();
    date.textContent=n.toLocaleDateString(this.config.locale||undefined,{...opts,weekday:'long',day:'numeric',month:'long'});
  }
  connectedCallback(){this.tick();if(!this.timer)this.timer=setInterval(()=>this.tick(),1000);}
  disconnectedCallback(){clearInterval(this.timer);this.timer=null;}
}
if(!customElements.get('maison-layout'))customElements.define('maison-layout',MaisonLayout);
window.customCards=window.customCards||[];
if(!window.customCards.some(card=>card.type==='maison-layout'))window.customCards.push({type:'maison-layout',name:'Maison Layout',description:'Three-column tablet layout with a warm glass finish.'});
