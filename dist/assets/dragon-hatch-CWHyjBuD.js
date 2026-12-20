import{c as S}from"./read-write-B7WFhhrk.js";import{c as Z,s as $,t as v}from"./scene-kit-pCzXb90j.js";import{j as M,e as p,f,i as C,h as u}from"./index-BbD0VnRy.js";const A=["a-e","e-e","i-e","o-e","u-e"],j=["w-cake","w-snake","w-plane","w-wave","w-kite","w-bike","w-slide","w-smile","w-bone","w-rope","w-rose","w-globe","w-flute","w-cube","w-tune"],E=[{key:"ember",name:"Emberclaw",say:"Ember Claw",kind:"Fire dragon",main:"#c0392b",dark:"#641e16",belly:"#f5b041",wing:"#922b21",horn:"#f6e7c1",glow:"#ffb142"},{key:"frost",name:"Frostfang",say:"Frost Fang",kind:"Ice dragon",main:"#2e86c1",dark:"#123c5c",belly:"#d6eaf8",wing:"#1f618d",horn:"#ffffff",glow:"#9ff3ff"},{key:"venom",name:"Venomtail",say:"Venom Tail",kind:"Swamp dragon",main:"#1e8449",dark:"#0b3d20",belly:"#d4ef8c",wing:"#145a32",horn:"#f0f3c4",glow:"#d4ff3f"},{key:"storm",name:"Stormwing",say:"Storm Wing",kind:"Thunder dragon",main:"#6c3483",dark:"#2e1437",belly:"#e8daef",wing:"#4a235a",horn:"#f5eef8",glow:"#7df9ff"},{key:"shadow",name:"Shadowscale",say:"Shadow Scale",kind:"Shadow dragon",main:"#2c2c3a",dark:"#0c0c12",belly:"#6c5b7b",wing:"#17171f",horn:"#bdb4c7",glow:"#ff3b5c"},{key:"gold",name:"Goldhorn",say:"Gold Horn",kind:"Treasure dragon",main:"#d4ac0d",dark:"#7d6608",belly:"#fcf3cf",wing:"#9a7d0a",horn:"#ffffff",glow:"#fff3a0"}],z=[{id:"fire",text:t=>`${t.name} breathes fire!`,spoken:t=>`${t.say} breathes fire!`},{id:"fly",text:t=>`${t.name} flies over the volcano!`,spoken:t=>`${t.say} flies over the volcano!`},{id:"treasure",text:t=>`${t.name} finds a treasure hoard!`,spoken:t=>`${t.say} finds a treasure hoard!`},{id:"skyfire",text:t=>`${t.name} lights up the sky!`,spoken:t=>`${t.say} lights up the sky!`}],D=["M-8 -92 L-2 -78 L-12 -66 L-2 -52 L-8 -42","M18 -82 L8 -68 L20 -56 L10 -40","M-34 -44 L-20 -36 L-28 -22 L-12 -14","M32 -34 L20 -24 L30 -12 L16 -2"];function G(t){const n=`dg-${t.key}`,m=`
        <linearGradient id="${n}-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.main}"/><stop offset="1" stop-color="${t.dark}"/></linearGradient>
        <linearGradient id="${n}-wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.wing}"/><stop offset="1" stop-color="${t.dark}"/></linearGradient>
        <linearGradient id="${n}-fire" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffffff"/><stop offset=".15" stop-color="${t.glow}"/><stop offset=".55" stop-color="#ff7a1a"/><stop offset="1" stop-color="#d63031" stop-opacity="0"/></linearGradient>`,i=`stroke="${t.dark}" stroke-width="2.2" stroke-linejoin="round"`,s=l=>`<polygon points="${l}" fill="${t.horn}" ${i} stroke-width="1.5"/>`,o=(l,e,d,c)=>`
        <g transform="${l==="back"?"rotate(24 112 78) translate(6 -2)":"translate(108 82) scale(1.12) translate(-108 -82)"}">
        <g class="dr-wing ${l}" style="transform-origin: ${l==="back"?"112px 78px":"108px 82px"}">
            <path d="${e}" fill="${c}" ${i}/>
            <path d="${d}" fill="none" stroke="${t.dark}" stroke-width="1.6" opacity=".8"/>
        </g></g>`,a=`
        <g class="dr-all">
            ${o("back","M112 78 L104 18 L74 -2 L76 26 L50 26 L64 44 L42 52 L68 64 L86 82 Z","M104 18 L86 82 M76 26 L86 82 M64 44 L86 82",t.dark)}
            <path d="M72 102 C52 112 38 130 18 126 C10 124 5 118 3 112 L13 118 C27 120 41 104 63 92 Z" fill="url(#${n}-body)" ${i}/>
            <path d="M6 116 L-8 106 L-2 128 L12 122 Z" fill="${t.horn}" ${i}/>
            ${s("38,113 34,101 48,108")}${s("54,104 52,92 64,99")}
            <path d="M72 112 C64 128 66 140 70 148 L90 148 L86 140 C84 130 90 122 94 116 Z" fill="${t.dark}" ${i}/>
            ${s("86,73 92,58 99,72")}${s("101,71 108,56 114,72")}${s("117,75 125,62 128,79")}
            <path d="M64 100 C64 80 84 70 104 72 C124 74 136 86 134 104 C132 120 114 128 96 126 C78 124 64 116 64 100 Z" fill="url(#${n}-body)" ${i}/>
            <path d="M96 124 C112 124 128 116 132 102 L125 100 C121 112 110 118 95 118 Z" fill="${t.belly}" opacity=".9"/>
            <path d="M114 114 C116 128 114 140 118 148 L136 148 L131 140 C129 128 131 118 129 108 Z" fill="url(#${n}-body)" ${i}/>
            <path d="M118 148 l3 4 l3 -4 M125 148 l3 4 l3 -4 M70 148 l3 4 l3 -4 M78 148 l3 4 l3 -4" fill="none" stroke="${t.horn}" stroke-width="2"/>
            ${s("124,82 114,76 128,72")}${s("130,66 120,60 134,57")}${s("137,51 129,43 142,43")}
            <path d="M118 92 C128 74 132 56 140 42 L158 48 C150 60 146 80 132 104 Z" fill="url(#${n}-body)" ${i}/>
            <path d="M130 100 C140 84 145 66 152 52 L157 50 C150 66 144 86 134 104 Z" fill="${t.belly}" opacity=".9"/>
            <g class="dr-head" style="transform-origin: 146px 46px">
                <path d="M148 28 L130 4 L156 23 Z" fill="${t.horn}" ${i} stroke-width="1.5"/>
                <path d="M158 24 L155 -2 L169 22 Z" fill="${t.horn}" ${i} stroke-width="1.5"/>
                <g class="dr-jaw" style="transform-origin: 152px 46px">
                    <path d="M150 46 L190 46 C188 53 180 58 168 58 C158 58 152 54 150 46 Z" fill="${t.dark}" ${i}/>
                    <path d="M170 46 l2.5 5 l2.5 -5 M179 46 l2.5 5 l2.5 -5" fill="${t.horn}" stroke="${t.horn}" stroke-width="1"/>
                </g>
                <path d="M140 30 C148 20 166 20 178 28 L198 36 C200 42 196 46 188 46 L170 47 C160 51 148 51 140 46 C134 40 134 34 140 30 Z" fill="url(#${n}-body)" ${i}/>
                <path d="M152 30 C160 26 170 27 176 31" fill="none" stroke="${t.dark}" stroke-width="2.5" stroke-linecap="round"/>
                <path d="M163 32 L176 34 L166 38 Z" fill="${t.glow}" filter="url(#sk-glow)"/>
                <circle cx="192" cy="38" r="1.8" fill="${t.dark}"/>
                <path class="dr-flame" d="M192 44 C230 22 300 12 360 30 C332 42 332 50 362 64 C300 80 232 70 192 48 Z" fill="url(#${n}-fire)" style="transform-origin: 192px 46px; transform: scale(0)" filter="url(#sk-glow)"/>
            </g>
            ${o("front","M108 82 L94 20 L54 2 L60 30 L30 34 L48 52 L24 62 L56 70 L76 88 Z","M94 20 L76 88 M60 30 L76 88 M48 52 L76 88",`url(#${n}-wing)`)}
        </g>`;return{defs:m,body:a,viewBox:"-14 -14 230 172"}}function U(t){const n=`
        <linearGradient id="dh-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="260">
            <stop offset="0" stop-color="#05020a"/><stop offset=".55" stop-color="#1d0a1c"/><stop offset=".85" stop-color="#4a1530"/><stop offset="1" stop-color="#8a2a1a"/></linearGradient>
        <linearGradient id="dh-ground" gradientUnits="userSpaceOnUse" x1="0" y1="255" x2="0" y2="420">
            <stop offset="0" stop-color="#1c0b10"/><stop offset="1" stop-color="#040103"/></linearGradient>
        <radialGradient id="dh-egg" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="#5b4170"/><stop offset=".55" stop-color="#241631"/><stop offset="1" stop-color="#0d0714"/></radialGradient>
        <radialGradient id="dh-eggglow" cx=".5" cy=".55" r=".5"><stop offset="0" stop-color="${t.glow}" stop-opacity=".95"/><stop offset="1" stop-color="${t.glow}" stop-opacity="0"/></radialGradient>
        <radialGradient id="dh-moon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd8a8"/><stop offset=".6" stop-color="#ff8a4c" stop-opacity=".55"/><stop offset="1" stop-color="#ff5a1a" stop-opacity="0"/></radialGradient>
        <pattern id="dh-scales" width="16" height="10" patternUnits="userSpaceOnUse"><path d="M0 10 A8 8 0 0 1 16 10 M-8 5 A8 8 0 0 1 8 5 M8 5 A8 8 0 0 1 24 5" fill="none" stroke="#fff" stroke-opacity=".09" stroke-width="1.2"/></pattern>
        <radialGradient id="dh-gold" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#fff3a0"/><stop offset=".5" stop-color="#f1c40f"/><stop offset="1" stop-color="#9a7d0a"/></radialGradient>`,i=`
        <rect x="-1200" y="-1000" width="3200" height="1270" fill="url(#dh-sky)"/>
        ${Array.from({length:22},(l,e)=>`<circle cx="${e*137%1400-300}" cy="${-260+e*71%300}" r="${e%3?1:1.6}" fill="#fff" opacity="${.3+e%4*.15}"/>`).join("")}
        <circle cx="640" cy="64" r="70" fill="url(#dh-moon)"/>
        <circle cx="640" cy="64" r="26" fill="#ffe1c2" opacity=".85"/>
        <path d="M-1200 262 L-1200 170 L-500 150 L-260 120 L-90 175 L0 150 L70 170 L150 140 L230 168 L330 150 L420 176 L520 140 L600 168 L700 136 L800 160 L920 120 L1100 150 L2000 140 L2000 262 Z" fill="#2a0f22"/>
        <g>
            <path d="M30 262 L150 92 L194 92 L320 262 Z" fill="#1d0918"/>
            <path d="M150 92 L194 92 L186 104 L158 104 Z" fill="#ff7a1a" filter="url(#sk-glow-big)"/>
            <path d="M166 100 C160 140 176 170 160 210 M180 100 C186 150 200 180 214 236" fill="none" stroke="#ff5a1a" stroke-width="3.5" filter="url(#sk-glow)" opacity=".9"/>
            <g filter="url(#sk-blur)" opacity=".45"><circle cx="172" cy="70" r="18" fill="#6b3a4a"/><circle cx="190" cy="42" r="24" fill="#5a2e40"/><circle cx="214" cy="10" r="30" fill="#4a2536"/></g>
        </g>
        <path d="M540 262 L620 128 L668 150 L726 104 L840 262 Z" fill="#1a0814"/>
        <path d="M726 104 L700 150 M620 128 L640 170" stroke="#ff7a1a" stroke-width="1.2" opacity=".35"/>
        <rect x="-1200" y="255" width="3200" height="900" fill="url(#dh-ground)"/>
        <path d="M-300 276 L40 268 L120 284 L250 274 M540 282 L650 270 L760 286 L1100 274 M260 300 L360 292 L470 304" fill="none" stroke="#ff6a00" stroke-width="2.5" filter="url(#sk-glow)" opacity=".85"/>
        <g class="dh-hoard" style="transform-origin: 250px 262px; transform: scale(0)">
            <path d="M150 262 C170 220 230 206 260 212 C300 206 340 226 356 262 Z" fill="url(#dh-gold)" stroke="#7d6608" stroke-width="2"/>
            ${[[190,240],[214,226],[240,220],[266,224],[292,232],[318,246],[230,246],[276,248],[204,254],[256,236]].map(([l,e])=>`<ellipse cx="${l}" cy="${e}" rx="8" ry="4" fill="#ffe066" stroke="#9a7d0a" stroke-width="1.5"/>`).join("")}
            <polygon points="246,206 256,192 266,206 256,216" fill="#e74c3c" stroke="#fff" stroke-width="1"/>
            <polygon points="300,224 308,212 316,224 308,232" fill="#3498db" stroke="#fff" stroke-width="1"/>
            <path d="M206 216 L212 196 L222 206 L230 192 L236 214 Z" fill="#f1c40f" stroke="#9a7d0a" stroke-width="1.5"/>
        </g>`,s=[[-58,2,22],[-36,-6,18],[40,-4,20],[60,2,24],[-12,6,26],[14,6,22]].map(([l,e,d])=>`<path d="M${l-d} ${e+6} L${l-d*.6} ${e-d*.6} L${l+d*.2} ${e-d*.8} L${l+d} ${e-d*.2} L${l+d*.8} ${e+6} Z" fill="#241018" stroke="${t.glow}" stroke-opacity=".35" stroke-width="1.5"/>`).join(""),o=G(t),a=`
        <g transform="translate(400 258) scale(1.25)">
            <ellipse cx="0" cy="-6" rx="80" ry="16" fill="${t.glow}" opacity=".18" filter="url(#sk-blur)"/>
            <g class="dh-egg fb-base">
                <ellipse cx="0" cy="-50" rx="37" ry="48" fill="url(#dh-egg)" stroke="#0d0714" stroke-width="3"/>
                <ellipse cx="0" cy="-50" rx="37" ry="48" fill="url(#dh-scales)"/>
                <ellipse class="dh-inner" cx="0" cy="-46" rx="30" ry="40" fill="url(#dh-eggglow)" opacity="0"/>
                <ellipse cx="-13" cy="-72" rx="7" ry="13" fill="#fff" opacity=".14" transform="rotate(-20 -13 -72)"/>
                ${D.map(l=>`<path class="dh-crack" d="${l}" fill="none" stroke="${t.glow}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" filter="url(#sk-glow)" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`).join("")}
            </g>
            ${s}
        </g>
        <g transform="translate(300 106)"><g class="dh-dragon fb-base" style="opacity: 0">${o.body}</g></g>`;return{defs:n+o.defs,backdrop:i,actors:a}}const q=`
    .dh-egg.beat { animation: dh-beat 1.1s ease-in-out infinite; }
    @keyframes dh-beat { 0%, 100% { transform: scale(1); } 12% { transform: scale(1.04, 1.03); } 24% { transform: scale(1); } 36% { transform: scale(1.025); } }
    .dh-dragon .dr-all { animation: dh-breathe 2.4s ease-in-out infinite; transform-box: fill-box; transform-origin: 50% 100%; }
    @keyframes dh-breathe { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.015, 1.03); } }
    .dh-dragon.flap .dr-wing { animation: dh-flap .36s ease-in-out infinite alternate; }
    @keyframes dh-flap { from { transform: rotate(-24deg); } to { transform: rotate(28deg); } }
    .dh-flame-on { animation: dh-flicker .12s steps(2) infinite; }
    @keyframes dh-flicker { 50% { opacity: .82; } }
`;function P(t,n,m){return S(t,n,m,{key:"dragon",theme:"dragon",title:"Dragon Hatch",sounds:A,defaults:j,readPrompt:"Read it 👀 Find the picture",writePrompt:"Write it ✏️ The magic e is ready",finalePrompt:"The egg is hatching!",again:()=>P(t,n,m),scene(i,s){const o=M(E),a=Z(i,s,U(o)),l=document.createElement("style");l.textContent=q,i.appendChild(l),a.embers(26,{area:{x:-100,y:280,w:1e3}});const e=a.$(".dh-egg"),d=a.$(".dh-inner"),c=a.$(".dh-dragon"),w=[...c.querySelectorAll(".dr-wing")],k=c.querySelector(".dr-head"),L=c.querySelector(".dr-jaw"),y=c.querySelector(".dr-flame"),x=async()=>{p.bigRoar(),f(k,[{transform:"rotate(0)"},{transform:"rotate(-16deg)"},{transform:"rotate(-16deg)",offset:.8},{transform:"rotate(0)"}],{duration:1300,fill:"none"}),f(L,[{transform:"rotate(0)"},{transform:"rotate(24deg)"},{transform:"rotate(24deg)",offset:.8},{transform:"rotate(0)"}],{duration:1300,fill:"none"}),a.ring(400,256,{color:o.glow,r:260,width:5,ms:1e3}),await a.shake(14,900)};return{async advance(g){p.slam();const h=a.svg.querySelectorAll(".dh-crack")[g-1];f(h,[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:450,easing:"ease-out"}),f(d,[{opacity:d.style.opacity||0},{opacity:Math.min(1,.22*g+.1)}],500),d.style.opacity=Math.min(1,.22*g+.1),a.flash(o.glow,450,.22),a.shake(5,350),u(h,{colors:[o.glow,"#ff7a1a","#fff"],count:14,spread:90,size:5}),await f(e,[{transform:"rotate(0)"},{transform:"rotate(-9deg)"},{transform:"rotate(7deg)"},{transform:"rotate(-4deg)"},{transform:"rotate(0)"}],{duration:650,fill:"none"}),g>=2&&e.classList.add("beat")},async finale(g){const h=M(z);e.classList.remove("beat"),await a.camera({x:240,y:30,w:330,h:240},900);for(let r=0;r<3;r++)p.slam(),a.shake(4+r*3,300),await f(e,[{transform:"rotate(0)"},{transform:`rotate(${r%2?12:-12}deg)`},{transform:"rotate(0)"}],{duration:300,fill:"none"}),await s.wait(140);if(a.flash(o.glow,700,.85),a.shards(400,196,{fill:"#241631",stroke:o.glow,count:10,spread:170,size:16}),e.style.opacity="0",c.style.opacity="1",w.forEach(r=>{r.style.transform="rotate(55deg)"}),await f(c,[{transform:"scale(0.15)",opacity:0},{transform:"scale(1.08)",opacity:1},{transform:"scale(1)",opacity:1}],{duration:650,easing:"cubic-bezier(.3,1.4,.5,1)"}),p.whoosh(),await Promise.all(w.map(r=>f(r,[{transform:"rotate(55deg)"},{transform:"rotate(-12deg)"},{transform:"rotate(0deg)"}],{duration:650,easing:"ease-out"}))),w.forEach(r=>{r.style.transform=""}),s.prompt.textContent=`You hatched ${o.name}!`,C(`You hatched ${o.say}!`),await x(),await s.wait(700),g(h.text(o)),C(h.spoken(o)),h.id==="fire"){a.camera({x:250,y:-20,w:560,h:300},700),await s.wait(400),f(L,[{transform:"rotate(0)"},{transform:"rotate(22deg)"}],{duration:250});for(let r=0;r<3;r++)p.flame(),y.classList.add("dh-flame-on"),a.flash("#ff7a1a",500,.3),a.shake(6,500),await f(y,[{transform:"scale(0.1, 0.3)"},{transform:"scale(1.05, 1.1)",offset:.25},{transform:"scale(1, 1)",offset:.8},{transform:"scale(0)"}],{duration:950,fill:"none"}),u(y,{colors:[o.glow,"#ff7a1a","#ffd23f"],count:12,spread:120,size:6});y.classList.remove("dh-flame-on"),f(L,[{transform:"rotate(22deg)"},{transform:"rotate(0)"}],{duration:250})}else if(h.id==="fly")a.camera({x:-60,y:-120,w:920,h:420},900),c.classList.add("flap"),p.whoosh(),await f(c,[{transform:"translate(0, 0) rotate(0)"},{transform:"translate(-150px, -150px) rotate(-12deg)",offset:.25},{transform:"translate(-60px, -230px) rotate(6deg)",offset:.45},{transform:"translate(250px, -190px) rotate(12deg)",offset:.7},{transform:"translate(120px, -60px) rotate(-6deg)",offset:.88},{transform:"translate(0, 0) rotate(0)"}],{duration:3e3,easing:"ease-in-out",fill:"none"}),c.classList.remove("flap"),p.slam(),a.shake(10,500),a.ring(400,256,{color:o.glow,r:200});else if(h.id==="treasure"){const r=a.$(".dh-hoard");a.camera({x:120,y:-10,w:470,h:290},700),p.slam(),a.shake(8,500),await f(r,[{transform:"scale(0)"},{transform:"scale(1.1)"},{transform:"scale(1)"}],{duration:700,easing:"ease-out"});for(let b=0;b<3;b++)p.coin(),u(r,{colors:["#ffe066","#f1c40f","#fff","#e74c3c","#3498db"],count:16,spread:140,size:6}),await s.wait(350);await x()}else{a.camera({x:180,y:-230,w:440,h:500},800),await f(k,[{transform:"rotate(0)"},{transform:"rotate(-38deg)"}],{duration:400}),p.flame();const r=$("g",{filter:"url(#sk-glow-big)"},a.fx);$("circle",{cx:486,cy:120,r:18,fill:o.glow},r),$("circle",{cx:486,cy:120,r:9,fill:"#fff"},r),await f(r,[{transform:"translate(0, 0) scale(0.5)"},{transform:"translate(-60px, -300px) scale(1.4)"}],{duration:900,easing:"ease-in"}),r.remove(),p.thunder(),a.flash(o.glow,700,.6),a.burstAtPoint(426,-180,{colors:[o.glow,"#fff","#ff7a1a","#ffd23f"],count:40,spread:260,size:7}),a.ring(426,-180,{color:o.glow,r:220,squash:1,width:6,ms:1100}),a.ring(426,-180,{color:"#fff",r:130,squash:1,width:3,ms:800}),a.shake(10,600),await s.wait(500),a.burstAtPoint(380,-140,{colors:[o.glow,"#fff"],count:24,spread:180,size:5}),a.burstAtPoint(480,-200,{colors:["#ff7a1a","#fff"],count:24,spread:180,size:5}),await s.wait(900),f(k,[{transform:"rotate(-38deg)"},{transform:"rotate(0)"}],{duration:500})}return await a.camera({x:240,y:30,w:330,h:240},700),{emoji:v(G(o),o.name,o.kind),title:h.text(o)}}}}})}export{j as DEFAULTS,E as DRAGONS,G as dragonArt,P as initDragonHatch};
