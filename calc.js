{const e=i=>document.getElementById(i),n=i=>Math.max(0,parseFloat(e(i).value)||0),
usd=v=>v.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
let cur=0,raf=0,tid=0;const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const to=v=>{cancelAnimationFrame(raf);clearTimeout(tid);tid=setTimeout(()=>e('say').textContent='Up to '+usd(v)+' a month',700);
const a=cur,t0=performance.now(),f=t=>{const k=calm?1:Math.max(0,Math.min(1,(t-t0)/420));cur=a+(v-a)*(1-(1-k)**3);e('lost').textContent=usd(cur);if(k<1)raf=requestAnimationFrame(f)};f(t0)};
const run=()=>{for(const i of['missed','newp','book','value','cost'])e('o-'+i).textContent=i==='missed'?n(i):i==='value'||i==='cost'?usd(n(i)):n(i)+'%';
for(const i of['missed','newp','book','value','cost']){const x=e(i),r=(x.value-x.min)/(x.max-x.min);x.style.setProperty('--p','calc('+r*100+'% + '+(15-30*r)+'px)')}
const jobs=n('missed')*n('newp')/100*n('book')/100,c=n('cost'),k=Math.ceil(c/n('value'));
to(jobs*n('value'));
e('jobs').textContent='a month. That\'s about '+(Math.round(jobs*10)/10).toLocaleString('en-US')+' sales from new callers you missed.';
e('even').textContent=c?'At '+usd(c)+' a month, the service pays for itself once it saves '+k.toLocaleString('en-US')+(k===1?' sale.':' sales.'):''};
e('calc').addEventListener('input',run);e('calc').addEventListener('submit',x=>x.preventDefault());run()}
