const MODULES = [
{id:"territorio",name:"Territorio y suelo",icon:"⌖",status:"Cartografía oficial pendiente",description:"Barrios, sectores, parajes, usos del suelo, expansión y límites de referencia.",scope:["Unidades territoriales y delimitaciones documentadas","Ocupación y usos del suelo","Expansión urbana y rural","Conectividad territorial y distancias","Zonas de riesgo y restricciones ambientales"]},
{id:"poblacion",name:"Población y hogares",icon:"◉",status:"Censo 2022 · cobertura parcial",description:"Dinámica demográfica y condiciones agregadas, sin exponer personas ni hogares identificables.",scope:["Población por escala estadística disponible","Hogares y composición agregada","Estructura etaria y evolución","Indicadores sociales publicados","Brechas territoriales agregadas"]},
{id:"infraestructura",name:"Infraestructura",icon:"⌁",status:"Proyectos y obras · cobertura parcial",description:"Redes, equipamientos, conectividad y estado de la infraestructura básica.",scope:["Agua, saneamiento, electricidad y gas","Caminos, calles y drenajes","Riego y canales","Conectividad digital","Espacios públicos y equipamientos"]},
{id:"servicios",name:"Servicios y comercios",icon:"▦",status:"SANPI activo reportado · inventario pendiente",description:"Oferta de servicios públicos, privados, profesionales y comerciales.",scope:["Salud, educación y transporte","Comercios y abastecimiento","Servicios profesionales y técnicos","Servicios municipales","Cobertura, horarios y accesibilidad"]},
{id:"instituciones",name:"Instituciones y comunidad",icon:"⌂",status:"Inventario local pendiente",description:"Organizaciones, redes comunitarias, capacidades y espacios de participación.",scope:["Instituciones educativas y sanitarias","Clubes, asociaciones y cooperativas","Organizaciones culturales y sociales","Organismos públicos","Redes de colaboración"]},
{id:"economia",name:"Economía y producción",icon:"↗",status:"Datos iniciales · cobertura parcial",description:"Actividad económica, producción regional, empleo y cadenas de valor.",scope:["Comercio y servicios","Chacras, cultivos y productores","Bodegas y agroindustria","Logística y proveedores","Empleo y capacidades productivas"]},
{id:"movilidad",name:"Movilidad y conectividad",icon:"⇄",status:"Datos insuficientes",description:"Desplazamientos agregados, accesibilidad y vínculos entre sectores.",scope:["Transporte público y privado","Movilidad laboral y educativa agregada","Tránsito y cargas","Accesibilidad peatonal y ciclista","Conexiones entre parajes y centralidades"]},
{id:"ambiente",name:"Ambiente y riesgos",icon:"♧",status:"Antecedentes identificados · actualización pendiente",description:"Recursos naturales, calidad ambiental, amenazas y resiliencia territorial.",scope:["Agua, río y sistema de riego","Residuos y saneamiento ambiental","Arbolado y espacios verdes","Suelo, biodiversidad y aire","Amenazas, exposición y prevención"]},
{id:"cultura",name:"Cultura y patrimonio",icon:"✧",status:"Oferta inicial · relevamiento pendiente",description:"Memoria local, patrimonio, expresiones culturales, saberes y turismo.",scope:["Patrimonio material e inmaterial","Artistas, oficios y saberes","Historia y memoria territorial","Espacios y circuitos culturales","Turismo de naturaleza y cultura"]},
{id:"proyectos",name:"Proyectos y obras",icon:"▤",status:"9 iniciativas + 11 renglones presupuestarios",description:"Iniciativas, obras, inversiones y acciones con seguimiento verificable.",scope:["Obras públicas y privadas publicadas","Proyectos comunitarios","Estado, etapa y responsables institucionales","Presupuesto y plazos cuando sean públicos","Resultados y evaluación"]},
{id:"indicadores",name:"Indicadores y análisis",icon:"∿",status:"15 indicadores iniciales",description:"Indicadores trazables, comparaciones temporales y relaciones entre dimensiones.",scope:["Definición y fórmula de cada indicador","Fuente, período y escala","Series temporales comparables","Brechas y relaciones espaciales","Hipótesis y oportunidades por validar"]}
];
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const domainList = $("#domain-list");
const moduleGrid = $("#module-grid");
const views = $$(".page-view");
let intelligence = null;
const fmt = (n,d=0) => new Intl.NumberFormat("es-AR",{maximumFractionDigits:d}).format(n);
const pct = n => (n>0?"+":"")+fmt(n,1)+"%";
function renderModules(){
 domainList.innerHTML=MODULES.map(m=>`<button class="domain-link" data-module="${m.id}">${m.name}</button>`).join("");
 moduleGrid.innerHTML=MODULES.map((m,i)=>`<button class="module-card" data-module="${m.id}"><div class="module-top"><span class="module-icon">${m.icon}</span><span class="module-index">0${i+1}</span></div><h3>${m.name}</h3><p>${m.description}</p><span class="module-status">○ ${m.status||"PENDIENTE DE RELEVAMIENTO"}</span></button>`).join("");
}
function showView(name){
 views.forEach(v=>v.classList.toggle("active",v.id===`view-${name}`));
 $$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===name));
 $("#sidebar").classList.remove("open");
 window.scrollTo({top:0,behavior:"smooth"});
}
function showModule(id){
 const m=MODULES.find(item=>item.id===id);if(!m)return;
 $("#detail-kicker").textContent="DIMENSIÓN DE ANÁLISIS";
 $("#detail-title").textContent=m.name;$("#detail-description").textContent=m.description;
 $("#detail-content").innerHTML=`<h3>Qué vamos a conocer</h3><ul>${m.scope.map(item=>`<li>${item}</li>`).join("")}</ul><h3>Condiciones para incorporar información</h3><ul><li>Identificar fuente y fecha de referencia.</li><li>Definir escala geográfica y cobertura.</li><li>Registrar método y responsable de verificación.</li><li>Asignar nivel de acceso y revisar posibles datos personales.</li></ul>`;
 $("#detail-aside").innerHTML=`<div class="panel-kicker">ESTADO DE INFORMACIÓN</div><div class="empty-state"><span>◉</span><strong>${m.status||"Pendiente de relevamiento"}</strong><p>La cobertura depende de las fuentes y registros actualmente incorporados.</p></div><div class="divider"></div><p class="small-note">Los datos disponibles se consultan en Análisis e informes, Inventario de datos y Fuentes y verificación.</p>`;
 showView("detalle");
}
function lineChart(series){
 const W=760,H=270,L=58,R=18,T=18,B=36,all=series.flatMap(s=>s.values),max=Math.ceil(Math.max(...all)/500)*500,min=0;
 const x=i=>L+i*(W-L-R)/(series[0].years.length-1),y=v=>H-B-(v-min)*(H-T-B)/(max-min);
 let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución de hectáreas de frutas de pepita entre 2016 y 2025">`;
 for(let t=0;t<=4;t++){const v=max*t/4,yy=y(v);svg+=`<line x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}" stroke="#e8eeea"/><text x="${L-10}" y="${yy+4}" text-anchor="end" font-size="11" fill="#82918b">${fmt(v)}</text>`;}
 series.forEach((s,idx)=>{const points=s.values.map((v,i)=>`${x(i)},${y(v)}`).join(" ");svg+=`<polyline points="${points}" fill="none" stroke="${idx===0?"#2f796e":"#b5c5bc"}" stroke-width="${idx===0?4:2}" stroke-linecap="round" stroke-linejoin="round"/>`;if(idx===0)s.values.forEach((v,i)=>svg+=`<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#2f796e"><title>${s.years[i]}: ${fmt(v)} ha</title></circle>`);});
 series[0].years.forEach((yr,i)=>{if(i%2===0||i===9)svg+=`<text x="${x(i)}" y="${H-10}" text-anchor="middle" font-size="11" fill="#82918b">${yr}</text>`;});
 svg+="</svg>";return svg;
}
function barChart(rows){
 const W=760,rowH=46,H=rows.length*rowH+16,L=165,R=60,top=8,max=0;
 const vals=rows.map(r=>r.change),limit=Math.max(...vals.map(Math.abs));
 let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Comparación de variación porcentual 2016 a 2025">`;
 rows.forEach((r,i)=>{const yy=top+i*rowH+8,w=Math.abs(r.change)/limit*350,positive=r.change>=0;svg+=`<text x="${L-12}" y="${yy+10}" text-anchor="end" font-size="12" fill="#536b63">${r.name}</text><rect x="${L}" y="${yy-3}" width="350" height="17" rx="4" fill="#f0f3f0"/><rect x="${L}" y="${yy-3}" width="${w}" height="17" rx="4" fill="${positive?"#83ad94":"#c98272"}"/><text x="${L+350+12}" y="${yy+10}" font-size="12" fill="#536b63">${pct(r.change)}</text>`;});
 svg+="</svg>";return svg;
}
function renderAnalysis(){
 const s= intelligence.series.find(x=>x.id==="chanar-pepita"),v0=s.values[0],v1=s.values.at(-1),drop=v1-v0,change=(v1/v0-1)*100;
 const province=intelligence.series.find(x=>x.id==="neuquen-total-pepita"),provShare=v1/province.values.at(-1)*100;
 const pop=intelligence.indicators.find(x=>x.id==="pop-2022");
 $("#analysis-kpis").innerHTML=[
  ["10.888","Habitantes","Censo 2022 · gobierno local"],
  [fmt(v1)+" ha","Superficie de pepita","SENASA · 2025"],
  [pct(change),"Cambio 2016–2025",fmt(Math.abs(drop))+" hectáreas menos"],
  [fmt(provShare,1)+"%","Peso provincial","Participación en superficie neuquina"]
 ].map(k=>`<article class="metric-card"><span class="metric-label">${k[1]}</span><strong>${k[0]}</strong><small>${k[2]}</small></article>`).join("");
 $("#chart-chanar").innerHTML=lineChart([s]);
 $("#chart-crops").innerHTML=`<div class="donut-wrap"><div class="donut-chart" style="background:conic-gradient(#2f796e 0 63.1%,#d9b77d 63.1% 100%)"><div class="donut-hole"><strong>2.141</strong><small>hectáreas</small></div></div><div class="donut-legend"><span><i style="background:#2f796e"></i>Manzana · 1.351 ha · 63,1%</span><span><i style="background:#d9b77d"></i>Pera · 790 ha · 36,9%</span></div></div>`;
 const comps=["chanar-pepita","centenario-pepita","anelo-pepita","vista-alegre-pepita","neuquen-total-pepita"].map(id=>{const q=intelligence.series.find(s=>s.id===id);return{name:q.name,change:(q.values.at(-1)/q.values[0]-1)*100};});
 $("#chart-comparison").innerHTML=barChart(comps);
 renderFinance();
 $("#analysis-conclusions").innerHTML=[
  ["La producción frutícola se redujo","La superficie registrada pasó de 2.620 a 2.141 hectáreas entre 2016 y 2025. Son 479 hectáreas menos (-18,3%).","Dato publicado + cálculo propio."],
  ["La horticultura tiene escala regional","Una publicación provincial informa 344 hectáreas para el cinturón verde ampliado que incluye Añelo, San Patricio del Chañar y Senillosa. No es una cifra exclusiva del Chañar.","Dato agregado regional; no asignar por localidad."],
  ["Hay una brecha de capacidad operativa que medir","El inventario municipal lista 54 equipos y vehículos: 45 en funcionamiento y 9 irreparables. Hace falta verificar su estado actual, costos y criticidad.","Inventario informado por el Municipio y publicado por Provincia."],
  ["La planificación provincial prevé inversiones de escala","El perfil municipal incluye 11 renglones de obras provinciales previstas para 2026 por $11.291,5 millones. La previsión no prueba ejecución.","Presupuesto previsto; no confundir con gasto ejecutado."],
  ["La viticultura local tiene peso estratégico, pero faltan datos comparables","Las publicaciones provinciales identifican al Chañar como polo vitivinícola y nombran bodegas locales. Las cifras provinciales de superficie y bodegas difieren entre 2025 y 2026 y no están desagregadas por localidad.","No construir una tendencia hasta reconciliar universos y fechas."],
  ["El Municipio ya tiene un canal digital propio","SANPI funciona como asistente municipal por WhatsApp, con IA, consultas y pagos. SITCHA debe complementar ese canal con análisis interno y no duplicar la atención al vecino.","No se conocen métricas locales de uso ni hay acceso autorizado a sus datos."],
  ["La chacra municipal ofrece una base para analizar agregado de valor","El portal municipal informa 10 hectáreas, 40 familias y 27 invernaderos. La información necesita actualización para saber cuánto se produce y qué capacidad comercial existe.","Declaración institucional sin fecha de actualización."],
  ["El patrimonio natural necesita reglas y datos verificables","El Municipio informa que el Dique Compensador fue declarado Área Natural Protegida Municipal en 2006. Faltan norma, polígono y plan de manejo.","Antecedente institucional pendiente de verificación documental."] ,
  ["El Chañar mantiene un peso provincial alto","En 2025 concentra aproximadamente el 46,7% de la superficie de pepita registrada en Neuquén, aunque también perdió superficie.","Participación calculada sobre cuadros comparables de SENASA."],
  ["La caída local fue menor que la provincial","Entre 2016 y 2025, la reducción local fue de 18,3%; el total neuquino cayó 23,1%. Añelo casi se mantuvo (-1,8%), mientras Centenario cayó 36,7%.","Comparación de superficie; no implica igual estructura productiva."],
  ["Hay obras en etapas muy distintas","Algunas iniciativas están habilitadas o avanzadas; otras sólo tienen financiamiento o licitación convocada. No deben contarse como servicios disponibles.","Seguimiento de proyectos; verificar hitos y resultados."]
 ].map(c=>`<article class="panel conclusion-card"><h3>${c[0]}</h3><p>${c[1]}</p><small>${c[2]}</small></article>`).join("");
}
function renderDataTables(){
 const indicatorRows=intelligence.indicators.map(i=>"<tr><td>"+i.name+"</td><td>"+fmt(i.value,1)+" "+i.unit+"</td><td>"+i.period+"</td><td>"+i.status.replaceAll("_"," ")+"</td><td>"+i.plain+"<br><small>"+i.caution+"</small></td></tr>").join("");
 $("#indicator-table").innerHTML="<table><thead><tr><th>INDICADOR</th><th>VALOR</th><th>PERÍODO</th><th>TIPO</th><th>LECTURA</th></tr></thead><tbody>"+indicatorRows+"</tbody></table>";
 const sourceRows=intelligence.sources.map(s=>"<tr><td>"+s.name+"</td><td>"+s.institution+"</td><td>"+s.date+"</td><td>"+s.scope+"</td><td><a href=\""+s.url+"\" target=\"_blank\" rel=\"noopener\">Abrir ↗</a></td></tr>").join("");
 $("#source-catalog").innerHTML="<table><thead><tr><th>FUENTE</th><th>INSTITUCIÓN</th><th>FECHA</th><th>ALCANCE</th><th>ACCESO</th></tr></thead><tbody>"+sourceRows+"</tbody></table>";
 const actorRows=intelligence.actors.map(a=>"<tr><td>"+a.name+"</td><td>"+a.category+"</td><td>"+a.territorial_relation+"</td><td>"+a.status.replaceAll("_"," ")+"</td></tr>").join("");
 $("#actor-table").innerHTML="<table><thead><tr><th>ACTOR</th><th>TIPO</th><th>RELACIÓN TERRITORIAL</th><th>ESTADO</th></tr></thead><tbody>"+actorRows+"</tbody></table>";
 const capabilityRows=intelligence.digital_capabilities.map(c=>"<tr><td>"+c.name+"</td><td>"+c.owner+"</td><td>"+c.status.replaceAll("_"," ")+"</td><td>"+c.channel+"</td><td>"+c.capabilities.join(", ")+"</td><td>"+c.note+"</td></tr>").join("");
 $("#digital-capabilities-table").innerHTML="<table><thead><tr><th>HERRAMIENTA</th><th>RESPONSABLE</th><th>ESTADO</th><th>CANAL</th><th>FUNCIONES</th><th>LECTURA PARA SITCHA</th></tr></thead><tbody>"+capabilityRows+"</tbody></table>";
 const localRows=[["Chacra Municipal Valles del Chañar",intelligence.municipal_farm.reported_area_ha+" ha; "+intelligence.municipal_farm.reported_families+" familias; "+intelligence.municipal_farm.reported_greenhouses+" invernaderos",intelligence.municipal_farm.status,intelligence.municipal_farm.unknowns.join("; ")],["Dique Compensador",intelligence.protected_area_context.reported_declaration_date,intelligence.protected_area_context.reported_status,intelligence.protected_area_context.unknowns.join("; ")],["Oferta turística municipal",intelligence.local_tourism_context.published_offer.join(", "),intelligence.local_tourism_context.status,intelligence.local_tourism_context.unknowns.join("; ")],["Historia local",intelligence.local_history_context.reported_milestone,intelligence.local_history_context.status,intelligence.local_history_context.related_topics.join("; ")]];
 $("#local-context-table").innerHTML="<table><thead><tr><th>REFERENCIA</th><th>DATO PUBLICADO</th><th>ESTADO</th><th>QUÉ FALTA VERIFICAR</th></tr></thead><tbody>"+localRows.map(r=>"<tr>"+r.map(v=>"<td>"+v+"</td>").join("")+"</tr>").join("")+"</tbody></table>";
}
function downloadCSV(kind){
 let rows=[],filename="sitcha-export.csv";
 if(kind==="indicators"){rows=[["id","indicador","valor","unidad","periodo","tipo","fuente","formula","lectura","advertencia"],...intelligence.indicators.map(i=>[i.id,i.name,i.value,i.unit,i.period,i.status,i.source_id,i.formula||"",i.plain,i.caution])];filename="sitcha-indicadores.csv";}
 if(kind==="sources"){rows=[["id","fuente","institucion","fecha","tipo","alcance","url","limitaciones"],...intelligence.sources.map(s=>[s.id,s.name,s.institution,s.date,s.type,s.scope,s.url,s.limitations])];filename="sitcha-fuentes.csv";}
 if(kind==="projects"){rows=[["id","proyecto","etapa","fecha","avance","nota","proxima_verificacion"],...intelligence.projects.map(p=>[p.id,p.name,p.stage,p.date,p.progress??"",p.progress_note,p.next_check])];filename="sitcha-proyectos.csv";}
 if(kind==="planned-works"){rows=[["obra","organismo","importe_ars","estado"],...intelligence.provincial_works_2026.items.map(w=>[w.name,w.organism,w.budget_ars,"presupuesto_previsto_2026"])];filename="sitcha-obras-previstas-2026.csv";}
 const csv=rows.map(row=>row.map(v=>"\""+String(v??"").replace(/"/g,"\"\"")+"\"").join(";")).join("\n");
 const blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=filename;a.click();URL.revokeObjectURL(url);
}
function monthlyFinanceChart(rows){
 const W=760,rowH=64,H=rows.length*rowH+18,L=85,max=Math.max(...rows.flatMap(r=>[r.transfers,r.own_revenue]));
 let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Transferencias provinciales y recaudación municipal por mes de enero a abril de 2026">`;
 rows.forEach((r,i)=>{const y=8+i*rowH;const w1=r.transfers/max*500,w2=r.own_revenue/max*500;svg+=`<text x="${L-12}" y="${y+23}" text-anchor="end" font-size="12" fill="#536b63">${r.month}</text><rect x="${L}" y="${y+3}" width="${w1}" height="14" rx="4" fill="#2f796e"/><text x="${L+w1+8}" y="${y+14}" font-size="10" fill="#536b63">${fmt(r.transfers/1e6,0)} M</text><rect x="${L}" y="${y+25}" width="${w2}" height="14" rx="4" fill="#d9b77d"/><text x="${L+w2+8}" y="${y+36}" font-size="10" fill="#536b63">${fmt(r.own_revenue/1e6,0)} M</text>`;});
 svg+="</svg>";return svg;
}
function renderBudgetExecution(){
 const e=intelligence.budget_execution_2025.derived;
 const rows=[{name:"Recursos percibidos / vigente",value:e.resource_collection_rate},{name:"Gasto devengado / vigente",value:e.expense_accrual_rate},{name:"Gasto pagado / devengado",value:e.payment_rate_on_accrued},{name:"Adeudado / devengado",value:e.owed_share_of_accrued}];
 const W=760,rowH=43,H=rows.length*rowH+18,L=230;
 let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ratios de ejecución presupuestaria municipal del ejercicio 2025">`;
 rows.forEach((r,i)=>{const yy=8+i*rowH+6,w=r.value/100*420;svg+=`<text x="${L-12}" y="${yy+10}" text-anchor="end" font-size="11" fill="#536b63">${r.name}</text><rect x="${L}" y="${yy-3}" width="420" height="15" rx="4" fill="#f0f3f0"/><rect x="${L}" y="${yy-3}" width="${w}" height="15" rx="4" fill="#5e9581"/><text x="${L+432}" y="${yy+10}" font-size="11" fill="#536b63">${fmt(r.value,1)}%</text>`;});
 svg+="</svg>";$("#chart-budget-execution").innerHTML=svg;
}
function renderQuality(){
 const sourceIds=new Set(intelligence.sources.map(s=>s.id));
 const items=[["Fuentes con URL",intelligence.sources.filter(s=>/^https?:/.test(s.url||"")).length,intelligence.sources.length,"Las fuentes registradas tienen un enlace de consulta."],["Indicadores con fuente",intelligence.indicators.filter(i=>sourceIds.has(i.source_id)).length,intelligence.indicators.length,"Cada indicador conserva una fuente identificada."],["Proyectos con fuente",intelligence.projects.filter(p=>sourceIds.has(p.source_id)).length,intelligence.projects.length,"Cada proyecto tiene un origen documental."],["Oportunidades con evidencia",intelligence.opportunities.filter(o=>o.source_ids&&o.source_ids.some(id=>sourceIds.has(id))).length,intelligence.opportunities.length,"Todas las hipótesis deben conservar al menos una señal documentada."]];
 $("#quality-metrics").innerHTML=items.map(x=>{const p=x[2]?x[1]/x[2]*100:0;return `<article class="metric-card"><span class="metric-label">${x[0]}</span><strong>${x[1]} / ${x[2]}</strong><small>${fmt(p,0)}% · ${x[3]}</small></article>`;}).join("");
}
function renderProjects(){
 const stageLabel={avance_reportado:"Avance reportado",obra_en_ejecucion_reportada:"En ejecución reportada",licitacion_convocada:"Licitación convocada",habilitada_reportada:"Habilitada reportada",financiamiento_aprobado_reportado:"Financiamiento reportado",adjudicada:"Adjudicada",obra_iniciada_reportada:"Inicio reportado",proxima_inauguracion_reportada:"Próxima inauguración reportada",predio_destinado_proyecto_reportado:"Proyecto con predio destinado",relevamiento_de_trazado_reportado:"Trazado relevado · estado actual pendiente",finalizada_reportada:"Finalizada según reporte",ejecucion_reportada_2025_estado_actual_pendiente:"En ejecución reportada en 2025 · estado actual pendiente"};
 $("#projects-board").innerHTML=intelligence.projects.map(p=>`<article class="panel project-card"><div class="project-head"><span class="panel-kicker">${p.date}</span><span class="status-pill">${stageLabel[p.stage]||p.stage}</span></div><h3>${p.name}</h3><p>${p.progress_note}</p>${p.progress!==null?`<div class="progress-track"><span style="width:${p.progress}%"></span></div>`: ""}${p.investment_context?`<div class="project-finance"><strong>Contexto de inversión:</strong>${p.investment_context.map(v=>`<div>${v.year}: ${fmt(v.amount_ars)} · ${v.note}</div>`).join("")}</div>`:""}<div class="project-next"><strong>Qué verificar:</strong> ${p.next_check}</div><a href="${intelligence.sources.find(s=>s.id===p.source_id).url}" target="_blank" rel="noopener">Fuente del registro ↗</a></article>`).join("");
 const planned=intelligence.provincial_works_2026;
 $("#planned-works-board").innerHTML="<table><thead><tr><th>OBRA PREVISTA</th><th>ORGANISMO</th><th>IMPORTE NOMINAL</th><th>ESTADO DE EVIDENCIA</th></tr></thead><tbody>"+planned.items.map(w=>"<tr><td>"+w.name+"</td><td>"+w.organism+"</td><td>$"+fmt(w.budget_ars)+"</td><td>Presupuesto previsto 2026</td></tr>").join("")+"<tr><td colspan=2><strong>TOTAL PUBLICADO</strong></td><td><strong>$"+fmt(planned.total_budget_ars)+"</strong></td><td>11 renglones</td></tr></tbody></table>";
}
function renderOpportunities(){
 $("#opportunities-board").innerHTML=intelligence.opportunities.map((o,i)=>`<article class="panel opportunity-card"><div class="panel-kicker">HIPÓTESIS ${String(i+1).padStart(2,"0")} · ${o.priority.replaceAll("_"," ").toUpperCase()}</div><h3>${o.title}</h3><p><strong>Señal:</strong> ${o.signal}</p><p><strong>Necesidad:</strong> ${o.need}</p><p><strong>Posible respuesta:</strong> ${o.possible_response}</p><p><strong>Falta investigar:</strong> ${o.missing}</p><span class="status-pill">NO VALIDADA · REQUIERE INVESTIGACIÓN</span></article>`).join("");
}


function moneyBarChart(rows){
 const W=760,rowH=39,H=rows.length*rowH+20,L=205,R=95,max=Math.max(...rows.map(r=>r.value));
 let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Recaudación propia municipal por concepto, año 2025">`;
 rows.forEach((r,i)=>{const yy=8+i*rowH+5,w=r.value/max*420;svg+=`<text x="${L-10}" y="${yy+11}" text-anchor="end" font-size="11" fill="#536b63">${r.name}</text><rect x="${L}" y="${yy-3}" width="420" height="15" rx="4" fill="#f0f3f0"/><rect x="${L}" y="${yy-3}" width="${w}" height="15" rx="4" fill="#5e9581"/><text x="${L+420+10}" y="${yy+10}" font-size="10" fill="#536b63">${fmt(r.value/1e6,1)} M</text>`;});
 svg+="</svg>";return svg;
}

function renderFinance(){
 const s=intelligence.employment_series;
 const W=760,H=250,L=54,R=18,T=18,B=38,lo=280,hi=380;
 const x=i=>L+i*(W-L-R)/(s.values.length-1),y=v=>H-B-(v-lo)*(H-T-B)/(hi-lo);
 let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolución mensual de empleados municipales de enero de 2025 a marzo de 2026">`;
 [280,300,320,340,360,380].forEach(v=>{const yy=y(v);svg+=`<line x1="${L}" y1="${yy}" x2="${W-R}" y2="${yy}" stroke="#e8eeea"/><text x="${L-9}" y="${yy+4}" text-anchor="end" font-size="11" fill="#82918b">${v}</text>`;});
 svg+=`<polyline points="${s.values.map((v,i)=>x(i)+","+y(v)).join(" ")}" fill="none" stroke="#3d8172" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
 s.values.forEach((v,i)=>{svg+=`<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#3d8172"><title>${s.periods[i]}: ${v} empleados</title></circle>`;if(i%2===0||i===14)svg+=`<text x="${x(i)}" y="${H-10}" text-anchor="middle" font-size="10" fill="#82918b">${s.periods[i]}</text>`;});
 svg+="</svg>";$("#chart-employment").innerHTML=svg;
 const f=intelligence.finance_2025.transfers,total=f.reduce((a,b)=>a+b.value,0),share=f[0].value/total*100;
 const colors=["#2f796e","#d9b77d","#b9c9bd","#c5a6a0"];let cumulative=0;const gradient=f.map((v,i)=>{const start=cumulative;cumulative+=v.value/total*100;return colors[i]+" "+start+"% "+cumulative+"%";}).join(",");
 $("#chart-transfers").innerHTML=`<div class="donut-wrap"><div class="donut-chart" style="background:conic-gradient(${gradient})"><div class="donut-hole"><strong>$9.568 M</strong><small>total 2025</small></div></div><div class="donut-legend">${f.map((v,i)=>`<span><i style="background:${colors[i]}"></i>${v.name}: ${fmt(v.value/1e6,1)} M</span>`).join("")}</div></div>`;
 $("#chart-own-revenue").innerHTML=moneyBarChart(intelligence.finance_2025.own_revenue.slice().sort((a,b)=>b.value-a.value));
 const tax=intelligence.tax_resources_origin_2025.items,taxTotal=intelligence.tax_resources_origin_2025.total_tax_resources,taxColors=["#2f796e","#d9b77d","#b9c9bd"];let taxPos=0;const taxGradient=tax.map((v,i)=>{const start=taxPos;taxPos+=v.value/taxTotal*100;return taxColors[i]+" "+start+"% "+taxPos+"%";}).join(",");
 $("#chart-tax-origin").innerHTML=`<div class="donut-wrap"><div class="donut-chart" style="background:conic-gradient(${taxGradient})"><div class="donut-hole"><strong>$8.714 M</strong><small>tributos 2025</small></div></div><div class="donut-legend">${tax.map((v,i)=>`<span><i style="background:${taxColors[i]}"></i>${v.name}: ${fmt(v.value/1e6,1)} M · ${fmt(v.value/taxTotal*100,1)}%}</span>`).join("")}</div></div>`;
 $("#chart-monthly-finance").innerHTML=monthlyFinanceChart(intelligence.monthly_finance_2026);
 renderBudgetExecution();
 const q=intelligence.finance_2026_q1_4;
 $("#finance-summary").innerHTML=[
  ["$"+fmt(q.transfers_total/1e9,2)+" mil millones","Transferencias provinciales","Enero–abril de 2026"],
  ["$"+fmt(q.own_revenue_total/1e9,2)+" mil millones","Recaudación municipal","Enero–abril de 2026"],
  [fmt(s.values.at(-1)),"Empleados municipales","Marzo de 2026"],
  [pct(intelligence.budget_execution_2025.derived.expense_accrual_rate),"Gasto devengado","Sobre presupuesto vigente · 2025"],
  [pct(intelligence.budget_execution_2025.derived.payment_rate_on_accrued),"Gasto pagado","Sobre gasto devengado · 2025"],
  ["$"+fmt(intelligence.provincial_works_2026.total_budget_ars/1e9,2)+" mil M","Obras previstas","Presupuesto provincial 2026"]
 ].map(k=>`<article class="metric-card"><span class="metric-label">${k[1]}</span><strong>${k[0]}</strong><small>${k[2]}</small></article>`).join("");
}

async function loadIntelligence(){
 try{const response=await fetch("data/inteligencia-territorial.json");if(!response.ok)throw new Error("No se pudo cargar la base");intelligence=await response.json();renderAnalysis();renderProjects();renderOpportunities();renderDataTables();renderQuality();}
 catch(error){console.error(error);const el=$("#analysis-conclusions");if(el)el.innerHTML='<article class="panel conclusion-card"><h3>Base de datos no disponible</h3><p>Revisar la ruta data/inteligencia-territorial.json.</p></article>';}
}
renderModules();
document.addEventListener("click",event=>{
 const exportButton=event.target.closest("[data-export]");if(exportButton&&intelligence){downloadCSV(exportButton.dataset.export);return;}
 const moduleButton=event.target.closest("[data-module]");if(moduleButton){showModule(moduleButton.dataset.module);return;}
 const viewButton=event.target.closest("[data-view]");if(viewButton){showView(viewButton.dataset.view);return;}
});
$("#back-home").addEventListener("click",()=>showView("inicio"));
$("#mobile-menu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
loadIntelligence();
