import{c as E,R as C}from"./read-write-C6tVsS0w.js";import{c as N,s as x,t as B}from"./scene-kit-CewSXdJn.js";import{j as v,i as G,e as n,f}from"./index-DlBmAW_6.js";const T=["c","y-baby","al"],I=["w-city","w-rice","w-pencil","w-face","w-mice","w-baby","w-puppy","w-bunny","w-teddy","w-pony","w-walk","w-talk","w-chalk","w-wall"],q=[{name:"Crimson",main:"#c0392b",dark:"#6e1d15",light:"#ec7063",glow:"#00e5ff"},{name:"Cobalt",main:"#1f5fbf",dark:"#0d2b5c",light:"#5dade2",glow:"#ffd23f"},{name:"Emerald",main:"#16a085",dark:"#0b4f42",light:"#48c9b0",glow:"#ff4081"},{name:"Violet",main:"#7d3cc8",dark:"#3b1a63",light:"#bb8fce",glow:"#69f0ae"},{name:"Gold",main:"#d4a017",dark:"#6e5207",light:"#f7dc6f",glow:"#00e5ff"},{name:"Graphite",main:"#4d5a66",dark:"#1c232a",light:"#85929e",glow:"#ff5252"}],V=[["Volt","Volt"],["Titan","Titan"],["Blaze","Blaze"],["Atlas","Atlas"],["Nova","Nova"],["Bolt","Bolt"],["Zeta","Zeta"],["Rex","Rex"]],W=[{id:"rocket",text:e=>`${e} fires rocket boots! Whoosh!`},{id:"lasers",text:e=>`${e} zaps the drones with laser eyes!`},{id:"punch",text:e=>`${e} does a power punch! BOOM!`},{id:"sword",text:e=>`${e} draws an energy sword!`}],R=["legs","body","arms","head"],a=[400,262];function S(e){const r='stroke="#0b0f14" stroke-width="2.2" stroke-linejoin="round"',w="#3d4852",b="#7f8c99",i=`
        <linearGradient id="bt-${e.name}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${e.light}"/><stop offset=".45" stop-color="${e.main}"/><stop offset="1" stop-color="${e.dark}"/></linearGradient>
        <linearGradient id="bt-steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2c353d"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="#2c353d"/></linearGradient>
        <radialGradient id="bt-core-${e.name}" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="${e.glow}"/><stop offset="1" stop-color="${e.glow}" stop-opacity="0"/></radialGradient>
        <linearGradient id="bt-jet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#ffd23f"/><stop offset=".7" stop-color="#ff7a1a"/><stop offset="1" stop-color="#ff3b1a" stop-opacity="0"/></linearGradient>`,s=`url(#bt-${e.name})`,y=o=>`
        <rect x="${o-8}" y="-80" width="16" height="32" rx="3" fill="url(#bt-steel)" ${r}/>
        <circle cx="${o}" cy="-46" r="8" fill="${w}" ${r}/>
        <path d="M${o-12} -44 L${o+12} -44 L${o+10} -12 L${o-10} -12 Z" fill="${s}" ${r}/>
        <path d="M${o-7} -38 L${o+7} -38" stroke="${e.dark}" stroke-width="2"/>
        <path d="M${o-16} -12 L${o+16} -12 L${o+18} 0 L${o-18} 0 Z" fill="${w}" ${r}/>`,$=o=>{const t=o*46;return`
        <rect x="${t-7}" y="-128" width="14" height="30" rx="3" fill="url(#bt-steel)" ${r}/>
        <path d="M${t-11} -100 L${t+11} -100 L${t+13} -66 L${t-13} -66 Z" fill="${s}" ${r}/>
        <path d="M${t-9} -90 L${t+9} -90 M${t-9} -82 L${t+9} -82" stroke="${e.dark}" stroke-width="2"/>
        <rect x="${t-12}" y="-66" width="24" height="18" rx="5" fill="${w}" ${r}/>
        <path d="M${t-12} -60 L${t+12} -60 M${t-12} -54 L${t+12} -54" stroke="#0b0f14" stroke-width="1.5"/>
        <path d="M${t-20} -144 C${t-20} -152 ${t+20} -152 ${t+20} -144 L${t+16} -124 L${t-16} -124 Z" fill="${s}" ${r}/>`},g=`
        <g class="bt-part bt-legs">
            <g class="bt-jets" opacity="0">
                <path class="bt-flame" d="M-30 0 L-10 0 L-20 46 Z M10 0 L30 0 L20 46 Z" fill="url(#bt-jet)" filter="url(#sk-glow)"/>
            </g>
            ${y(-20)}${y(20)}
        </g>
        <g class="bt-part bt-body">
            <rect x="-26" y="-92" width="52" height="16" rx="4" fill="${w}" ${r}/>
            <path d="M-38 -146 L38 -146 L30 -92 L-30 -92 Z" fill="${s}" ${r}/>
            <path d="M-38 -146 L38 -146 L36 -134 L-36 -134 Z" fill="${e.light}" opacity=".35"/>
            <path d="M-26 -104 L-12 -104 M12 -104 L26 -104 M-24 -98 L-12 -98 M12 -98 L24 -98" stroke="${e.dark}" stroke-width="2.5" stroke-linecap="round"/>
            <circle cx="0" cy="-118" r="15" fill="#0b0f14" stroke="${b}" stroke-width="3"/>
            <circle class="bt-core" cx="0" cy="-118" r="11" fill="url(#bt-core-${e.name})" opacity=".35"/>
            <path class="bt-core-spin" d="M0 -128 L0 -108 M-10 -118 L10 -118" stroke="${e.glow}" stroke-width="2" opacity=".5" style="transform-box: fill-box; transform-origin: center"/>
        </g>
        <g class="bt-part bt-arms">
            <g class="bt-arm-l">${$(-1)}</g>
            <g class="bt-arm-r" style="transform-origin: 46px -136px">
                ${$(1)}
                <rect class="bt-sword" x="42" y="-128" width="8" height="72" rx="4" fill="${e.glow}" filter="url(#sk-glow-big)" style="transform-box: fill-box; transform-origin: 50% 100%; transform: scaleY(0)"/>
            </g>
        </g>
        <g class="bt-part bt-head">
            <rect x="-10" y="-156" width="20" height="12" fill="url(#bt-steel)" ${r}/>
            <path d="M-26 -160 L-24 -190 C-20 -200 20 -200 24 -190 L26 -160 Z" fill="${s}" ${r}/>
            <rect x="-20" y="-182" width="40" height="11" rx="5" fill="#0b0f14"/>
            <rect class="bt-visor" x="-18" y="-180" width="36" height="7" rx="3.5" fill="${e.glow}" filter="url(#sk-glow)" opacity=".15"/>
            <path d="M14 -198 L22 -214" stroke="${b}" stroke-width="3" stroke-linecap="round"/>
            <circle class="bt-tip" cx="22" cy="-216" r="3.5" fill="${e.glow}" filter="url(#sk-glow)"/>
            <path d="M-28 -176 L-32 -176 L-32 -166 L-28 -166 M28 -176 L32 -176 L32 -166 L28 -166" fill="${w}" ${r}/>
        </g>`;return{defs:i,body:g,viewBox:"-70 -226 140 280"}}function F(e){const r=`
        <linearGradient id="bl-wall" gradientUnits="userSpaceOnUse" x1="0" y1="-300" x2="0" y2="262"><stop offset="0" stop-color="#03070d"/><stop offset="1" stop-color="#0d2233"/></linearGradient>
        <linearGradient id="bl-floor" gradientUnits="userSpaceOnUse" x1="0" y1="262" x2="0" y2="460"><stop offset="0" stop-color="#1b2a38"/><stop offset="1" stop-color="#05090d"/></linearGradient>
        <pattern id="bl-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0 L0 0 L0 24" fill="none" stroke="#00e5ff" stroke-opacity=".09" stroke-width="1"/></pattern>
        <pattern id="bl-hazard" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="7" height="14" fill="#f1c40f"/><rect x="7" width="7" height="14" fill="#17202a"/></pattern>
        <radialGradient id="bl-padglow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="${e.glow}" stop-opacity=".55"/><stop offset="1" stop-color="${e.glow}" stop-opacity="0"/></radialGradient>
        ${S(e).defs}`,w=(y,$,g,o,t)=>`<g transform="translate(${y} ${$})"><rect width="${g}" height="${o}" rx="6" fill="#06121c" stroke="#00e5ff" stroke-opacity=".5" stroke-width="2"/>${t}</g>`,b=R.map((y,$)=>`
        <g transform="translate(12 ${24+$*22})">
            <rect class="bl-box" width="12" height="12" rx="2" fill="none" stroke="#5d7a8c" stroke-width="2"/>
            <path class="bl-tick" d="M2 6 L5 10 L11 2" fill="none" stroke="#69f0ae" stroke-width="2.5" opacity="0"/>
            <text class="bl-label" x="20" y="11" font-size="13" font-weight="800" fill="#5d7a8c" font-family="Outfit, sans-serif" letter-spacing="1">${y.toUpperCase()}</text>
        </g>`).join(""),i=`
        <rect x="-1200" y="-1200" width="3200" height="1462" fill="url(#bl-wall)"/>
        <rect x="-1200" y="-1200" width="3200" height="1462" fill="url(#bl-grid)"/>
        <path d="M-1200 20 L2000 20 M-1200 28 L2000 28" stroke="#2c3e50" stroke-width="3"/>
        <g class="bl-crane"><rect x="370" y="14" width="60" height="16" rx="3" fill="#2c3e50" stroke="#00e5ff" stroke-opacity=".4"/><path d="M400 30 L400 54" stroke="#5d6d7e" stroke-width="3"/><path d="M390 54 L410 54 L404 62 L396 62 Z" fill="#5d6d7e"/></g>
        <g opacity=".85">
            <rect x="230" y="40" width="14" height="222" fill="#22313f" stroke="#0b0f14" stroke-width="2"/><rect x="230" y="200" width="14" height="40" fill="url(#bl-hazard)"/>
            <rect x="556" y="40" width="14" height="222" fill="#22313f" stroke="#0b0f14" stroke-width="2"/><rect x="556" y="200" width="14" height="40" fill="url(#bl-hazard)"/>
            <rect x="244" y="120" width="30" height="8" fill="#34495e"/><rect x="526" y="120" width="30" height="8" fill="#34495e"/>
        </g>
        ${w(40,60,120,118,`<text x="12" y="16" font-size="11" font-weight="800" fill="#00e5ff" font-family="Outfit, sans-serif" letter-spacing="2" opacity=".8">BUILD</text>${b}`)}
        ${w(640,60,120,118,`
            <text x="12" y="16" font-size="11" font-weight="800" fill="#00e5ff" font-family="Outfit, sans-serif" letter-spacing="2" opacity=".8">POWER</text>
            <rect x="14" y="26" width="92" height="20" rx="4" fill="none" stroke="#5d7a8c" stroke-width="2"/>
            <rect class="bl-power" x="17" y="29" width="0" height="14" rx="2" fill="${e.glow}" filter="url(#sk-glow)"/>
            <text class="bl-pct" x="60" y="72" text-anchor="middle" font-size="22" font-weight="900" fill="${e.glow}" font-family="Outfit, sans-serif">0%</text>
            <path class="bl-wave" d="M12 96 L30 96 L36 84 L44 106 L52 90 L58 96 L108 96" fill="none" stroke="#69f0ae" stroke-width="2" opacity=".6"/>`)}
        <rect x="-1200" y="262" width="3200" height="1000" fill="url(#bl-floor)"/>
        <path d="M-1200 262 L2000 262" stroke="#00e5ff" stroke-opacity=".35" stroke-width="2"/>
        <ellipse cx="${a[0]}" cy="${a[1]+4}" rx="110" ry="18" fill="url(#bl-padglow)"/>
        <ellipse cx="${a[0]}" cy="${a[1]+4}" rx="80" ry="11" fill="#17202a" stroke="${e.glow}" stroke-width="2.5" filter="url(#sk-glow)"/>
        <ellipse cx="${a[0]}" cy="${a[1]+4}" rx="58" ry="7" fill="none" stroke="${e.glow}" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="6 5"/>`,s=`<g transform="translate(${a[0]} ${a[1]})"><g class="bt-bot">${S(e).body}</g></g>`;return{defs:r,backdrop:i,actors:s}}const J=`
    .sk-svg .bt-part { opacity: 0; }
    .sk-svg .bt-part.on { opacity: 1; }
    .bt-core-spin.on { animation: bt-spin .6s linear infinite; opacity: 1 !important; }
    @keyframes bt-spin { to { transform: rotate(360deg); } }
    .bt-tip { animation: bt-blink 1.2s steps(2) infinite; }
    @keyframes bt-blink { 50% { opacity: .2; } }
    .bt-flame.on { animation: bt-flicker .1s steps(2) infinite; }
    @keyframes bt-flicker { 50% { opacity: .75; } }
    .bl-wave { animation: bl-scan 1.6s linear infinite; }
    @keyframes bl-scan { from { stroke-dashoffset: 0; } to { stroke-dashoffset: -40; } }
`;function H(e,r,w){return E(e,r,w,{key:"lab",theme:"lab",title:"Bot Lab",sounds:T,defaults:I,finalePrompt:"Robot complete!",again:()=>H(e,r,w),scene(b,i){const s=v(q),[y,$]=v(V),g=`${y}-${2+Math.floor(Math.random()*8)}`,o=g.replace("-"," "),t=N(b,i,F(s)),z=document.createElement("style");z.textContent=J,b.appendChild(z),t.embers(12,{area:{x:0,y:270,w:800},colors:["#00e5ff","#84ffff"],rise:140,size:[.8,1.6]});const L=t.$(".bt-bot"),M=t.$(".bl-power"),j=t.$(".bl-pct"),O=h=>{f(M,[{width:`${M.getAttribute("width")}px`},{width:`${86*h/100}px`}],{duration:500}),M.setAttribute("width",86*h/100),j.textContent=`${Math.round(h)}%`},U=t.$(".bt-core"),A=t.$(".bt-visor"),P=(h,p)=>{n.spark(),t.burstAtPoint(h,p,{colors:["#fff","#ffd23f","#84ffff"],count:16,spread:70,size:3})},Z={legs:[[380,182],[420,182]],body:[[400,170],[400,120]],arms:[[354,128],[446,128]],head:[[400,108]]};return{async advance(h){var l;const p=R[Math.min(h,C)-1],u=t.$(`.bt-${p}`);u.classList.add("on"),n.whoosh(),await f(u,[{transform:"translateY(-320px)"},{transform:"translateY(0)",offset:.7},{transform:"translateY(-10px)",offset:.85},{transform:"translateY(0)"}],{duration:650,easing:"ease-in"}),n.clank(),t.shake(7,350),t.flash("#84ffff",340,.18);for(const[c,d]of Z[p])P(c,d);const k=t.svg.querySelectorAll(".bl-tick")[h-1];k==null||k.setAttribute("opacity","1"),(l=t.svg.querySelectorAll(".bl-label")[h-1])==null||l.setAttribute("fill","#e8f8f5"),O(h/C*80),await i.wait(300),P(...Z[p][0])},async finale(h){const p=v(W),u={x:290,y:30,w:220,h:250};await t.camera(u,900),i.prompt.textContent="Powering up...",G("Powering up!"),n.charge(),t.$(".bt-core-spin").classList.add("on"),O(100),await f(U,[{transform:"scale(1)",opacity:.35},{transform:"scale(1.8)",opacity:1},{transform:"scale(1.2)",opacity:1}],{duration:1e3,easing:"ease-in"}),U.style.opacity="1";for(let l=0;l<3;l++)A.setAttribute("opacity","1"),n.tick(),await i.wait(110),A.setAttribute("opacity",".15"),await i.wait(110);if(A.setAttribute("opacity","1"),n.powerUp(),t.flash(s.glow,500,.3),t.ring(a[0],a[1]+4,{color:s.glow,r:160,width:4}),i.prompt.textContent=`${g} is online!`,G(`${o} is online!`),await i.wait(1500),h(p.text(g)),G(p.text(o)),p.id==="rocket"){const l=t.$(".bt-jets"),c=t.$(".bt-flame");t.camera({x:220,y:-260,w:360,h:540},700),l.setAttribute("opacity","1"),c.classList.add("on"),n.flame(),t.shake(6,600),await f(L,[{transform:"translateY(0)"},{transform:"translateY(4px)",offset:.2},{transform:"translateY(-260px)"}],{duration:1400,easing:"ease-in"}),n.whoosh(),await f(L,[{transform:"translateY(-260px)"},{transform:"translateY(-280px) rotate(4deg)"},{transform:"translateY(-260px) rotate(-4deg)"},{transform:"translateY(0)"}],{duration:1600,easing:"ease-in-out"}),c.classList.remove("on"),l.setAttribute("opacity","0"),n.slam(),t.shake(12,500),t.ring(a[0],a[1]+4,{color:"#ffd23f",r:200,width:5}),t.burstAtPoint(a[0],a[1],{colors:["#ffd23f","#ff7a1a","#fff"],count:24,spread:150,size:5})}else if(p.id==="lasers"){t.camera({x:300,y:-60,w:500,h:340},700);const l=[[530,-30],[640,0],[590,-80]].map(([c,d])=>{const m=x("g",{transform:`translate(${c} ${d}) scale(1.6)`},t.fx);return x("ellipse",{rx:18,ry:7,fill:"#2c3e50",stroke:"#ff5252","stroke-width":2},m),x("circle",{r:4,fill:"#ff5252",filter:"url(#sk-glow)"},m),x("path",{d:"M-24 -6 L-12 -6 M12 -6 L24 -6",stroke:"#7f8c99","stroke-width":2},m),{d:m,x:c,y:d}});l.forEach(({d:c},d)=>f(c,[{transform:"translateY(0)"},{transform:"translateY(-6px)"}],{duration:400+d*80,iterations:8,direction:"alternate",fill:"none"})),await i.wait(700);for(const{d:c,x:d,y:m}of l){n.laser();const Y=x("g",{filter:"url(#sk-glow-big)"},t.fx);for(const D of[392,408])x("line",{x1:D,y1:a[1]-176,x2:d,y2:m,stroke:s.glow,"stroke-width":4,"stroke-linecap":"round"},Y);await f(Y,[{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.7},{opacity:0}],{duration:420}),Y.remove(),n.zap(),t.burstAtPoint(d,m,{colors:["#ff5252","#ffd23f","#fff"],count:20,spread:90,size:5}),t.ring(d,m,{color:"#ffd23f",r:50,squash:1,width:3,ms:500}),c.remove(),await i.wait(250)}}else if(p.id==="punch"){const l=t.$(".bt-arm-r");t.camera({x:200,y:0,w:400,h:300},600),n.charge(),await f(l,[{transform:"rotate(0)"},{transform:"rotate(-160deg)"}],{duration:600,easing:"ease-out"}),await i.wait(250),await f(L,[{transform:"translateY(0)"},{transform:"translateY(-30px)"},{transform:"translateY(6px)"},{transform:"translateY(0)"}],{duration:500,easing:"ease-in"}),f(l,[{transform:"rotate(-160deg)"},{transform:"rotate(0)"}],{duration:200}),n.thunder(),t.flash("#fff",500,.5),t.shake(16,800),t.ring(a[0],a[1]+4,{color:s.glow,r:320,width:6,ms:900}),t.ring(a[0],a[1]+4,{color:"#fff",r:200,width:3,ms:700}),t.burstAtPoint(a[0]+40,a[1],{colors:["#fff",s.glow,"#7f8c99"],count:30,spread:200,size:5}),await i.wait(900)}else{const l=t.$(".bt-arm-r"),c=t.$(".bt-sword");t.camera({x:240,y:-40,w:340,h:320},600),await f(l,[{transform:"rotate(0)"},{transform:"rotate(-150deg)"}],{duration:500,easing:"ease-out"}),n.charge(),await f(c,[{transform:"scaleY(0)"},{transform:"scaleY(1.15)"},{transform:"scaleY(1)"}],{duration:500}),t.flash(s.glow,400,.3),await i.wait(400),n.laser(),n.whoosh(),await f(l,[{transform:"rotate(-150deg)"},{transform:"rotate(-20deg)"}],{duration:280,easing:"ease-in"});const d=x("path",{d:"M520 40 A150 150 0 0 1 470 250",fill:"none",stroke:s.glow,"stroke-width":8,"stroke-linecap":"round",filter:"url(#sk-glow-big)",pathLength:1,"stroke-dasharray":1,"stroke-dashoffset":1},t.fx);await f(d,[{strokeDashoffset:1,opacity:1},{strokeDashoffset:0,opacity:1,offset:.5},{strokeDashoffset:0,opacity:0}],{duration:650}),d.remove(),t.shake(8,400),await i.wait(500)}await t.camera(u,700);const k=S(s);return k.body=k.body.replace('opacity=".15"','opacity="1"').replace('opacity=".35"','opacity="1"'),{emoji:B(k,g,`${s.name} mech`),title:p.text(g)}}}}})}export{I as DEFAULTS,q as PAINTS,S as botArt,H as initBotLab};
