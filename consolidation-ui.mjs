import {importIndicators,consolidate,filterIndicators,summary,supported,exportFields} from './consolidation.mjs';
import {encodeCsv} from './csv.mjs';
const $=id=>document.getElementById(id);
let data=[],revision=0;
const form=$('consolidation-form'),status=$('consolidation-status');
for(const p of supported){const option=document.createElement('option');option.value=p;option.textContent='DeltaX-'+p;$('consolidation-project').append(option);}
function render(){
 const filters=Object.fromEntries(['country','project','category','territory','period'].map(k=>[k,$('consolidation-filter-'+k).value]));
 const view=filterIndicators(data,filters),s=summary(view);
 $('consolidation-summary').textContent=s.records+' indicadores · '+s.countries+' países · '+s.projects+' proyectos · '+s.territories+' territorios o entidades de observación';
 const body=$('consolidation-rows');body.replaceChildren();
 for(const r of view.slice(0,500)){const tr=document.createElement('tr');for(const key of exportFields){const td=document.createElement('td');td.textContent=key==='value'?r.value.toLocaleString('es',{maximumFractionDigits:4}):r[key];tr.append(td);}body.append(tr);}
 $('consolidation-limit').textContent=view.length>500?'Vista de 500 registros; exportación contiene todos los filtrados.':'';
 $('consolidation-export').disabled=!view.length;
 $('consolidation-clear').disabled=!data.length;
 return view;
}
function refreshFilters(){
 for(const k of ['country','project','category','territory','period']){
  const select=$('consolidation-filter-'+k),previous=select.value;select.replaceChildren();
  const all=document.createElement('option');all.value='';all.textContent='Todos';select.append(all);
  for(const v of [...new Set(data.map(r=>r[k]))].sort()){const opt=document.createElement('option');opt.value=v;opt.textContent=v;select.append(opt);}
  if([...select.options].some(o=>o.value===previous))select.value=previous;
 }
 render();
}
for(const k of ['country','project','category','territory','period'])$('consolidation-filter-'+k).addEventListener('change',render);
form.addEventListener('input',()=>{revision++;status.textContent='';});
form.addEventListener('submit',async event=>{
 event.preventDefault();const token=++revision;
 try{
  const file=$('consolidation-file').files[0];if(!file||file.size>10_000_000)throw Error('Selecciona un CSV de resultados de hasta 10 MB.');
  const context={project:$('consolidation-project').value,country:$('consolidation-country').value,territory:$('consolidation-territory').value,file:file.name};
  const incoming=importIndicators(await file.text(),context);
  if(token!==revision)return;
  const count=data.length;data=consolidate(data,incoming);refreshFilters();
  status.textContent=(data.length-count)+' indicadores nuevos; '+(incoming.length-(data.length-count))+' duplicados exactos omitidos. No se suman territorios superpuestos.';
 }catch(e){if(token===revision)status.textContent=e.message;}
});
$('consolidation-clear').addEventListener('click',()=>{revision++;data=[];refreshFilters();status.textContent='Consolidación local eliminada.';});
$('consolidation-export').addEventListener('click',()=>{
 const rows=render();if(!rows.length)return;
 const csv=encodeCsv([exportFields,...rows.map(r=>exportFields.map(k=>r[k]))]);
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='DeltaX-WFP-consolidado.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
refreshFilters();
