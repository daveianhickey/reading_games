import{c as E}from"./read-write-B7WFhhrk.js";import{c as Y,t as z}from"./scene-kit-pCzXb90j.js";import{j as G,e as u,f,i as j}from"./index-BbD0VnRy.js";const D=["ay","ou","ie","ea","oy","ir","ue","aw"],q=["w-hay","w-day","w-clay","w-cloud","w-mouth","w-shout","w-pie","w-tie","w-fries","w-tea","w-leaf","w-seal","w-boy","w-toy","w-bird","w-shirt","w-blue","w-clue","w-paw","w-saw","w-straw","w-yawn"],P={ay:{like:"ai",word:"rain"},ou:{like:"ow",word:"cow"},ie:{like:"igh",word:"night"},ea:{like:"ee",word:"tree"},oy:{like:"oi",word:"coin"},ir:{like:"ur",word:"turn"},ue:{like:"oo",word:"moon"},aw:{like:"or",word:"fork"}},T=[{key:"rex",name:"Thunderjaw",say:"Thunder Jaw",kind:"Tyrannosaurus",main:"#8e5a2b",dark:"#3e2410",belly:"#e8c58a",stripe:"#5c3415",bone:"#f3e3c3",glow:"#ffb300"},{key:"spino",name:"Sailback",say:"Sail Back",kind:"Spinosaurus",main:"#2e7d5b",dark:"#0f3324",belly:"#c9e7a8",stripe:"#1b5a40",bone:"#f1f5e0",glow:"#7dff9a",sail:"#e0663a"},{key:"cerato",name:"Hornblade",say:"Horn Blade",kind:"Ceratosaurus",main:"#a83a2a",dark:"#4a140c",belly:"#f4c28c",stripe:"#6e1d12",bone:"#fbe6c8",glow:"#ff7043",horn:!0},{key:"allo",name:"Stonebite",say:"Stone Bite",kind:"Allosaurus",main:"#6b6f7a",dark:"#262830",belly:"#d8d4c8",stripe:"#3d4049",bone:"#ffffff",glow:"#9fe8ff",brows:!0},{key:"dilo",name:"Frillfang",say:"Frill Fang",kind:"Dilophosaurus",main:"#5b3a8a",dark:"#24123d",belly:"#e2c7f0",stripe:"#3a2160",bone:"#f7ecff",glow:"#e66bff",crest:"#ff4fa3"},{key:"amber",name:"Amberking",say:"Amber King",kind:"Golden T. rex",main:"#c8961c",dark:"#5e4106",belly:"#fff1c1",stripe:"#8a6408",bone:"#ffffff",glow:"#fff3a0"}],U=[{id:"stomp",text:t=>`${t.name} stomps and shakes the canyon!`,spoken:t=>`${t.say} stomps and shakes the canyon!`},{id:"run",text:t=>`${t.name} races across the canyon!`,spoken:t=>`${t.say} races across the canyon!`},{id:"moon",text:t=>`${t.name} roars at the moon!`,spoken:t=>`${t.say} roars at the moon!`},{id:"volcano",text:t=>`${t.name} wakes the volcano!`,spoken:t=>`${t.say} wakes the volcano!`}],v=[{part:"tail",x:40,y:72,d:"M-6 54 L30 50 L74 56 L80 78 L64 92 L22 92 L-8 86 Z"},{part:"legs",x:104,y:122,d:"M72 98 L118 96 L134 110 L132 152 L74 152 L70 124 Z"},{part:"ribs",x:122,y:74,d:"M78 44 L126 36 L160 44 L166 70 L152 98 L112 102 L80 94 L74 66 Z"},{part:"skull",x:196,y:34,d:"M152 14 L184 2 L230 10 L236 40 L226 60 L188 62 L158 56 L148 34 Z"}],g="#2a1a0e";function L(t,i,p=4.5){return`<path d="${t}" fill="none" stroke="${g}" stroke-width="${p+3}" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${t}" fill="none" stroke="${i}" stroke-width="${p}" stroke-linecap="round" stroke-linejoin="round"/>`}function Z([t,i],[p,o],[c,e],a){return Array.from({length:a},(s,$)=>{const k=a===1?0:$/(a-1),r=1-k;return[r*r*t+2*r*k*p+k*k*c,r*r*i+2*r*k*o+k*k*e]})}function O(t="#efe3c8"){const i=Z([4,76],[40,62],[84,64],9).map(([a,s],$)=>`<circle cx="${a.toFixed(1)}" cy="${s.toFixed(1)}" r="${(2+$*.45).toFixed(1)}" fill="${t}" stroke="${g}" stroke-width="1.6"/>`).join(""),p=Z([88,62],[120,48],[150,54],7),o=p.map(([a,s])=>`${L(`M${a.toFixed(1)} ${s.toFixed(1)} l1 -9`,t,3)}
        <circle cx="${a.toFixed(1)}" cy="${s.toFixed(1)}" r="5" fill="${t}" stroke="${g}" stroke-width="1.6"/>`).join(""),c=p.slice(1,6).map(([a,s],$)=>L(`M${a.toFixed(1)} ${(s+3).toFixed(1)} C${(a+8).toFixed(1)} ${(s+18).toFixed(1)} ${(a+5).toFixed(1)} ${(s+32-$).toFixed(1)} ${(a-4).toFixed(1)} ${(s+38-$*2).toFixed(1)}`,t,3.4)).join(""),e=Z([152,52],[164,48],[170,36],3).map(([a,s])=>`<circle cx="${a.toFixed(1)}" cy="${s.toFixed(1)}" r="4.5" fill="${t}" stroke="${g}" stroke-width="1.6"/>`).join("");return{tail:`<g class="dd-part" data-part="tail">${i}</g>`,legs:`<g class="dd-part" data-part="legs">
            ${L("M84 72 L92 104 L84 128 L98 146","#cdbf9f",4.5)}
            ${L("M92 66 C86 70 86 80 96 80 C104 80 106 70 100 66 Z",t,3)}
            ${L("M96 76 L106 106 L102 128",t,6)}
            ${L("M102 128 L120 146 M102 128 L112 148 M102 128 L96 148",t,3.2)}
            ${L("M150 78 L158 90 L166 90 M158 90 L162 96",t,2.6)}</g>`,ribs:`<g class="dd-part" data-part="ribs">${o}${c}${e}</g>`,skull:`<g class="dd-part" data-part="skull">
            <path d="M160 24 C174 12 204 12 222 22 L228 34 C222 40 208 42 192 42 L176 46 C164 44 156 36 160 24 Z" fill="${t}" stroke="${g}" stroke-width="2.4" stroke-linejoin="round"/>
            <circle cx="182" cy="27" r="6.5" fill="${g}"/>
            <path d="M198 26 C204 22 212 22 216 27 C212 31 204 32 198 30 Z" fill="${g}"/>
            <path d="M178 46 L224 40 C220 50 202 54 186 54 C178 52 174 49 178 46 Z" fill="${t}" stroke="${g}" stroke-width="2.4" stroke-linejoin="round"/>
            <path d="M186 44 l3 5 l3 -5 M196 43 l3 5 l3 -5 M206 42 l3 5 l3 -5 M214 41 l3 5 l3 -5" fill="${t}" stroke="${g}" stroke-width="1.2"/></g>`}}function A(t){const i=`dd-${t.key}`,p=`
        <linearGradient id="${i}-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.main}"/><stop offset="1" stop-color="${t.dark}"/></linearGradient>
        ${t.sail?`<linearGradient id="${i}-sail" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.sail}"/><stop offset="1" stop-color="${t.dark}"/></linearGradient>`:""}`,o=`stroke="${t.dark}" stroke-width="2.2" stroke-linejoin="round"`,c=[[60,66],[74,64],[104,52],[120,50],[136,52]].map(([s,$])=>`<path d="M${s} ${$} l-4 12" stroke="${t.stripe}" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join(""),a=`
        <g class="dd-all">
            ${t.sail?`
        <path d="M88 60 C92 30 108 10 124 8 C140 10 154 30 154 54 Z" fill="url(#${i}-sail)" ${o}/>
        <path d="M98 58 L104 26 M112 54 L116 14 M126 52 L126 12 M140 54 L138 22" stroke="${t.dark}" stroke-width="1.8" opacity=".75"/>`:""}
            <path d="M96 84 C90 100 92 118 84 128 L82 148 L98 148 L96 130 C104 118 108 100 104 86 Z" fill="${t.dark}" ${o}/>
            <path d="M90 66 C62 62 32 64 2 76 C30 80 62 88 92 92 Z" fill="url(#${i}-body)" ${o}/>
            <path d="M80 62 C92 48 128 44 150 54 C164 62 164 84 152 96 C132 108 98 106 82 96 C72 86 72 70 80 62 Z" fill="url(#${i}-body)" ${o}/>
            <path d="M96 100 C114 106 138 104 152 94 L150 88 C136 98 114 100 98 96 Z" fill="${t.belly}" opacity=".9"/>
            ${c}
            <path d="M150 80 L160 92 L168 92 M160 92 L163 98" fill="none" stroke="${t.dark}" stroke-width="4" stroke-linecap="round"/>
            <path d="M100 82 C92 100 96 116 106 122 L102 146 L124 146 L120 122 C128 110 126 92 118 82 Z" fill="url(#${i}-body)" ${o}/>
            <path d="M102 146 l4 5 l4 -5 M110 146 l4 5 l4 -5 M84 148 l3 4 l3 -4" fill="none" stroke="${t.bone}" stroke-width="2"/>
            <path d="M146 58 C154 48 158 40 164 32 L180 40 C172 50 166 60 160 72 Z" fill="url(#${i}-body)" ${o}/>
            <g class="dd-head" style="transform-origin: 170px 40px">
                ${t.crest?`<path d="M168 22 C174 2 188 -4 194 6 C186 8 180 14 178 24 Z M186 18 C194 0 206 -2 210 8 C202 10 196 14 194 22 Z" fill="${t.crest}" ${o} stroke-width="1.6"/>`:""}
                ${t.brows?`<path d="M176 20 L180 8 L188 19 Z" fill="${t.bone}" ${o} stroke-width="1.4"/>`:""}
                ${t.horn?`<path d="M206 16 L212 0 L218 16 Z" fill="${t.bone}" ${o} stroke-width="1.4"/>`:""}
                <g class="dd-jaw" style="transform-origin: 178px 44px">
                    <path d="M176 42 L224 40 C220 50 202 56 186 56 C178 54 172 50 176 42 Z" fill="${t.dark}" ${o}/>
                    <path d="M188 42 l2.5 5 l2.5 -5 M198 41 l2.5 5 l2.5 -5 M208 41 l2.5 5 l2.5 -5" fill="${t.bone}" stroke="${t.bone}" stroke-width="1"/>
                </g>
                <path d="M158 26 C172 12 204 12 222 22 L230 34 C226 40 212 42 196 42 L178 46 C164 46 154 38 158 26 Z" fill="url(#${i}-body)" ${o}/>
                <path d="M200 42 l2 4 l2 -4 M210 41 l2 4 l2 -4 M218 40 l2 4 l2 -4" fill="${t.bone}" stroke="${t.bone}" stroke-width="1"/>
                <path d="M176 22 C182 18 190 18 194 21" fill="none" stroke="${t.dark}" stroke-width="2.6" stroke-linecap="round"/>
                <circle cx="185" cy="27" r="4.2" fill="${t.glow}" filter="url(#sk-glow)"/>
                <circle cx="186" cy="27" r="1.6" fill="${t.dark}"/>
                <circle cx="222" cy="28" r="1.5" fill="${t.dark}"/>
            </g>
        </g>`;return{defs:p,body:a,viewBox:"-10 -14 250 172"}}const h={x:232,y:54,s:1.4};function I(t){const i=`
        <linearGradient id="dd-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="260">
            <stop offset="0" stop-color="#03040c"/><stop offset=".5" stop-color="#151230"/><stop offset=".8" stop-color="#40213a"/><stop offset="1" stop-color="#8a4a1e"/></linearGradient>
        <linearGradient id="dd-ground" gradientUnits="userSpaceOnUse" x1="0" y1="255" x2="0" y2="420">
            <stop offset="0" stop-color="#2a1608"/><stop offset="1" stop-color="#060302"/></linearGradient>
        <linearGradient id="dd-rock" gradientUnits="userSpaceOnUse" x1="0" y1="40" x2="0" y2="262">
            <stop offset="0" stop-color="#7a4e2c"/><stop offset=".5" stop-color="#5a361c"/><stop offset="1" stop-color="#36200f"/></linearGradient>
        <radialGradient id="dd-moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3d6"/><stop offset=".6" stop-color="#ffcf7a" stop-opacity=".45"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
        <radialGradient id="dd-lamp" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffe082" stop-opacity=".9"/><stop offset="1" stop-color="#ffb300" stop-opacity="0"/></radialGradient>
        <radialGradient id="dd-amber" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${t.glow}" stop-opacity=".9"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
        <linearGradient id="dd-lava" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3a0"/><stop offset=".4" stop-color="#ff9f1a"/><stop offset="1" stop-color="#d63031"/></linearGradient>`,p=Array.from({length:24},(r,y)=>`<circle cx="${y*149%1400-300}" cy="${-260+y*67%300}" r="${y%3?1:1.6}" fill="#fff" opacity="${.3+y%4*.15}"/>`).join(""),o=(r,y,w=1)=>`<g transform="translate(${r} 262) scale(${y*w} ${y})" fill="#0b0604">
        <path d="M0 0 C-2 -30 2 -60 0 -80 L3 -80 C5 -60 3 -30 4 0 Z"/>
        ${[-80,-66,-52].map(n=>`<path d="M2 ${n} C-20 ${n-14} -44 ${n-4} -58 ${n+12} C-40 ${n+2} -20 ${n+2} 2 ${n+6} Z M2 ${n} C24 ${n-14} 46 ${n-4} 60 ${n+12} C42 ${n+2} 22 ${n+2} 2 ${n+6} Z"/>`).join("")}</g>`,c=[92,122,152,184,216,244].map((r,y)=>`<path d="M196 ${r} C260 ${r-6} 330 ${r+6} 400 ${r} C470 ${r-6} 540 ${r+6} 604 ${r}" fill="none" stroke="${y%2?"#3e2412":"#8a5a32"}" stroke-width="${y%2?2:3}" opacity=".7"/>`).join(""),e=`
        <rect x="-1200" y="-1000" width="3200" height="1270" fill="url(#dd-sky)"/>
        ${p}
        <g class="dd-moon"><circle cx="660" cy="52" r="74" fill="url(#dd-moon)"/><circle cx="660" cy="52" r="26" fill="#fff1d0" opacity=".9"/></g>
        <path d="M-1200 262 L-1200 160 L-400 150 L-200 120 L-120 120 L-60 160 L30 170 L120 150 L700 166 L760 120 L880 118 L940 150 L1200 140 L2000 150 L2000 262 Z" fill="#26120c"/>
        <g class="dd-volcano">
            <path d="M-110 262 L20 96 L64 96 L190 262 Z" fill="#1d0c08"/>
            <path d="M20 96 L64 96 L58 106 L26 106 Z" fill="#ff7a1a" filter="url(#sk-glow-big)"/>
            <path d="M36 104 C30 140 44 170 28 210 M50 104 C56 150 70 180 84 236" fill="none" stroke="#ff5a1a" stroke-width="3" filter="url(#sk-glow)" opacity=".85"/>
            <g filter="url(#sk-blur)" opacity=".4"><circle cx="44" cy="74" r="16" fill="#6b3a4a"/><circle cx="58" cy="46" r="22" fill="#5a2e40"/><circle cx="80" cy="16" r="28" fill="#4a2536"/></g>
            <path class="dd-lava" d="M42 96 C20 40 60 20 44 -40 C80 10 64 60 42 96 Z" fill="url(#dd-lava)" filter="url(#sk-glow-big)" style="transform-origin: 42px 96px; transform: scale(0)"/>
        </g>
        <path d="M640 262 L700 150 L800 140 L860 262 Z" fill="#1f0e08"/>
        <rect x="-1200" y="255" width="3200" height="900" fill="url(#dd-ground)"/>
        ${o(150,.9)}${o(176,.6,-1)}${o(640,1.05,-1)}${o(676,.7)}${o(-40,1.1)}${o(860,1)}
        <g class="dd-wall">
            <path d="M196 262 L196 72 C240 52 320 44 400 46 C480 44 560 52 604 72 L604 262 Z" fill="url(#dd-rock)" stroke="#1c0f07" stroke-width="3"/>
            ${c}
        </g>
        <g class="dd-lantern" transform="translate(626 262)">
            <circle cx="0" cy="-108" r="60" fill="url(#dd-lamp)" opacity=".55"/>
            <path d="M-3 0 L-3 -100 L3 -100 L3 0 Z M3 -100 L18 -100 L18 -96 L3 -96 Z" fill="#3a2312"/>
            <path d="M12 -96 L12 -90 M6 -90 L18 -90 L20 -74 L4 -74 Z" fill="#ffd54f" stroke="#3a2312" stroke-width="2" filter="url(#sk-glow)"/>
        </g>
        <g transform="translate(172 262)"><path d="M0 0 L8 -26 L16 0 Z M-12 0 L20 0" fill="#5a3a1c" stroke="#1c0f07" stroke-width="2"/></g>`,a=O(),s=A(t),$=v.map(r=>`
        <g class="dd-patch" data-part="${r.part}">
            <path d="${r.d}" fill="#6a4224" stroke="#1c0f07" stroke-width="2"/>
            <path d="${r.d}" fill="none" stroke="#9a6a3e" stroke-width="1.2" stroke-dasharray="6 5" opacity=".7"/>
        </g>`).join(""),k=`
        <g transform="translate(${h.x} ${h.y}) scale(${h.s})">
            <ellipse class="dd-amberglow" cx="120" cy="80" rx="130" ry="80" fill="url(#dd-amber)" opacity="0"/>
            <g class="dd-fossil">${a.tail}${a.legs}${a.ribs}${a.skull}</g>
            <g class="dd-patches">${$}</g>
            <g class="dd-pick" style="opacity: 0">
                <g class="dd-pick-swing" style="transform-origin: 0px 0px">
                    <path d="M0 0 L-6 -40" stroke="#6d4524" stroke-width="5" stroke-linecap="round"/>
                    <path d="M-22 -40 C-10 -50 8 -48 16 -38 L-6 -44 Z" fill="#cfd8dc" stroke="#263238" stroke-width="2" filter="url(#sk-glow)"/>
                </g>
            </g>
        </g>
        <g transform="translate(${h.x} ${h.y}) scale(${h.s})"><g class="dd-dino fb-base" style="opacity: 0">${s.body}</g></g>`;return{defs:i+s.defs,backdrop:e,actors:k}}const N=`
    .dd-part { transition: filter .5s; }
    .dd-part.lit { filter: drop-shadow(0 0 4px var(--dd-glow)) drop-shadow(0 0 10px var(--dd-glow)); }
    .dd-fossil.pulse { animation: dd-pulse 1.2s ease-in-out infinite; }
    @keyframes dd-pulse { 0%, 100% { opacity: 1; } 50% { opacity: .78; } }
    .dd-dino .dd-all { animation: dd-breathe 2.2s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; }
    @keyframes dd-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.012, 1.028); } }
    .dd-dino.run .dd-all { animation: dd-run .28s ease-in-out infinite alternate; }
    @keyframes dd-run { from { transform: translateY(0) rotate(-2deg); } to { transform: translateY(-7px) rotate(2deg); } }
    @media (prefers-reduced-motion: reduce) { .dd-fossil.pulse, .dd-dino .dd-all, .dd-dino.run .dd-all { animation: none; } }
`;function R(t,i,p){return E(t,i,p,{key:"dino",theme:"dino",title:"Dino Dig",sounds:D,defaults:q,families:P,readPrompt:"Read it 👀 Find the picture",writePrompt:"Write it ✏️ Fill in the letters",finalePrompt:"The fossil is waking up!",again:()=>R(t,i,p),scene(o,c){const e=G(T),a=Y(o,c,I(e)),s=document.createElement("style");s.textContent=N,o.appendChild(s),o.style.setProperty("--dd-glow",e.glow),a.embers(22,{area:{x:-100,y:270,w:1e3},colors:["#ffe082","#c6ff6b","#ffb300"],rise:160,size:[1,2.4]});const $=a.$(".dd-fossil"),k=a.$(".dd-amberglow"),r=a.$(".dd-pick"),y=a.$(".dd-pick-swing"),w=a.$(".dd-dino"),n=w.querySelector(".dd-head"),S=w.querySelector(".dd-jaw"),M=(m,d)=>[h.x+m*h.s,h.y+d*h.s],C=async(m=1300)=>{u.bigRoar(),f(n,[{transform:"rotate(0)"},{transform:"rotate(-14deg)"},{transform:"rotate(-14deg)",offset:.8},{transform:"rotate(0)"}],{duration:m,fill:"none"}),f(S,[{transform:"rotate(0)"},{transform:"rotate(26deg)"},{transform:"rotate(26deg)",offset:.8},{transform:"rotate(0)"}],{duration:m,fill:"none"}),a.ring(...M(200,40),{color:e.glow,r:240,width:5,ms:1e3}),await a.shake(14,900)};return{async advance(m){const d=v[m-1];if(!d)return;const x=a.svg.querySelector(`.dd-patch[data-part="${d.part}"]`),l=a.svg.querySelector(`.dd-part[data-part="${d.part}"]`);r.setAttribute("transform",`translate(${d.x+14} ${d.y-4})`),r.style.opacity="1",await f(y,[{transform:"rotate(-70deg)"},{transform:"rotate(10deg)"}],{duration:260,easing:"ease-in"}),u.slam();const[b,F]=M(d.x,d.y);a.shards(b,F,{fill:"#6a4224",stroke:"#2a1608",count:9,spread:110,size:11}),a.burstAtPoint(b,F,{colors:[e.glow,"#ffe082","#fff"],count:14,spread:90,size:5}),a.flash(e.glow,450,.2),a.shake(5,350),f(x,[{opacity:1},{opacity:0}],{duration:450}).then(()=>{x.style.display="none"}),l.classList.add("lit"),f(k,[{opacity:k.style.opacity||0},{opacity:Math.min(.85,.18*m+.08)}],500),k.style.opacity=Math.min(.85,.18*m+.08),await f(y,[{transform:"rotate(10deg)"},{transform:"rotate(-30deg)"}],{duration:300,easing:"ease-out"}),r.style.opacity="0",m>=3&&$.classList.add("pulse")},async finale(m){const d=G(U);$.classList.remove("pulse"),a.svg.querySelectorAll(".dd-patch").forEach(l=>{l.style.display="none"}),a.svg.querySelectorAll(".dd-part").forEach(l=>l.classList.add("lit")),await a.camera({x:200,y:20,w:420,h:260},900);for(let l=0;l<3;l++)u.slam(),a.shake(4+l*3,300),a.flash(e.glow,340,.15+l*.1),await c.wait(380);a.flash(e.glow,700,.85),a.shards(400,150,{fill:"#6a4224",stroke:e.glow,count:14,spread:220,size:18}),$.style.opacity="0",k.style.opacity="0";const x=a.$(".dd-wall");if(a.shards(260,120,{fill:"#7a4e2c",stroke:"#1c0f07",count:8,spread:160,size:16}),a.shards(540,120,{fill:"#5a361c",stroke:"#1c0f07",count:8,spread:160,size:16}),f(x,[{opacity:1,transform:"translateY(0)"},{opacity:0,transform:"translateY(40px)"}],{duration:700,easing:"ease-in"}).then(()=>{x.style.opacity="0"}),w.style.opacity="1",await f(w,[{transform:"scale(0.6)",opacity:0},{transform:"scale(1.06)",opacity:1},{transform:"scale(1)",opacity:1}],{duration:700,easing:"cubic-bezier(.3,1.4,.5,1)"}),c.prompt.textContent=`You found ${e.name}!`,j(`You found ${e.say}!`),await C(),await c.wait(700),m(d.text(e)),j(d.spoken(e)),d.id==="stomp"){a.camera({x:150,y:-10,w:520,h:300},700);for(let l=0;l<3;l++)await f(w,[{transform:"translateY(0)"},{transform:"translateY(-22px)"}],{duration:260,easing:"ease-out"}),await f(w,[{transform:"translateY(-22px)"},{transform:"translateY(0)"}],{duration:160,easing:"ease-in"}),u.slam(),a.shake(12,500),a.ring(...M(110,150),{color:e.glow,r:260,width:5}),a.shards(...M(100,148),{fill:"#5a361c",stroke:"#2a1608",count:7,spread:140,size:9}),await c.wait(200);await C()}else if(d.id==="run")a.camera({x:-80,y:-60,w:960,h:380},900),w.classList.add("run"),u.whoosh(),await f(w,[{transform:"translate(0, 0) scale(1, 1)"},{transform:"translate(300px, 0) scale(1, 1)",offset:.35},{transform:"translate(300px, 0) scale(-1, 1)",offset:.4},{transform:"translate(-300px, 0) scale(-1, 1)",offset:.8},{transform:"translate(-300px, 0) scale(1, 1)",offset:.85},{transform:"translate(0, 0) scale(1, 1)"}],{duration:3200,easing:"linear",fill:"none"}),w.classList.remove("run"),u.slam(),a.shake(10,500),await C();else if(d.id==="moon"){a.camera({x:260,y:-60,w:520,h:340},800),await f(n,[{transform:"rotate(0)"},{transform:"rotate(-32deg)"}],{duration:400});for(let l=0;l<2;l++)u.bigRoar(),f(S,[{transform:"rotate(0)"},{transform:"rotate(28deg)"},{transform:"rotate(28deg)",offset:.8},{transform:"rotate(0)"}],{duration:1100,fill:"none"}),a.ring(660,52,{color:e.glow,r:160,squash:1,width:5,ms:1e3}),a.ring(660,52,{color:"#fff",r:90,squash:1,width:3,ms:800}),a.flash("#fff3d6",600,.3),await a.shake(8,900);a.burstAtPoint(660,52,{colors:[e.glow,"#fff","#ffe082"],count:30,spread:200,size:6}),await c.wait(600),f(n,[{transform:"rotate(-32deg)"},{transform:"rotate(0)"}],{duration:500})}else{const l=a.$(".dd-lava");await a.camera({x:-120,y:-120,w:820,h:400},900),await C(),u.thunder(),a.flash("#ff7a1a",700,.5),a.shake(12,900),await f(l,[{transform:"scale(0)"},{transform:"scale(1.2)"},{transform:"scale(1)"}],{duration:700,easing:"ease-out"});for(let b=0;b<3;b++)u.flame(),a.burstAtPoint(42,-20,{colors:["#fff3a0","#ff9f1a","#d63031"],count:26,spread:200,size:7}),await c.wait(450);f(l,[{transform:"scale(1)"},{transform:"scale(0)"}],{duration:900})}return await a.camera({x:200,y:20,w:420,h:260},700),{emoji:z(A(e),e.name,e.kind),title:d.text(e)}}}}})}export{q as DEFAULTS,T as DINOS,P as FAMILIES,D as SOUNDS,A as dinoArt,R as initDinoDig,O as skeletonArt};
