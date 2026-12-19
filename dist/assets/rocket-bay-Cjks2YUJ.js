import{b as H,t as P,c as Z,s as x,a as N,p as O,l as m,m as Y,g as E,d as _,e as g,w as I,r as L,f as c,h as w,i as D,j as Q}from"./index-BQxG8E6E.js";const v=4,G=["a-e","e-e","i-e","o-e","u-e","w-house","w-mouse","w-water","w-want","w-very"],U=[{id:"moon",emoji:"🌕",text:"To the Moon!"},{id:"mars",emoji:"🔴",text:"Off to Mars!"},{id:"loop",emoji:"🌀",text:"Loop the loop!"},{id:"asteroids",emoji:"☄️",text:"Asteroid blaster!"}];function J(k,b,C){const{items:y,usingDefaults:M}=H({words:b,accepts:()=>!0,defaults:G}),T=P(y,v);let l=0,d=0,u=!1,o=null;const a=Z(k,{theme:"space",title:"Rocket Assembly Bay",goal:v,onBack:C,practising:y,usingDefaults:M,onSpeak:()=>o&&x(o,{withClue:!0})});a.stage.innerHTML=`
        <style>
            .bay { display: flex; flex-direction: column; align-items: center; height: 100%; gap: 0.5rem; }
            .bay-field { position: relative; width: 100%; display: flex; justify-content: space-evenly; align-items: center; min-height: 170px; }
            .bay-pod { position: relative; width: clamp(96px, 24vw, 150px); height: clamp(96px, 24vw, 150px); border-radius: 50%; border: 5px solid #9be7ff;
                background: radial-gradient(circle at 35% 30%, #ffffff 0%, #c9d6ff 35%, #6c7ae0 100%); color: #1b1f3b; font-family: inherit;
                font-size: clamp(1.8rem, 5vw, 2.8rem); font-weight: 800; cursor: grab; box-shadow: 0 0 20px rgba(155,231,255,0.6);
                animation: podDrift 3.2s ease-in-out infinite; }
            .bay-pod:nth-child(2) { animation-delay: -1.1s; animation-duration: 3.8s; }
            .bay-pod:nth-child(3) { animation-delay: -2.2s; animation-duration: 3.5s; }
            .bay-pod.dim { opacity: 0.45; }
            @keyframes podDrift { 0%,100% { transform: translate(-14px, 0) rotate(-4deg); } 50% { transform: translate(14px, -16px) rotate(4deg); } }
            @keyframes podDriftSmall { 0%,100% { transform: translate(-4px, 0) rotate(-4deg); } 50% { transform: translate(4px, -12px) rotate(4deg); } }
            @media (max-width: 600px) { .bay-pod { width: 84px; height: 84px; font-size: 1.7rem; animation-name: podDriftSmall; } }
            .bay-pad { position: relative; width: 240px; height: 290px; }
            .bay-rocket { position: absolute; inset: 0; }
            .bay-rocket svg { width: 100%; height: 100%; overflow: visible; }
            .bay-rocket .part { transition: fill 0.3s; transform-box: fill-box; transform-origin: center; }
            .bay-rocket .ghost { fill: rgba(255,255,255,0.05); stroke: #9be7ff; stroke-width: 3; stroke-dasharray: 8 6; }
            .bay-rocket .flame { opacity: 0; transform-box: fill-box; transform-origin: top center; }
            .bay-rocket.firing .flame { opacity: 1; animation: flicker 0.12s infinite alternate; }
            @keyframes flicker { from { transform: scaleY(0.8); } to { transform: scaleY(1.25); } }
            .bay-ground { position: absolute; bottom: -8px; left: -30px; right: -30px; height: 16px; background: #7f8c8d; border-radius: 8px; }
            .bay-prompt { display: inline-flex; align-items: center; gap: 0.6rem; background: rgba(255,255,255,0.15); padding: 0.3rem 1.2rem; border-radius: 40px; }
            .bay-prompt .em { font-size: 2.6rem; }
            /* Gaps are all the same width so their size never gives away how many letters go in. */
            .bay-gap { display: inline-block; min-width: 1.6em; height: 1.15em; margin: 0 0.06em; vertical-align: -0.12em; border-radius: 8px;
                border: 3px dashed #FFE66D; background: rgba(255,230,109,0.12); text-align: center; line-height: 1; }
            .bay-word { white-space: nowrap; }
            .bay-gap.filled { min-width: 0; height: auto; vertical-align: baseline; border: none; background: none; color: #FFE66D; padding: 0 0.04em; text-shadow: 0 0 12px rgba(255,230,109,0.8); }
            .bay-count { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 9rem; font-weight: 900; color: #FFE66D; text-shadow: 0 0 30px #F39C12; pointer-events: none; z-index: 20; }
            .bay-dest { position: absolute; top: 5%; right: 10%; font-size: 6rem; opacity: 0; }
        </style>
        <div class="bay">
            <div class="bay-field" id="bay-field"></div>
            <div class="bay-pad" id="bay-pad" aria-label="Rocket launch pad">
                <div class="bay-rocket" id="bay-rocket">
                    <svg viewBox="0 0 200 320" aria-hidden="true">
                        <path class="flame" d="M80 262 Q100 330 120 262 Z" fill="#F39C12"/>
                        <path class="flame" d="M88 262 Q100 305 112 262 Z" fill="#FFE66D"/>
                        <path class="part ghost" data-part="2" d="M70 190 L30 255 L72 242 Z"/>
                        <path class="part ghost" data-part="2" d="M130 190 L170 255 L128 242 Z"/>
                        <rect x="70" y="86" width="60" height="160" rx="18" fill="#dfe6e9" stroke="#b2bec3" stroke-width="3"/>
                        <path class="part ghost" data-part="0" d="M70 96 Q100 0 130 96 Z"/>
                        <circle class="part ghost" data-part="1" cx="100" cy="140" r="20"/>
                        <rect class="part ghost" data-part="3" x="78" y="244" width="44" height="20" rx="4"/>
                    </svg>
                </div>
                <div class="bay-ground"></div>
            </div>
            <div class="bay-dest" id="bay-dest"></div>
        </div>`;const h=a.stage.querySelector("#bay-field"),j=a.stage.querySelector("#bay-pad"),f=a.stage.querySelector("#bay-rocket"),A=["#FF6B6B","#4ECDC4","#FFE66D","#a29bfe"];F();function $(t){const e=t.kind==="gpc"?R(t):t.clue?t.clue.replace("___","<u>&nbsp;?&nbsp;</u>"):"Listen… 👂";a.prompt.innerHTML=`<span class="bay-prompt"><span class="em">${t.emoji||"🔊"}</span><span>${e}</span></span>`}function R(t){const e=[""];for(const s of _(t)){if(s.gap!==void 0){e[e.length-1]+=`<span class="bay-gap" data-fill="${s.gap}" aria-label="gap"></span>`;continue}s.text.split(" ").forEach((n,i)=>{i>0&&e.push(""),e[e.length-1]+=n})}return e.map(s=>`<span class="bay-word">${s}</span>`).join(" ")}function z(){a.prompt.querySelectorAll(".bay-gap").forEach(t=>{t.textContent=t.dataset.fill,t.classList.add("filled"),t.removeAttribute("aria-label"),c(t,[{transform:"translateY(-0.6em) scale(1.4)",opacity:0},{transform:"translateY(0) scale(1)",opacity:1}],{duration:300,easing:"ease-out"})})}function F(){o=T[l],d=0,u=!1,$(o),x(o,{withClue:!0});const t=N([o,...O(o,y,2,b)]);h.innerHTML="",t.forEach(e=>{const s=document.createElement("button");s.className="bay-pod",s.textContent=m(e),s.setAttribute("aria-label",`Pod ${m(e)}`),h.appendChild(s),Y(s,{dropTarget:j,onSelect:()=>q(s,e)})}),a.setHint(()=>E(S(o)))}function S(t){return[...h.children].find(e=>e.textContent===m(t))}async function q(t,e){if(u||t.classList.contains("dim"))return;if(m(e)!==m(o)){g.boing(),I(t),t.classList.add("dim"),d===0&&L(o.id,!1),d++,d>=2&&E(S(o));return}u=!0,a.clearHint(),d===0&&L(o.id,!0),z(),x(e);const s=f.querySelector(`[data-part="${l}"]`),n=t.getBoundingClientRect(),i=s.getBoundingClientRect();t.style.animation="none",await c(t,[{transform:"translate(0,0) scale(1)"},{transform:`translate(${i.left+i.width/2-n.left-n.width/2}px, ${i.top+i.height/2-n.top-n.height/2}px) scale(0.3)`,opacity:.2}],{duration:550,easing:"ease-in"}),a.alive&&(t.remove(),g.lock(),f.querySelectorAll(`[data-part="${l}"]`).forEach(r=>{r.classList.remove("ghost"),r.style.fill=A[l],r.style.stroke="#fff",c(r,[{transform:"scale(0.2) rotate(-40deg)"},{transform:"scale(1.3)"},{transform:"scale(1)"}],{duration:500,easing:"ease-out"})}),w(s,{colors:["#FFE66D","#9be7ff","#fff"],count:14}),l++,a.setProgress(l),await a.wait(900),l<v?F():B())}async function B(){h.innerHTML="",a.prompt.textContent="Ready for launch! 🚀";const t=document.createElement("div");t.className="bay-count",a.stage.appendChild(t);for(const r of["3","2","1"])t.textContent=r,D(r==="3"?"three":r==="2"?"two":"one",{rate:1}),g.tick(),c(t,[{transform:"scale(1.6)",opacity:0},{transform:"scale(1)",opacity:1}],400),await a.wait(900);t.textContent="",f.classList.add("firing"),g.whoosh();const e=Q(U);D(`Blast off! ${e.text}`),a.prompt.textContent=e.text;const s=a.stage.querySelector("#bay-dest");s.textContent=e.emoji,c(s,[{opacity:0,transform:"scale(0.4)"},{opacity:1,transform:"scale(1)"}],{duration:800,delay:400});const n={moon:[{transform:"translate(0,0)"},{transform:"translate(0,-40px)",offset:.2},{transform:"translate(40vw,-70vh) rotate(35deg) scale(0.4)"}],mars:[{transform:"translate(0,0)"},{transform:"translate(0,-40px)",offset:.2},{transform:"translate(40vw,-60vh) rotate(60deg) scale(0.3)"}],loop:[{transform:"translate(0,0) rotate(0deg)"},{transform:"translate(0,-200px) rotate(0deg)",offset:.25},{transform:"translate(120px,-300px) rotate(90deg)",offset:.45},{transform:"translate(0,-400px) rotate(180deg)",offset:.6},{transform:"translate(-120px,-300px) rotate(270deg)",offset:.75},{transform:"translate(0,-250px) rotate(360deg)",offset:.85},{transform:"translate(0,-90vh) rotate(360deg)"}],asteroids:[{transform:"translate(0,0)"},{transform:"translate(-60px,-35vh) rotate(-15deg)",offset:.45},{transform:"translate(60px,-55vh) rotate(15deg)",offset:.7},{transform:"translate(0,-95vh)"}]};if(e.id==="asteroids")for(let r=0;r<5;r++)a.later(()=>{const p=document.createElement("div");p.textContent="☄️",p.style.cssText=`position:absolute;font-size:3rem;left:${10+Math.random()*75}%;top:${5+Math.random()*40}%;`,a.stage.appendChild(p),a.later(()=>{g.zap(),w(p,{colors:["#F39C12","#FFE66D","#fff"]}),p.remove()},450)},300+r*450);const i=n[e.id][n[e.id].length-1];await c(f,n[e.id],{duration:e.id==="loop"?3200:2600,easing:"ease-in"}),a.alive&&(f.style.transform=i.transform,w(s,{chars:["⭐","✨"],count:14}),await a.wait(400),a.showReward({emoji:e.emoji,title:e.text,onAgain:()=>J(k,b,C)}))}}export{J as initRocketBay};
