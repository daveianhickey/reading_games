function z(m,c,w){let i=0;const d=5;let k="",s="",l=[];m.innerHTML=`
        <style>
            .rocket-target-word { font-size: 4rem; padding: 1rem 3rem; margin-bottom: 3rem; }
            .rocket-dashboard-panel { width: 70%; padding: 2rem; }
            .rocket-track-panel { width: 30%; }
            .rocket-emoji { font-size: 5rem; }
            .rocket-flame-emoji { font-size: 3rem; margin-top: -15px; }
            .rocket-planet-emoji { font-size: 6rem; }
            .rocket-options-rack { display: flex; gap: 1.5rem; justify-content: center; width: 100%; flex-wrap: wrap; text-transform: lowercase; }
            .rocket-game-btn { font-size: 2rem; padding: 1rem 2rem; min-width: 150px; }
            .rocket-win-h1 { font-size: 4rem; }
            .rocket-win-p { font-size: 1.5rem; }
            
            @media (max-width: 768px) {
                .rocket-target-word { font-size: 2rem !important; padding: 0.5rem 1rem !important; margin-bottom: 1.5rem !important; }
                .rocket-dashboard-panel { width: 75% !important; padding: 0.5rem !important; }
                .rocket-track-panel { width: 25% !important; }
                .rocket-emoji { font-size: 3rem !important; }
                .rocket-flame-emoji { font-size: 2rem !important; margin-top: -5px !important; }
                .rocket-planet-emoji { font-size: 4rem !important; }
                .rocket-options-rack { flex-direction: column !important; gap: 0.5rem !important; align-items: stretch; }
                .rocket-game-btn { font-size: 1.5rem !important; padding: 0.5rem 1rem !important; min-width: unset !important; }
                .rocket-win-h1 { font-size: 2.2rem !important; }
                .rocket-win-p { font-size: 1.2rem !important; }
            }
        </style>
        
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem; padding: 0.5rem; background: var(--glass-bg); border-radius: 50px; backdrop-filter: blur(10px);">
            <button class="btn btn-secondary" id="back-btn" style="padding: 0.5rem 1.5rem; text-transform: lowercase;">← back</button>
            <h2 style="margin: 0; padding-right: 1.5rem; color: var(--text-dark); text-transform: lowercase; font-size: 1.5rem;">mission: <span id="progress-text" style="color: var(--primary);">0/${d}</span></h2>
        </div>
        
        <div class="glass-card" style="position: relative; height: 75vh; overflow: hidden; background: linear-gradient(180deg, #0b0f19 0%, #1a2a6c 50%, #b21f1f 100%); border-radius: 30px; box-shadow: inset 0 0 40px rgba(0,0,0,0.5); display: flex;" id="game-area">
            
            <!-- Stars background -->
            <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background-image: radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)), radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)), radial-gradient(2px 2px at 90px 40px, #fff, rgba(0,0,0,0)), radial-gradient(2px 2px at 160px 120px, #ddd, rgba(0,0,0,0)); background-size: 200px 200px; opacity: 0.5; z-index: 0;"></div>
            
            <!-- Rocket Track Area (Left) -->
            <div class="rocket-track-panel" style="height: 100%; position: relative; border-right: 2px dashed rgba(255,255,255,0.2); z-index: 1;">
                
                <!-- Destination Planet -->
                <div id="planet" class="rocket-planet-emoji" style="position: absolute; top: 5%; left: 50%; transform: translateX(-50%); filter: drop-shadow(0 0 20px rgba(255,255,255,0.5));">🌕</div>
                
                <!-- Waypoints -->
                <div style="position: absolute; bottom: 25%; left: 50%; transform: translateX(-50%); color: white; opacity: 0.5;">⭐</div>
                <div style="position: absolute; bottom: 40%; left: 50%; transform: translateX(-50%); color: white; opacity: 0.5;">⭐</div>
                <div style="position: absolute; bottom: 55%; left: 50%; transform: translateX(-50%); color: white; opacity: 0.5;">⭐</div>
                <div style="position: absolute; bottom: 70%; left: 50%; transform: translateX(-50%); color: white; opacity: 0.5;">⭐</div>
                
                <!-- The Rocket -->
                <div id="player-rocket" style="position: absolute; bottom: 5%; left: 50%; transform: translateX(-50%); transition: bottom 1s cubic-bezier(0.34, 1.56, 0.64, 1); display: flex; flex-direction: column; align-items: center;">
                    <div class="rocket-emoji" style="line-height: 1; filter: drop-shadow(0 10px 10px rgba(0,0,0,0.5));">🚀</div>
                    <div id="rocket-flame" class="rocket-flame-emoji" style="animation: bounce 0.5s infinite alternate;">🔥</div>
                </div>

            </div>

            <!-- Dashboard Area (Right) -->
            <div class="rocket-dashboard-panel" style="height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; z-index: 1;">
                
                <div id="mission-panel" style="text-align: center; width: 100%;">
                    <h2 style="color: white; font-size: 1.5rem; margin-bottom: 0.5rem; opacity: 0.9; text-transform: lowercase;">fuel the rocket with:</h2>
                    <div id="target-word" class="rocket-target-word" style="background: rgba(255,255,255,0.1); border: 4px solid var(--primary); border-radius: 20px; font-weight: 800; color: #FFE66D; display: inline-block; box-shadow: 0 0 30px rgba(255, 107, 107, 0.4); backdrop-filter: blur(5px); text-transform: lowercase;">
                        ${s}
                    </div>

                    <div id="options-rack" class="rocket-options-rack">
                        <!-- Options injected here -->
                    </div>
                </div>

                <div id="win-panel" style="display: none; text-align: center; flex-direction: column; align-items: center; z-index: 10;">
                    <h1 class="rocket-win-h1" style="color: #FFE66D; text-shadow: 0 0 20px rgba(255, 230, 109, 0.8); margin-bottom: 1rem; text-transform: lowercase;">mission success!</h1>
                    <p class="rocket-win-p" style="color: white; margin-bottom: 2rem; text-transform: lowercase;">the rocket made it to the moon!</p>
                    <button class="btn" id="play-again-btn" style="font-size: 1.5rem; padding: 1rem 2rem; text-transform: lowercase;">play again 🚀</button>
                </div>

            </div>
        </div>
    `,document.getElementById("back-btn").addEventListener("click",()=>{w()});const n=document.getElementById("player-rocket"),p=document.getElementById("rocket-flame"),y=document.getElementById("target-word"),f=document.getElementById("options-rack"),u=document.getElementById("progress-text"),g=document.getElementById("planet"),x=o=>{try{const e=new(window.AudioContext||window.webkitAudioContext),t=e.createOscillator(),a=e.createGain();if(t.connect(a),a.connect(e.destination),o==="bing")t.type="sine",t.frequency.setValueAtTime(800,e.currentTime),t.frequency.exponentialRampToValueAtTime(1200,e.currentTime+.1),a.gain.setValueAtTime(0,e.currentTime),a.gain.linearRampToValueAtTime(.5,e.currentTime+.05),a.gain.exponentialRampToValueAtTime(.01,e.currentTime+.3),t.start(),t.stop(e.currentTime+.3);else if(o==="buzz")t.type="sawtooth",t.frequency.setValueAtTime(150,e.currentTime),t.frequency.linearRampToValueAtTime(100,e.currentTime+.3),a.gain.setValueAtTime(0,e.currentTime),a.gain.linearRampToValueAtTime(.3,e.currentTime+.1),a.gain.exponentialRampToValueAtTime(.01,e.currentTime+.3),t.start(),t.stop(e.currentTime+.3);else if(o==="crazy"){t.type="square",t.frequency.setValueAtTime(300,e.currentTime);for(let r=0;r<10;r++)t.frequency.exponentialRampToValueAtTime(800,e.currentTime+r*.3+.15),t.frequency.exponentialRampToValueAtTime(300,e.currentTime+r*.3+.3);a.gain.setValueAtTime(0,e.currentTime),a.gain.linearRampToValueAtTime(.2,e.currentTime+.2),a.gain.linearRampToValueAtTime(.2,e.currentTime+2.8),a.gain.exponentialRampToValueAtTime(.01,e.currentTime+3),t.start(),t.stop(e.currentTime+3)}}catch{console.warn("Audio not initialized")}};function b(){if(i>=d){v();return}s=h(c);let o=20;for(;s===k&&c.length>1&&o>0;)s=h(c),o--;k=s,y.textContent=s,y.style.animation="none",y.offsetWidth,y.style.animation="popIn 0.5s ease-out",l=[s];let e=0;for(;l.length<3&&e<50;){e++;let t=h(c);l.includes(t)||l.push(t)}for(;l.length<3;)l.push(c[Math.floor(Math.random()*c.length)]);l.sort(()=>Math.random()-.5),f.innerHTML="",l.forEach((t,a)=>{const r=document.createElement("button");r.className="btn rocket-game-btn",r.style.background="rgba(255,255,255,0.9)",r.style.color="#2F3542",r.style.border="4px solid #4ECDC4",r.style.boxShadow="0 8px 0 #3baba3",r.style.transform="translateY(0)",r.style.transition="all 0.1s",r.style.textTransform="lowercase",r.textContent=t.toLowerCase(),r.addEventListener("click",()=>T(t,r)),r.style.animation=`popIn 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${a*.1}s both`,f.appendChild(r)})}function T(o,e){if(Array.from(f.children).forEach(t=>t.style.pointerEvents="none"),o===s){x("bing"),e.style.background="#4ECDC4",e.style.color="white",e.style.boxShadow="0 0 0 #3baba3",e.style.transform="translateY(8px)",i++,u.textContent=`${i}/${d}`;const t=5+i*15;n.style.bottom=`${t}%`,p.style.transform="scale(1.5)",setTimeout(()=>p.style.transform="scale(1)",1e3),setTimeout(()=>{b()},1200)}else{x("buzz"),e.style.background="#FF6B6B",e.style.color="white",e.style.borderColor="#FF6B6B",e.style.boxShadow="0 0 0 #d95353",e.style.transform="translateY(8px)",n.style.animation="none",n.offsetWidth,n.style.animation="shake 0.4s",i=Math.max(0,i-1),u.textContent=`${i}/${d}`;const t=5+i*15;if(n.style.bottom=`${t}%`,!document.getElementById("shake-anim")){const a=document.createElement("style");a.id="shake-anim",a.innerHTML=`
                    @keyframes shake {
                        0%, 100% { transform: translateX(-50%) rotate(0deg); }
                        25% { transform: translateX(-50%) rotate(-10deg); }
                        75% { transform: translateX(-50%) rotate(10deg); }
                    }
                `,document.head.appendChild(a)}setTimeout(()=>{e.style.background="rgba(255,255,255,0.9)",e.style.color="#2F3542",e.style.borderColor="#4ECDC4",e.style.boxShadow="0 8px 0 #3baba3",e.style.transform="translateY(0)",Array.from(f.children).forEach(a=>a.style.pointerEvents="auto")},800)}}function v(){document.getElementById("mission-panel").style.display="none";const o=document.getElementById("win-panel");if(o.style.display="flex",o.style.animation="popIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275)",g.style.filter="drop-shadow(0 0 50px rgba(255, 230, 109, 1))",g.textContent="🥳",!document.getElementById("crazy-fly-anim")){const e=document.createElement("style");e.id="crazy-fly-anim",e.innerHTML=`
                @keyframes crazyFly {
                    0% { transform: translate(-50%, 0) rotate(0deg) scale(1.5); }
                    15% { transform: translate(150px, -200px) rotate(45deg) scale(2.5); }
                    30% { transform: translate(300px, 150px) rotate(135deg) scale(2); }
                    45% { transform: translate(-100px, 200px) rotate(-45deg) scale(3); }
                    60% { transform: translate(-300px, -150px) rotate(-135deg) scale(2); }
                    75% { transform: translate(100px, -350px) rotate(90deg) scale(4); }
                    90% { transform: translate(-150px, 100px) rotate(270deg) scale(2.5); }
                    100% { transform: translate(-50%, 0) rotate(720deg) scale(1.5); }
                }
            `,document.head.appendChild(e)}n.style.transition="none",n.style.zIndex="100",n.style.bottom="50%",n.style.animation="crazyFly 3s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite",p.style.transform="scale(3)",p.style.display="block",x("crazy"),document.getElementById("play-again-btn").onclick=()=>{i=0,u.textContent=`0/${d}`,o.style.display="none",document.getElementById("mission-panel").style.display="block",g.style.filter="drop-shadow(0 0 20px rgba(255,255,255,0.5))",g.textContent="🌕",n.style.animation="none",n.style.transition="bottom 1s cubic-bezier(0.34, 1.56, 0.64, 1)",n.style.bottom="5%",n.style.zIndex="1",p.style.transform="scale(1)",b()}}b()}function h(m){return!m||m.length===0?"Word":m[Math.floor(Math.random()*m.length)]}export{z as initRocketRace};
