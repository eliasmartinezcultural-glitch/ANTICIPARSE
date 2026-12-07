(() => {
  "use strict";
  const KEY = "sitcha.anticiparse.signals.v1";
  const SCENARIO_KEY = "sitcha.anticiparse.paths.v1";
  const $ = (s, root=document) => root.querySelector(s);
  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (_) { return fallback; } };
  let signals = read(KEY, []);
  const evidenceRank = {"Observación inicial":1,"Fuente documental":2,"Fuente oficial":3,"Contraste independiente":4,"Verificación de campo":5};
  const priorityLabel = score => score >= 16 ? "Atención prioritaria" : score >= 9 ? "Seguimiento activo" : "Observación";
  const score = item => Number(item.likelihood) * Number(item.impact);
  const safeDate = value => new Date(value).toLocaleDateString("es-AR");
  function persist(){ try { localStorage.setItem(KEY, JSON.stringify(signals)); } catch (_) { alert("El navegador no permitió guardar. Revisá el espacio disponible o la configuración de privacidad."); } }
  function renderOverview(){
    const el=$("#scenario-overview"); if(!el)return;
    const ranked=[...signals].sort((a,b)=>score(b)-score(a)),top=ranked[0];
    const items=[["SEÑALES REGISTRADAS",signals.length,"Registros locales"],["ATENCIÓN PRIORITARIA",signals.filter(s=>score(s)>=16).length,"Puntaje 16–25"],["FUENTES CONTRASTADAS",signals.filter(s=>(evidenceRank[s.evidence]||0)>=4).length,"Contraste o campo"],["PRÓXIMA SEÑAL A REVISAR",top?escapeHTML(top.title):"Sin registros",top?priorityLabel(score(top)):"Incorporá la primera señal"]];
    el.innerHTML=items.map(x=>'<article class="scenario-kpi"><span>'+x[0]+'</span><strong>'+x[1]+'</strong><small>'+x[2]+'</small></article>').join("");
  }
  function renderSignals(){
    const el=$("#signal-board"); if(!el)return;
    if(!signals.length){el.innerHTML='<div class="scenario-empty"><strong>El radar todavía está vacío.</strong><p>Incorporá una señal documentada o una observación que merezca verificación. No hay datos precargados para evitar simular actividad.</p></div>';return;}
    const ordered=[...signals].sort((a,b)=>score(b)-score(a));
    el.innerHTML=ordered.map(item=>{
      const n=score(item),e=evidenceRank[item.evidence]||1;
      return '<article class="signal-card"><div class="signal-card-top"><span class="signal-domain">'+escapeHTML(item.domain)+'</span><span class="signal-score">'+n+'/25</span></div>'+
        '<h4>'+escapeHTML(item.title)+'</h4><p>'+escapeHTML(item.detail)+'</p>'+
        '<div class="signal-meta"><span>'+escapeHTML(item.horizon)+'</span><span>'+escapeHTML(item.evidence)+'</span><span>'+safeDate(item.createdAt)+'</span></div>'+
        '<div class="signal-meter"><span style="width:'+(n/25*100)+'%"></span></div>'+
        '<div class="signal-card-bottom"><strong>'+priorityLabel(n)+'</strong><span>Prob. '+item.likelihood+'/5 · Impacto '+item.impact+'/5 · Evidencia '+e+'/5</span></div>'+
        (item.source?'<a href="'+escapeHTML(item.source)+'" target="_blank" rel="noopener">Consultar fuente ↗</a>':'<small>Sin enlace de fuente registrado</small>')+
        '<div class="signal-next"><b>Próxima comprobación:</b> '+escapeHTML(item.nextCheck||"Definir revisión")+'</div>'+
        '<button class="signal-remove" type="button" data-remove-signal="'+escapeHTML(item.id)+'">Eliminar registro</button></article>';
    }).join("");
  }
  function renderAll(){renderOverview();renderSignals();}
  function csv(value){return '"'+String(value??"").replace(/"/g,'""')+'"';}
  function download(){
    const headers=["id","fecha","senal","dimension","descripcion","horizonte","evidencia","probabilidad_1a5","impacto_1a5","prioridad_1a25","fuente","proxima_comprobacion","fecha_revision"];
    const rows=signals.map(s=>[s.id,s.createdAt,s.title,s.domain,s.detail,s.horizon,s.evidence,s.likelihood,s.impact,score(s),s.source,s.nextCheck,s.reviewDate||""]);
    const blob=new Blob(["\ufeff"+[headers,...rows].map(row=>row.map(csv).join(";")).join("\n")],{type:"text/csv;charset=utf-8"});
    const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="sitcha-senales-anticipacion.csv";a.click();URL.revokeObjectURL(url);
  }
  function init(){
    const form=$("#signal-form"); if(!form)return;
    ["likelihood","impact"].forEach(name=>{const input=form.elements[name],output=$("#"+name+"-value");input.addEventListener("input",()=>output.textContent=input.value+" / 5");});
    form.addEventListener("submit",event=>{
      event.preventDefault();const data=new FormData(form);
      const item={id:"sig-"+Date.now()+"-"+Math.random().toString(36).slice(2,7),createdAt:new Date().toISOString(),title:String(data.get("title")).trim(),domain:String(data.get("domain")),detail:String(data.get("detail")).trim(),horizon:String(data.get("horizon")),evidence:String(data.get("evidence")),source:String(data.get("source")).trim(),likelihood:Number(data.get("likelihood")),impact:Number(data.get("impact")),nextCheck:String(data.get("nextCheck")).trim(),reviewDate:String(data.get("reviewDate")||"")};
      if(!item.title||!item.detail)return;
      signals.push(item);persist();renderAll();form.reset();$("#likelihood-value").textContent="3 / 5";$("#impact-value").textContent="3 / 5";
    });
    $("#signal-board").addEventListener("click",event=>{const button=event.target.closest("[data-remove-signal]");if(!button)return;signals=signals.filter(s=>s.id!==button.dataset.removeSignal);persist();renderAll();});
    $("#export-signals").addEventListener("click",download);
    $("#clear-signals").addEventListener("click",()=>{if(!signals.length)return;if(confirm("¿Borrar todas las señales guardadas en este navegador? Esta acción no se puede deshacer.")){signals=[];persist();renderAll();}});
    const saved=read(SCENARIO_KEY,{});
    ["continuity","acceleration","disruption"].forEach(key=>{const el=$("#path-"+key);if(el)el.value=saved[key]||"";});
    $("#save-scenarios").addEventListener("click",()=>{
      const data={continuity:$("#path-continuity").value,acceleration:$("#path-acceleration").value,disruption:$("#path-disruption").value,savedAt:new Date().toISOString()};
      try{localStorage.setItem(SCENARIO_KEY,JSON.stringify(data));$("#scenario-save-status").textContent="Análisis guardado en este dispositivo.";}catch(_){$("#scenario-save-status").textContent="No se pudo guardar. Revisá la configuración del navegador.";}
    });
    renderAll();
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();