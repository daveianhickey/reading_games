import{i as F}from"./index-BbD0VnRy.js";function Y(c,m,p){var k;let i=0,a=[],f=0,s=!1,y=null,u=[...m];const g=6;let o=[];for(let n=0;n<g;n++)o.push(u[n%u.length]);let d=[...o,...o];d.sort(()=>Math.random()-.5);const b=Math.floor(Math.random()*d.length),C='<span style="display: flex; flex-direction: column; align-items: center; line-height: 1.1;"><span style="font-size: 2.6rem;">🔊</span><span style="font-size: 1rem; color: #8E44AD;">listen</span></span>';c.innerHTML=`
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem; padding: 0.5rem; background: var(--glass-bg); border-radius: 50px; backdrop-filter: blur(10px);">
            <button class="btn btn-secondary" id="back-btn" style="padding: 0.5rem 1.5rem;">← Back</button>
            <h2 style="margin: 0; padding-right: 1.5rem; color: var(--text-dark);">Score: <span id="score" style="color: var(--primary);">${i}</span></h2>
        </div>
        
        <div id="win-message" style="display: none; text-align: center; margin-bottom: 2rem; animation: popIn 0.5s ease-out;">
            <h1 class="title-bounce" style="font-size: 4rem;">You Won! 🎉</h1>
            <button class="btn" id="play-again-btn">Play Again</button>
        </div>

        <div class="glass-card" style="background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);">
            <div id="card-grid" style="
                display: grid; 
                grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); 
                gap: 1.5rem; 
                perspective: 1000px;
                max-width: 800px;
                margin: 0 auto;
            ">
                ${d.map((n,e)=>`
                    <div class="memory-card" data-word="${n}"${e===b?' data-sound="1"':""} style="
                        width: 100%; 
                        aspect-ratio: 1/1; 
                        position: relative; 
                        transform-style: preserve-3d; 
                        -webkit-transform-style: preserve-3d;
                        transition: transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275), -webkit-transform 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                        cursor: pointer;
                    ">
                        <!-- Front (Hidden side) -->
                        <div class="card-front" style="
                            position: absolute; 
                            width: 100%; 
                            height: 100%; 
                            -webkit-backface-visibility: hidden;
                            backface-visibility: hidden; 
                            background: var(--background);
                            border: 3px solid var(--secondary);
                            border-radius: 20px;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            font-size: 1.8rem;
                            font-weight: 800;
                            color: var(--text-dark);
                            transform: rotateY(180deg);
                            -webkit-transform: rotateY(180deg);
                            box-shadow: var(--shadow-sm);
                        ">
                            ${e===b?C:n}
                        </div>
                        <!-- Back (Visible side initially) -->
                        <div class="card-back" style="
                            position: absolute; 
                            width: 100%; 
                            height: 100%; 
                            -webkit-backface-visibility: hidden;
                            backface-visibility: hidden; 
                            background: var(--primary);
                            background-image: repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px);
                            border-radius: 20px;
                            display: flex;
                            justify-content: center;
                            align-items: center;
                            font-size: 3rem;
                            transform: rotateY(0deg);
                            -webkit-transform: rotateY(0deg);
                            box-shadow: var(--shadow-md);
                        ">
                            ⭐
                        </div>
                    </div>
                `).join("")}
            </div>
        </div>
    `,document.getElementById("back-btn").addEventListener("click",p);const E=document.querySelectorAll(".memory-card");(k=document.getElementById("play-again-btn"))==null||k.addEventListener("click",()=>{Y(c,m,p)}),E.forEach(n=>{n.addEventListener("click",M)});function M(){s||this!==a[0]&&(this.classList.contains("matched")||(this.style.transform="rotateY(180deg)",this.style.webkitTransform="rotateY(180deg)",clearTimeout(y),F(this.dataset.word),a.push(this),a.length===2&&B()))}function B(){if(a[0].dataset.word===a[1].dataset.word){const e=a.find(t=>t.dataset.sound);e&&(e.querySelector(".card-front").textContent=e.dataset.word);const r=a[0].dataset.word;y=setTimeout(()=>F(r),600),$(),x(20),f++,f===g&&setTimeout(()=>{document.getElementById("win-message").style.display="block",I()},500)}else T(),x(-5)}function $(){a[0].classList.add("matched"),a[1].classList.add("matched"),a[0].querySelector(".card-front").style.background="#e2f0cb",a[1].querySelector(".card-front").style.background="#e2f0cb",v(a[0]),v(a[1]),h()}function T(){s=!0,setTimeout(()=>{a[0].style.transform="rotateY(0deg)",a[0].style.webkitTransform="rotateY(0deg)",a[1].style.transform="rotateY(0deg)",a[1].style.webkitTransform="rotateY(0deg)",h()},1e3)}function h(){[a,s]=[[],!1]}function x(n){i=Math.max(0,i+n),document.getElementById("score").textContent=i,document.getElementById("score").style.animation="popIn 0.3s ease-out",setTimeout(()=>document.getElementById("score").style.animation="none",300)}function v(n){const e=n.getBoundingClientRect();e.left+e.width/2,e.top+e.height/2;for(let r=0;r<15;r++){let w=function(){l++,t.style.left="${parseFloat(conf.style.left) + vx}px",t.style.top="${parseFloat(conf.style.top) + vy}px",t.style.opacity=1-l/30,l<30?requestAnimationFrame(w):t.parentNode&&t.parentNode.removeChild(t)};const t=document.createElement("div");t.style.position="fixed",t.style.left="${x}px",t.style.top="${y}px",t.style.width="8px",t.style.height="8px",t.style.background=["#FF6B6B","#4ECDC4","#FFE66D"][Math.floor(Math.random()*3)],t.style.borderRadius="50%",t.style.pointerEvents="none",t.style.zIndex="1000",document.body.appendChild(t);let l=0;requestAnimationFrame(w)}}function I(){for(let n=0;n<100;n++){let r=function(){parseFloat(e.style.left);let t=parseFloat(e.style.top);e.style.left="${curLeft + vx + Math.sin(tick*0.1)*2}px",e.style.top="${curTop + vy}px",e.style.transform="rotate(${tick * 5}deg)",t<window.innerHeight?requestAnimationFrame(r):e.parentNode&&e.parentNode.removeChild(e)};const e=document.createElement("div");e.style.position="fixed",e.style.left="${Math.random() * window.innerWidth}px",e.style.top="${-10}px",e.style.width="10px",e.style.height="10px",e.style.background=["#FF6B6B","#4ECDC4","#FFE66D","#FFF","#a1c4fd"][Math.floor(Math.random()*5)],e.style.borderRadius=Math.random()>.5?"50%":"0",e.style.pointerEvents="none",e.style.zIndex="1000",document.body.appendChild(e),requestAnimationFrame(r)}}}export{Y as initMemoryMatch};
