(function(){
const Y=window.PAST||[],$=s=>document.querySelector(s);
const root=$("#past");if(!root)return;
let yr="All",day="All",q="";
const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const fmt=a=>"<ul>"+a.split("\n").map(l=>"<li>"+esc(l.replace(/^•\s*/,"")).replace(/★/g,"<b>★</b>")+"</li>").join("")+"</ul>";
root.innerHTML=`<p class="sintro" style="direction:ltr;text-align:left">Previous Saudi Board OSCE stations (2019–2024, from the recall file) with oral-exam answers. Answer aloud first, then open each answer. Year marked 2022? is unlabelled in the source file. <span id="pcount"></span></p>
<div class="yctl"><input type="search" id="pq" placeholder="Search station, drug, finding…"><div class="chips" id="pdays"></div>
<button class="btn" id="popen">Show all answers</button><button class="btn" id="pclose">Hide all answers</button></div><div id="plist"></div>`;
const yrs=["All",...new Set(Y.map(s=>s.y))];
function chips(){const days=["All",...new Set(Y.filter(s=>yr==="All"||s.y===yr).map(s=>s.d))];
$("#pdays").innerHTML=yrs.map(y=>`<button class="chip${y===yr?" on":""}" data-y="${y}">${y==="All"?"All years":y}</button>`).join("")+`<span style="width:100%"></span>`+(yr==="All"?"":days.map(d=>`<button class="chip${String(d)===String(day)?" on":""}" data-d="${d}">${d==="All"?"All days":"Day "+d}</button>`).join(""));}
chips();
function render(){
  const k=q.toLowerCase();
  const L=Y.filter(s=>(yr==="All"||s.y===yr)&&(day==="All"||String(s.d)===String(day))&&(!k||(s.t+" "+s.stem+" "+s.qa.flat().join(" ")).toLowerCase().includes(k)));
  $("#pcount").textContent=`${L.length}/${Y.length} stations`;
  let cur=null,h="";
  L.forEach(s=>{const k2=s.y+"-"+s.d;if(k2!==cur){cur=k2;h+=`<h2 class="yday">OSCE ${s.y} · Day ${s.d}</h2>`}
    h+=`<details class="ycard" id="p-${s.y}-${s.d}-${s.n}"><summary><b>Station ${s.n}</b><span class="yty">${esc(s.ty)}</span><span class="yno">${s.y} · Day ${s.d}</span></summary><details class="ytopic"><summary>Reveal station topic</summary><p>${esc(s.t)}</p></details>
    ${s.stem?`<p class="ystem">${esc(s.stem)}</p>`:""}`+s.qa.map((x,i)=>{const d=`<details class="yqa"><summary><span class="qn">Q${i+1}</span>${esc(x[0])}</summary>${fmt(x[1])}</details>`;return x[2]?`<section class="yblk"><div class="yblk-h">Question ${i+1}${x[2].length>1?` · ${x[2].length} images`:""}</div><div class="yimgs">${x[2].map((u,j)=>`<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Question ${i+1} image${x[2].length>1?" "+(j+1):""}" loading="lazy"></a>`).join("")}</div><p class="yzoom">Tap an image to enlarge</p>${d}</section>`:d}).join("")+`</details>`});
  $("#plist").innerHTML=h||"<p class='sintro'>No match.</p>";
}
$("#pdays").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;if(b.dataset.y){yr=b.dataset.y;day="All"}else day=b.dataset.d;chips();render()};
$("#pq").oninput=e=>{q=e.target.value.trim();render()};
$("#popen").onclick=()=>document.querySelectorAll("#plist details").forEach(d=>d.open=true);
$("#pclose").onclick=()=>document.querySelectorAll("#plist .yqa,#plist .ytopic").forEach(d=>d.open=false);
render();
})();

// ---------- image viewer with magnifier lens ----------
(function(){
const ov=document.createElement("div");ov.id="lbx";ov.hidden=true;
ov.innerHTML=`<div class="lbx-bar"><button type="button" data-z="-1" aria-label="Less zoom">−</button><span id="lbx-z">2.5×</span><button type="button" data-z="1" aria-label="More zoom">+</button><button type="button" class="lbx-x" aria-label="Close">✕</button></div>
<div class="lbx-stage"><img id="lbx-img" alt=""><div id="lbx-lens"></div></div><p class="lbx-hint">Move your finger or mouse over the image to magnify</p>`;
document.body.appendChild(ov);
const img=ov.querySelector("#lbx-img"),lens=ov.querySelector("#lbx-lens"),zl=ov.querySelector("#lbx-z");
let Z=2.5;
function open(src,alt){img.src=src;img.alt=alt||"";ov.hidden=false;document.body.style.overflow="hidden";lens.style.display="none"}
function close(){ov.hidden=true;img.src="";document.body.style.overflow=""}
document.addEventListener("click",e=>{const a=e.target.closest(".yimgs a");if(!a)return;e.preventDefault();open(a.getAttribute("href"),a.querySelector("img")?.alt)});
ov.addEventListener("click",e=>{if(e.target.closest(".lbx-x")||e.target===ov||e.target.classList.contains("lbx-stage"))close();
  const b=e.target.closest("[data-z]");if(b){Z=Math.min(6,Math.max(1.5,Z+0.5*+b.dataset.z));zl.textContent=Z+"×"}});
document.addEventListener("keydown",e=>{if(!ov.hidden&&e.key==="Escape")close()});
function move(e){
  const r=img.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
  if(x<0||y<0||x>r.width||y>r.height){lens.style.display="none";return}
  const touch=e.pointerType==="touch",L=Math.min(260,Math.max(140,r.width*0.4));
  lens.style.width=lens.style.height=L+"px";
  const sr=img.parentElement.getBoundingClientRect();
  // on touch, lift lens above the finger so it is not hidden
  const oy=touch?-L*0.75:0;
  lens.style.left=(r.left-sr.left+x-L/2)+"px";lens.style.top=(r.top-sr.top+y-L/2+oy)+"px";
  lens.style.backgroundImage=`url("${img.src}")`;
  lens.style.backgroundSize=`${r.width*Z}px ${r.height*Z}px`;
  lens.style.backgroundPosition=`${-(x*Z-L/2)}px ${-(y*Z-L/2)}px`;
  lens.style.display="block";
}
img.addEventListener("pointerdown",e=>{img.setPointerCapture(e.pointerId);move(e)});
img.addEventListener("pointermove",move);
img.addEventListener("pointerleave",e=>{if(e.pointerType!=="touch")lens.style.display="none"});
img.addEventListener("pointerup",e=>{if(e.pointerType==="touch")lens.style.display="none"});
img.addEventListener("dragstart",e=>e.preventDefault());
})();
