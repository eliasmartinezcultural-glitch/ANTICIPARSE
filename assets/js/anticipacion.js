(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const fmt = (n,d=0) => new Intl.NumberFormat("es-AR",{maximumFractionDigits:d}).format(n);
  let base=null, priority="todas", area="todas", query="";
  const areaFor = id => /AGRO|HORTI|WINE|GEO/.test(id) ? "Producción" : /URB|CLOACAS|GAS|ELECTRICIDAD/.test(id) ? "Infraestructura" : /EDU|AGING|CENTRO|VIVIENDA/.test(id) ? "Social" : /SANPI|DATA|FIN|OPS/.test(id) ? "Gestión y datos" : /CULT/.test(id) ? "Cultura y turismo" : "Territorio";

  function renderSignals(d) {
    const fruit=d.series.find(s=>s.id==="chanar-pepita"), room=d.projects.find(p=>p.id==="P-SALA-ALIMENTOS"), school=d.projects.find(p=>p.id==="P-EPET26"), sewer=d.projects.find(p=>p.id==="P-CLOACAS-347"), sanpi=d.digital_capabilities.find(p=>p.id==="SANPI");
    const delta=fruit.values.at(-1)-fruit.values[0], change=(fruit.values.at(-1)/fruit.values[0]-1)*100, src=new Map(d.sources.map(s=>[s.id,s]));
    const signals=[
      ["Señal productiva","amber",fmt(Math.abs(change),1)+"%","La superficie frutícola registrada está por debajo de 2016", "La serie SENASA pasa de "+fmt(fruit.values[0])+" a "+fmt(fruit.values.at(-1))+" hectáreas: "+fmt(Math.abs(delta))+" ha menos. La serie no explica por sí sola las causas.","Investigar productividad, edad de montes, rentabilidad, agua y empleo.","SENASA-ANUARIO-2025"],
      ["Seguimiento de infraestructura","blue","347 lotes","La red cloacal requiere actualización de estado","El registro disponible corresponde a una licitación convocada. La convocatoria no equivale a adjudicación ni inicio de obra.",sewer?.next_check||"Verificar apertura, adjudicación, contrato e inicio.",sewer?.source_id],
      ["Capacidad productiva","green",fmt(room?.progress??0,1)+"%","La sala de elaboración puede habilitar nuevas actividades","Ese fue el avance reportado el "+(room?.date||"octubre de 2026")+". No hay aquí una actualización posterior ni datos de habilitación o funcionamiento.",room?.next_check||"Verificar habilitación, gestión, costos y demanda.",room?.source_id],
      ["Infraestructura educativa","blue",fmt(school?.progress??0)+"%+","La EPET 26 necesita seguimiento hasta su puesta en servicio","El avance informado corresponde al "+(school?.date||"septiembre de 2026")+". Ese dato no significa que la obra esté terminada.",school?.next_check||"Verificar certificación, equipamiento y habilitación.",school?.source_id],
      ["Brecha de información","amber","Sin métricas","SANPI existe; faltan métricas agregadas para evaluar su impacto","El inventario identifica "+(sanpi?.capabilities?.length||0)+" capacidades reportadas, pero no contiene indicadores de uso, resolución ni satisfacción.","Explorar sólo estadísticas agregadas y acceso institucional autorizado; nunca conversaciones personales.","NQN-SANPI-2026"],
      ["Vacío territorial","red","Pendiente","La cartografía local todavía no permite medir brechas por sector","No hay un nomenclador de barrios y sectores ni polígonos geográficos validados en la base.","Construir unidades territoriales con cartografía oficial, fecha y procedencia.",null]
    ];
    $("#anticipation-signals").innerHTML=signals.map((s,i)=>{
      const source=src.get(s[6]);
      return '<article class="panel radar-card"><div class="radar-card-top"><span class="radar-tag '+s[1]+'">'+esc(s[0])+'</span><span class="radar-index">SEÑAL '+String(i+1).padStart(2,"0")+'</span></div><div class="radar-value">'+esc(s[2])+'</div><h3>'+esc(s[3])+'</h3><p>'+esc(s[4])+'</p><div class="radar-next"><strong>Próxima verificación</strong>'+esc(s[5])+'</div>'+(source?'<a href="'+esc(source.url)+'" target="_blank" rel="noopener">Consultar fuente · '+esc(source.institution)+' ↗</a>':'<span class="radar-unlinked">Sin fuente cartográfica incorporada</span>')+'</article>';
    }).join("");
  }

  function renderOpportunities(d) {
    const all=d.opportunities.map(o=>({...o,area:areaFor(o.id)}));
    const filtered=all.filter(o=>{
      const pOk=priority==="todas"||(priority==="alta"?o.priority.startsWith("alta"):o.priority.startsWith("media"));
      const aOk=area==="todas"||o.area===area;
      const qOk=!query||[o.title,o.signal,o.need,o.missing,o.area].join(" ").toLowerCase().includes(query);
      return pOk&&aOk&&qOk;
    });
    $("#anticipation-results-count").textContent=filtered.length+" de "+all.length+" hipótesis";
    $("#anticipation-opportunities").innerHTML=filtered.length?filtered.map(o=>{
      const sources=(o.source_ids||[]).map(id=>d.sources.find(s=>s.id===id)).filter(Boolean);
      return '<article class="panel forecast-card"><div class="forecast-meta"><span>'+esc(o.area)+'</span><span class="radar-tag '+(o.priority.startsWith("alta")?"amber":"blue")+'">'+(o.priority.startsWith("alta")?"Prioridad alta":"Prioridad media")+'</span></div><h3>'+esc(o.title)+'</h3><p class="forecast-signal"><strong>Señal observada</strong>'+esc(o.signal)+'</p><p><strong>Necesidad a comprender</strong>'+esc(o.need)+'</p><p><strong>Información faltante</strong>'+esc(o.missing)+'</p><div class="forecast-foot"><span>HIPÓTESIS · NO ES PRONÓSTICO</span>'+sources.map(s=>'<a href="'+esc(s.url)+'" target="_blank" rel="noopener">'+esc(s.institution)+' ↗</a>').join("")+'</div></article>';
    }).join(""):'<div class="panel empty-forecast"><strong>No hay resultados con estos filtros.</strong><span>Probá otra búsqueda o ampliá el área seleccionada.</span></div>';
  }

  function renderAgenda(d) {
    const src=new Map(d.sources.map(s=>[s.id,s]));
    const rows=d.projects.map(p=>({...p,source:src.get(p.source_id)})).sort((a,b)=>String(b.date).localeCompare(String(a.date)));
    $("#anticipation-agenda").innerHTML=rows.map(p=>'<article class="agenda-row"><div class="agenda-date">'+esc(p.date)+'</div><div class="agenda-main"><strong>'+esc(p.name)+'</strong><span>'+esc(p.next_check||"Actualizar estado y evidencia disponible.")+'</span></div><div class="agenda-state">'+esc((p.stage||"pendiente").replaceAll("_"," "))+'</div>'+(p.source?'<a href="'+esc(p.source.url)+'" target="_blank" rel="noopener" aria-label="Consultar fuente de '+esc(p.name)+'">↗</a>':'')+'</article>').join("");
  }

  function render(d) {
    base=d;
    const high=d.opportunities.filter(o=>o.priority.startsWith("alta")).length;
    $("#anticipation-cutoff").textContent="Base documental · corte "+(d.metadata.cutoff_date||"sin fecha");
    $("#anticipation-kpis").innerHTML=[[d.sources.length,"Fuentes registradas","Procedencia documental"],[d.indicators.length,"Indicadores","Variables con fuente"],[d.projects.length,"Proyectos","Con próxima verificación"],[high,"Hipótesis prioritarias","Prioridad alta para investigar"]].map(x=>'<article class="metric-card anticipation-kpi"><span class="metric-label">'+esc(x[1])+'</span><strong>'+fmt(x[0])+'</strong><small>'+esc(x[2])+'</small></article>').join("");
    renderSignals(d); renderAgenda(d); renderOpportunities(d);
  }

  document.addEventListener("change",e=>{
    if(e.target.id==="anticipation-priority"){priority=e.target.value;if(base)renderOpportunities(base);}
    if(e.target.id==="anticipation-area"){area=e.target.value;if(base)renderOpportunities(base);}
  });
  document.addEventListener("input",e=>{if(e.target.id==="anticipation-search"){query=e.target.value.trim().toLowerCase();if(base)renderOpportunities(base);}});
  document.addEventListener("click",e=>{
    if(!e.target.closest("[data-anticipation-export]")||!base)return;
    const keys=["id","title","priority","signal","need","possible_response","missing","source_ids"];
    const lines=[keys.join(","),...base.opportunities.map(o=>keys.map(k=>'"'+String(Array.isArray(o[k])?o[k].join("; "):o[k]??"").replace(/"/g,'""')+'"').join(","))];
    const blob=new Blob(["\uFEFF"+lines.join("\n")],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");
    a.href=url;a.download="SITCHA-hipotesis-de-investigacion.csv";a.click();URL.revokeObjectURL(url);
  });
  fetch("data/inteligencia-territorial.json").then(r=>{if(!r.ok)throw new Error("Base no disponible");return r.json();}).then(render).catch(err=>{console.error(err);const h=$("#anticipation-signals");if(h)h.innerHTML='<div class="panel empty-forecast"><strong>No se pudo cargar la base territorial.</strong><span>Revisar data/inteligencia-territorial.json.</span></div>';});
})();