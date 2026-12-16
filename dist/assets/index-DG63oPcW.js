const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/dragon-hatch-BR_1KlS7.js","assets/scene-kit-pMtZOiuv.js","assets/bifrost-bridge-qAqWI_Sd.js","assets/bot-lab-DroY-xEG.js","assets/reader-D6e14mRT.js","assets/decodable-BTgaQ0S7.js","assets/index-iTj0gcvr.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const l of i)if(l.type==="childList")for(const d of l.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&a(d)}).observe(document,{childList:!0,subtree:!0});function o(i){const l={};return i.integrity&&(l.integrity=i.integrity),i.referrerPolicy&&(l.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?l.credentials="include":i.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(i){if(i.ep)return;i.ep=!0;const l=o(i);fetch(i.href,l)}})();const $e="modulepreload",Le=function(e){return"/"+e},K={},S=function(t,o,a){let i=Promise.resolve();if(o&&o.length>0){document.getElementsByTagName("link");const d=document.querySelector("meta[property=csp-nonce]"),c=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));i=Promise.allSettled(o.map(s=>{if(s=Le(s),s in K)return;K[s]=!0;const p=s.endsWith(".css"),h=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${s}"]${h}`))return;const g=document.createElement("link");if(g.rel=p?"stylesheet":$e,p||(g.as="script"),g.crossOrigin="",g.href=s,c&&g.setAttribute("nonce",c),document.head.appendChild(g),p)return new Promise((u,m)=>{g.addEventListener("load",u),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${s}`)))})}))}function l(d){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=d,window.dispatchEvent(c),!c.defaultPrevented)throw d}return i.then(d=>{for(const c of d||[])c.status==="rejected"&&l(c.reason);return t().catch(l)})},_=(e,t,o,a={})=>({id:e,kind:"gpc",grapheme:e,phrase:t,emoji:o,...a}),w=(e,t,o,a)=>({id:e,kind:"gpc",grapheme:t,example:o,emoji:a}),n=(e,t,o,a={})=>({id:`w-${e.toLowerCase()}`,kind:"word",word:e,emoji:t,clue:o,...a}),r=(e,t,o,a)=>n(e,t,o,{sound:a}),J=_("wh","whip with the whisk","🥣"),U=_("ph","photo on the phone","📱"),X=_("ew","the crew flew","✈️"),Q=_("oe","tiptoe past the doe","🩰"),Z=_("au","pause the launch","🚀"),ee=_("ey","use money to buy honey","🍯"),te=_("a-e","cake by the lake","🎂",{split:!0}),oe=_("e-e","the athlete competes","🏃",{split:!0}),ae=_("i-e","time to shine","✨",{split:!0}),ne=_("o-e","note in the envelope","✉️",{split:!0}),re=_("u-e","tune on a flute","🎵",{split:!0}),ie=_("c","cycle through the city","🚲",{gaps:"[c]ycle through the [c]ity"}),j=[{id:"y1-autumn-1",title:"Year 1 · Autumn 1",doc:"docs/curriculum/year1-autumn-term-1.md",sets:[{id:"y1a1-revised",title:"Revised sounds",subtitle:"Phase 5 sounds",items:[_("ay","play all day","🎮"),_("ou","proud cloud","☁️"),_("ie","pie on my tie","🥧"),_("ea","each have a treat","🍬"),_("oy","the boy cries ahoy","⛵"),_("ir","a quirky shirt","👕"),_("ue","true the sky is blue","🌤️"),_("aw","fawn on the lawn","🦌"),J,U,X,Q,Z,ee,te]},{id:"y1a1-new",title:"New sounds",subtitle:"Split digraphs & soft c",items:[oe,ae,ne,re,ie]},{id:"phase23",title:"Phase 2 & 3 sounds",subtitle:"Tracker review",items:[w("ck","ck","duck","🦆"),w("qu","qu","queen","👑"),w("ch","ch","chip","🍟"),w("th","th","thumb","👍"),w("ng","ng","ring","💍"),w("nk","nk","wink","😉"),w("ai","ai","rain","🌧️"),w("igh","igh","night","🌙"),w("oa","oa","goat","🐐"),w("oo-spoon","oo","spoon","🥄"),w("ar","ar","car","🚗"),w("ur","ur","turtle","🐢"),w("oo-book","oo","book","📖"),w("or","or","fork","🍴"),w("ow-growl","ow","cow","🐄"),w("oi","oi","coin","🪙"),w("ear","ear","hear","👂"),w("air","air","hair","💇"),w("ure","ure","cure","🩹"),w("er","er","hammer","🔨"),w("ow-snow","ow","snow","❄️")]},{id:"y1a1-hrsw",title:"Tricky words to read",subtitle:"Harder to read & spell",items:[n("house","🏠","a ___ with a red door"),n("mouse","🐭","a little grey ___"),n("water","💧","a drink of ___"),n("want","🎂","I ___ a cake"),n("very","🐘","a ___ big elephant")]},{id:"y1a1-spelling",title:"Tricky words to spell",subtitle:"Independent writing",items:[n("the","🐱","___ cat sat down"),n("to","🏫","go ___ school"),n("no","🙅","yes or ___"),n("go","🏁","ready, steady, ___!"),n("put","🧥","___ on your coat"),n("into","🏊","jump ___ the pool"),n("of","☕","a cup ___ tea"),n("pull","🚪","push and ___"),n("is","☀️","it ___ hot"),n("as","🏎️","as fast ___ a car")]}]},{id:"y1-autumn-2",title:"Year 1 · Autumn 2",doc:"docs/curriculum/year1-autumn-term-2.md",sets:[{id:"y1a2-sounds",title:"Autumn 2 sounds",subtitle:"Phase 5 sounds, with y and al new",items:[J,U,X,Q,Z,ee,te,oe,ae,ne,re,ie,_("y","a lovely baby","👶",{id:"y-baby"}),_("al","walk along the wall","🚶",{gaps:"w[al]k along the w[al]l"})]},{id:"y1a2-magic-e",title:"Magic e words",subtitle:"a-e, e-e, i-e, o-e, u-e picture words",items:[r("cake","🎂","a birthday ___","a-e"),r("snake","🐍","a long green ___","a-e"),r("plane","✈️","fly in a ___","a-e"),r("wave","🌊","surf on a ___","a-e"),r("grapes","🍇","a bunch of ___","a-e"),r("game","🕹️","play a ___","a-e"),r("athlete","🏃","the ___ runs fast","e-e"),r("trapeze","🎪","swing on the ___","e-e"),r("centipede","🐛","a ___ has lots of legs","e-e"),r("kite","🪁","fly a ___","i-e"),r("bike","🚲","ride a ___","i-e"),r("slide","🛝","go down the ___","i-e"),r("smile","😁","a big ___","i-e"),r("five","🖐️","I am ___","i-e"),r("crocodile","🐊","a snappy ___","i-e"),r("bone","🦴","a dog with a ___","o-e"),r("rope","🪢","climb the ___","o-e"),r("rose","🌹","a red ___","o-e"),r("globe","🌍","spin the ___","o-e"),r("cone","🍦","an ice cream ___","o-e"),r("note","📝","write a ___","o-e"),r("flute","🪈","play the ___","u-e"),r("cube","🧊","an ice ___","u-e"),r("tune","🎵","hum a ___","u-e"),r("tube","🧪","a test ___","u-e")]},{id:"y1a2-norse",title:"wh ph ew oe au ey words",subtitle:"Picture words (whale, phone, stew…)",items:[r("whale","🐋","a big blue ___","wh"),r("wheel","🛞","a ___ on a car","wh"),r("whisk","🥣","mix it with a ___","wh"),r("phone","📱","ring on the ___","ph"),r("photo","📷","take a ___","ph"),r("dolphin","🐬","a ___ jumps in the sea","ph"),r("trophy","🏆","win a ___","ph"),r("graph","📈","draw a ___","ph"),r("stew","🍲","a hot bowl of ___","ew"),r("screw","🔩","turn the ___","ew"),r("newt","🦎","a ___ in the pond","ew"),r("jewel","💎","a shiny red ___","ew"),r("news","📰","read the ___","ew"),r("toe","🦶","wiggle your big ___","oe"),r("doe","🦌","a ___ in the woods","oe"),r("tiptoe","🩰","___ past the doe","oe"),r("launch","🚀","___ the rocket","au"),r("sauce","🥫","pasta with ___","au"),r("astronaut","🧑‍🚀","an ___ in space","au"),r("key","🔑","lock it with a ___","ey"),r("monkey","🐒","a ___ in a tree","ey"),r("donkey","🫏","ride the ___","ey"),r("money","💰","a pot of ___","ey"),r("honey","🍯","bees make ___","ey"),r("turkey","🦃","a ___ on the farm","ey")]},{id:"y1a2-soft-c-y-al",title:"c y al words",subtitle:"Picture words (city, baby, walk…)",items:[r("city","🏙️","a big busy ___","c"),r("rice","🍚","a bowl of ___","c"),r("mice","🐁","three little ___","c"),r("pencil","✏️","draw with a ___","c"),r("circle","⭕","draw a ___","c"),r("face","🙂","a happy ___","c"),r("princess","👸","the ___ in the castle","c"),r("baby","👶","a ___ in a pram","y-baby"),r("puppy","🐶","a ___ wags its tail","y-baby"),r("bunny","🐰","a fluffy ___","y-baby"),r("teddy","🧸","hug your ___","y-baby"),r("pony","🐴","ride a ___","y-baby"),r("lolly","🍭","lick a ___","y-baby"),r("fairy","🧚","a ___ with wings","y-baby"),r("walk","🚶","go for a ___","al"),r("talk","🗣️","we ___ and chat","al"),r("chalk","🖍️","draw with ___","al"),r("stalk","🌱","a bean ___","al"),r("wall","🧱","a brick ___","al")]}]},{id:"y1-oa",title:"Year 1 · 'oa' Read and Write",doc:"docs/curriculum/year1-oa-read-and-write.md",sets:[{id:"y1-oa-words",title:"'oa' words",subtitle:"Read and write (goat, boat, coat…)",items:[n("goat","🐐","the ___ eats grass"),n("boat","⛵","sail the ___"),n("coat","🧥","zip up your ___"),n("road","🛣️","cross the ___"),n("soap","🧼","wash with ___"),n("loaf","🍞","a ___ of bread"),n("toad","🐸","a ___ by the pond"),n("coal","🪨","a lump of ___"),n("goal","🥅","kick it in the ___"),n("foam","🫧","a bath full of ___"),n("moat","🏰","a ___ round the castle")]}]},{id:"y1-common-exception",title:"Year 1 · Common exception words",doc:"docs/curriculum/year1-common-exception-words.md",sets:[{id:"y1-cew",title:"Common exception words",subtitle:"Year 1 list (words already above are not repeated)",items:[n("his","🎩","___ hat is red"),n("he","👨","___ is my dad"),n("buses","🚌","two red ___"),n("we","🧒","___ can play"),n("me","👀","look at ___"),n("be","😇","I will ___ good"),n("push","🛒","___ the trolley"),n("was","🎉","it ___ fun"),n("her","👧","___ dog is big"),n("my","🧸","this is ___ teddy"),n("you","🫵","I can see ___"),n("they","👫","___ go home"),n("all","👏","we ___ clap"),n("are","😊","we ___ happy"),n("ball","⚽","kick the ___"),n("tall","🦒","a ___ giraffe"),n("when","⏰","___ is lunch?"),n("what","❓","___ is that?"),n("said","💬","Mum ___ hello"),n("so","🥳","I am ___ happy"),n("have","🐶","I ___ a dog"),n("were","🛝","we ___ at the park"),n("out","🌳","go ___ to play"),n("like","🍦","I ___ ice cream"),n("some","🍭","___ sweets for me"),n("come","🤗","___ and play"),n("there","👉","the cat is over ___"),n("little","🐣","a ___ chick"),n("one","👃","I have ___ nose"),n("do","🤸","what can you ___?"),n("children","🏫","the ___ play"),n("love","❤️","I ___ my mum"),n("oh","😮","___ no!"),n("their","🏡","___ house is big"),n("people","👥","lots of ___"),n("Mr","👨‍🏫","___ Smith"),n("Mrs","👩‍🏫","___ Jones"),n("your","🙌","wash ___ hands"),n("ask","🙋","___ a question"),n("should","🛏️","you ___ go to bed"),n("would","🧁","___ you like a cake?"),n("could","🤝","___ you help me?"),n("asked","🥤","she ___ for a drink")]}]}],de="my-words";function ue(e=[]){return e.map(t=>({id:`my-${t}`,kind:"word",word:t,emoji:"⭐",mine:!0}))}function Te(e=[]){const t=j.flatMap(o=>o.sets);return e.length&&t.push({id:de,title:"My words",subtitle:"Typed in by a grown-up",items:ue(e)}),t}function Y(e=[]){return[...new Set(Te(e).flatMap(t=>t.items))]}function pe(e,t=[]){return Y(t).find(o=>o.id===e)||null}function k(e){return e.kind==="gpc"?e.grapheme:e.word}function We(e){return(e.gaps||Ie(e.phrase||e.example||"",e.grapheme)).split(/(\[[^\]]+\])/).filter(Boolean).map(o=>o.startsWith("[")?{gap:o.slice(1,-1)}:{text:o})}function Ie(e,t){const o=a=>a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(/^[a-z]-e$/.test(t)){const a=t[0];return e.replace(new RegExp(`${o(a)}([^aeiou\\s])e`,"g"),`[${a}]$1[e]`)}return e.replace(new RegExp(o(t),"g"),`[${t}]`)}const me="y1Selection",G="y1Progress";function V(e,t){try{const o=localStorage.getItem(e);return o?JSON.parse(o):t}catch{return t}}function fe(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function W(e){const t=[...e];for(let o=t.length-1;o>0;o--){const a=Math.floor(Math.random()*(o+1));[t[o],t[a]]=[t[a],t[o]]}return t}function he(){return V(me,[])}function Pe(e){fe(me,[...new Set(e)])}function ye(e=[]){return he().map(t=>pe(t,e)).filter(Boolean)}function Ke({words:e=[],accepts:t,defaults:o,minDistinct:a=1}){const i=ye(e).filter(t),l=o.map(c=>pe(c,e)).filter(Boolean);if(!i.length)return{items:l,usingDefaults:!0};const d=[...i];for(const c of W(l)){if(Be(d)>=a)break;d.some(s=>k(s)===k(c))||d.push(c)}return{items:d,usingDefaults:!1}}function Be(e){return new Set(e.map(k)).size}function Je(e,t,o,a=[]){const i=c=>c.kind===e.kind&&k(c)!==k(e)&&!!c.split==!!e.split,l=[],d=c=>{for(const s of W(c)){if(l.length>=o)return;l.some(p=>k(p)===k(s))||l.push(s)}};return d(t.filter(i)),d(Y(a).filter(i)),l.length<o&&d(Y(a).filter(c=>c.kind===e.kind&&k(c)!==k(e))),l}function Ue(e,t){const o=[];let a=[];for(;o.length<t;){a.length||(a=W(e));const i=a.shift();if(e.length>1&&o.length&&k(o[o.length-1])===k(i)){a.push(i);continue}o.push(i)}return o}function Xe(e,t){const o=V(G,{}),a=o[e]||{correct:0,tries:0};a.tries++,t&&a.correct++,a.last=Date.now(),o[e]=a,fe(G,o)}function ze(){return V(G,{})}function ge(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _e(e,t,o){if(!e||typeof e.animate!="function")return Promise.resolve();const a=typeof o=="number"?{duration:o}:{...o};ge()&&(a.duration=Math.min(a.duration||0,150));try{return e.animate(t,{fill:"forwards",...a}).finished.catch(()=>{})}catch{return Promise.resolve()}}function q(e){return e[Math.floor(Math.random()*e.length)]}let z=null;function N(){try{const e=window.speechSynthesis.getVoices();z=e.find(t=>/en[-_]GB/i.test(t.lang))||e.find(t=>/^en/i.test(t.lang))||null}catch{z=null}}var le,ce;try{typeof window<"u"&&window.speechSynthesis&&(N(),(ce=(le=window.speechSynthesis).addEventListener)==null||ce.call(le,"voiceschanged",N))}catch{}function M(e,{rate:t=.85}={}){try{if(!e||!window.speechSynthesis||typeof SpeechSynthesisUtterance>"u")return;window.speechSynthesis.cancel();const o=new SpeechSynthesisUtterance(e);z||N(),z&&(o.voice=z),o.lang=z?z.lang:"en-GB",o.rate=t,o.pitch=1.1,window.speechSynthesis.speak(o)}catch{}}function H(e,{withClue:t=!1}={}){return e.say?e.say:e.kind==="gpc"?e.phrase||e.example||e.grapheme:t&&e.clue?`${e.word}. ${e.clue.replace("___",e.word)}`:e.word}function Qe(e,t){if(e.audio)try{new Audio(e.audio).play().catch(()=>M(H(e,t)));return}catch{}M(H(e,t))}let R=null;function be(){try{return R||(R=new(window.AudioContext||window.webkitAudioContext)),R.state==="suspended"&&R.resume(),R}catch{return null}}function f(e,t,{type:o="sine",volume:a=.25,slideTo:i=null,delay:l=0}={}){const d=be();if(d)try{const c=d.currentTime+l,s=d.createOscillator(),p=d.createGain();s.type=o,s.frequency.setValueAtTime(e,c),i&&s.frequency.exponentialRampToValueAtTime(i,c+t),p.gain.setValueAtTime(a,c),p.gain.exponentialRampToValueAtTime(.001,c+t),s.connect(p),p.connect(d.destination),s.start(c),s.stop(c+t+.05)}catch{}}function E(e,{volume:t=.3,delay:o=0,lowpass:a=1200}={}){const i=be();if(i)try{const l=i.currentTime+o,d=i.createBuffer(1,Math.floor(i.sampleRate*e),i.sampleRate),c=d.getChannelData(0);for(let g=0;g<c.length;g++)c[g]=(Math.random()*2-1)*(1-g/c.length);const s=i.createBufferSource();s.buffer=d;const p=i.createBiquadFilter();p.type="lowpass",p.frequency.value=a;const h=i.createGain();h.gain.value=t,s.connect(p),p.connect(h),h.connect(i.destination),s.start(l)}catch{}}const Ae={flip:()=>f(700,.08,{type:"triangle",volume:.15}),clink:()=>{f(1800,.08,{type:"square",volume:.12}),f(2400,.12,{type:"square",volume:.1,delay:.07})},lock:()=>{E(.06,{volume:.4,lowpass:4e3}),f(180,.15,{type:"square",volume:.2,delay:.03}),f(1400,.1,{type:"triangle",volume:.12,delay:.1})},boing:()=>{f(320,.12,{type:"sine",volume:.2,slideTo:180}),f(260,.18,{type:"sine",volume:.15,slideTo:330,delay:.12})},zap:()=>{f(1200,.25,{type:"sawtooth",volume:.12,slideTo:90}),E(.25,{volume:.3,lowpass:3e3})},spark:()=>{E(.15,{volume:.25,lowpass:6e3}),f(2600,.05,{type:"square",volume:.08,delay:.05})},slam:()=>{f(90,.35,{type:"triangle",volume:.5,slideTo:40}),E(.3,{volume:.5,lowpass:500})},whoosh:()=>E(.8,{volume:.35,lowpass:900}),tick:()=>f(880,.1,{type:"square",volume:.12}),roar:()=>{f(110,.8,{type:"sawtooth",volume:.2,slideTo:70}),E(.8,{volume:.25,lowpass:700})},powerUp:()=>[0,1,2,3,4].forEach(e=>f(300+e*150,.12,{type:"square",volume:.1,delay:e*.06})),thunder:()=>{E(.08,{volume:.5,lowpass:8e3}),E(1.6,{volume:.55,lowpass:260,delay:.05}),f(55,1.2,{type:"sine",volume:.35,slideTo:35,delay:.05})},flame:()=>{E(1.1,{volume:.4,lowpass:1400}),f(70,1,{type:"sawtooth",volume:.1,slideTo:50})},bigRoar:()=>{f(95,1.3,{type:"sawtooth",volume:.22,slideTo:55}),f(142,1.1,{type:"sawtooth",volume:.12,slideTo:80,delay:.05}),E(1.3,{volume:.3,lowpass:600})},clank:()=>{f(220,.25,{type:"square",volume:.18,slideTo:140}),f(1500,.15,{type:"square",volume:.08,delay:.02}),E(.12,{volume:.35,lowpass:3500})},charge:()=>{f(120,1,{type:"sawtooth",volume:.12,slideTo:900}),f(240,1,{type:"square",volume:.05,slideTo:1800})},laser:()=>{f(1800,.35,{type:"sawtooth",volume:.1,slideTo:300}),f(2400,.3,{type:"square",volume:.05,slideTo:500,delay:.04})},jump:()=>f(420,.12,{type:"square",volume:.07,slideTo:760}),coin:()=>{f(1320,.06,{type:"square",volume:.07}),f(1760,.1,{type:"square",volume:.07,delay:.05})},thud:()=>{f(140,.25,{type:"triangle",volume:.3,slideTo:70}),E(.15,{volume:.2,lowpass:600})},powerDown:()=>[0,1,2,3].forEach(e=>f(440-e*90,.18,{type:"square",volume:.1,delay:e*.14})),fanfare:()=>[523,659,784,1047].forEach((e,t)=>f(e,t===3?.5:.18,{type:"triangle",volume:.2,delay:t*.15}))};function Ze(e){e&&(e.classList.remove("y1-wiggle"),e.offsetWidth,e.classList.add("y1-wiggle"),setTimeout(()=>e.classList.remove("y1-wiggle"),600))}function Re(e,t,{colors:o=["#FF6B6B","#4ECDC4","#FFE66D","#fff"],count:a=18,spread:i=140,size:l=10,chars:d=null}={}){ge()&&(a=Math.min(a,6));for(let c=0;c<a;c++){const s=document.createElement("div");s.className="y1-particle",s.style.left=`${e}px`,s.style.top=`${t}px`,d?(s.textContent=q(d),s.style.fontSize=`${l*2}px`):(s.style.width=s.style.height=`${l}px`,s.style.background=q(o)),document.body.appendChild(s);const p=Math.random()*Math.PI*2,h=i*(.4+Math.random()*.6);_e(s,[{transform:"translate(-50%, -50%) scale(1)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(p)*h}px), calc(-50% + ${Math.sin(p)*h}px)) scale(0.3)`,opacity:0}],{duration:700+Math.random()*400,easing:"cubic-bezier(.2,.8,.3,1)"}).then(()=>s.remove()),setTimeout(()=>s.remove(),1500)}}function qe(e,t){if(!e)return;const o=e.getBoundingClientRect();Re(o.left+o.width/2,o.top+o.height/2,t)}function et(e,{dropTarget:t,onSelect:o,onTap:a}){let i=null,l=!1,d=!1;e.style.touchAction="none",e.addEventListener("pointerdown",s=>{i={x:s.clientX,y:s.clientY},l=!1;try{e.setPointerCapture(s.pointerId)}catch{}}),e.addEventListener("pointermove",s=>{if(!i)return;const p=s.clientX-i.x,h=s.clientY-i.y;!l&&Math.hypot(p,h)>12&&(l=!0,e.classList.add("y1-dragging")),l&&(e.style.translate=`${p}px ${h}px`)});const c=s=>{if(i){if(l){d=!0,e.classList.remove("y1-dragging"),e.style.translate="";const p=t.getBoundingClientRect(),h=40;s.clientX>p.left-h&&s.clientX<p.right+h&&s.clientY>p.top-h&&s.clientY<p.bottom+h&&o()}i=null,l=!1}};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",()=>{i=null,l=!1,e.classList.remove("y1-dragging"),e.style.translate=""}),e.addEventListener("click",s=>{if(d){d=!1;return}a&&s.detail>0?a():o()})}const Me=["🦾","🛸","🪐","🤖","🚀","🌟","🛰️","⚙️","🔋","🏋️","🦿","☄️","🌙","🔧","🧲","👾","🏆","🌈"],we="y1Stickers",C="y1RoundsWithoutSticker";function ve(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}}function O(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function ke(){return ve(we,[])}function xe(e=!1){const t=ke(),o=Me.filter(l=>!t.includes(l)),a=ve(C,0);if(!o.length||!e&&Math.random()>.35&&a<3)return O(C,a+1),null;const i=q(o);return O(we,[...t,i]),O(C,0),i}function tt(){return xe(!0)}const Fe=["Amazing!","Super star!","Brilliant!","You did it!","Awesome!","Fantastic!"];function ot(e,{theme:t="space",title:o,goal:a,onBack:i,onSpeak:l,practising:d=[],usingDefaults:c=!1}){De();const s=new Set,p=new Set;let h=null,g=null;e.innerHTML=`
        <div class="y1-game y1-theme-${t}">
            <div class="y1-topbar">
                <button class="y1-round-btn y1-back" aria-label="Back to games">←</button>
                <div class="y1-title">${o}</div>
                <div class="y1-pips" aria-label="Progress">${Array.from({length:a},()=>'<span class="y1-pip"></span>').join("")}</div>
                <button class="y1-round-btn y1-speak" aria-label="Hear it again">🔊</button>
            </div>
            <div class="y1-prompt" aria-live="polite"></div>
            <div class="y1-stage"></div>
            <div class="y1-practising">${c?"Starter set: ":"Practising: "}${[...new Set(d.map(k))].join(" · ")}</div>
        </div>`;const u=e.querySelector(".y1-game"),m={root:u,alive:!0,prompt:u.querySelector(".y1-prompt"),stage:u.querySelector(".y1-stage"),pips:[...u.querySelectorAll(".y1-pip")],later(b,v){const $=setTimeout(()=>{s.delete($),m.alive&&b()},v);return s.add($),$},wait(b){return new Promise(v=>m.later(v,b))},loop(b){let v=null;const $=P=>{if(!m.alive)return;const D=v===null?0:Math.min(.05,(P-v)/1e3);if(v=P,b(D)===!1)return;const A=requestAnimationFrame($);p.add(A)};p.add(requestAnimationFrame($))},setProgress(b){m.pips.forEach((v,$)=>{const P=$<b;P&&!v.classList.contains("on")&&_e(v,[{transform:"scale(1.8)"},{transform:"scale(1)"}],350),v.classList.toggle("on",P)})},setHint(b,v=9e3){g=b,L(v)},clearHint(){g=null,clearTimeout(h)},dispose(){var b;m.alive=!1,s.forEach(clearTimeout),p.forEach(v=>cancelAnimationFrame(v)),clearTimeout(h);try{(b=window.speechSynthesis)==null||b.cancel()}catch{}document.removeEventListener("keydown",x),m.onKey=null},onKey:null,showReward({emoji:b="🏆",title:v=q(Fe),subtitle:$="",forceSticker:P=!1,onAgain:D}){m.clearHint(),Ae.fanfare(),M(v);const A=xe(P),B=document.createElement("div");B.className="y1-reward",B.innerHTML=`
                <div class="y1-reward-card">
                    <div class="y1-reward-emoji">${b}</div>
                    <h2>${v}</h2>
                    ${$?`<div class="y1-reward-sub">${$}</div>`:""}
                    ${A?`<div class="y1-sticker-unlock">New sticker! <span>${A}</span></div>`:""}
                    <div class="y1-reward-buttons">
                        <button class="btn y1-again">Again! ▶</button>
                        <button class="btn btn-secondary y1-home">Games 🏠</button>
                    </div>
                </div>`,u.appendChild(B),A&&m.later(()=>qe(B.querySelector(".y1-sticker-unlock span"),{chars:["⭐","✨"],count:12}),400),B.querySelector(".y1-again").addEventListener("click",()=>{m.dispose(),D()}),B.querySelector(".y1-home").addEventListener("click",()=>{m.dispose(),i()}),B.querySelector(".y1-again").focus()}};function L(b=9e3){clearTimeout(h),g&&(h=setTimeout(()=>{m.alive&&g&&g()},b))}u.addEventListener("pointerdown",()=>L());function x(b){m.alive&&(L(),m.onKey&&m.onKey(b))}return document.addEventListener("keydown",x),u.querySelector(".y1-back").addEventListener("click",()=>{m.dispose(),i()}),u.querySelector(".y1-speak").addEventListener("click",()=>l&&l()),m}function at(e){e&&(e.classList.add("y1-hint"),setTimeout(()=>e.classList.remove("y1-hint"),2600))}function De(){if(document.getElementById("y1-styles"))return;const e=document.createElement("style");e.id="y1-styles",e.textContent=`
        .y1-game { position: relative; display: flex; flex-direction: column; gap: 0.8rem; min-height: calc(100vh - 4rem); border-radius: 28px; padding: 0.8rem; overflow: hidden; }
        .y1-theme-space { background: radial-gradient(ellipse at top, #1b2a6b 0%, #0b1033 60%, #05061a 100%); color: #fff; }
        .y1-theme-gym { background: linear-gradient(180deg, #34495e 0%, #2c3e50 70%, #1c2833 100%); color: #fff; }
        .y1-theme-cyber { background: linear-gradient(160deg, #0f2027 0%, #203a43 50%, #2c5364 100%); color: #fff; }
        .y1-theme-forge { background: linear-gradient(180deg, #2d1b12 0%, #4a2c1a 60%, #1e120b 100%); color: #fff; }
        .y1-theme-moat { background: linear-gradient(180deg, #74b9ff 0%, #a29bfe 45%, #2d6a4f 100%); color: #fff; }
        .y1-theme-dragon { background: radial-gradient(ellipse at 50% 0%, #4a1530 0%, #1d0a1c 55%, #0b050d 100%); color: #fff; --rw-accent: #ff7a1a; --rw-dark: #a33b00; --rw-glow: #ffb142; }
        .y1-theme-norse { background: radial-gradient(ellipse at 50% 0%, #1f3a6e 0%, #0c1636 55%, #050915 100%); color: #fff; --rw-accent: #4fc3f7; --rw-dark: #0d47a1; --rw-glow: #b3ecff; }
        .y1-theme-lab { background: radial-gradient(ellipse at 50% 0%, #12354a 0%, #0a1824 55%, #04090f 100%); color: #fff; --rw-accent: #00e5ff; --rw-dark: #00838f; --rw-glow: #84ffff; }
        .y1-theme-space::before { content: ''; position: absolute; inset: 0; pointer-events: none; opacity: 0.7;
            background-image: radial-gradient(2px 2px at 20% 30%, #fff, transparent), radial-gradient(2px 2px at 70% 20%, #fff, transparent),
            radial-gradient(1px 1px at 40% 70%, #fff, transparent), radial-gradient(2px 2px at 85% 60%, #fff, transparent),
            radial-gradient(1px 1px at 10% 85%, #fff, transparent), radial-gradient(1px 1px at 55% 45%, #fff, transparent); }
        .y1-topbar { position: relative; z-index: 2; display: flex; align-items: center; gap: 0.8rem; background: rgba(255,255,255,0.12); border-radius: 50px; padding: 0.4rem; }
        .y1-title { font-weight: 800; font-size: 1.3rem; flex: 1; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .y1-round-btn { width: 64px; height: 64px; min-width: 64px; border-radius: 50%; border: none; font-size: 1.8rem; cursor: pointer; background: #fff; color: #2F3542; box-shadow: 0 5px 0 rgba(0,0,0,0.3); font-family: inherit; font-weight: 800; }
        .y1-round-btn:active { transform: translateY(4px); box-shadow: 0 1px 0 rgba(0,0,0,0.3); }
        .y1-speak { background: #FFE66D; }
        .y1-pips { display: flex; gap: 8px; }
        .y1-pip { width: 22px; height: 22px; border-radius: 50%; background: rgba(255,255,255,0.25); border: 3px solid rgba(255,255,255,0.6); transition: background 0.2s; }
        .y1-pip.on { background: #FFE66D; border-color: #fff; box-shadow: 0 0 12px #FFE66D; }
        .y1-pip.on.silver { background: #dfe6e9; border-color: #95a5a6; box-shadow: 0 0 6px rgba(255,255,255,0.5); }
        .y1-prompt { position: relative; z-index: 2; min-height: 3rem; text-align: center; font-weight: 800; font-size: 2rem; }
        .y1-stage { position: relative; flex: 1; min-height: 420px; }
        .y1-practising { position: relative; z-index: 2; text-align: center; font-size: 0.95rem; opacity: 0.75; font-weight: 600; }
        .y1-game button:focus-visible, .y1-game [tabindex]:focus-visible { outline: 5px solid #FFE66D; outline-offset: 3px; }
        .y1-wiggle { animation: y1wiggle 0.5s ease; }
        @keyframes y1wiggle { 0%,100% { rotate: 0deg; } 20% { rotate: -10deg; } 40% { rotate: 9deg; } 60% { rotate: -6deg; } 80% { rotate: 4deg; } }
        .y1-hint { animation: y1glow 0.8s ease-in-out 3; }
        @keyframes y1glow { 0%,100% { filter: drop-shadow(0 0 0 #FFE66D); scale: 1; } 50% { filter: drop-shadow(0 0 18px #FFE66D) brightness(1.2); scale: 1.08; } }
        .y1-particle { position: fixed; z-index: 9999; pointer-events: none; border-radius: 50%; transform: translate(-50%, -50%); }
        .y1-dragging { z-index: 50 !important; cursor: grabbing; filter: drop-shadow(0 10px 12px rgba(0,0,0,0.5)); }
        .y1-reward { position: absolute; inset: 0; z-index: 100; display: flex; align-items: center; justify-content: center; background: rgba(0,0,0,0.45); animation: popIn 0.4s ease-out; }
        .y1-reward-card { background: #fff; color: #2F3542; border-radius: 30px; padding: 2rem 2.5rem; text-align: center; box-shadow: 0 20px 50px rgba(0,0,0,0.4); max-width: 90%; }
        .y1-reward-card h2 { color: #FF6B6B; margin: 0.5rem 0 1rem; }
        .y1-reward-emoji { font-size: 5rem; animation: bounce 1.5s infinite; }
        .y1-reward-sub { font-size: 1.4rem; font-weight: 800; margin: -0.5rem 0 1rem; }
        .y1-sticker-unlock { font-size: 1.4rem; font-weight: 800; margin-bottom: 1rem; color: #8E44AD; }
        .y1-sticker-unlock span { font-size: 3rem; display: inline-block; animation: float 2s ease-in-out infinite; }
        .y1-reward-buttons { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
        .y1-reward-buttons .btn { font-size: 1.5rem; padding: 1rem 2rem; }
        @media (max-width: 600px) {
            .y1-title { display: none; }
            .y1-round-btn { width: 56px; height: 56px; min-width: 56px; font-size: 1.5rem; }
            .y1-prompt { font-size: 1.5rem; }
            .y1-pip { width: 16px; height: 16px; }
        }
        @media (prefers-reduced-motion: reduce) {
            .y1-game *, .y1-game *::before, .y1-game *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.05s !important; }
        }
    `,document.head.appendChild(e)}function Ce(e,t,o){const a=new Set(he()),i=ze(),l=t.length?[{id:de,title:"My words",subtitle:"Typed in by a grown-up",items:ue(t)}]:[];e.innerHTML=`
        <style>
            .sel-wrap { animation: popIn 0.4s ease-out; }
            .sel-head { display: flex; align-items: center; gap: 1rem; background: var(--glass-bg); border-radius: 50px; padding: 0.6rem; margin-bottom: 1rem; backdrop-filter: blur(10px); }
            .sel-head h1 { font-size: 2rem; margin: 0; flex: 1; letter-spacing: 0; }
            .sel-term { margin-bottom: 1.5rem; }
            .sel-term > h2 { font-size: 1.6rem; margin-bottom: 0.8rem; color: var(--text-dark); }
            .sel-set { margin-bottom: 1.2rem; padding: 1.2rem; }
            .sel-set-head { display: flex; align-items: baseline; gap: 0.8rem; flex-wrap: wrap; margin-bottom: 0.8rem; }
            .sel-set-head h3 { font-size: 1.4rem; margin: 0; }
            .sel-set-head small { opacity: 0.7; font-weight: 600; flex: 1; }
            .sel-mini { border: none; border-radius: 30px; padding: 0.5rem 1rem; font-family: inherit; font-weight: 800; cursor: pointer; background: #fff; box-shadow: 0 3px 0 #ccc; min-height: 44px; }
            .sel-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(118px, 1fr)); gap: 0.7rem; }
            .sel-chip { position: relative; border: 4px solid transparent; background: #fff; border-radius: 20px; padding: 0.6rem 0.4rem; cursor: pointer; font-family: inherit; text-align: center; box-shadow: 0 4px 0 #d9d9d9; min-height: 110px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 0.2rem; transition: transform 0.15s; }
            .sel-chip:active { transform: translateY(3px); }
            .sel-chip:focus-visible { outline: 5px solid var(--secondary); outline-offset: 2px; }
            .sel-chip .g { font-size: 2rem; font-weight: 800; color: var(--text-dark); line-height: 1.1; }
            .sel-chip .e { font-size: 1.6rem; }
            .sel-chip .p { font-size: 0.8rem; font-weight: 600; color: #666; line-height: 1.1; }
            .sel-chip .stars { position: absolute; top: 4px; left: 8px; font-size: 0.75rem; font-weight: 800; color: #F39C12; }
            .sel-chip[aria-pressed="true"] { border-color: var(--secondary); background: #e3fbf8; box-shadow: 0 4px 0 #0ABDE3; }
            .sel-chip[aria-pressed="true"]::after { content: '✔'; position: absolute; top: 4px; right: 8px; color: #0ABDE3; font-weight: 900; }
            .sel-foot { position: sticky; bottom: 0.5rem; display: flex; gap: 1rem; align-items: center; justify-content: center; flex-wrap: wrap; background: var(--glass-bg); backdrop-filter: blur(10px); padding: 0.8rem; border-radius: 50px; box-shadow: var(--shadow-md); }
            .sel-foot .count { font-weight: 800; font-size: 1.2rem; }
        </style>
        <div class="sel-wrap">
            <div class="sel-head">
                <button class="btn btn-secondary" id="sel-back" style="padding: 0.5rem 1.2rem;">←</button>
                <h1>What shall we practise? 🎯</h1>
            </div>
            <p style="font-weight: 600; margin: 0 0 1rem 0.5rem;">Tap sounds and words to choose them. Tap again to hear them. Nothing chosen? Each game picks its own starter set.</p>
            ${j.map(u=>d(u.title,u.sets)).join("")}
            ${l.length?d("My words",l):""}
            <div class="sel-foot">
                <span class="count" id="sel-count"></span>
                <button class="sel-mini" id="sel-clear">Clear all</button>
                <button class="btn" id="sel-done">Let's play! 🚀</button>
            </div>
        </div>`;function d(u,m){return`
            <section class="sel-term">
                <h2>${u}</h2>
                ${m.map(L=>`
                    <div class="glass-card sel-set" data-set="${L.id}">
                        <div class="sel-set-head">
                            <h3>${L.title}</h3><small>${L.subtitle||""}</small>
                            <button class="sel-mini" data-all="${L.id}">Choose all</button>
                            <button class="sel-mini" data-none="${L.id}">None</button>
                        </div>
                        <div class="sel-grid">
                            ${L.items.map(x=>{var b;return`
                                <button class="sel-chip" data-id="${x.id}" aria-pressed="${a.has(x.id)}"
                                        aria-label="${k(x)}${x.phrase?", "+x.phrase:""}">
                                    ${(b=i[x.id])!=null&&b.correct?`<span class="stars">⭐${i[x.id].correct}</span>`:""}
                                    <span class="g">${k(x)}</span>
                                    <span class="e">${x.emoji||""}</span>
                                    <span class="p">${x.phrase||x.example||""}</span>
                                </button>`}).join("")}
                        </div>
                    </div>`).join("")}
            </section>`}const c=[...j.flatMap(u=>u.sets),...l],s=new Map(c.flatMap(u=>u.items).map(u=>[u.id,u])),p=e.querySelector("#sel-count");function h(){e.querySelectorAll(".sel-chip").forEach(u=>u.setAttribute("aria-pressed",a.has(u.dataset.id))),p.textContent=a.size?`${a.size} chosen`:"Starter sets"}e.querySelectorAll(".sel-chip").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.id;a.has(m)?a.delete(m):a.add(m),M(H(s.get(m))),h()})}),e.querySelectorAll("[data-all]").forEach(u=>u.addEventListener("click",()=>{c.find(m=>m.id===u.dataset.all).items.forEach(m=>a.add(m.id)),h()})),e.querySelectorAll("[data-none]").forEach(u=>u.addEventListener("click",()=>{c.find(m=>m.id===u.dataset.none).items.forEach(m=>a.delete(m.id)),h()})),e.querySelector("#sel-clear").addEventListener("click",()=>{a.clear(),h()});const g=()=>{Pe([...a].filter(u=>s.has(u))),o()};e.querySelector("#sel-done").addEventListener("click",g),e.querySelector("#sel-back").addEventListener("click",g),h()}const Ee=[{id:"rocket-bay",load:()=>S(()=>import("./rocket-bay-SdAyhTEu.js"),[]),init:"initRocketBay",icon:"🚀",name:"Rocket Bay",blurb:"Build a rocket and blast off!",color:"#3867d6"},{id:"bot-snap",load:()=>S(()=>import("./bot-snap-D2QA2ERR.js"),[]),init:"initBotSnap",icon:"🤖",name:"Bot Snap",blurb:"SNAP the words to fix the robot!",color:"#20bf6b"},{id:"mech",load:()=>S(()=>import("./mech-builder-BR2KajQT.js"),[]),init:"initMechBuilder",icon:"🦾",name:"Mech Builder",blurb:"Forge armour for your mech!",color:"#c0392b"},{id:"goat-boat",load:()=>S(()=>import("./goat-boat-CBBt7lXx.js"),[]),init:"initGoatBoat",icon:"🐐",name:"Goat Boat",blurb:"Read and write 'oa' words to sail to the castle!",color:"#0984e3"},{id:"dragon-hatch",load:()=>S(()=>import("./dragon-hatch-BR_1KlS7.js"),__vite__mapDeps([0,1])),init:"initDragonHatch",icon:"🐉",name:"Dragon Hatch",blurb:"Read and write magic e words to hatch a dragon!",color:"#d63031"},{id:"bifrost-bridge",load:()=>S(()=>import("./bifrost-bridge-qAqWI_Sd.js"),__vite__mapDeps([2,1])),init:"initBifrostBridge",icon:"🌈",name:"Bifrost Bridge",blurb:"Help Thor cross the rainbow bridge with wh, ph, ew, oe, au, ey words!",color:"#0652a3"},{id:"bot-lab",load:()=>S(()=>import("./bot-lab-DroY-xEG.js"),__vite__mapDeps([3,1])),init:"initBotLab",icon:"🤖",name:"Bot Lab",blurb:"Build a robot with c, y and al words!",color:"#00897b"}];let y=JSON.parse(localStorage.getItem("readingWords"))||[],T;function Oe(){T=document.querySelector("#app"),Se()}function Se(){I()}function F(){T.innerHTML=`
    <div class="glass-card" style="max-width: 600px; margin: 2rem auto; animation: popIn 0.5s ease-out;">
      <h1 class="title-bounce">Fun Words!</h1>
      <p style="text-align: center; font-size: 1.2rem; margin-bottom: 2rem; font-weight: 600;">
        Parents: Enter 3 to 10 words for Bubble Pop, Memory Match and Rocket Race!
      </p>
      
      <div id="word-list" style="display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem;">
        ${[0,1,2,3,4,5,6,7,8,9].map(e=>`
          <input type="text" 
                 class="word-input" 
                 id="word-${e}" 
                 placeholder="Word ${e+1}"
                 value="${y[e]||""}"
                 style="display: ${e<3||y[e]||y[e-1]?"block":"none"};"
          >
        `).join("")}
      </div>
      
      <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
        <button class="btn btn-secondary" id="add-word-btn" style="${y.length>=10?"display: none;":""}">+ Add Word</button>
        <button class="btn" id="save-words-btn">Start Playing! 🚀</button>
      </div>
      <div style="text-align: center; margin-top: 1.5rem;">
        <button class="btn btn-secondary" id="setup-back-btn" style="font-size: 1rem;">← Back to games</button>
      </div>
    </div>
  `,je()}function je(){const e=document.querySelectorAll(".word-input"),t=document.getElementById("add-word-btn"),o=document.getElementById("save-words-btn");document.getElementById("setup-back-btn").addEventListener("click",()=>I());let a=Math.max(3,y.length+(y.length<10?1:0));t.addEventListener("click",()=>{a<10&&(document.getElementById(`word-${a}`).style.display="block",a++,a>=10&&(t.style.display="none"))}),o.addEventListener("click",()=>{const i=Array.from(e).map(l=>l.value.trim().toLowerCase()).filter(l=>l.length>0);if(i.length<3){alert("Parents! Please enter at least 3 words to start.");return}if(i.length>10){alert("Maximum 10 words allowed.");return}y=i,localStorage.setItem("readingWords",JSON.stringify(y)),Se()})}function I(){T.innerHTML=`
    <h1 style="margin-top: 1rem;" class="title-bounce">Game Hub</h1>
    ${y.length<3?se():""}
    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; background: var(--glass-bg); padding: 1rem 2rem; border-radius: 50px; backdrop-filter: blur(10px);">
        <p style="font-size: 1.2rem; font-weight: 800; margin: 0;">My Words: <span style="color: var(--primary);">${y.length?y.join(", "):"none yet"}</span></p>
        <button class="btn btn-secondary" id="edit-words-btn" style="padding: 0.5rem 1.5rem; font-size: 1rem; box-shadow: 0 4px 0 #0ABDE3;">${y.length?"Edit":"Add"}</button>
    </div>

    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 2rem;">
      
      <!-- Bubble Pop Game Card -->
      <div class="glass-card" style="text-align: center; cursor: pointer; animation: popIn 0.5s ease-out 0.1s both; display: flex; flex-direction: column; align-items: center;" id="game-bubble-pop">
        <div style="font-size: 5rem; margin-bottom: 1rem; animation: float 3s ease-in-out infinite;">🫧</div>
        <h2>Bubble Pop</h2>
        <p style="font-size: 1.2rem; margin-bottom: 1.5rem; font-weight: 600;">Find the right word and POP it!</p>
        <button class="btn" style="width: 100%;">Play Now</button>
      </div>

      <!-- Memory Match Game Card -->
      <div class="glass-card" style="text-align: center; cursor: pointer; animation: popIn 0.5s ease-out 0.2s both; display: flex; flex-direction: column; align-items: center;" id="game-memory-match">
        <div style="font-size: 5rem; margin-bottom: 1rem; animation: float 3s ease-in-out infinite 1s;">🃏</div>
        <h2 style="color: var(--primary);">Memory Match</h2>
        <p style="font-size: 1.2rem; margin-bottom: 1.5rem; font-weight: 600;">Flip cards and match the words!</p>
        <button class="btn btn-secondary" style="width: 100%;">Play Now</button>
      </div>

      <!-- Rocket Game Card -->
      <div class="glass-card" style="text-align: center; cursor: pointer; animation: popIn 0.5s ease-out 0.3s both; display: flex; flex-direction: column; align-items: center;" id="game-rocket-race">
        <div style="font-size: 5rem; margin-bottom: 1rem; animation: float 3s ease-in-out infinite 2s;">🚀</div>
        <h2 style="color: #FFE66D; text-shadow: 1px 1px 2px rgba(0,0,0,0.5);">Rocket Race</h2>
        <p style="font-size: 1.2rem; margin-bottom: 1.5rem; font-weight: 600;">Blast the correct words to space!</p>
        <button class="btn btn-secondary" style="width: 100%; border-color: #FFE66D; box-shadow: 0 4px 0 #F39C12;">Play Now</button>
      </div>

    </div>

    ${y.length>=3?se():""}
  `,He(),document.getElementById("edit-words-btn").addEventListener("click",()=>{F()}),document.getElementById("game-bubble-pop").addEventListener("click",()=>{Ye()}),document.getElementById("game-memory-match").addEventListener("click",()=>{Ge()}),document.getElementById("game-rocket-race").addEventListener("click",()=>{Ne()})}function Ye(){if(y.length<3)return F();S(()=>import("./bubble-pop-BQk2Q55j.js"),[]).then(e=>{e.initBubblePop(T,y,I)}).catch(e=>{console.error("Failed to load game",e),alert("Game is still being built!")})}function Ge(){if(y.length<3)return F();S(()=>import("./memory-match-D0OXtj75.js"),[]).then(e=>{e.initMemoryMatch(T,y,I)}).catch(e=>{console.error("Failed to load game",e),alert("Game is still being built!")})}function Ne(){if(y.length<3)return F();S(()=>import("./rocket-race-B_ZLiQ8_.js"),[]).then(e=>{e.initRocketRace(T,y,I)}).catch(e=>{console.error("Failed to load game",e),alert("Game is still being built!")})}function se(){const e=ye(y),t=ke();return`
    <section style="margin-top: 3rem;">
      <h1 class="title-bounce" style="font-size: 2.8rem; margin-bottom: 1rem;">Year 1 Phonics 🚀</h1>
      <div style="display: flex; justify-content: space-between; align-items: center; gap: 1rem; flex-wrap: wrap; margin-bottom: 1.5rem; background: var(--glass-bg); padding: 1rem 2rem; border-radius: 30px; backdrop-filter: blur(10px);">
        <p style="font-size: 1.1rem; font-weight: 800; margin: 0; flex: 1;">
          Practising: <span style="color: var(--primary);">${e.length?[...new Set(e.map(k))].join(" · "):"each game's starter set"}</span>
        </p>
        <button class="btn" id="year1-choose-btn" style="padding: 0.6rem 1.5rem; font-size: 1rem;">Choose sounds 🎯</button>
      </div>
      <button class="glass-card" id="robot-stories-btn" style="width: 100%; border: none; cursor: pointer; font-family: inherit; margin-bottom: 1.5rem; padding: 1.5rem 2rem; display: flex; align-items: center; gap: 1.5rem; text-align: left; background: linear-gradient(120deg, #243b55, #8E1B1B); color: #fff; animation: popIn 0.5s ease-out both;">
        <span style="font-size: 4rem; animation: float 3s ease-in-out infinite;">📖</span>
        <span>
          <span style="display: block; font-size: 2rem; font-weight: 800;">Robot Stories</span>
          <span style="display: block; font-size: 1.1rem; font-weight: 600;">Read the adventures of Torch and the Robot Crew!</span>
        </span>
      </button>
      <button class="glass-card" id="torch-quest-btn" style="width: 100%; border: none; cursor: pointer; font-family: inherit; margin-bottom: 1.5rem; padding: 1.5rem 2rem; display: flex; align-items: center; gap: 1.5rem; text-align: left; background: linear-gradient(120deg, #2b3a67, #e8402f); color: #fff; animation: popIn 0.5s ease-out both;">
        <span style="font-size: 4rem; animation: float 3s ease-in-out infinite;">🕹️</span>
        <span>
          <span style="display: block; font-size: 2rem; font-weight: 800;">Torch Quest</span>
          <span style="display: block; font-size: 1.1rem; font-weight: 600;">Run, jump and read to open the gates. Keep your hearts!</span>
        </span>
      </button>
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1.5rem;">
        ${Ee.map((o,a)=>`
          <button class="glass-card year1-card" data-game="${o.id}" style="text-align: center; cursor: pointer; border: none; font-family: inherit; padding: 1.5rem; animation: popIn 0.5s ease-out ${.1*a}s both; display: flex; flex-direction: column; align-items: center;">
            <div style="font-size: 4rem; animation: float 3s ease-in-out infinite ${a*.5}s;">${o.icon}</div>
            <h2 style="font-size: 1.8rem; margin: 0.5rem 0; color: ${o.color};">${o.name}</h2>
            <p style="font-size: 1.05rem; font-weight: 600; margin: 0;">${o.blurb}</p>
          </button>
        `).join("")}
      </div>
      ${t.length?`
        <div class="glass-card" style="margin-top: 1.5rem; padding: 1rem 1.5rem; text-align: center;">
          <strong style="font-size: 1.1rem;">My stickers:</strong>
          <span style="font-size: 2rem; letter-spacing: 0.3rem;">${t.join("")}</span>
        </div>`:""}
    </section>
  `}function He(){document.getElementById("year1-choose-btn").addEventListener("click",()=>{Ce(T,y,I),window.scrollTo(0,0)}),document.getElementById("robot-stories-btn").addEventListener("click",()=>{S(()=>import("./reader-D6e14mRT.js"),__vite__mapDeps([4,5])).then(e=>{window.scrollTo(0,0),e.initRobotStories(T,y,I)})}),document.getElementById("torch-quest-btn").addEventListener("click",()=>{S(()=>import("./index-iTj0gcvr.js"),__vite__mapDeps([6,5])).then(e=>{window.scrollTo(0,0),e.initTorchQuest(T,y,I)})}),document.querySelectorAll(".year1-card").forEach(e=>{e.addEventListener("click",()=>Ve(Ee.find(t=>t.id===e.dataset.game)))})}function Ve(e){e.load().then(t=>{window.scrollTo(0,0),t[e.init](T,y,I)}).catch(t=>{console.error("Failed to load game",t),alert("Game is still being built!")})}Oe();export{W as a,Ke as b,ot as c,We as d,Ae as e,_e as f,at as g,qe as h,M as i,q as j,pe as k,k as l,et as m,ge as n,Y as o,Je as p,Xe as r,Qe as s,Ue as t,tt as u,Ze as w};
