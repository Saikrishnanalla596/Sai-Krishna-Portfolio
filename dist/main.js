const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)]
const slides=[['Pump inspection',$('#desc').textContent],['Gearbox maintenance','I troubleshoot mechanical systems to improve reliability.'],['Suspension analysis','I studied ride comfort using a quarter-car model.']]
let index=0,start
function slide(d){
 index=(index+d+3)%3
 all('.art').forEach((el,i)=>el.classList.toggle('active',index===i))
 $('#num').textContent='0'+(index+1)+' / 03'
 $('#label').textContent=slides[index][0]
 $('#desc').textContent=slides[index][1]
 $('.track div').style.width=[30,66,100][index]+'%'
}
all('.rail button').forEach((b,i)=>b.onclick=()=>slide(i?1:-1))
$('.rail').onkeydown=e=>{if(e.key.startsWith('Arrow'))slide(e.key==='ArrowLeft'?-1:1)}
$('.stage').ontouchstart=e=>start=e.touches[0].clientX
$('.stage').ontouchend=e=>{let d=start-e.changedTouches[0].clientX;if(Math.abs(d)>55)slide(Math.sign(d))}
const skills=[['Inspection','Pumps, motors, compressors, valves and gearboxes. I check equipment condition and record changes for maintenance planning.'],['Reliability','Preventive and predictive maintenance, breakdown troubleshooting, root cause analysis and corrective actions.'],['Operations','Shutdown planning, spare parts coordination, GMP compliance and safe work permits.'],['CAD & tools','AutoCAD, SOLIDWORKS, 3D modelling and drafting. Excel, Word and PowerPoint for reporting.']]
for(let group of ['tabs','pins'])skills.slice(0,group==='tabs'?4:3).forEach(([title,copy],i)=>{
 let b=document.createElement('button'); b.textContent=group==='tabs'?title:i+1;b.setAttribute('aria-label',title)
 b.onclick=()=>{all('#pins button,#tabs button').forEach(el=>{el.classList.toggle('on',el.ariaLabel===title);el.setAttribute('aria-pressed',el.ariaLabel===title)});$('#skill').textContent=copy}
 $('#'+group).append(b)
})
$('#tabs button').click()
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#email').textContent);$('#copy').textContent='Copied'}catch{$('#copy').textContent='Select email to copy'}}
$('form').onsubmit=e=>{e.preventDefault();let [name,email,subject,msg]=[...e.target.elements].map(el=>el.value);location.href=$('#email').href+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(msg+'\n\n'+name+'\n'+email)}
const settings=[['Spring stiffness','kN/m',10,40,20,1],['Damping','N·s/m',500,4000,1500,100],['Sprung mass','kg',180,500,300,10],['Bump height','mm',10,80,45,5],['Speed','×',.25,2,1,.25]]
settings.forEach(([title,u,min,max,v,step],i)=>{
 let l=document.createElement('label');l.innerHTML=title+' · <output></output><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'">';$('#ranges').append(l)
 let r=l.lastChild;r.oninput=()=>{l.firstElementChild.textContent=r.value+' '+u;settings[i][4]=+r.value};r.oninput()
})
let t,x,y,v,w,road,points,run=false,prev
function draw(){
 let a=70-x*650,b=190-y*650
 $('#body').setAttribute('y',a-36);$('#wheel').setAttribute('cy',b)
 $('#spring').setAttribute('d','M47 '+a+Array.from({length:11},(_,i)=>'L'+(i%2?34:60)+' '+(a+(b-a)*(i+1)/12)).join('')+'L47 '+b+'H100')
 $('#damper').setAttribute('d','M100 '+a+'V'+b+'m-6 -50h12v42H94Z')
 $('#road').setAttribute('transform','translate(0 '+(-road*650)+')')
 $('#plot').setAttribute('points',points.join(' '));$('#reading').textContent=t.toFixed(2)+' s  ·  '+(x*1000).toFixed(1)+' mm'
}
function reset(){run=false;t=x=y=v=w=road=0;points=[];$('#play').textContent='Run simulation';draw()}
function frame(now){
 if(!run)return
 let [k,c,m,h,s]=settings.map(r=>r[4]), n=Math.round(Math.min(60,now-prev)*s);prev=now
 for(let j=0;j<n&&t<4;j++){
 road=t>.25&&t<.55?h*.001*Math.sin(Math.PI*(t-.25)/.3)**2:0
 let f=k*1000*(y-x)+c*(w-v)
 v+=.001*f/m;w+=.001*(190000*(road-y)-f)/40;x+=v*.001;y+=w*.001;t+=.001
 }
 points.push((170+t*60)+','+(140-x*580));draw()
 if(t>=4){run=false;$('#play').textContent='Replay'}else requestAnimationFrame(frame)
}
$('#play').onclick=()=>{if(t>=4)reset();run=!run;$('#play').textContent=run?'Pause':'Resume';prev=performance.now();if(run)requestAnimationFrame(frame)}
$('#reset').onclick=reset;reset()
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('reveal');observer.unobserve(e.target)}}))
all('section').forEach(s=>observer.observe(s))
$('.stage').onpointermove=e=>{if(e.pointerType==='mouse'){e.currentTarget.style.setProperty('--dx',(e.clientX/innerWidth-1)*7+'px');e.currentTarget.style.setProperty('--dy',(e.clientY/innerHeight-1)*6+'px')}}
