const $=q=>document.querySelector(q)
import {local,fit} from './model.mjs'
function draw(){
$('#stats').textContent='';$('#plot').innerHTML='';$('#send').disabled=true
try{
const {summary,rows}=local($('#log').value)
$('#send').disabled=false
const raw=$('#peer').value.trim(),m=fit(summary,raw?JSON.parse(raw):undefined),items=+$('#items').value
if(!Number.isInteger(items)||items<1||items>500)throw Error('Use 1 to 500 items.')
const f=x=>m.slope*x+m.intercept,max=Math.max(items,...rows.map(r=>r[0])),hi=Math.max(...rows.map(r=>r[1]),f(max),f(0)),X=x=>20+460*x/max,Y=y=>185-y*165/hi
$('#forecast').textContent=f(items)>0?f(items).toFixed(1)+' min':'Outside model range'
$('#stats').textContent=m.n+' batches · '+(raw?'2 stations':'1 station')+' · Fit RMSE '+m.rmse.toFixed(2)+' min'
$('#plot').innerHTML='<path d="M20 20V185H480" stroke="#acc9bb" fill="none"/><path d="M20 '+Y(f(0))+'L480 '+Y(f(max))+'" stroke="#b8df6c" stroke-width="3"/>'+rows.map(([x,y])=>'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="white"/>').join('')+'<circle cx="'+X(items)+'" cy="'+Y(f(items))+'" r="9" fill="#ff875e"/>'
}catch(e){$('#forecast').textContent=e instanceof SyntaxError?'Invalid packet':e.message}}
$('#merge').onclick=()=>{$('#peer').value=JSON.stringify(local("8,7\n12,9\n16,11\n20,13").summary);draw()}
$('#reset').onclick=()=>{for(const v of document.querySelectorAll('textarea,input'))v.value=v.defaultValue;draw()}
$('#send').onclick=()=>{const a=document.createElement('a');a.href='data:application/json,'+encodeURIComponent(JSON.stringify(local($('#log').value).summary));a.download='station.json';a.click()}
document.oninput=draw;draw()
