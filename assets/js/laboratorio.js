(() => {
 const $=s=>document.querySelector(s);
 const esc=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 const fmt=(n,d=0)=>new Intl.NumberFormat("es-AR",{maximumFractionDigits:d}).format(n);
 const money=n=>"$"+fmt(n/1e6,1)+" M";
 const pct=n=>(n>0?"+":"")+fmt(n,1)+"%";
 const svgLine=(labels,values,title,suffix="")=>{
  const W=760,H=260,L=58,R=20,T=22,B=42,min=Math.min(0,...values),max=Math.max(...values),range=max-min||1;
  const x=i=>L+i*(W-L-R)/Math.max(1,values.length-1),y=v=>H-B-(v-min)*(H-T-B)/range;
  let z='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(title)+'">';
  for(let i=0;i<=4;i++){const v=min+range*i/4,yy=y(v);z+='<line x1="'+L+'" y1="'+yy+'" x2="'+(W-R)+'" y2="'+yy+'" stroke="#e8eeea"/><text x="'+(L-9)+'" y="'+(yy+4)+'" text-anchor="end" font-size="10" fill="#81938a">'+fmt(v,0)+'</text>';}
  z+='<polyline points="'+values.map((v,i)=>x(i)+","+y(v)).join(" ")+'" fill="none" stroke="#367d6c" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
  values.forEach((v,i)=>{z+='<circle cx="'+x(i)+'" cy="'+y(v)+'" r="4.5" fill="#367d6c"><title>'+esc(labels[i])+": "+fmt(v,0)+esc(suffix)+'</title></circle>';if(labels.length<=10||i%2===0||i===labels.length-1)z+='<text x="'+x(i)+'" y="'+(H-13)+'" text-anchor="middle" font-size="10" fill="#81938a">'+esc(labels[i])+'</text>';});
  return z+"</svg>";
 };
 const svgBars=(rows,title)=>{
  const W=760,row=42,H=rows.length*row+18,L=190,R=90,max=Math.max(...rows.map(r=>r.value),1);
  let z='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(title)+'">';
  rows.forEach((r,i)=>{const yy=8+i*row+7,w=r.value/max*460;z+='<text x="'+(L-12)+'" y="'+(yy+10)+'" text-anchor="end" font-size="10" fill="#536b63">'+esc(r.name)+'</text><rect x="'+L+'" y="'+(yy-3)+'" width="460" height="15" rx="4" fill="#eef2ee"/><rect x="'+L+'" y="'+(yy-3)+'" width="'+w+'" height="15" rx="4" fill="#609783"/><text x="'+(L+w+8)+'" y="'+(yy+9)+'" font-size="10" fill="#536b63">'+esc(r.label)+'</text>';});
  return z+"</svg>";
 };
 const card=(label,value,note)=>'<article class="metric-card lab-metric"><span class="metric-label">'+esc(label)+'</span><strong>'+esc(value)+'</strong><small>'+esc(note)+'</small></article>';
 function render(d){
  const pep=d.series.find(s=>s.id==="chanar-pepita"),prov=d.series.find(s=>s.id==="neuquen-total-pepita"),jobs=d.employment_series,fin=d.monthly_finance_2026,works=d.provincial_works_2026.items;
  const pChange=(pep.values.at(-1)/pep.values[0]-1)*100,jChange=(jobs.values.at(-1)/jobs.values[0]-1)*100,share=pep.values.at(-1)/prov.values.at(-1)*100;
  const totalTransfers=fin.reduce((a,x)=>a+x.transfers,0),totalOwn=fin.reduce((a,x)=>a+x.own_revenue,0);
  const e=d.budget_execution_2025.derived,workTotal=works.reduce((a,x)=>a+x.budget_ars,0);
  $("#lab-cutoff").textContent="Datos estructurados · corte "+d.metadata.cutoff_date+" · moneda nominal cuando corresponde";
  $("#lab-kpis").innerHTML=[
   card("Pepita local · 2025",fmt(pep.values.at(-1))+" ha","Serie SENASA 2016–2025"),
   card("Variación pepita · 2016–25",pct(pChange),fmt(pep.values[0]-pep.values.at(-1))+" ha menos"),
   card("Participación provincial",fmt(share,1)+"%","Superficie de pepita 2025"),
   card("Personal municipal · mar-26",fmt(jobs.values.at(-1)),"No representa empleo total local"),
   card("Transferencias · ene-abr 26",money(totalTransfers),"Suma de cuatro meses publicados"),
   card("Recursos propios · ene-abr 26",money(totalOwn),"Suma de cuatro meses publicados")
  ].join("");
  $("#lab-pepita-chart").innerHTML=svgLine(pep.years,pep.values,"Superficie registrada de pepita en San Patricio del Chañar"," ha");
  $("#lab-employment-chart").innerHTML=svgLine(jobs.periods,jobs.values,"Personal municipal informado"," personas");
  $("#lab-finance-chart").innerHTML=svgBars(fin.flatMap(m=>[{name:m.month+" · Transferencias",value:m.transfers,label:money(m.transfers)},{name:m.month+" · Recursos propios",value:m.own_revenue,label:money(m.own_revenue)}]),"Transferencias y recursos propios por mes, enero a abril de 2026");
  $("#lab-budget-chart").innerHTML=svgBars([{name:"Recursos percibidos / vigente",value:e.resource_collection_rate,label:fmt(e.resource_collection_rate,1)+"%"},{name:"Gasto devengado / vigente",value:e.expense_accrual_rate,label:fmt(e.expense_accrual_rate,1)+"%"},{name:"Pagado / devengado",value:e.payment_rate_on_accrued,label:fmt(e.payment_rate_on_accrued,1)+"%"},{name:"Adeudado / devengado",value:e.owed_share_of_accrued,label:fmt(e.owed_share_of_accrued,1)+"%"}],"Ratios de ejecución presupuestaria 2025");
  $("#lab-works-chart").innerHTML=svgBars([...works].sort((a,b)=>b.budget_ars-a.budget_ars).slice(0,7).map(w=>({name:w.name,value:w.budget_ars,label:money(w.budget_ars)})),"Principales renglones de presupuesto provincial previsto 2026");
  $("#lab-insights").innerHTML=[
   ["Concentración productiva","El Chañar reúne "+fmt(share,1)+"% de la superficie neuquina de pepita registrada en 2025. Esa participación convive con una reducción local de "+fmt(Math.abs(pChange),1)+"% respecto de 2016.","La participación mide superficie, no facturación, empleo ni productividad."],
   ["Empleo municipal: serie descendente","El personal informado pasa de "+fmt(jobs.values[0])+" en enero de 2025 a "+fmt(jobs.values.at(-1))+" en marzo de 2026 ("+pct(jChange)+").","Es empleo municipal, no el mercado laboral completo. No atribuir causas sin nóminas y metodología comparables."],
   ["Finanzas mensuales: cuatro observaciones","Entre enero y abril de 2026 se registran "+money(totalTransfers)+" en transferencias y "+money(totalOwn)+" en recursos propios.","Importes nominales. Cuatro meses no constituyen una tendencia anual ni permiten proyectar el cierre del ejercicio."],
   ["Presupuesto: perímetros contables distintos","La ejecución 2025 reporta ratios separados de recursos y gastos.","El reporte de recursos incluye figurativos y el de gastos los excluye. No restar ambos totales como si tuvieran perímetro equivalente."],
   ["Obras previstas: cartera, no ejecución","El cuadro provincial enumera "+works.length+" renglones por un total aritmético de "+money(workTotal)+".","Es presupuesto previsto 2026. No equivale a licitación, contrato, certificación, pago ni obra terminada."]
  ].map(x=>'<article class="panel lab-insight"><span class="panel-kicker">LECTURA ANALÍTICA</span><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p><small>'+esc(x[2])+'</small></article>').join("");
  const wine=d.viticulture_context.reported_values;
  $("#lab-viticulture").innerHTML=wine.map(w=>'<div class="wine-year"><strong>'+w.year+'</strong><div><b>'+fmt(w.hectares)+' ha</b><span>Superficie publicada</span></div><div><b>'+fmt(w.wineries)+'</b><span>Bodegas informadas</span></div><small>Fuente '+esc(w.source_id)+'</small></div>').join("")+'<p class="lab-caveat">'+esc(d.viticulture_context.interpretation)+'</p>';
  $("#lab-farm").innerHTML='<div class="farm-numbers">'+[[d.municipal_farm.reported_area_ha,"ha informadas"],[d.municipal_farm.reported_families,"familias reportadas"],[d.municipal_farm.reported_greenhouses,"invernaderos reportados"]].map(x=>'<div><strong>'+fmt(x[0])+'</strong><span>'+esc(x[1])+'</span></div>').join("")+'</div><p>'+esc(d.municipal_farm.reported_activity)+'</p><p class="lab-caveat">Estado: '+esc(d.municipal_farm.status.replaceAll("_"," "))+'. Los valores requieren actualización; no describen necesariamente la capacidad operativa actual.</p><h4>Datos que faltan para evaluar viabilidad</h4><ul>'+d.municipal_farm.unknowns.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>';
  $("#lab-export").onclick=()=>{
   const rows=[["tipo","identificador","periodo_o_nombre","valor","unidad_o_estado","fuente"],...pep.years.map((y,i)=>["serie","pepita_local",y,pep.values[i],"ha","SENASA-ANUARIO-2025"]),...jobs.periods.map((p,i)=>["serie","personal_municipal",p,jobs.values[i],"personas","ECONOMIA-NQN-MUNI-2026"]),...fin.flatMap(m=>[["finanzas","transferencias",m.month,m.transfers,"ARS nominales","ECONOMIA-NQN-MUNI-2026"],["finanzas","recursos_propios",m.month,m.own_revenue,"ARS nominales","ECONOMIA-NQN-MUNI-2026"]]),...d.projects.map(p=>["proyecto",p.id,p.name,p.progress??"",p.stage,p.source_id]),...d.provincial_works_2026.items.map(w=>["obra_prevista",w.organism,w.name,w.budget_ars,"ARS nominales · presupuesto previsto 2026",d.provincial_works_2026.source_id||"ECONOMIA-NQN-MUNI-2026"]),...d.opportunities.map(o=>["hipotesis",o.id,o.title,"",o.priority,(o.source_ids||[]).join("|")])];
   const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(";")).join("\n"),blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="SITCHA-laboratorio-economico.csv";a.click();URL.revokeObjectURL(url);
  };
 }
 fetch("data/inteligencia-territorial.json").then(r=>{if(!r.ok)throw Error("Base no disponible");return r.json();}).then(render).catch(()=>{$("#lab-kpis").textContent="No se pudo cargar la base territorial.";});
})();