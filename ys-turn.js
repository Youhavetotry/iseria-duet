(function(){
function init(){
var t=document.getElementById("ot"),bs=document.querySelectorAll(".ys .ob");
function go(x,ok,cp){
if(typeof window.sendPrompt==="function"){try{window.sendPrompt(x);if(t)t.textContent=ok;return}catch(e){}}
var fb=function(){var a=document.createElement("textarea");a.value=x;a.style.cssText="position:fixed;opacity:0";document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}document.body.removeChild(a);if(t)t.textContent=cp};
navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(x).then(function(){if(t)t.textContent=cp}).catch(fb):fb();
}
bs.forEach(function(b){b.onclick=function(){bs.forEach(function(x){x.classList.remove("pk")});b.classList.add("pk");var n=b.dataset.o||"",x=b.dataset.t||b.textContent.trim();go(x,"已送出選項 "+n,"已複製選項 "+n)}});
var p=document.getElementById("opb");if(p)p.onclick=function(){go("打開面板","已送出打開面板","已複製打開面板")};
document.querySelectorAll(".ys .cg img").forEach(function(i){i.onerror=function(){var f=i.closest(".cg");if(f)f.style.display="none"}});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
