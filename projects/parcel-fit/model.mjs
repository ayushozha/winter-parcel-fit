export function local(text){
const rows=text.trim().split('\n').map(l=>l.split(',').map(v=>v.trim()?Number(v):NaN))
if(rows.length<3||rows.some(r=>r.length!==2||r.some(v=>!Number.isFinite(v)||v<=0||v>1e5)||!Number.isInteger(r[0]))) throw Error('Enter at least three valid rows, positive whole items and minutes up to 100,000.')
return {rows,summary:rows.reduce((a,[x,y])=>[1,x,y,x*x,x*y,y*y].map((v,i)=>v+a[i]),[0,0,0,0,0,0])}}
export function fit(s,peer){
const check=([n,x,y,xx,xy,yy])=>{
const a=n*xx-x*x,b=n*yy-y*y,c=n*xy-x*y
if(n<3||!Number.isSafeInteger(n)||a< -1e-6||b< -1e-6||a*b+1e-6*Math.max(1,c*c)<c*c)throw Error('Inconsistent statistics.')
}
if(peer!==undefined){
if(!Array.isArray(peer)||peer.length!==6||peer.some(v=>!Number.isFinite(v)||v<=0||v>1e16))throw Error('Paste a six-number packet.')
check(peer)
s=s.map((v,i)=>v+peer[i])}
const [n,x,y,xx,xy,yy]=s,d=n*xx-x*x
if(d<=0)throw Error('Use varied item counts.')
const slope=(n*xy-x*y)/d,intercept=(y-slope*x)/n
return {n,slope,intercept,rmse:Math.sqrt(Math.max(0,(yy-slope*xy-intercept*y)/n))}}
