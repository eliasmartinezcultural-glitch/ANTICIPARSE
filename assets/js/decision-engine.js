(() => {
  "use strict";
  const SIGNAL_KEY="sitcha.anticiparse.signals.v1";
  const DECISION_KEY="sitcha.anticiparse.decisions.v1";
  const $=s=>document.querySelector(s);
  const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const read=(key,fallback)=>{try{return JSON.parse(localStorage.getItem(key))??fallback;}catch(_){return fallback;}};
  const write=(key,value)=>{try{localStorage.setItem(key,JSON.stringify(value));return true;}catch(_){return false;}};
  const score=s=>Number(s.likelihood||0)*Number(s.impact||0);
  const evidence={"Observación inicial":1,"Fuente documental":2,"Fuente oficial":3,"Contraste independiente":4,"Verificación de campo":5};
  const label=n=>n>=16?"Atención prioritaria":n>=9?"Seguimiento activo":"Observación";
  const today=()=>new Date().toISOString().slice(0,10);
  const signals=()=>read(SIGNAL_KEY,[]);
  let decisions=read(DECISION_KEY,{});
  const fields=["trigger","threshold","action","resources","owner","reviewDate","status"];
  function renderMetrics(items){
    const overdue=items.filter(s=>{const due=decisions[s.id]?.reviewDate||s.reviewDate;return due&&due<today()&&decisions[s.id]?.status!=="Cerrado";}).length;
    const high=items.filter(s=>score(s)>=16).length;
    const mature=items.filter(s=>(evidence[s.evidence]||0)>=4).length;
    $("#decision-kpis").innerHTML=[
      ["SEÑALES REGISTRADAS",items.length,"Registros en este navegador"],
      ["PRIORIDAD ALTA",high,"Puntaje analítico 16–25"],
      ["EVIDENCIA CONTRASTADA",mature,"Contraste independiente o campo"],
      ["REVISIONES VENCIDAS",overdue,"Fecha objetivo superada"]
    ].map(x=>'<article class="decision-kpi"><span>'+x[0]+'</span><strong>'+x[1]+'</strong><small>'+x[2]+'</small></article>').join("");
  }
  function renderConvergence(items){
    const host=$("#decision-convergence");
    if(!items.length){host.innerHTML='<p class="decision-empty">Todavía no hay señales para comparar dimensiones.</p>';return;}
    const counts={};items.forEach(s=>{const k=s.domain||"Sin dimensión";counts[k]=(counts[k]||0)+1;});
    const max=Math.max(...Object.values(counts),1);
    host.innerHTML=Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([name,n])=>'<div class="convergence-row"><div><span>'+esc(name)+'</span><b>'+n+'</b></div><div class="convergence-track"><i style="width:'+(n/max*100)+'%"></i></div></div>').join("");
    if(Object.keys(counts).length>1)host.innerHTML+='<p class="decision-caveat">Hay registros en '+Object.keys(counts).length+' dimensiones. Esto muestra distribución temática, no una correlación demostrada.</p>';
  }
  function renderBoard(items){
    const host=$("#decision-board");
    if(!items.length){host.innerHTML='<div class="panel decision-empty"><strong>El motor está listo para trabajar.</strong><p>Primero registrá una señal en el formulario del Laboratorio. Después vas a poder convertirla en una ficha de decisión y darle seguimiento.</p></div>';return;}
    host.innerHTML=[...items].sort((a,b)=>score(b)-score(a)).map(s=>{
      const d=decisions[s.id]||{};
      const ev=evidence[s.evidence]||1;
      const due=d.reviewDate||s.reviewDate||"";
      const overdue=due&&due<today()&&d.status!=="Cerrado";
      const val=k=>esc(d[k]??(k==="trigger"?s.nextCheck||"":k==="reviewDate"?s.reviewDate||"":k==="status"?"Pendiente":""));
      return '<article class="panel decision-record" data-record="'+esc(s.id)+'">'+
        '<div class="decision-record-top"><div><span class="decision-domain">'+esc(s.domain||"Sin dimensión")+'</span><h4>'+esc(s.title)+'</h4></div><div class="decision-score"><b>'+score(s)+'/25</b><small>'+label(score(s))+'</small></div></div>'+
        '<p class="decision-signal">'+esc(s.detail)+'</p>'+
        '<div class="decision-evidence"><span>Evidencia: <b>'+esc(s.evidence||"Sin clasificar")+'</b> · nivel '+ev+'/5</span><span>Horizonte: '+esc(s.horizon||"No definido")+'</span>'+(overdue?'<strong class="decision-overdue">REVISIÓN VENCIDA</strong>':due?'<span>Revisar: '+esc(due)+'</span>':'<span>Sin fecha de revisión</span>')+'</div>'+
        '<form class="decision-form">'+
        '<label>Señal que activa la revisión<input name="trigger" maxlength="220" value="'+val("trigger")+'" placeholder="Qué cambio observable debe aparecer"></label>'+
        '<label>Umbral para actuar<input name="threshold" maxlength="220" value="'+val("threshold")+'" placeholder="Qué condición concreta justifica actuar"></label>'+
        '<label>Acción temprana y reversible<textarea name="action" rows="2" maxlength="500" placeholder="Qué se puede preparar sin comprometer recursos prematuramente">'+val("action")+'</textarea></label>'+
        '<div class="decision-form-grid"><label>Recursos, costos y dependencias<input name="resources" maxlength="220" value="'+val("resources")+'" placeholder="Tiempo, presupuesto, permisos, terceros"></label><label>Responsable de seguimiento<input name="owner" maxlength="120" value="'+val("owner")+'" placeholder="Área o rol responsable"></label></div>'+
        '<div class="decision-form-grid"><label>Próxima fecha de revisión<input name="reviewDate" type="date" value="'+val("reviewDate")+'"></label><label>Estado<select name="status">'+["Pendiente","Preparar","En observación","Activar respuesta","Cerrado"].map(x=>'<option'+(val("status")===x?' selected':'')+'>'+x+'</option>').join("")+'</select></label></div>'+
        '<div class="decision-actions"><button class="scenario-submit" type="submit">Guardar ficha de decisión</button><span class="decision-save-status" aria-live="polite"></span></div>'+
        '</form></article>';
    }).join("");
  }
  function render(){const items=signals();renderMetrics(items);renderConvergence(items);renderBoard(items);}
  document.addEventListener("submit",e=>{
    const form=e.target.closest(".decision-form");if(!form)return;
    e.preventDefault();const card=form.closest("[data-record]"),id=card.dataset.record,data=new FormData(form),record={};
    fields.forEach(k=>record[k]=String(data.get(k)||"").trim());
    record.updatedAt=new Date().toISOString();decisions={...decisions,[id]:record};
    const status=card.querySelector(".decision-save-status");
    status.textContent=write(DECISION_KEY,decisions)?"Ficha guardada en este dispositivo.":"No se pudo guardar. Exportá los datos y revisá el almacenamiento.";
    render();
  });
  $("#export-decisions")?.addEventListener("click",()=>{
    const rows=[["id","senal","dimension","puntaje_prioridad","estado_evidencia","disparador","umbral","accion_temprana","recursos_dependencias","responsable","fecha_revision","estado","actualizado"]];
    signals().forEach(s=>{const d=decisions[s.id]||{};rows.push([s.id,s.title,s.domain,score(s),s.evidence,d.trigger||s.nextCheck||"",d.threshold||"",d.action||"",d.resources||"",d.owner||"",d.reviewDate||s.reviewDate||"",d.status||"Pendiente",d.updatedAt||""]);});
    const csv=rows.map(r=>r.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(";")).join("\n");
    const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download="SITCHA-fichas-de-decision.csv";a.click();URL.revokeObjectURL(url);
  });
  window.addEventListener("storage",e=>{if(e.key===SIGNAL_KEY||e.key===DECISION_KEY){decisions=read(DECISION_KEY,{});render();}});
  render();
})();