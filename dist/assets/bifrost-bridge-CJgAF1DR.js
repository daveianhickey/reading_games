import{c as D,R as k}from"./read-write-B7WFhhrk.js";import{c as Y,t as X,s as M,q as I}from"./scene-kit-pCzXb90j.js";import{j as W,i as _,e as L,f as h}from"./index-BbD0VnRy.js";const Q=["wh","ph","ew","oe","au","ey"],V=["w-whale","w-wheel","w-phone","w-photo","w-dolphin","w-stew","w-screw","w-toe","w-doe","w-sauce","w-key","w-monkey","w-donkey","w-money","w-honey"],C=["#ff5252","#ffab40","#ffee58","#69f0ae","#40c4ff","#b388ff"],H=[{id:"thunder",text:"Thor's hammer! Thunder BOOM!"},{id:"ravens",text:"Odin's ravens fly in to say hello!"},{id:"beam",text:"The Bifrost beam blasts into the sky!"},{id:"lights",text:"The northern lights dance over Asgard!"}],B=[150,205],O=[400,92],R=[650,176],S=s=>I(B,O,R,s),v=`M${B} Q${O} ${R}`,J=["M0 -12 L0 12 M0 -12 L8 -5 M0 -3 L8 4","M0 -12 L0 12 M0 -6 L7 0 L0 6","M0 -12 L0 12 M-7 -5 L0 -12 L7 -5","M0 -12 L0 12 M-7 -12 L0 -4 L7 -12"];function T(s="#7fdbff"){const i=`
        <linearGradient id="mj-steel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d5dde3"/><stop offset=".45" stop-color="#8395a3"/><stop offset="1" stop-color="#34404b"/></linearGradient>
        <linearGradient id="mj-face" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5d6d7e"/><stop offset=".5" stop-color="#aeb6bf"/><stop offset="1" stop-color="#5d6d7e"/></linearGradient>`,l=`
        <g class="mj">
            <path d="M-3 14 L3 14 L3.5 44 L-3.5 44 Z" fill="#5d4037" stroke="#2b1a12" stroke-width="1.5"/>
            <path d="M-3 18 L3 22 M-3 24 L3 28 M-3 30 L3 34 M-3 36 L3 40" stroke="#2b1a12" stroke-width="1.2"/>
            <circle cx="0" cy="47" r="4.5" fill="#d4ac0d" stroke="#7d6608" stroke-width="1.5"/>
            <path d="M0 51 C-6 60 6 64 4 56" fill="none" stroke="#5d4037" stroke-width="2"/>
            <path d="M-26 -12 L26 -12 L29 -8 L29 8 L26 12 L-26 12 L-29 8 L-29 -8 Z" fill="url(#mj-steel)" stroke="#1c2833" stroke-width="2.2"/>
            <rect x="-34" y="-9" width="6" height="18" rx="1.5" fill="url(#mj-face)" stroke="#1c2833" stroke-width="1.5"/>
            <rect x="28" y="-9" width="6" height="18" rx="1.5" fill="url(#mj-face)" stroke="#1c2833" stroke-width="1.5"/>
            <path d="M-20 -6 L20 -6 M-20 6 L20 6" stroke="#1c2833" stroke-width="1" opacity=".5"/>
            <g stroke="${s}" stroke-width="2" fill="none" stroke-linecap="round" filter="url(#sk-glow)">
                <path d="M-14 -4 L-14 4 M-14 -4 L-10 0 M2 -4 L2 4 M-2 -4 L2 -1 L6 -4 M14 -4 L14 4 M10 -1 L14 -4 L18 -1"/>
            </g>
        </g>`;return{defs:i,body:l}}function K(){return`
        <g class="th-cape-wrap"><path class="th-cape" d="M-12 -58 C-28 -40 -34 -14 -26 2 L-6 -4 L-2 -56 Z" fill="#b03a2e" stroke="#4a120c" stroke-width="2"/></g>
        <path d="M-8 -24 L-11 -2 L-2 -2 L0 -24 Z M2 -24 L5 -2 L14 -2 L9 -24 Z" fill="#3e2723" stroke="#1b0f0b" stroke-width="1.5"/>
        <path d="M-13 -3 L-1 -3 L0 1 L-14 1 Z M4 -3 L16 -3 L17 1 L3 1 Z" fill="#1b0f0b"/>
        <circle cx="-14" cy="-38" r="15" fill="#1f4e79" stroke="#bdc3c7" stroke-width="3"/>
        <path d="M-14 -53 L-14 -23 M-29 -38 L1 -38" stroke="#e5e8e8" stroke-width="2.5"/>
        <circle cx="-14" cy="-38" r="4" fill="#d4ac0d" stroke="#7d6608" stroke-width="1"/>
        <path d="M-11 -56 L11 -56 L13 -22 L-13 -22 Z" fill="#34495e" stroke="#17202a" stroke-width="2"/>
        <path d="M-10 -50 L10 -50 M-11 -44 L11 -44 M-12 -38 L12 -38" stroke="#5d6d7e" stroke-width="1.2"/>
        <rect x="-13" y="-31" width="26" height="5" fill="#6e2c00"/><rect x="-2" y="-31" width="5" height="5" fill="#d4ac0d"/>
        <circle cx="2" cy="-66" r="9" fill="#f0c8a0" stroke="#784212" stroke-width="1.2"/>
        <path d="M-6 -64 C-7 -52 2 -44 12 -50 C13 -56 11 -61 10 -63 Z" fill="#e67e22" stroke="#873600" stroke-width="1.2"/>
        <path d="M5 -52 L6 -44 L4 -40" fill="none" stroke="#873600" stroke-width="2"/>
        <circle cx="6" cy="-67" r="1.5" fill="#1b2631"/>
        <path d="M-10 -68 C-10 -81 12 -81 12 -68 Z" fill="#aab7b8" stroke="#4d5656" stroke-width="1.5"/>
        <rect x="4" y="-69" width="2.5" height="7" fill="#7f8c8d"/>
        <path d="M-8 -74 C-22 -88 -26 -74 -16 -68 Z M-6 -76 C-14 -92 -20 -84 -14 -74 Z" fill="#f4f6f7" stroke="#95a5a6" stroke-width="1"/>
        <g class="th-arm" style="transform-origin: 6px -53px">
            <path d="M3 -56 L9 -56 L19 -40 L14 -37 Z" fill="#f0c8a0" stroke="#784212" stroke-width="1.2"/>
            <rect x="2" y="-57" width="8" height="5" fill="#34495e"/>
            <circle cx="17" cy="-38" r="3.6" fill="#f0c8a0" stroke="#784212" stroke-width="1.2"/>
        </g>`}function tt(){const s=(i,l,n)=>`
        <rect x="${i}" y="${176-n}" width="${l}" height="${n}" fill="url(#bb-gold)" stroke="#6e4b0a" stroke-width="2"/>
        <path d="M${i-4} ${176-n} L${i+l/2} ${176-n-l} L${i+l+4} ${176-n} Z" fill="#c9a227" stroke="#6e4b0a" stroke-width="2"/>
        <rect x="${i+l/2-3}" y="${176-n+14}" width="6" height="10" rx="3" fill="#fff7c2" filter="url(#sk-glow)"/>
        <rect x="${i+l/2-3}" y="${176-n+34}" width="6" height="10" rx="3" fill="#fff7c2" filter="url(#sk-glow)" opacity=".8"/>`;return`<g class="bb-asgard">
        <ellipse cx="730" cy="120" rx="110" ry="70" fill="#ffd54f" opacity=".18" filter="url(#sk-blur)"/>
        ${s(676,22,84)}${s(744,26,128)}${s(784,22,92)}${s(712,28,104)}
        <rect x="668" y="138" width="146" height="38" fill="url(#bb-gold)" stroke="#6e4b0a" stroke-width="2"/>
        <path d="M668 138 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8 m8 0 l0 -8 l10 0 l0 8" fill="url(#bb-gold)" stroke="#6e4b0a" stroke-width="1.5"/>
        <path class="bb-gate" d="M728 176 L728 154 C728 142 748 142 748 154 L748 176 Z" fill="#3b2a07" stroke="#6e4b0a" stroke-width="2"/>
    </g>`}function et(){const s=f=>C.map((e,y)=>`<path d="${v}" transform="translate(0 ${(y-2.5)*4.2})" fill="none" stroke="${e}" stroke-width="4.6" pathLength="${k}" stroke-dasharray="1 ${k-1}" stroke-dashoffset="${-f}"/>`).join(""),i=J.slice(0,k).map((f,e)=>{const[y,g]=S((e+.5)/k);return`<g transform="translate(${y.toFixed(1)} ${(g+42).toFixed(1)})">
            <circle r="17" fill="#18212f" stroke="#4a5b70" stroke-width="2.5"/>
            <path class="bb-rune" d="${f}" fill="none" stroke="#4a5b70" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`}).join(""),l=`
        <linearGradient id="bb-sky" gradientUnits="userSpaceOnUse" x1="0" y1="-400" x2="0" y2="230">
            <stop offset="0" stop-color="#010208"/><stop offset=".6" stop-color="#0a1330"/><stop offset="1" stop-color="#22407a"/></linearGradient>
        <linearGradient id="bb-abyss" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="420">
            <stop offset="0" stop-color="#1a2f5a"/><stop offset="1" stop-color="#010207"/></linearGradient>
        <linearGradient id="bb-rock" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2c3a4f"/><stop offset="1" stop-color="#080b12"/></linearGradient>
        <linearGradient id="bb-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe082"/><stop offset=".5" stop-color="#e0a92a"/><stop offset="1" stop-color="#8a5a0b"/></linearGradient>
        <linearGradient id="bb-beam" x1="0" y1="0" x2="1" y2="0">${C.map((f,e)=>`<stop offset="${(e/(C.length-1)).toFixed(2)}" stop-color="${f}"/>`).join("")}</linearGradient>
        <linearGradient id="bb-aurora" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#69f0ae" stop-opacity="0"/><stop offset=".5" stop-color="#69f0ae" stop-opacity=".7"/><stop offset=".8" stop-color="#b388ff" stop-opacity=".5"/><stop offset="1" stop-color="#b388ff" stop-opacity="0"/></linearGradient>
        ${T().defs}`,n=Array.from({length:30},(f,e)=>`<circle cx="${e*149%1500-350}" cy="${-380+e*83%420}" r="${e%4?.9:1.6}" fill="#fff" opacity="${.35+e%3*.2}"/>`).join(""),o=(f,e,y,g)=>`<g transform="translate(${f} ${e}) scale(${y})" opacity="${g}" filter="url(#sk-blur)"><ellipse rx="90" ry="26" fill="#1c2742"/><ellipse cx="-50" cy="-12" rx="50" ry="22" fill="#24345a"/><ellipse cx="40" cy="-16" rx="60" ry="26" fill="#1f2d4f"/></g>`,m=`
        <rect x="-1200" y="-1200" width="3200" height="1500" fill="url(#bb-sky)"/>
        ${n}
        <g class="bb-aurora" opacity="0">
            <path d="M-200 -40 C0 -120 150 0 320 -80 C480 -150 640 -40 1000 -110 L1000 -10 C640 60 480 -50 320 20 C150 90 0 -20 -200 60 Z" fill="url(#bb-aurora)" filter="url(#sk-blur)"/>
            <path d="M-200 -160 C40 -220 220 -120 400 -190 C560 -250 760 -150 1000 -210 L1000 -140 C760 -80 560 -180 400 -120 C220 -50 40 -150 -200 -90 Z" fill="url(#bb-aurora)" filter="url(#sk-blur)" opacity=".7"/>
        </g>
        ${o(120,-10,1.4,.9)}${o(520,-40,1.8,.85)}${o(860,10,1.3,.8)}${o(-200,30,1.5,.8)}
        <path d="M-1200 230 L-1200 150 L-600 120 L-380 80 L-260 120 L-120 70 L20 130 L160 96 L300 140 L420 100 L560 136 L700 90 L860 128 L1000 84 L1300 130 L2000 110 L2000 230 Z" fill="#141f38"/>
        <path d="M-380 80 L-350 92 L-330 86 L-300 100 M-120 70 L-96 84 L-80 80 M160 96 L176 104 L190 102 M420 100 L440 110 M700 90 L720 102 L736 98 M1000 84 L1020 96" fill="none" stroke="#dfe9f5" stroke-width="3" opacity=".7"/>
        <rect x="-1200" y="200" width="3200" height="1200" fill="url(#bb-abyss)"/>
        <g filter="url(#sk-blur)" opacity=".5"><ellipse cx="400" cy="270" rx="260" ry="30" fill="#4fc3f7" opacity=".35"/><ellipse cx="300" cy="300" rx="200" ry="24" fill="#9ad8ff" opacity=".2"/></g>
        <path d="M-1200 205 L150 205 L162 214 L150 240 L168 280 L150 330 L160 700 L-1200 700 Z" fill="url(#bb-rock)" stroke="#40546e" stroke-width="2"/>
        <path d="M2000 176 L650 176 L638 188 L652 214 L636 260 L654 320 L640 700 L2000 700 Z" fill="url(#bb-rock)" stroke="#40546e" stroke-width="2"/>
        ${tt()}
        <rect class="bb-beam" x="620" y="-900" width="60" height="1075" fill="url(#bb-beam)" opacity="0" filter="url(#sk-glow-big)" style="transform-box: fill-box; transform-origin: 50% 100%"/>
        <path d="${v}" fill="none" stroke="#9ad8ff" stroke-opacity=".12" stroke-width="28"/>
        <path d="${v}" fill="none" stroke="#9ad8ff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="6 8"/>
        ${Array.from({length:k},(f,e)=>`<g class="bb-seg" opacity="0" filter="url(#sk-glow)">${s(e)}</g>`).join("")}
        ${i}`,[t,u]=[112,205],j=`
        <g transform="translate(${t} ${u})"><g class="bb-thor"><g class="bb-bob">${K()}</g></g></g>
        <g class="bb-mj-pos" transform="translate(0 0)"><g class="bb-mj" opacity="0">${T().body}</g></g>`;return{defs:l,backdrop:m,actors:j,start:[t,u]}}const rt=`
    .bb-bob.walk { animation: bb-bob .28s ease-in-out infinite alternate; }
    @keyframes bb-bob { from { transform: translateY(0); } to { transform: translateY(-4px); } }
    .th-cape-wrap { animation: bb-cape 1.6s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: 80% 0%; }
    @keyframes bb-cape { from { transform: skewX(0deg); } to { transform: skewX(8deg); } }
    .bb-rune.lit { stroke: #e1f7ff; filter: url(#sk-glow-big); }
    .bb-aurora.on { animation: bb-sway 5s ease-in-out infinite alternate; }
    @keyframes bb-sway { from { transform: translateX(-40px); } to { transform: translateX(40px); } }
    .bb-mj.spin { animation: bb-spin .3s linear infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes bb-spin { to { transform: rotate(360deg); } }
`,ot="M0 0 C-8 -4 -14 -14 -24 -16 C-16 -8 -12 -2 -10 2 L-20 6 L-8 6 C-4 10 4 10 10 6 L18 4 L12 0 C14 -10 22 -18 26 -22 C14 -20 6 -10 0 0 Z";function at(s,i,l){return D(s,i,l,{key:"norse",theme:"norse",title:"Bifrost Bridge",sounds:Q,defaults:V,finalePrompt:"The bridge is lit!",again:()=>at(s,i,l),scene(n,o){const m=et(),t=Y(n,o,m),u=document.createElement("style");u.textContent=rt,n.appendChild(u),t.embers(30,{area:{x:-200,y:-260,w:1200},colors:["#ffffff","#cfe9ff"],rise:-480,size:[.8,2]});const j=t.$(".bb-thor"),f=t.$(".bb-bob"),e=t.$(".th-arm"),y=[...t.svg.querySelectorAll(".bb-seg")],g=[...t.svg.querySelectorAll(".bb-rune")],N=t.$(".bb-mj-pos"),x=t.$(".bb-mj");let Z=[0,0];const F=async([d,r],a=900)=>{const p=[d-m.start[0],r-m.start[1]];f.classList.add("walk"),await h(j,[{transform:`translate(${Z[0]}px, ${Z[1]}px)`},{transform:`translate(${p[0]}px, ${p[1]}px)`}],{duration:a,easing:"ease-in-out"}),f.classList.remove("walk"),Z=p},P=d=>{const[r,a]=S(Math.min(.97,d/k));return[r,a-12]},G=async(d,r,a=!1)=>{L.thunder(),t.flash("#d6f3ff",450,a?.7:.45),t.shake(a?14:8,450),await t.bolt(d+(Math.random()*80-40),-320,d,r,{width:a?7:5})};return{async advance(d){var $;const r=d-1,[a,p]=S((r+.5)/k);G(a,p+42),await o.wait(120),($=g[r])==null||$.classList.add("lit"),t.ring(a,p+42,{color:"#b3ecff",r:70,squash:1,width:3,ms:600}),t.burstAtPoint(a,p,{colors:[...C,"#fff"],count:18,spread:110,size:6}),L.spark(),h(y[r],[{opacity:0},{opacity:1}],{duration:500}),await F(P(d))},async finale(d){const r=W(H),a={x:500,y:-40,w:320,h:250};await t.camera(a,900),o.prompt.textContent="Thor calls his hammer!",_("Thor calls his hammer!");const[p,$]=P(k),E=[p+14,$-70],b=[E[0],E[1]-36];if(N.setAttribute("transform",`translate(${b[0].toFixed(1)} ${b[1].toFixed(1)})`),L.charge(),h(e,[{transform:"rotate(0)"},{transform:"rotate(-120deg)"}],{duration:700,easing:"ease-out"}),x.classList.add("spin"),x.setAttribute("opacity","1"),await h(x,[{transform:"translate(120px, -420px) scale(1.4)"},{transform:"translate(0, 0) scale(1)"}],{duration:1100,easing:"cubic-bezier(.5,0,.9,.6)"}),x.classList.remove("spin"),h(x,[{transform:"rotate(0)"}],{duration:1}),G(b[0],b[1],!0),t.ring(p,$,{color:"#b3ecff",r:160,width:4}),t.burstAtPoint(b[0],b[1],{colors:["#e1f7ff","#7fdbff","#fff"],count:30,spread:160,size:6}),await o.wait(1100),d(r.text),r.id==="thunder"){t.camera({x:420,y:-200,w:420,h:420},600);for(let c=0;c<3;c++)await o.wait(250),G(b[0],b[1],!0),t.bolt(b[0],b[1],b[0]-160+c*140,206,{width:4}),await o.wait(450)}else if(r.id==="ravens"){t.camera({x:470,y:-80,w:380,h:290},600),L.whoosh();const c=(w,q)=>{const z=M("g",{transform:"translate(760 -40)"},t.fx),A=M("g",{class:"bb-raven"},z);return M("path",{d:ot,fill:"#0b0d14",stroke:"#4a5b70","stroke-width":1},A),M("circle",{cx:13,cy:1,r:1.4,fill:"#ffd23f"},A),h(A,[{transform:"translate(-420px, -60px) scale(.8)"},{transform:`translate(${-200+w}px, 60px) scale(1)`,offset:.35},{transform:`translate(${60+w}px, -40px) scale(1.2)`,offset:.65},{transform:`translate(${-16+w}px, ${40+w/3}px) scale(1)`}],{duration:2600,delay:q,easing:"ease-in-out"})};await Promise.all([c(0,0),c(-40,300)]),L.coin()}else if(r.id==="beam"){const c=t.$(".bb-beam");t.camera({x:380,y:-320,w:460,h:520},700),L.charge(),await o.wait(500),L.thunder(),t.flash("#fff",600,.6),t.shake(12,700),await h(c,[{opacity:0,transform:"scaleY(0)"},{opacity:.95,transform:"scaleY(1)"}],{duration:700,easing:"ease-out"}),y.forEach(w=>h(w,[{opacity:1},{opacity:.5},{opacity:1}],{duration:700,iterations:2,fill:"none"})),await o.wait(1200),h(c,[{opacity:.95},{opacity:.35}],{duration:800})}else{const c=t.$(".bb-aurora");t.camera({x:300,y:-260,w:520,h:460},900),L.powerUp(),c.classList.add("on"),await h(c,[{opacity:0},{opacity:1}],{duration:1600}),t.burstAtPoint(560,-150,{colors:["#69f0ae","#b388ff","#fff"],count:24,spread:220,size:5}),await o.wait(1e3)}await t.camera(a,700);const U=T();return{emoji:X({viewBox:"-46 -30 92 96",defs:U.defs,body:`<circle r="40" cy="10" fill="none" stroke="#4fc3f7" stroke-width="2" stroke-dasharray="4 5" opacity=".7"/>${U.body}`},"Mjölnir","Thor's hammer"),title:r.text}}}}})}export{V as DEFAULTS,T as hammerArt,at as initBifrostBridge};
