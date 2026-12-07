const WHATSAPP="2347061036475";
const PREVIEW_SECONDS=40;
let beats=[];
let activeAudio=null;
let activeButton=null;
const money=value=>new Intl.NumberFormat("en-NG",{style:"currency",currency:"NGN",maximumFractionDigits:0}).format(Number(value)||0);
const esc=value=>String(value??"").replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const waLink=beat=>{
 const message="Hello Soundbox Pro! I'd like to order ""+beat.title+"" ("+money(beat.price)+"). Please share payment details and the available licence options.";
 return "https://wa.me/"+WHATSAPP+"?text="+encodeURIComponent(message);
};
function render(){
 const query=document.querySelector("#search").value.trim().toLowerCase();
 const genre=document.querySelector("#genre").value;
 const shown=beats.filter(beat=>(!genre||beat.genre===genre)&&(!query||[beat.title,beat.genre,beat.description].join(" ").toLowerCase().includes(query)));
 document.querySelector("#count").textContent=shown.length+" beats";
 document.querySelector("#grid").innerHTML=shown.length?shown.map(beat=>`<article class="card">
 <img class="cover" src="${esc(beat.cover||"covers/default-cover.svg")}" onerror="this.src='covers/default-cover.svg'" alt="">
 <div class="info"><div class="top"><span class="title">${esc(beat.title)}</span><span class="price">${money(beat.price)}</span></div>
 <div class="meta">${esc(beat.genre||"Instrumental")} · ${esc(beat.bpm||"—")} BPM</div>
 <div class="player"><button class="play" type="button" data-src="${esc(beat.preview||"")}" aria-label="Play preview">▶</button><div class="bar"><div class="progress"></div></div><span class="time">0:40</span></div>
 <a class="order" href="${waLink(beat)}" target="_blank" rel="noopener">ORDER VIA WHATSAPP ↗</a></div></article>`).join(""):`<div class="empty"><span class="empty-icon">♫</span><h3>Your next favourite beat belongs here.</h3><p>We're preparing the catalogue. Check back soon or message us on WhatsApp.</p><a class="order" href="https://wa.me/${WHATSAPP}?text=Hello%20Soundbox%20Pro!%20I%27d%20like%20to%20hear%20your%20available%20beats." target="_blank" rel="noopener">ASK FOR AVAILABLE BEATS ↗</a></div>`;
 document.querySelectorAll(".play").forEach(button=>button.addEventListener("click",()=>playPreview(button)));
}
function playPreview(button){
 const src=button.dataset.src;
 if(!src){alert("This beat's preview hasn't been uploaded yet. Message us on WhatsApp for details.");return;}
 if(activeAudio&&activeButton===button){activeAudio.pause();activeAudio=null;button.textContent="▶";activeButton=null;return;}
 if(activeAudio){activeAudio.pause();activeButton.textContent="▶";}
 const audio=new Audio(src);activeAudio=audio;activeButton=button;button.textContent="Ⅱ";
 const card=button.closest(".card"),progress=card.querySelector(".progress"),time=card.querySelector(".time");
 audio.addEventListener("timeupdate",()=>{
  progress.style.width=Math.min(100,audio.currentTime/PREVIEW_SECONDS*100)+"%";
  time.textContent="0:"+String(Math.max(0,Math.ceil(PREVIEW_SECONDS-audio.currentTime))).padStart(2,"0");
  if(audio.currentTime>=PREVIEW_SECONDS){audio.pause();audio.currentTime=0;progress.style.width="0%";time.textContent="0:40";button.textContent="▶";activeAudio=null;activeButton=null;}
 });
 audio.addEventListener("ended",()=>{button.textContent="▶";progress.style.width="0%";time.textContent="0:40";activeAudio=null;activeButton=null;});
 audio.play().catch(()=>{button.textContent="▶";activeAudio=null;activeButton=null;alert("Preview could not play. Please check the preview MP3 file.");});
}
async function init(){
 document.querySelector("#year").textContent=new Date().getFullYear();
 try{
  const response=await fetch("products.json",{cache:"no-store"});
  if(!response.ok)throw new Error("Catalogue file not found");
  beats=await response.json();
  const genres=[...new Set(beats.map(beat=>beat.genre).filter(Boolean))].sort();
  document.querySelector("#genre").innerHTML='<option value="">All genres</option>'+genres.map(value=>'<option value="'+esc(value)+'">'+esc(value)+'</option>').join("");
  render();
 }catch(error){document.querySelector("#grid").innerHTML='<p class="empty">The catalogue could not load. Please refresh shortly.</p>';console.error(error);}
 document.querySelector("#search").addEventListener("input",render);
 document.querySelector("#genre").addEventListener("change",render);
}
init();