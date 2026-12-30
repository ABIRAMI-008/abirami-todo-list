let tasks=[];
try{tasks=JSON.parse(localStorage.getItem('tasks'))||[]}catch{}
const $=id=>document.getElementById(id);
function render(){
  try{localStorage.setItem('tasks',JSON.stringify(tasks))}catch{}
  $('list').replaceChildren(...tasks.map((x,i)=>{
    const li=document.createElement('li'),c=document.createElement('input'),s=document.createElement('span'),d=document.createElement('button');
    c.type='checkbox';c.checked=x.done;c.onchange=()=>{x.done=c.checked;render()};
    s.textContent=x.text;s.className=x.done?'done':'';
    d.textContent='Delete';d.onclick=()=>{tasks.splice(i,1);render()};
    li.append(c,s,d);return li;
  }));
  $('left').textContent=tasks.filter(x=>!x.done).length+' tasks left';
}
$('f').onsubmit=e=>{e.preventDefault();const v=$('t').value.trim();if(v){tasks.push({text:v,done:false});$('t').value='';render()}};
render();
let view='all';
function filter(){[...$('list').children].forEach((li,i)=>li.hidden=view!=='all'&&tasks[i].done!==(view==='done'))}
new MutationObserver(filter).observe($('list'),{childList:true});
document.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{view=b.dataset.v;document.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x===b));filter()});
$('clear').onclick=()=>{tasks=tasks.filter(x=>!x.done);render()};
function stats(){
  const d=tasks.filter(x=>x.done).length;
  $('total').textContent=tasks.length;$('completed').textContent=d;$('pending').textContent=tasks.length-d;
  $('empty').hidden=tasks.length>0;
}
new MutationObserver(stats).observe($('list'),{childList:true});
stats();
