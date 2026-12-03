const theme=document.querySelector('#theme');
try{const saved=localStorage.getItem('aurapilot-theme');if([...theme.options].some(o=>o.value===saved))theme.value=saved;}catch{}
function setTheme(){document.documentElement.dataset.theme=theme.value;}
setTheme();
theme.addEventListener('change',()=>{setTheme();try{localStorage.setItem('aurapilot-theme',theme.value);}catch{}});
const progress=document.querySelector('.progress');
function measure(){const span=document.documentElement.scrollHeight-innerHeight;progress.style.setProperty('--progress',span>0?Math.min(100,Math.max(0,scrollY/span*100))+'%':'0%');}
addEventListener('scroll',measure,{passive:true});
new ResizeObserver(measure).observe(document.body);
measure();
const dialog=document.querySelector('.viewer');
const preview=dialog.querySelector('img');
document.querySelectorAll('a[data-photo]').forEach(a=>a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();preview.src=a.href;preview.alt=a.querySelector('img').alt;dialog.showModal();}));
dialog.querySelector('button').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>preview.removeAttribute('src'));