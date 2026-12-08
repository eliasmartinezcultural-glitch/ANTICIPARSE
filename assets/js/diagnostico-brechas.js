(()=>{"use strict";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const labels={documented:"Evidencia inicial",partial:"Datos parciales",pending:"Sin medición local verificada"};
const descriptions={
 documented:"Hay evidencia pública inicial identificada. Requiere actualización y contraste.",
 partial:"Existen antecedentes, pero faltan series, cobertura o mediciones locales completas.",
 pending:"El catálogo no incorpora todavía medición local verificada para esta dimensión."
};
function render(db){
 const host=$("#coverage-summary"),gaps=$("#coverage-gaps");
 if(!host||!gaps)return;
 const dims=Array.isArray(db.dimensions)?db.dimensions:[];
 const total=dims.length;
 const counts=Object.fromEntries(["documented","partial","pending"].map(k=>[k,dims.filter(d=>d.status===k).length]));
 host.innerHTML=["documented","partial","pending"].map(k=>'<article class="coverage-stat coverage-'+k+'"><span>'+labels[k]+'</span><strong>'+counts[k]+'</strong><small>'+ (total?Math.round(counts[k]/total*100):0)+'% del catálogo · '+descriptions[k]+'</small></article>').join("");
 const pending=dims.filter(d=>d.status==="pending").sort((a,b)=>a.name.localeCompare(b.name,"es"));
 $("#coverage-gap-count").textContent=pending.length+" áreas";
 if(!pending.length){gaps.innerHTML='<div class="panel empty-forecast">No hay dimensiones clasificadas como pendientes. Esto no significa que todos sus indicadores estén completos.</div>';return;}
 gaps.innerHTML=pending.map(d=>'<article class="coverage-gap-card"><div class="coverage-gap-top"><span>RELEVAMIENTO PENDIENTE</span><small>'+esc(d.variables.length)+' líneas para investigar</small></div><h3>'+esc(d.name)+'</h3><p>'+esc(d.summary)+'</p><div class="coverage-question"><b>Primera línea de investigación</b><span>'+esc(d.variables[0]||"Definir variables y fuente local.")+'</span></div><button class="text-button" type="button" data-open-dimension="'+esc(d.id)+'">Abrir variables, mejoras y fuentes →</button></article>').join("");
}
fetch("data/observatorio-integral.json",{cache:"no-store"}).then(r=>{if(!r.ok)throw Error("HTTP "+r.status);return r.json();}).then(render).catch(err=>{console.error("SITCHA diagnóstico de cobertura:",err);const host=$("#coverage-summary");if(host)host.innerHTML='<div class="panel empty-forecast">No se pudo calcular el diagnóstico. Revisar el catálogo del observatorio.</div>';});
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-open-dimension]");if(!b)return;
 const id=b.dataset.openDimension;
 const search=$("#dimension-search");if(search)search.value="";
 document.querySelectorAll("[data-dimension-filter]").forEach(x=>x.classList.toggle("active",x.dataset.dimensionFilter==="all"));
 document.querySelectorAll("[data-status-filter]").forEach(x=>x.classList.toggle("active",x.dataset.statusFilter==="all"));
 document.dispatchEvent(new CustomEvent("sitcha:reset-dimension-filters"));
 const target=document.getElementById("dimension-"+id);
 if(target){target.open=true;target.scrollIntoView({behavior:"smooth",block:"center"});}
});
})();