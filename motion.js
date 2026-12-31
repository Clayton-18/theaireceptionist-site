{const D=document,q=(s,r=D)=>[...r.querySelectorAll(s)],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const seen=(els,fn,o={rootMargin:'0px 0px -12% 0px'})=>{const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting||e.boundingClientRect.bottom<0){io.unobserve(e.target);fn(e.target)}}),o);els.forEach(e=>io.observe(e))};
// call rules: on wide screens one panel shows the picture for the step being read
const pan=D.querySelector('.pan');if(pan){const li=q('.flow li'),vs=li.map(e=>{const v=e.querySelector('.v').cloneNode(true);pan.append(v);return v}),set=i=>{li.forEach((e,j)=>e.classList.toggle('on',i===j));vs.forEach((e,j)=>e.classList.toggle('on',i===j))};set(0);D.querySelector('.fl').classList.add('live');
const io=new IntersectionObserver(x=>x.forEach(e=>{if(e.isIntersecting)set(li.indexOf(e.target))}),{rootMargin:'-45% 0px -45% 0px'});li.forEach(e=>io.observe(e))}
if(!still){
const all=[];
q('.hd,.call h2,.calc .cb,.cost,.u,.guides>*,.row,.qa>div,.may dl>div,.scr').forEach(e=>{if(!e.closest('.art')){if(!e.matches('.scr'))e.classList.add('rv');all.push(e)}});
seen(all,e=>e.classList.add('in'));
// count up the penalty figures
seen(q('.big strong'),e=>{const n=+e.textContent.replace(/\D/g,''),t0=performance.now(),f=t=>{const k=Math.min(1,(t-t0)/1300);e.textContent='$'+Math.round(n*(1-(1-k)**4)).toLocaleString('en-US');if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)});
// hero: phone rings, AI answers, message arrives
const ring=D.querySelector('.ring'),note=D.querySelector('.note');
if(ring){setTimeout(()=>ring.classList.add('sw'),4100);setTimeout(()=>{ring.querySelector('span').innerHTML='<b>AI picked up</b>Taking a message';ring.classList.add('ok');ring.classList.remove('sw')},4350);setTimeout(()=>note.classList.add('in'),5700)}
// sample call types itself out, with the matching step lit up
const chat=D.querySelector('.chat');
if(chat){const p=q('p',chat),st=q('.steps li'),b=D.createElement('button');b.type='button';b.className='again';b.textContent='Play again';chat.append(b);
const wait=ms=>new Promise(r=>setTimeout(r,ms)),lit=i=>st.forEach((e,j)=>e.classList.toggle('on',i===j));
const play=async()=>{b.classList.remove('in');p.forEach((e,i)=>{e.classList.toggle('in',i<2);e.classList.remove('ty')});lit(1);await wait(1100);
for(let i=2;i<p.length;i++){lit(i<3?1:2);p[i].classList.add('ty');await wait(550+Math.min(900,p[i].textContent.length*9));p[i].classList.add('in');p[i].classList.remove('ty');await wait(650)}
lit(3);b.classList.add('in')};
b.addEventListener('click',play);seen([chat],play,{threshold:.35})}
}}
