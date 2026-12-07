const WHATSAPP="2347061036475",LIMIT=40;
const LICENSES=[["Basic MP3 Lease",30000],["Premium WAV Lease",50000],["Trackout Lease",100000],["Exclusive Rights",200000]];
let beats=[],activeAudio=null,activeButton=null;
const money=n=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(Number(n)||0);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const orderUrl=(b,license)=>"https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent('Hello Soundbox Pro! I want "'+b.title+'" with the '+license[0]+' ('+money(license[1])+'). Please share payment details and the licence terms.');
function render(){
 const q=document.querySelector("#search").value.trim().toLowerCase(),g=document.querySelector("#genre").value;
 const rows=beats.filter(b=>(!g||b.genre===g)&&(!q||[b.title,b.genre,b.description].join(" ").toLowerCase().includes(q)));
 document.querySelector("#count").textContent=rows.length+" beats";
 document.querySelector("#grid").innerHTML=rows.length?rows.map(b=>`<article class="card"><img class="cover" src="${esc(b.cover||"covers/default-cover.svg")}" onerror="this.src='covers/default-cover.svg'" alt="${esc(b.title)} cover"><div class="info"><div class="top"><span class="title">${esc(b.title)}</span><span class="price">From ${money(b.price)}</span></div><div class="meta">${esc(b.genre||"Instrumental")}${b.bpm?" · "+esc(b.bpm)+" BPM":""} · Produced by P Kay</div><p class="description">${esc(b.description||"Premium instrumental by P Kay.")}</p><div class="player"><button class="play" type="button" data-src="${esc(b.preview||"")}">▶</button><div class="bar"><div class="progress"></div></div><span class="time">0:40</span></div><details class="licenses"><summary>VIEW LICENCE OPTIONS</summary><div class="license-list">${LICENSES.map(l=>`<div class="license-row"><span><b>${esc(l[0])}</b><small>${money(l[1])}</small></span><a href="${orderUrl(b,l)}" target="_blank" rel="noopener">SELECT ↗</a></div>`).join("")}</div></details><a class="order" href="${orderUrl(b,LICENSES[0])}" target="_blank" rel="noopener">ORDER BASIC LEASE VIA WHATSAPP ↗</a></div></article>`).join(""):'<div class="empty"><span class="empty-icon">♫</span><h3>Your next favourite beat belongs here.</h3><p>We are preparing the catalogue. Message us to ask about available beats.</p><a class="order" href="https://wa.me/'+WHATSAPP+'?text=Hello%20Soundbox%20Pro!%20I%27d%20like%20to%20hear%20your%20available%20beats." target="_blank" rel="noopener">ASK FOR AVAILABLE BEATS ↗</a></div>';
 document.querySelectorAll(".play").forEach(btn=>btn.addEventListener("click",()=>play(btn)));
}
function resetPlayer(btn,card){if(btn)btn.textContent="▶";if(card){card.querySelector(".progress").style.width="0%";card.querySelector(".time").textContent="0:40";}activeAudio=null;activeButton=null;}
function play(btn){
 const src=btn.dataset.src,card=btn.closest(".card");
 if(!src){alert("Preview not uploaded yet. Please contact us on WhatsApp.");return;}
 if(activeAudio&&activeButton===btn){activeAudio.pause();resetPlayer(btn,card);return;}
 if(activeAudio){activeAudio.pause();resetPlayer(activeButton,activeButton.closest(".card"));}
 const audio=new Audio(src),progress=card.querySelector(".progress"),time=card.querySelector(".time");
 activeAudio=audio;activeButton=btn;btn.textContent="Ⅱ";
 audio.addEventListener("timeupdate",()=>{progress.style.width=Math.min(100,audio.currentTime/LIMIT*100)+"%";time.textContent="0:"+String(Math.max(0,Math.ceil(LIMIT-audio.currentTime))).padStart(2,"0");if(audio.currentTime>=LIMIT){audio.pause();audio.currentTime=0;resetPlayer(btn,card);}});
 audio.addEventListener("ended",()=>resetPlayer(btn,card));
 audio.play().catch(()=>{resetPlayer(btn,card);alert("Could not play this preview. Please try again.");});
}
async function init(){
 document.querySelector("#year").textContent=new Date().getFullYear();
 try{const r=await fetch("products.json",{cache:"no-store"});if(!r.ok)throw new Error("Catalogue unavailable");beats=await r.json();const genres=[...new Set(beats.map(b=>b.genre).filter(Boolean))].sort();document.querySelector("#genre").innerHTML='<option value="">All genres</option>'+genres.map(g=>'<option value="'+esc(g)+'">'+esc(g)+'</option>').join("");render();}
 catch(e){document.querySelector("#grid").textContent="Catalogue could not load. Please refresh.";console.error(e);}
 document.querySelector("#search").addEventListener("input",render);document.querySelector("#genre").addEventListener("change",render);
}
init();
