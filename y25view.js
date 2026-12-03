(function(){
const Y=window.Y25||[],$=s=>document.querySelector(s);
const root=$("#y25");if(!root)return;
let day="All",q="";
const esc=s=>s.replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const fmt=a=>"<ul>"+a.split("\n").map(l=>"<li>"+esc(l.replace(/^•\s*/,"")).replace(/★/g,"<b>★</b>")+"</li>").join("")+"</ul>";
root.innerHTML=`<p class="sintro" style="direction:ltr;text-align:left">Saudi Board OSCE 2025 stations with oral-exam answers. Answer aloud first, then open each answer. <span id="ycount"></span></p>
<div class="yctl"><input type="search" id="yq" placeholder="Search station, drug, finding…"><div class="chips" id="ydays"></div>
<button class="btn" id="yopen">Show all answers</button><button class="btn" id="yclose">Hide all answers</button></div><div id="ylist"></div>`;
const days=["All",...new Set(Y.map(s=>s.d))];
$("#ydays").innerHTML=days.map(d=>`<button class="chip${d===day?" on":""}" data-d="${d}">${d==="All"?"All days":"Day "+d}</button>`).join("");
function render(){
  const k=q.toLowerCase();
  const L=Y.filter(s=>(day==="All"||String(s.d)===String(day))&&(!k||(s.t+" "+s.stem+" "+s.qa.flat().join(" ")).toLowerCase().includes(k)));
  $("#ycount").textContent=`${L.length}/${Y.length} stations`;
  let cur=null,h="";
  L.forEach(s=>{if(s.d!==cur){cur=s.d;h+=`<h2 class="yday">Day ${s.d}</h2>`}
    h+=`<details class="ycard" id="y25-${s.d}-${s.n}"><summary><span class="yno">D${s.d}·S${s.n}</span><span class="yty">${esc(s.ty)}</span><b>${esc(s.t)}</b></summary>
    <p class="ystem">${esc(s.stem)}</p>`+s.qa.map((x,i)=>{const d=`<details class="yqa"><summary><span class="qn">Q${i+1}</span>${esc(x[0])}</summary>${fmt(x[1])}</details>`;return x[2]?`<section class="yblk"><div class="yblk-h">Question ${i+1}${x[2].length>1?` · ${x[2].length} images`:""}</div><div class="yimgs">${x[2].map((u,j)=>`<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Question ${i+1} image${x[2].length>1?" "+(j+1):""}" loading="lazy"></a>`).join("")}</div><p class="yzoom">Tap an image to enlarge</p>${d}</section>`:d}).join("")+`</details>`});
  $("#ylist").innerHTML=h||"<p class='sintro'>No match.</p>";
}
$("#ydays").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;day=b.dataset.d;document.querySelectorAll("#ydays .chip").forEach(c=>c.classList.toggle("on",c===b));render()};
$("#yq").oninput=e=>{q=e.target.value.trim();render()};
$("#yopen").onclick=()=>document.querySelectorAll("#ylist details").forEach(d=>d.open=true);
$("#yclose").onclick=()=>document.querySelectorAll("#ylist .yqa").forEach(d=>d.open=false);
render();
})();
