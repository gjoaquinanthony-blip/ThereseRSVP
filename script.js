
document.addEventListener("DOMContentLoaded", () => {
  const audioEl = document.getElementById("bg-music");
  const overlay = document.getElementById("tap-start");
  const enterBtn = document.getElementById("enter-btn");
  const curtains = document.querySelectorAll(".curtain");
  const petalsRoot = document.querySelector(".petals");

  // Prepare petals
  for (let i = 0; i < 36; i++) {
    const petal = document.createElement("div");
    petal.className = "petal";
    petal.style.left = Math.random()*100 + "vw";
    petal.style.animationDuration = (8 + Math.random()*6) + "s";
    petal.style.animationDelay = (Math.random()*4) + "s";
    petalsRoot.appendChild(petal);
  }

  // Open curtains after entry
  function openCurtains() {
    setTimeout(() => curtains.forEach(c => c.classList.add("open")), 300);
  }

  // Fade-in helper
  function fadeInAudio(el, target=1.0, step=0.04, interval=150){
    el.volume = 0.0;
    const t = setInterval(() => {
      try {
        el.volume = Math.min(target, el.volume + step);
        if (el.volume >= target - 1e-3) clearInterval(t);
      } catch(e){ clearInterval(t); }
    }, interval);
  }

  // Start experience
  async function startExperience(){
    if (!overlay.classList.contains("hide")) overlay.classList.add("hide");
    // iOS/Safari quirks
    try { await audioEl.play(); } catch(e) { /* will retry on next gesture */ }
    fadeInAudio(audioEl, 1.0, 0.03, 200);
    openCurtains();
  }

  // Bind multiple gesture types to satisfy autoplay policies
  ["click","touchstart","keydown"].forEach(evt => {
    window.addEventListener(evt, function handler(){
      startExperience();
      // remove after first trigger
      ["click","touchstart","keydown"].forEach(e=>window.removeEventListener(e, handler, {passive:true}));
    }, {once:true, passive:true});
  });
  if (enterBtn) enterBtn.addEventListener("click", startExperience);

  // Countdown to Nov 8, 2025 13:00 Asia/Manila (UTC+8)
  const target = new Date("2025-11-08T13:00:00+08:00").getTime();
  const elD = document.querySelector(".cd-days");
  const elH = document.querySelector(".cd-hours");
  const elM = document.querySelector(".cd-mins");
  const elS = document.querySelector(".cd-secs");
  function tick(){
    const now = Date.now();
    let diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000*60*60*24));
    diff -= d*(1000*60*60*24);
    const h = Math.floor(diff / (1000*60*60));
    diff -= h*(1000*60*60);
    const m = Math.floor(diff / (1000*60));
    diff -= m*(1000*60);
    const s = Math.floor(diff / 1000);
    if(elD){elD.textContent = String(d).padStart(2,"0");}
    if(elH){elH.textContent = String(h).padStart(2,"0");}
    if(elM){elM.textContent = String(m).padStart(2,"0");}
    if(elS){elS.textContent = String(s).padStart(2,"0");}
  }
  tick(); setInterval(tick, 1000);
});
