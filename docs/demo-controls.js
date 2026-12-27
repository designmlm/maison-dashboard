/** Browser-only demonstration cards. Not HA resources; no live entities or actions. */
const demoCSS=`
:host{display:block;color:inherit;font:inherit;min-width:0}
*{box-sizing:border-box;min-width:0}
h2,p{margin:0}h2{font-size:clamp(16px,1.35vw,18px);font-weight:600;letter-spacing:-.03em;margin-bottom:12px}
p{font-size:13px;line-height:1.5;color:var(--secondary-text-color,#fff2df)}
.row{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:44px}
.value{font-size:clamp(29px,3vw,46px);font-weight:500;line-height:1.08;letter-spacing:-.065em}
.small{font-size:15px;letter-spacing:0}
.rail{display:flex;gap:4px;align-items:center;background:var(--maison-control-rail);padding:4px;border-radius:var(--maison-control-radius);margin:10px 0}
.header{margin:0;background:transparent;padding:0}
button{color:inherit;border:0;background:transparent;font:inherit;font-weight:600;cursor:pointer;min-height:40px;border-radius:var(--maison-control-radius)}
.rail button{flex:1;padding:6px;line-height:1.2;font-size:13px;overflow-wrap:anywhere}
button[aria-pressed=true]{background:var(--maison-accent);color:var(--maison-accent-ink);text-shadow:none}
button:focus-visible{outline:2px solid currentColor;outline-offset:2px}
.switch{width:48px;min-width:48px;height:44px;min-height:44px;position:relative;display:grid;place-items:center}
.switch::before{content:'';position:absolute;width:46px;height:24px;border-radius:24px;background:var(--maison-control-off);border:1px solid var(--maison-control-off-edge)}
.switch[aria-checked=true]::before{background:var(--maison-control-on);border-color:var(--maison-control-on-edge)}
.switch::after{content:'';position:absolute;left:4px;width:20px;height:20px;border-radius:50%;background:white;box-shadow:0 1px 3px #44220033;transition:transform .18s}
.switch[aria-checked=true]::after{transform:translateX(20px)}
.levels{display:grid;grid-template-columns:repeat(4,1fr);gap:5px;margin-top:12px;background:var(--maison-control-rail);padding:10px 7px;border-radius:10px;text-align:center}
.levels strong{display:block;font-size:18px;font-weight:500}.levels p{font-size:11px}
.split{display:flex;justify-content:space-between;align-items:flex-end;gap:8px}
.gauge{height:9px;border-radius:9px;background:var(--maison-control-rail);overflow:hidden;margin:12px 0 6px}
.gauge i{display:block;width:78%;height:100%;background:linear-gradient(90deg,#7e9e8c,var(--maison-accent))}
.muted{background:var(--maison-control-soft);border-radius:12px;padding:12px;margin:10px 0}
@media(prefers-reduced-motion:reduce){.switch::after{transition:none}}
`;
const markup={
  header:`<div class="rail header" role="group" aria-label="Example scene"><button aria-pressed="false">Morning</button><button aria-pressed="false">Day</button><button aria-pressed="true">Evening</button><button aria-pressed="false">Lights off</button></div>`,
  'Thermostat & weather':`<h2>Thermostat &amp; weather</h2><div class="split"><div><div class="value">21.5°</div><p>Target temperature</p></div><div><div class="value" style="font-size:29px">12°</div><p>Outside · Clear</p></div></div><div class="rail" role="group" aria-label="Example climate mode"><button aria-pressed="true">Heat</button><button aria-pressed="false">Cool</button><button aria-pressed="false">Off</button></div><div class="rail" role="group" aria-label="Example fan speed"><button aria-pressed="true">Low</button><button aria-pressed="false">Medium</button><button aria-pressed="false">High</button><button aria-pressed="false">Auto</button></div><div class="levels"><div><strong>21.5°</strong><p>Living</p></div><div><strong>20.8°</strong><p>Bedroom</p></div><div><strong>21.0°</strong><p>Office</p></div><div><strong>21.2°</strong><p>Kitchen</p></div></div>`,
  Shutters:`<h2>Shutters</h2><div class="rail" role="group" aria-label="Example room"><button aria-pressed="true">Living</button><button aria-pressed="false">Bedroom</button><button aria-pressed="false">Office</button></div><div class="row"><p>Position</p><strong>100%</strong></div>`,
  Music:`<h2>Music</h2><div class="rail" role="group" aria-label="Example audio input"><button aria-pressed="false">Off</button><button aria-pressed="true">Wi-Fi</button><button aria-pressed="false">TV</button><button aria-pressed="false">Analog</button></div><div class="muted"><strong>Example album</strong><p>Example artist</p></div><p>Example player · 42% volume</p>`,
  'Lights and controls':`<h2>Lights and controls</h2><div class="row"><span>Living room</span><button class="switch" role="switch" aria-label="Example living room light" aria-checked="true"></button></div><div class="row"><span>Dining room</span><button class="switch" role="switch" aria-label="Example dining room light" aria-checked="false"></button></div><div class="row"><span>Appliance</span><button class="switch" role="switch" aria-label="Example appliance" aria-checked="true"></button></div>`,
  Vehicle:`<h2>Vehicle</h2><div class="split"><div><div class="value">78<span class="small">%</span></div><p>Battery</p></div><div><div class="value">260<span class="small"> km</span></div><p>Estimated range</p></div></div><div class="gauge" role="progressbar" aria-label="Example battery" aria-valuenow="78" aria-valuemin="0" aria-valuemax="100"><i></i></div><div class="split"><p>0%</p><p>100%</p></div><div class="row"><p>Charging</p><strong>Not connected</strong></div>`,
  'Server health':`<h2>Server health</h2><div class="row"><p>CPU load</p><strong>42%</strong></div><div class="row"><p>Temperature</p><strong>56 °C</strong></div><div class="row"><p>Storage available</p><strong>1.2 TB</strong></div>`
};
class MaisonDemoCard extends HTMLElement{
  constructor(){super();this.attachShadow({mode:'open'});}
  setConfig(config){
    const title=config.content?.split('\n')[0].replace(/^## /,'');
    const key=config.content?.startsWith('Morning')?'header':title;
    this.shadowRoot.innerHTML='<style>'+demoCSS+'</style>'+ (markup[key]||'');
    if(!markup[key]){const p=document.createElement('p');p.textContent=config.content||'';this.shadowRoot.append(p)}
    for(const rail of this.shadowRoot.querySelectorAll('.rail')){
      for(const button of rail.querySelectorAll('button')){
        button.addEventListener('click',()=>{for(const sibling of rail.querySelectorAll('button'))sibling.setAttribute('aria-pressed',String(sibling===button))})
      }
    }
    for(const button of this.shadowRoot.querySelectorAll('.switch')){
      button.addEventListener('click',()=>button.setAttribute('aria-checked',String(button.getAttribute('aria-checked')!=='true')));
    }
  }
}
if(!customElements.get('maison-demo-card'))customElements.define('maison-demo-card',MaisonDemoCard);
function installMaisonDemo(){
  window.loadCardHelpers=async()=>({createCardElement(config){
    const el=document.createElement('maison-demo-card');el.setConfig(config);return el;
  }});
}
