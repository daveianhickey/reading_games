const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/dragon-hatch-BjJCoHOq.js","assets/scene-kit-QNqScn4x.js","assets/bifrost-bridge-D9SuhHvW.js","assets/bot-lab-BcM8gT_t.js","assets/reader-2WClhYTn.js","assets/decodable-e3wOY1lZ.js","assets/index-BoNGEMde.js"])))=>i.map(i=>d[i]);
(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&a(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(o){if(o.ep)return;o.ep=!0;const l=n(o);fetch(o.href,l)}})();const Ae="modulepreload",Re=function(e){return"/"+e},H={},S=function(t,n,a){let o=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const c=document.querySelector("meta[property=csp-nonce]"),d=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));o=Promise.allSettled(n.map(s=>{if(s=Re(s),s in H)return;H[s]=!0;const p=s.endsWith(".css"),h=p?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${s}"]${h}`))return;const g=document.createElement("link");if(g.rel=p?"stylesheet":Ae,p||(g.as="script"),g.crossOrigin="",g.href=s,d&&g.setAttribute("nonce",d),document.head.appendChild(g),p)return new Promise((u,m)=>{g.addEventListener("load",u),g.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${s}`)))})}))}function l(c){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=c,window.dispatchEvent(d),!d.defaultPrevented)throw c}return o.then(c=>{for(const d of c||[])d.status==="rejected"&&l(d.reason);return t().catch(l)})},_=(e,t,n,a={})=>({id:e,kind:"gpc",grapheme:e,phrase:t,emoji:n,...a}),w=(e,t,n,a)=>({id:e,kind:"gpc",grapheme:t,example:n,emoji:a}),r=(e,t,n,a={})=>({id:`w-${e.toLowerCase()}`,kind:"word",word:e,emoji:t,clue:n,...a}),i=(e,t,n,a)=>r(e,t,n,{sound:a}),U=_("wh","whip with the whisk","🥣"),J=_("ph","photo on the phone","📱"),X=_("ew","the crew flew","✈️"),Q=_("oe","tiptoe past the doe","🩰"),Z=_("au","pause the launch","🚀"),ee=_("ey","use money to buy honey","🍯"),te=_("a-e","cake by the lake","🎂",{split:!0}),ne=_("e-e","the athlete competes","🏃",{split:!0}),ae=_("i-e","time to shine","✨",{split:!0}),oe=_("o-e","note in the envelope","✉️",{split:!0}),re=_("u-e","tune on a flute","🎵",{split:!0}),ie=_("c","cycle through the city","🚲",{gaps:"[c]ycle through the [c]ity"}),j=[{id:"y1-autumn-1",title:"Year 1 · Autumn 1",doc:"docs/curriculum/year1-autumn-term-1.md",sets:[{id:"y1a1-revised",title:"Revised sounds",subtitle:"Phase 5 sounds",items:[_("ay","play all day","🎮"),_("ou","proud cloud","☁️"),_("ie","pie on my tie","🥧"),_("ea","each have a treat","🍬"),_("oy","the boy cries ahoy","⛵"),_("ir","a quirky shirt","👕"),_("ue","true the sky is blue","🌤️"),_("aw","fawn on the lawn","🦌"),U,J,X,Q,Z,ee,te]},{id:"y1a1-new",title:"New sounds",subtitle:"Split digraphs & soft c",items:[ne,ae,oe,re,ie]},{id:"phase23",title:"Phase 2 & 3 sounds",subtitle:"Tracker review",items:[w("ck","ck","duck","🦆"),w("qu","qu","queen","👑"),w("ch","ch","chip","🍟"),w("th","th","thumb","👍"),w("ng","ng","ring","💍"),w("nk","nk","wink","😉"),w("ai","ai","rain","🌧️"),w("igh","igh","night","🌙"),w("oa","oa","goat","🐐"),w("oo-spoon","oo","spoon","🥄"),w("ar","ar","car","🚗"),w("ur","ur","turtle","🐢"),w("oo-book","oo","book","📖"),w("or","or","fork","🍴"),w("ow-growl","ow","cow","🐄"),w("oi","oi","coin","🪙"),w("ear","ear","hear","👂"),w("air","air","hair","💇"),w("ure","ure","cure","🩹"),w("er","er","hammer","🔨"),w("ow-snow","ow","snow","❄️")]},{id:"y1a1-hrsw",title:"Tricky words to read",subtitle:"Harder to read & spell",items:[r("house","🏠","a ___ with a red door"),r("mouse","🐭","a little grey ___"),r("water","💧","a drink of ___"),r("want","🎂","I ___ a cake"),r("very","🐘","a ___ big elephant")]},{id:"y1a1-spelling",title:"Tricky words to spell",subtitle:"Independent writing",items:[r("the","🐱","___ cat sat down"),r("to","🏫","go ___ school"),r("no","🙅","yes or ___"),r("go","🏁","ready, steady, ___!"),r("put","🧥","___ on your coat"),r("into","🏊","jump ___ the pool"),r("of","☕","a cup ___ tea"),r("pull","🚪","push and ___"),r("is","☀️","it ___ hot"),r("as","🏎️","as fast ___ a car")]}]},{id:"y1-autumn-2",title:"Year 1 · Autumn 2",doc:"docs/curriculum/year1-autumn-term-2.md",sets:[{id:"y1a2-sounds",title:"Autumn 2 sounds",subtitle:"Phase 5 sounds, with y and al new",items:[U,J,X,Q,Z,ee,te,ne,ae,oe,re,ie,_("y","a lovely baby","👶",{id:"y-baby"}),_("al","walk along the wall","🚶",{gaps:"w[al]k along the w[al]l"})]},{id:"y1a2-magic-e",title:"Magic e words",subtitle:"a-e, e-e, i-e, o-e, u-e picture words",items:[i("cake","🎂","a birthday ___","a-e"),i("snake","🐍","a long green ___","a-e"),i("plane","✈️","fly in a ___","a-e"),i("wave","🌊","surf on a ___","a-e"),i("grapes","🍇","a bunch of ___","a-e"),i("game","🕹️","play a ___","a-e"),i("athlete","🏃","the ___ runs fast","e-e"),i("trapeze","🎪","swing on the ___","e-e"),i("centipede","🐛","a ___ has lots of legs","e-e"),i("kite","🪁","fly a ___","i-e"),i("bike","🚲","ride a ___","i-e"),i("slide","🛝","go down the ___","i-e"),i("smile","😁","a big ___","i-e"),i("five","🖐️","I am ___","i-e"),i("crocodile","🐊","a snappy ___","i-e"),i("bone","🦴","a dog with a ___","o-e"),i("rope","🪢","climb the ___","o-e"),i("rose","🌹","a red ___","o-e"),i("globe","🌍","spin the ___","o-e"),i("cone","🍦","an ice cream ___","o-e"),i("note","📝","write a ___","o-e"),i("flute","🪈","play the ___","u-e"),i("cube","🧊","an ice ___","u-e"),i("tune","🎵","hum a ___","u-e"),i("tube","🧪","a test ___","u-e")]},{id:"y1a2-norse",title:"wh ph ew oe au ey words",subtitle:"Picture words (whale, phone, stew…)",items:[i("whale","🐋","a big blue ___","wh"),i("wheel","🛞","a ___ on a car","wh"),i("whisk","🥣","mix it with a ___","wh"),i("phone","📱","ring on the ___","ph"),i("photo","📷","take a ___","ph"),i("dolphin","🐬","a ___ jumps in the sea","ph"),i("trophy","🏆","win a ___","ph"),i("graph","📈","draw a ___","ph"),i("stew","🍲","a hot bowl of ___","ew"),i("screw","🔩","turn the ___","ew"),i("newt","🦎","a ___ in the pond","ew"),i("jewel","💎","a shiny red ___","ew"),i("news","📰","read the ___","ew"),i("toe","🦶","wiggle your big ___","oe"),i("doe","🦌","a ___ in the woods","oe"),i("tiptoe","🩰","___ past the doe","oe"),i("launch","🚀","___ the rocket","au"),i("sauce","🥫","pasta with ___","au"),i("astronaut","🧑‍🚀","an ___ in space","au"),i("key","🔑","lock it with a ___","ey"),i("monkey","🐒","a ___ in a tree","ey"),i("donkey","🫏","ride the ___","ey"),i("money","💰","a pot of ___","ey"),i("honey","🍯","bees make ___","ey"),i("turkey","🦃","a ___ on the farm","ey")]},{id:"y1a2-soft-c-y-al",title:"c y al words",subtitle:"Picture words (city, baby, walk…)",items:[i("city","🏙️","a big busy ___","c"),i("rice","🍚","a bowl of ___","c"),i("mice","🐁","three little ___","c"),i("pencil","✏️","draw with a ___","c"),i("circle","⭕","draw a ___","c"),i("face","🙂","a happy ___","c"),i("princess","👸","the ___ in the castle","c"),i("baby","👶","a ___ in a pram","y-baby"),i("puppy","🐶","a ___ wags its tail","y-baby"),i("bunny","🐰","a fluffy ___","y-baby"),i("teddy","🧸","hug your ___","y-baby"),i("pony","🐴","ride a ___","y-baby"),i("lolly","🍭","lick a ___","y-baby"),i("fairy","🧚","a ___ with wings","y-baby"),i("walk","🚶","go for a ___","al"),i("talk","🗣️","we ___ and chat","al"),i("chalk","🖍️","draw with ___","al"),i("stalk","🌱","a bean ___","al"),i("wall","🧱","a brick ___","al")]}]},{id:"y1-oa",title:"Year 1 · 'oa' Read and Write",doc:"docs/curriculum/year1-oa-read-and-write.md",sets:[{id:"y1-oa-words",title:"'oa' words",subtitle:"Read and write (goat, boat, coat…)",items:[r("goat","🐐","the ___ eats grass"),r("boat","⛵","sail the ___"),r("coat","🧥","zip up your ___"),r("road","🛣️","cross the ___"),r("soap","🧼","wash with ___"),r("loaf","🍞","a ___ of bread"),r("toad","🐸","a ___ by the pond"),r("coal","🪨","a lump of ___"),r("goal","🥅","kick it in the ___"),r("foam","🫧","a bath full of ___"),r("moat","🏰","a ___ round the castle")]}]},{id:"y1-common-exception",title:"Year 1 · Common exception words",doc:"docs/curriculum/year1-common-exception-words.md",sets:[{id:"y1-cew",title:"Common exception words",subtitle:"Year 1 list (words already above are not repeated)",items:[r("his","🎩","___ hat is red"),r("he","👨","___ is my dad"),r("buses","🚌","two red ___"),r("we","🧒","___ can play"),r("me","👀","look at ___"),r("be","😇","I will ___ good"),r("push","🛒","___ the trolley"),r("was","🎉","it ___ fun"),r("her","👧","___ dog is big"),r("my","🧸","this is ___ teddy"),r("you","🫵","I can see ___"),r("they","👫","___ go home"),r("all","👏","we ___ clap"),r("are","😊","we ___ happy"),r("ball","⚽","kick the ___"),r("tall","🦒","a ___ giraffe"),r("when","⏰","___ is lunch?"),r("what","❓","___ is that?"),r("said","💬","Mum ___ hello"),r("so","🥳","I am ___ happy"),r("have","🐶","I ___ a dog"),r("were","🛝","we ___ at the park"),r("out","🌳","go ___ to play"),r("like","🍦","I ___ ice cream"),r("some","🍭","___ sweets for me"),r("come","🤗","___ and play"),r("there","👉","the cat is over ___"),r("little","🐣","a ___ chick"),r("one","👃","I have ___ nose"),r("do","🤸","what can you ___?"),r("children","🏫","the ___ play"),r("love","❤️","I ___ my mum"),r("oh","😮","___ no!"),r("their","🏡","___ house is big"),r("people","👥","lots of ___"),r("Mr","👨‍🏫","___ Smith"),r("Mrs","👩‍🏫","___ Jones"),r("your","🙌","wash ___ hands"),r("ask","🙋","___ a question"),r("should","🛏️","you ___ go to bed"),r("would","🧁","___ you like a cake?"),r("could","🤝","___ you help me?"),r("asked","🥤","she ___ for a drink")]}]}],de="my-words";function ue(e=[]){return e.map(t=>({id:`my-${t}`,kind:"word",word:t,emoji:"⭐",mine:!0}))}function ze(e=[]){const t=j.flatMap(n=>n.sets);return e.length&&t.push({id:de,title:"My words",subtitle:"Typed in by a grown-up",items:ue(e)}),t}function N(e=[]){return[...new Set(ze(e).flatMap(t=>t.items))]}function pe(e,t=[]){return N(t).find(n=>n.id===e)||null}function k(e){return e.kind==="gpc"?e.grapheme:e.word}function ct(e){return(e.gaps||Me(e.phrase||e.example||"",e.grapheme)).split(/(\[[^\]]+\])/).filter(Boolean).map(n=>n.startsWith("[")?{gap:n.slice(1,-1)}:{text:n})}function Me(e,t){const n=a=>a.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");if(/^[a-z]-e$/.test(t)){const a=t[0];return e.replace(new RegExp(`${n(a)}([^aeiou\\s])e`,"g"),`[${a}]$1[e]`)}return e.replace(new RegExp(n(t),"g"),`[${t}]`)}const me="y1Selection",Y="y1Progress";function V(e,t){try{const n=localStorage.getItem(e);return n?JSON.parse(n):t}catch{return t}}function fe(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function W(e){const t=[...e];for(let n=t.length-1;n>0;n--){const a=Math.floor(Math.random()*(n+1));[t[n],t[a]]=[t[a],t[n]]}return t}function he(){return V(me,[])}function qe(e){fe(me,[...new Set(e)])}function ye(e=[]){return he().map(t=>pe(t,e)).filter(Boolean)}function dt({words:e=[],accepts:t,defaults:n,minDistinct:a=1}){const o=ye(e).filter(t),l=n.map(d=>pe(d,e)).filter(Boolean);if(!o.length)return{items:l,usingDefaults:!0};const c=[...o];for(const d of W(l)){if(De(c)>=a)break;c.some(s=>k(s)===k(d))||c.push(d)}return{items:c,usingDefaults:!1}}function De(e){return new Set(e.map(k)).size}function ut(e,t,n,a=[]){const o=d=>d.kind===e.kind&&k(d)!==k(e)&&!!d.split==!!e.split,l=[],c=d=>{for(const s of W(d)){if(l.length>=n)return;l.some(p=>k(p)===k(s))||l.push(s)}};return c(t.filter(o)),c(N(a).filter(o)),l.length<n&&c(N(a).filter(d=>d.kind===e.kind&&k(d)!==k(e))),l}function pt(e,t){const n=[];let a=[];for(;n.length<t;){a.length||(a=W(e));const o=a.shift();if(e.length>1&&n.length&&k(n[n.length-1])===k(o)){a.push(o);continue}n.push(o)}return n}function mt(e,t){const n=V(Y,{}),a=n[e]||{correct:0,tries:0};a.tries++,t&&a.correct++,a.last=Date.now(),n[e]=a,fe(Y,n)}function Oe(){return V(Y,{})}function ge(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch{return!1}}function _e(e,t,n){if(!e||typeof e.animate!="function")return Promise.resolve();const a=typeof n=="number"?{duration:n}:{...n};ge()&&(a.duration=Math.min(a.duration||0,150));try{return e.animate(t,{fill:"forwards",...a}).finished.catch(()=>{})}catch{return Promise.resolve()}}function M(e){return e[Math.floor(Math.random()*e.length)]}let A=null;function G(){try{const e=window.speechSynthesis.getVoices();A=e.find(t=>/en[-_]GB/i.test(t.lang))||e.find(t=>/^en/i.test(t.lang))||null}catch{A=null}}var le,ce;try{typeof window<"u"&&window.speechSynthesis&&(G(),(ce=(le=window.speechSynthesis).addEventListener)==null||ce.call(le,"voiceschanged",G))}catch{}function q(e,{rate:t=.85}={}){try{if(!e||!window.speechSynthesis||typeof SpeechSynthesisUtterance>"u")return;window.speechSynthesis.cancel();const n=new SpeechSynthesisUtterance(e);A||G(),A&&(n.voice=A),n.lang=A?A.lang:"en-GB",n.rate=t,n.pitch=1.1,window.speechSynthesis.speak(n)}catch{}}function K(e,{withClue:t=!1}={}){return e.say?e.say:e.kind==="gpc"?e.phrase||e.example||e.grapheme:t&&e.clue?`${e.word}. ${e.clue.replace("___",e.word)}`:e.word}function ft(e,t){if(e.audio)try{new Audio(e.audio).play().catch(()=>q(K(e,t)));return}catch{}q(K(e,t))}let z=null;function be(){try{return z||(z=new(window.AudioContext||window.webkitAudioContext)),z.state==="suspended"&&z.resume(),z}catch{return null}}function f(e,t,{type:n="sine",volume:a=.25,slideTo:o=null,delay:l=0}={}){const c=be();if(c)try{const d=c.currentTime+l,s=c.createOscillator(),p=c.createGain();s.type=n,s.frequency.setValueAtTime(e,d),o&&s.frequency.exponentialRampToValueAtTime(o,d+t),p.gain.setValueAtTime(a,d),p.gain.exponentialRampToValueAtTime(.001,d+t),s.connect(p),p.connect(c.destination),s.start(d),s.stop(d+t+.05)}catch{}}function E(e,{volume:t=.3,delay:n=0,lowpass:a=1200}={}){const o=be();if(o)try{const l=o.currentTime+n,c=o.createBuffer(1,Math.floor(o.sampleRate*e),o.sampleRate),d=c.getChannelData(0);for(let g=0;g<d.length;g++)d[g]=(Math.random()*2-1)*(1-g/d.length);const s=o.createBufferSource();s.buffer=c;const p=o.createBiquadFilter();p.type="lowpass",p.frequency.value=a;const h=o.createGain();h.gain.value=t,s.connect(p),p.connect(h),h.connect(o.destination),s.start(l)}catch{}}const Ce={flip:()=>f(700,.08,{type:"triangle",volume:.15}),clink:()=>{f(1800,.08,{type:"square",volume:.12}),f(2400,.12,{type:"square",volume:.1,delay:.07})},lock:()=>{E(.06,{volume:.4,lowpass:4e3}),f(180,.15,{type:"square",volume:.2,delay:.03}),f(1400,.1,{type:"triangle",volume:.12,delay:.1})},boing:()=>{f(320,.12,{type:"sine",volume:.2,slideTo:180}),f(260,.18,{type:"sine",volume:.15,slideTo:330,delay:.12})},zap:()=>{f(1200,.25,{type:"sawtooth",volume:.12,slideTo:90}),E(.25,{volume:.3,lowpass:3e3})},spark:()=>{E(.15,{volume:.25,lowpass:6e3}),f(2600,.05,{type:"square",volume:.08,delay:.05})},slam:()=>{f(90,.35,{type:"triangle",volume:.5,slideTo:40}),E(.3,{volume:.5,lowpass:500})},whoosh:()=>E(.8,{volume:.35,lowpass:900}),tick:()=>f(880,.1,{type:"square",volume:.12}),roar:()=>{f(110,.8,{type:"sawtooth",volume:.2,slideTo:70}),E(.8,{volume:.25,lowpass:700})},powerUp:()=>[0,1,2,3,4].forEach(e=>f(300+e*150,.12,{type:"square",volume:.1,delay:e*.06})),thunder:()=>{E(.08,{volume:.5,lowpass:8e3}),E(1.6,{volume:.55,lowpass:260,delay:.05}),f(55,1.2,{type:"sine",volume:.35,slideTo:35,delay:.05})},flame:()=>{E(1.1,{volume:.4,lowpass:1400}),f(70,1,{type:"sawtooth",volume:.1,slideTo:50})},bigRoar:()=>{f(95,1.3,{type:"sawtooth",volume:.22,slideTo:55}),f(142,1.1,{type:"sawtooth",volume:.12,slideTo:80,delay:.05}),E(1.3,{volume:.3,lowpass:600})},clank:()=>{f(220,.25,{type:"square",volume:.18,slideTo:140}),f(1500,.15,{type:"square",volume:.08,delay:.02}),E(.12,{volume:.35,lowpass:3500})},charge:()=>{f(120,1,{type:"sawtooth",volume:.12,slideTo:900}),f(240,1,{type:"square",volume:.05,slideTo:1800})},laser:()=>{f(1800,.35,{type:"sawtooth",volume:.1,slideTo:300}),f(2400,.3,{type:"square",volume:.05,slideTo:500,delay:.04})},jump:()=>f(420,.12,{type:"square",volume:.07,slideTo:760}),coin:()=>{f(1320,.06,{type:"square",volume:.07}),f(1760,.1,{type:"square",volume:.07,delay:.05})},thud:()=>{f(140,.25,{type:"triangle",volume:.3,slideTo:70}),E(.15,{volume:.2,lowpass:600})},powerDown:()=>[0,1,2,3].forEach(e=>f(440-e*90,.18,{type:"square",volume:.1,delay:e*.14})),fanfare:()=>[523,659,784,1047].forEach((e,t)=>f(e,t===3?.5:.18,{type:"triangle",volume:.2,delay:t*.15}))};function ht(e){e&&(e.classList.remove("y1-wiggle"),e.offsetWidth,e.classList.add("y1-wiggle"),setTimeout(()=>e.classList.remove("y1-wiggle"),600))}function Fe(e,t,{colors:n=["#FF6B6B","#4ECDC4","#FFE66D","#fff"],count:a=18,spread:o=140,size:l=10,chars:c=null}={}){ge()&&(a=Math.min(a,6));for(let d=0;d<a;d++){const s=document.createElement("div");s.className="y1-particle",s.style.left=`${e}px`,s.style.top=`${t}px`,c?(s.textContent=M(c),s.style.fontSize=`${l*2}px`):(s.style.width=s.style.height=`${l}px`,s.style.background=M(n)),document.body.appendChild(s);const p=Math.random()*Math.PI*2,h=o*(.4+Math.random()*.6);_e(s,[{transform:"translate(-50%, -50%) scale(1)",opacity:1},{transform:`translate(calc(-50% + ${Math.cos(p)*h}px), calc(-50% + ${Math.sin(p)*h}px)) scale(0.3)`,opacity:0}],{duration:700+Math.random()*400,easing:"cubic-bezier(.2,.8,.3,1)"}).then(()=>s.remove()),setTimeout(()=>s.remove(),1500)}}function je(e,t){if(!e)return;const n=e.getBoundingClientRect();Fe(n.left+n.width/2,n.top+n.height/2,t)}function yt(e,{dropTarget:t,onSelect:n,onTap:a}){let o=null,l=!1,c=!1;e.style.touchAction="none",e.addEventListener("pointerdown",s=>{o={x:s.clientX,y:s.clientY},l=!1;try{e.setPointerCapture(s.pointerId)}catch{}}),e.addEventListener("pointermove",s=>{if(!o)return;const p=s.clientX-o.x,h=s.clientY-o.y;!l&&Math.hypot(p,h)>12&&(l=!0,e.classList.add("y1-dragging")),l&&(e.style.translate=`${p}px ${h}px`)});const d=s=>{if(o){if(l){c=!0,e.classList.remove("y1-dragging"),e.style.translate="";const p=t.getBoundingClientRect(),h=40;s.clientX>p.left-h&&s.clientX<p.right+h&&s.clientY>p.top-h&&s.clientY<p.bottom+h&&n()}o=null,l=!1}};e.addEventListener("pointerup",d),e.addEventListener("pointercancel",()=>{o=null,l=!1,e.classList.remove("y1-dragging"),e.style.translate=""}),e.addEventListener("click",s=>{if(c){c=!1;return}a&&s.detail>0?a():n()})}const Ne=["🦾","🛸","🪐","🤖","🚀","🌟","🛰️","⚙️","🔋","🏋️","🦿","☄️","🌙","🔧","🧲","👾","🏆","🌈"],we="y1Stickers",C="y1RoundsWithoutSticker";function ve(e,t){try{return JSON.parse(localStorage.getItem(e))??t}catch{return t}}function F(e,t){try{localStorage.setItem(e,JSON.stringify(t))}catch{}}function ke(){return ve(we,[])}function xe(e=!1){const t=ke(),n=Ne.filter(l=>!t.includes(l)),a=ve(C,0);if(!n.length||!e&&Math.random()>.35&&a<3)return F(C,a+1),null;const o=M(n);return F(we,[...t,o]),F(C,0),o}function gt(){return xe(!0)}const Ye=["Amazing!","Super star!","Brilliant!","You did it!","Awesome!","Fantastic!"];function _t(e,{theme:t="space",title:n,goal:a,onBack:o,onSpeak:l,practising:c=[],usingDefaults:d=!1}){Ge();const s=new Set,p=new Set;let h=null,g=null;e.innerHTML=`
        <div class="y1-game y1-theme-${t}">
            <div class="y1-topbar">
                <button class="y1-round-btn y1-back" aria-label="Back to games">←</button>
                <div class="y1-title">${n}</div>
                <div class="y1-pips" aria-label="Progress">${Array.from({length:a},()=>'<span class="y1-pip"></span>').join("")}</div>
                <button class="y1-round-btn y1-speak" aria-label="Hear it again">🔊</button>
            </div>
            <div class="y1-prompt" aria-live="polite"></div>
            <div class="y1-stage"></div>
            <div class="y1-practising">${d?"Starter set: ":"Practising: "}${[...new Set(c.map(k))].join(" · ")}</div>
        </div>`;const u=e.querySelector(".y1-game"),m={root:u,alive:!0,prompt:u.querySelector(".y1-prompt"),stage:u.querySelector(".y1-stage"),pips:[...u.querySelectorAll(".y1-pip")],later(b,v){const L=setTimeout(()=>{s.delete(L),m.alive&&b()},v);return s.add(L),L},wait(b){return new Promise(v=>m.later(v,b))},loop(b){let v=null;const L=I=>{if(!m.alive)return;const O=v===null?0:Math.min(.05,(I-v)/1e3);if(v=I,b(O)===!1)return;const R=requestAnimationFrame(L);p.add(R)};p.add(requestAnimationFrame(L))},setProgress(b){m.pips.forEach((v,L)=>{const I=L<b;I&&!v.classList.contains("on")&&_e(v,[{transform:"scale(1.8)"},{transform:"scale(1)"}],350),v.classList.toggle("on",I)})},setHint(b,v=9e3){g=b,$(v)},clearHint(){g=null,clearTimeout(h)},dispose(){var b;m.alive=!1,s.forEach(clearTimeout),p.forEach(v=>cancelAnimationFrame(v)),clearTimeout(h);try{(b=window.speechSynthesis)==null||b.cancel()}catch{}document.removeEventListener("keydown",x),m.onKey=null},onKey:null,showReward({emoji:b="🏆",title:v=M(Ye),subtitle:L="",forceSticker:I=!1,onAgain:O}){m.clearHint(),Ce.fanfare(),q(v);const R=xe(I),P=document.createElement("div");P.className="y1-reward",P.innerHTML=`
                <div class="y1-reward-card">
                    <div class="y1-reward-emoji">${b}</div>
                    <h2>${v}</h2>
                    ${L?`<div class="y1-reward-sub">${L}</div>`:""}
                    ${R?`<div class="y1-sticker-unlock">New sticker! <span>${R}</span></div>`:""}
                    <div class="y1-reward-buttons">
                        <button class="btn y1-again">Again! ▶</button>
                        <button class="btn btn-secondary y1-home">Games 🏠</button>
                    </div>
                </div>`,u.appendChild(P),R&&m.later(()=>je(P.querySelector(".y1-sticker-unlock span"),{chars:["⭐","✨"],count:12}),400),P.querySelector(".y1-again").addEventListener("click",()=>{m.dispose(),O()}),P.querySelector(".y1-home").addEventListener("click",()=>{m.dispose(),o()}),P.querySelector(".y1-again").focus()}};function $(b=9e3){clearTimeout(h),g&&(h=setTimeout(()=>{m.alive&&g&&g()},b))}u.addEventListener("pointerdown",()=>$());function x(b){m.alive&&($(),m.onKey&&m.onKey(b))}return document.addEventListener("keydown",x),u.querySelector(".y1-back").addEventListener("click",()=>{m.dispose(),o()}),u.querySelector(".y1-speak").addEventListener("click",()=>l&&l()),m}function bt(e){e&&(e.classList.add("y1-hint"),setTimeout(()=>e.classList.remove("y1-hint"),2600))}function Ge(){if(document.getElementById("y1-styles"))return;const e=document.createElement("style");e.id="y1-styles",e.textContent=`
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
    `,document.head.appendChild(e)}function Ke(e,t,n){const a=new Set(he()),o=Oe(),l=t.length?[{id:de,title:"My words",subtitle:"Typed in by a grown-up",items:ue(t)}]:[];e.innerHTML=`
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
            ${j.map(u=>c(u.title,u.sets)).join("")}
            ${l.length?c("My words",l):""}
            <div class="sel-foot">
                <span class="count" id="sel-count"></span>
                <button class="sel-mini" id="sel-clear">Clear all</button>
                <button class="btn" id="sel-done">Let's play! 🚀</button>
            </div>
        </div>`;function c(u,m){return`
            <section class="sel-term">
                <h2>${u}</h2>
                ${m.map($=>`
                    <div class="glass-card sel-set" data-set="${$.id}">
                        <div class="sel-set-head">
                            <h3>${$.title}</h3><small>${$.subtitle||""}</small>
                            <button class="sel-mini" data-all="${$.id}">Choose all</button>
                            <button class="sel-mini" data-none="${$.id}">None</button>
                        </div>
                        <div class="sel-grid">
                            ${$.items.map(x=>{var b;return`
                                <button class="sel-chip" data-id="${x.id}" aria-pressed="${a.has(x.id)}"
                                        aria-label="${k(x)}${x.phrase?", "+x.phrase:""}">
                                    ${(b=o[x.id])!=null&&b.correct?`<span class="stars">⭐${o[x.id].correct}</span>`:""}
                                    <span class="g">${k(x)}</span>
                                    <span class="e">${x.emoji||""}</span>
                                    <span class="p">${x.phrase||x.example||""}</span>
                                </button>`}).join("")}
                        </div>
                    </div>`).join("")}
            </section>`}const d=[...j.flatMap(u=>u.sets),...l],s=new Map(d.flatMap(u=>u.items).map(u=>[u.id,u])),p=e.querySelector("#sel-count");function h(){e.querySelectorAll(".sel-chip").forEach(u=>u.setAttribute("aria-pressed",a.has(u.dataset.id))),p.textContent=a.size?`${a.size} chosen`:"Starter sets"}e.querySelectorAll(".sel-chip").forEach(u=>{u.addEventListener("click",()=>{const m=u.dataset.id;a.has(m)?a.delete(m):a.add(m),q(K(s.get(m))),h()})}),e.querySelectorAll("[data-all]").forEach(u=>u.addEventListener("click",()=>{d.find(m=>m.id===u.dataset.all).items.forEach(m=>a.add(m.id)),h()})),e.querySelectorAll("[data-none]").forEach(u=>u.addEventListener("click",()=>{d.find(m=>m.id===u.dataset.none).items.forEach(m=>a.delete(m.id)),h()})),e.querySelector("#sel-clear").addEventListener("click",()=>{a.clear(),h()});const g=()=>{qe([...a].filter(u=>s.has(u))),n()};e.querySelector("#sel-done").addEventListener("click",g),e.querySelector("#sel-back").addEventListener("click",g),h()}const Ee="reading-games",Se=1,Le="rgLastBackup";function $e(e){return e==="readingWords"||/^y1[A-Z]/.test(e)}function Be(e){const t=[];for(let n=0;n<e.length;n++){const a=e.key(n);$e(a)&&t.push(a)}return t.sort()}function Ve(e){try{return JSON.parse(e),!0}catch{return!1}}function Te(e=localStorage,t=Date.now()){const n={};for(const a of Be(e))n[a]=e.getItem(a);return{app:Ee,version:Se,saved:new Date(t).toISOString(),data:n}}function We(e=Date.now()){const t=new Date(e),n=a=>String(a).padStart(2,"0");return`reading-games-backup-${t.getFullYear()}-${n(t.getMonth()+1)}-${n(t.getDate())}.json`}function He(e){const t="This file isn't a Reading Games backup.";let n;try{n=JSON.parse(e)}catch{throw new Error(t)}if(!n||typeof n!="object"||n.app!==Ee||!n.data||typeof n.data!="object")throw new Error(t);if(typeof n.version!="number"||n.version>Se)throw new Error("This backup was made by a newer version of the app. Reload the page and try again.");for(const[a,o]of Object.entries(n.data))if(!$e(a)||typeof o!="string"||!Ve(o))throw new Error("This backup file is damaged.");return n}function Ue(e,t=localStorage){const n=Te(t).data,a=o=>{for(const l of Be(t))t.removeItem(l);for(const[l,c]of Object.entries(o))t.setItem(l,c)};try{a(e.data)}catch{try{a(n)}catch{}throw new Error("The browser wouldn't save the backup. Your progress hasn't changed.")}}function Je(e=localStorage,t=Date.now()){try{e.setItem(Le,String(t))}catch{}}function Xe(e=localStorage){const t=Number(e.getItem(Le));return t>0?t:null}function Qe(e=document,t=Date.now()){const n=new Blob([JSON.stringify(Te(localStorage,t),null,1)],{type:"application/json"}),a=URL.createObjectURL(n),o=e.createElement("a");o.href=a,o.download=We(t),e.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e3),Je(localStorage,t)}async function Ze(e=typeof navigator<"u"?navigator:null){var t,n,a;try{return(t=e==null?void 0:e.storage)!=null&&t.persist?await((a=(n=e.storage).persisted)==null?void 0:a.call(n))?!0:await e.storage.persist():!1}catch{return!1}}const Ie=[{id:"rocket-bay",load:()=>S(()=>import("./rocket-bay-Cjks2YUJ.js"),[]),init:"initRocketBay",icon:"🚀",name:"Rocket Bay",blurb:"Build a rocket and blast off!",color:"#3867d6"},{id:"bot-snap",load:()=>S(()=>import("./bot-snap-CqZwDtru.js"),[]),init:"initBotSnap",icon:"🤖",name:"Bot Snap",blurb:"SNAP the words to fix the robot!",color:"#20bf6b"},{id:"mech",load:()=>S(()=>import("./mech-builder-Bg8XOXHF.js"),[]),init:"initMechBuilder",icon:"🦾",name:"Mech Builder",blurb:"Forge armour for your mech!",color:"#c0392b"},{id:"goat-boat",load:()=>S(()=>import("./goat-boat-wVhC7QWr.js"),[]),init:"initGoatBoat",icon:"🐐",name:"Goat Boat",blurb:"Read and write 'oa' words to sail to the castle!",color:"#0984e3"},{id:"dragon-hatch",load:()=>S(()=>import("./dragon-hatch-BjJCoHOq.js"),__vite__mapDeps([0,1])),init:"initDragonHatch",icon:"🐉",name:"Dragon Hatch",blurb:"Read and write magic e words to hatch a dragon!",color:"#d63031"},{id:"bifrost-bridge",load:()=>S(()=>import("./bifrost-bridge-D9SuhHvW.js"),__vite__mapDeps([2,1])),init:"initBifrostBridge",icon:"🌈",name:"Bifrost Bridge",blurb:"Help Thor cross the rainbow bridge with wh, ph, ew, oe, au, ey words!",color:"#0652a3"},{id:"bot-lab",load:()=>S(()=>import("./bot-lab-BcM8gT_t.js"),__vite__mapDeps([3,1])),init:"initBotLab",icon:"🤖",name:"Bot Lab",blurb:"Build a robot with c, y and al words!",color:"#00897b"}];let y=JSON.parse(localStorage.getItem("readingWords"))||[],B;function et(){B=document.querySelector("#app"),Ze(),Pe()}function Pe(){T()}function D(){B.innerHTML=`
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
  `,tt()}function tt(){const e=document.querySelectorAll(".word-input"),t=document.getElementById("add-word-btn"),n=document.getElementById("save-words-btn");document.getElementById("setup-back-btn").addEventListener("click",()=>T());let a=Math.max(3,y.length+(y.length<10?1:0));t.addEventListener("click",()=>{a<10&&(document.getElementById(`word-${a}`).style.display="block",a++,a>=10&&(t.style.display="none"))}),n.addEventListener("click",()=>{const o=Array.from(e).map(l=>l.value.trim().toLowerCase()).filter(l=>l.length>0);if(o.length<3){alert("Parents! Please enter at least 3 words to start.");return}if(o.length>10){alert("Maximum 10 words allowed.");return}y=o,localStorage.setItem("readingWords",JSON.stringify(y)),Pe()})}function T(){B.innerHTML=`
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
    ${it()}
  `,rt(),st(),document.getElementById("edit-words-btn").addEventListener("click",()=>{D()}),document.getElementById("game-bubble-pop").addEventListener("click",()=>{nt()}),document.getElementById("game-memory-match").addEventListener("click",()=>{at()}),document.getElementById("game-rocket-race").addEventListener("click",()=>{ot()})}function nt(){if(y.length<3)return D();S(()=>import("./bubble-pop-BQk2Q55j.js"),[]).then(e=>{e.initBubblePop(B,y,T)}).catch(e=>{console.error("Failed to load game",e),alert("Game is still being built!")})}function at(){if(y.length<3)return D();S(()=>import("./memory-match-D4Kx1PPe.js"),[]).then(e=>{e.initMemoryMatch(B,y,T)}).catch(e=>{console.error("Failed to load game",e),alert("Game is still being built!")})}function ot(){if(y.length<3)return D();S(()=>import("./rocket-race-B_ZLiQ8_.js"),[]).then(e=>{e.initRocketRace(B,y,T)}).catch(e=>{console.error("Failed to load game",e),alert("Game is still being built!")})}function se(){const e=ye(y),t=ke();return`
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
        ${Ie.map((n,a)=>`
          <button class="glass-card year1-card" data-game="${n.id}" style="text-align: center; cursor: pointer; border: none; font-family: inherit; padding: 1.5rem; animation: popIn 0.5s ease-out ${.1*a}s both; display: flex; flex-direction: column; align-items: center;">
            <div style="font-size: 4rem; animation: float 3s ease-in-out infinite ${a*.5}s;">${n.icon}</div>
            <h2 style="font-size: 1.8rem; margin: 0.5rem 0; color: ${n.color};">${n.name}</h2>
            <p style="font-size: 1.05rem; font-weight: 600; margin: 0;">${n.blurb}</p>
          </button>
        `).join("")}
      </div>
      ${t.length?`
        <div class="glass-card" style="margin-top: 1.5rem; padding: 1rem 1.5rem; text-align: center;">
          <strong style="font-size: 1.1rem;">My stickers:</strong>
          <span style="font-size: 2rem; letter-spacing: 0.3rem;">${t.join("")}</span>
        </div>`:""}
    </section>
  `}function rt(){document.getElementById("year1-choose-btn").addEventListener("click",()=>{Ke(B,y,T),window.scrollTo(0,0)}),document.getElementById("robot-stories-btn").addEventListener("click",()=>{S(()=>import("./reader-2WClhYTn.js"),__vite__mapDeps([4,5])).then(e=>{window.scrollTo(0,0),e.initRobotStories(B,y,T)})}),document.getElementById("torch-quest-btn").addEventListener("click",()=>{S(()=>import("./index-BoNGEMde.js"),__vite__mapDeps([6,5])).then(e=>{window.scrollTo(0,0),e.initTorchQuest(B,y,T)})}),document.querySelectorAll(".year1-card").forEach(e=>{e.addEventListener("click",()=>lt(Ie.find(t=>t.id===e.dataset.game)))})}function it(){const e=Xe();return`
    <section class="glass-card" id="backup-section" style="margin: 3rem auto 1rem; max-width: 700px; padding: 1.2rem 1.5rem; text-align: center;">
      <h2 style="font-size: 1.4rem; margin: 0 0 0.4rem;">Grown-ups: keep progress safe</h2>
      <p style="margin: 0 0 1rem; font-weight: 600;">
        Progress (Torch Quest, stories, stickers, words) is saved in this browser only.
        Save a backup file now and then, and load it here if progress is ever lost or you change device.
      </p>
      <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
        <button class="btn" id="backup-save-btn" style="font-size: 1rem; padding: 0.6rem 1.5rem;">Save backup 💾</button>
        <button class="btn btn-secondary" id="backup-load-btn" style="font-size: 1rem; padding: 0.6rem 1.5rem;">Load backup 📂</button>
        <input type="file" id="backup-file" accept=".json,application/json" style="display: none;">
      </div>
      <p id="backup-status" role="status" style="margin: 0.8rem 0 0; font-weight: 700;">Last backup: ${e?new Date(e).toLocaleDateString(void 0,{day:"numeric",month:"short",year:"numeric"}):"never"}</p>
    </section>
  `}function st(){const e=document.getElementById("backup-status"),t=document.getElementById("backup-file");document.getElementById("backup-save-btn").addEventListener("click",()=>{Qe(),e.textContent="Backup saved to your downloads. Keep it somewhere safe."}),document.getElementById("backup-load-btn").addEventListener("click",()=>t.click()),t.addEventListener("change",async()=>{const n=t.files[0];if(t.value="",!!n)try{const a=He(await n.text()),o=new Date(a.saved).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"});if(!confirm(`Load the backup saved on ${o}?

This replaces all progress on this device with the backup's.`))return;Ue(a),y=JSON.parse(localStorage.getItem("readingWords"))||[],T(),document.getElementById("backup-status").textContent=`Progress loaded from the backup saved on ${o}.`}catch(a){e.textContent=a.message}})}function lt(e){e.load().then(t=>{window.scrollTo(0,0),t[e.init](B,y,T)}).catch(t=>{console.error("Failed to load game",t),alert("Game is still being built!")})}et();export{W as a,dt as b,_t as c,ct as d,Ce as e,_e as f,bt as g,je as h,q as i,M as j,pe as k,k as l,yt as m,ge as n,N as o,ut as p,mt as r,ft as s,pt as t,gt as u,ht as w};
