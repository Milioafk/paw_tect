'use strict';
const products=[['band','PAW BAND',49],['tag','PAW TAG',35],['neck','PAW NECK',59]];
const colors=['Electric Blue','Urban Cyan','Fire Energy','Arctic White','Violet Noir','Dorado Premium'];
const tones=[['#071426','#14355a','#ecfaff'],['#0b1b20','#154547','#d5fffa'],['#300e23','#692132','#fff4df'],['#ecf3f8','#d2e0ea','#102c47'],['#170f25','#392346','#f7edff'],['#241c16','#57422b','#fff3cb']];
const files=['index','precios','bolsa'],q=new URLSearchParams(location.search),page=Number(document.body.dataset.page),app=document.querySelector('#app'),statusEl=document.querySelector('#status');
const index=(v,max)=>Number.isInteger(Number(v))&&Number(v)>=0&&Number(v)<max?Number(v):0;
let p=index(q.get('p'),3),c=index(q.get('c'),6);
function read(k,f){try{return JSON.parse(localStorage.getItem('pt-demo-'+k))??f}catch{return f}}
function write(k,v){localStorage.setItem('pt-demo-'+k,JSON.stringify(v))}
let bag=read('bag',[]);if(!Array.isArray(bag))bag=[];bag=bag.filter(v=>Array.isArray(v)&&v.length===3&&products[v[0]]&&colors[v[1]]&&Number.isInteger(v[2])&&v[2]>0&&v[2]<=99);
function url(n){return files[n]+'.html?p='+p+'&c='+c}
function opts(values){return values.map((v,i)=>'<option value="'+i+'">'+v+'</option>').join('')}
const theme=document.querySelector('#theme');theme.innerHTML=opts(colors);theme.value=index(read('theme',0),6);
function paint(){tones[Number(theme.value)].forEach((v,i)=>document.documentElement.style.setProperty(['--ground','--surface','--ink'][i],v))}
theme.onchange=()=>{paint();write('theme',Number(theme.value))};paint();
function render(){document.querySelectorAll('[data-link]').forEach(a=>a.href=url(Number(a.dataset.link)));const item=products[p];
if(page===0){
const finishes=['#0577ed','#00d9df','#ff6945','#e8f0f8','#9672ec','#d5b16e'];
document.body.classList.toggle('frost',c===3);
document.body.style.setProperty('--accent',finishes[c]);
document.body.style.setProperty('--scene','url(/coleccion/assets/bg-'+item[0]+'.jpg)');
app.innerHTML='<div class="layout"><section class="copy"><small>TECNOLOGÍA PARA TU SEGURIDAD</small><h2>Tu voz importa.<br><em>Tu seguridad</em> también.</h2><p>Accesorios con identidad propia que te conectan con herramientas de seguridad y bienestar escolar.</p></section><div class="stage"><img id="photo"></div><section class="offer"><small>COLECCIÓN DE ACCESORIOS</small><h1>'+item[1]+'</h1><p>'+['Silicona flexible · placa QR','Metal grafito · enganche urbano','Tejido resistente · cierre metálico'][p]+'</p><div class="rail"></div><p>Acabado · <output>'+colors[c]+'</output></p><div class="chips"></div><p>S/ '+item[2]+' · Precio de muestra</p><div class="buy"><button id="add">Añadir a mi bolsa ↗</button><button id="share">Compartir</button></div></section></div>';
const photo=document.querySelector('#photo');photo.src='/coleccion/assets/product-'+item[0]+'.png';photo.alt=item[1]+' · '+colors[c];
photo.style.filter=c===3?'url(#hielo) drop-shadow(0 20px 18px #29435844)':'hue-rotate('+([216,184,12,205,267,43][c]-[216,184,267][p])+'deg)';
products.forEach(([id,name],i)=>{const b=document.createElement('button');b.innerHTML='<img alt="" src="/coleccion/assets/product-'+id+'.png">'+name;b.setAttribute('aria-pressed',i===p);b.onclick=()=>{p=i;c=[0,1,4][i];update();document.querySelectorAll('.rail button')[i].focus()};document.querySelector('.rail').append(b)});
colors.forEach((name,i)=>{const b=document.createElement('button');b.title=name;b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',c===i);b.style.background=finishes[i];b.onclick=()=>{c=i;update();document.querySelectorAll('.chips button')[i].focus()};document.querySelector('.chips').append(b)});
document.querySelector('#add').onclick=()=>{let row=bag.find(v=>v[0]===p&&v[1]===c);if(row)row[2]=Math.min(99,row[2]+1);else bag.push([p,c,1]);write('bag',bag);statusEl.textContent=item[1]+' · '+colors[c]+' en tu bolsa.'};document.querySelector('#share').onclick=async()=>{let link=new URL(url(0),location.href).href;try{await navigator.clipboard.writeText(link);statusEl.textContent='Enlace copiado.'}catch{statusEl.textContent=link}}}
if(page===1){app.innerHTML='<p>Precios de muestra en soles.</p><ul>'+products.map((v,i)=>'<li><b>'+v[1]+'</b> · S/ '+v[2]+' · <a href="index.html?p='+i+'&c='+c+'">Elegir en '+colors[c]+'</a></li>').join('')+'</ul>'}
if(page===2){app.innerHTML='<p>Selección de demostración en este navegador.</p><ul>'+bag.map(([i,k,n],j)=>'<li><b>'+products[i][1]+'</b> · '+colors[k]+' · '+n+' ud. · S/ '+products[i][2]*n+' <button data-at="'+j+'" data-d="-1" aria-label="Quitar una unidad">−</button> <button data-at="'+j+'" data-d="1" aria-label="Añadir una unidad">+</button></li>').join('')+'</ul><h2>Total S/ '+bag.reduce((a,[i,k,n])=>a+products[i][2]*n,0)+'</h2><a href="'+url(0)+'">Seguir explorando</a>';app.querySelectorAll('[data-at]').forEach(b=>b.onclick=()=>{let j=Number(b.dataset.at);bag[j][2]=Math.min(99,bag[j][2]+Number(b.dataset.d));if(!bag[j][2])bag.splice(j,1);write('bag',bag);render()})}}
function update(){history.replaceState(null,'',url(page));statusEl.textContent='';render()}render();