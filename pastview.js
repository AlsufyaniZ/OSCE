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
    h+=`<details class="ycard" id="p-${s.y}-${s.d}-${s.n}"><summary><span class="yno">${s.y} D${s.d}·S${s.n}</span><span class="yty">${esc(s.ty)}</span><b>${esc(s.t)}</b></summary>
    ${s.stem?`<p class="ystem">${esc(s.stem)}</p>`:""}`+s.qa.map((x,i)=>(x[2]?`<div class="yimgs">${x[2].map(u=>`<a href="${u}" target="_blank" rel="noopener"><img src="${u}" alt="Image for question ${i+1}" loading="lazy"></a>`).join("")}</div>`:"")+`<details class="yqa"><summary><span class="qn">Q${i+1}</span>${esc(x[0])}</summary>${fmt(x[1])}</details>`).join("")+`</details>`});
  $("#plist").innerHTML=h||"<p class='sintro'>No match.</p>";
}
$("#pdays").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;if(b.dataset.y){yr=b.dataset.y;day="All"}else day=b.dataset.d;chips();render()};
$("#pq").oninput=e=>{q=e.target.value.trim();render()};
$("#popen").onclick=()=>document.querySelectorAll("#plist details").forEach(d=>d.open=true);
$("#pclose").onclick=()=>document.querySelectorAll("#plist .yqa").forEach(d=>d.open=false);
render();
})();
