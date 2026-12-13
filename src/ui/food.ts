// @ts-nocheck — portado do protótipo; tipagem frouxa de propósito.
// Aba de alimentação: cardápio do dia, ilustrações dos pratos e modo preparo.
import meals from '../data/meals.json';
const {FD,DI,MEALS,MENU,FNOTES}=meals as any;
const $=(s)=>document.querySelector(s);
const fmtk=n=>n.toLocaleString('pt-BR');
let env;
export function initFood(e){env=e;
const MAC=id=>{const D=DI[id];if(D.free)return D.est;const r=[0,0,0,0];for(const [f,g] of D.ing){const v=FD[f];for(let i=0;i<4;i++)r[i]+=v[i]*g/100}return r.map(x=>Math.round(x))};
const COUNT={};MENU.flat().forEach(id=>COUNT[id]=(COUNT[id]||0)+1);

/* ilustrações dos pratos (desenhadas aqui, não são fotos) */
function rng(seed){let s=seed%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647}
const hs=t=>[...t].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7)>>>0;
function comp(t,x,y,w,h){const r=rng(hs(t)+x*7+y*13);let o='';const cx=x+w/2,cy=y+h/2;const R=(a,b)=>a+(b-a)*r();
 const scat=(n,fn)=>{for(let i=0;i<n;i++)o+=fn(R(x+2,x+w-2),R(y+2,y+h-2),i)};
 const bed=(f,s)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w,h)*.22}" fill="${f}" stroke="${s}" stroke-width=".5"/>`;
 switch(t){
 case 'arroz':o+=bed('#f6f2e8','#e4dccb');scat(w*h/14,(a,b)=>`<ellipse cx="${a}" cy="${b}" rx="1.1" ry=".5" transform="rotate(${R(0,180)} ${a} ${b})" fill="#fffdf7" stroke="#d9d1bf" stroke-width=".18"/>`);break;
 case 'feijao':o+=bed('#6e412b','#55301f');scat(w*h/22,(a,b)=>`<ellipse cx="${a}" cy="${b}" rx="1.7" ry="1.05" transform="rotate(${R(0,180)} ${a} ${b})" fill="#4a2618"/><ellipse cx="${a-.4}" cy="${b-.3}" rx=".5" ry=".25" fill="#8a5a40"/>`);break;
 case 'frango':{const n=Math.floor(w/9),m=Math.floor(h/9);for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=x+1+i*(w/n)+R(-.6,.6),b=y+1+j*(h/m)+R(-.6,.6),s=w/n-2;
  o+=`<rect x="${a}" y="${b}" width="${s}" height="${s*.9}" rx="1.6" fill="${r()<.5?'#e3b77a':'#ebc68f'}" stroke="#b9854a" stroke-width=".3"/><path d="M${a+1.5} ${b+s*.3}h${s-3}M${a+1.5} ${b+s*.6}h${s-3}" stroke="#a86f35" stroke-width=".7" stroke-linecap="round"/>`}}break;
 case 'patinho':o+=bed('#7b4b2e','#603820');scat(w*h/6,(a,b)=>`<circle cx="${a}" cy="${b}" r="${R(.7,1.6)}" fill="${r()<.5?'#5d341f':'#946140'}"/>`);scat(w*h/40,(a,b)=>`<circle cx="${a}" cy="${b}" r=".6" fill="#5c9a3e"/>`);scat(w*h/60,(a,b)=>`<circle cx="${a}" cy="${b}" r="1.1" fill="#c8412e"/>`);break;
 case 'tilapia':for(let i=0;i<2;i++){const a=x+2+i*(w/2-1),b=y+3+i*3;o+=`<path d="M${a} ${b+h*.35}c${w*.1} ${-h*.35} ${w*.35} ${-h*.3} ${w*.44} ${-h*.05}c${-w*.02} ${h*.3} ${-w*.3} ${h*.45} ${-w*.44} ${h*.05}z" fill="#f4e7d1" stroke="#d6ac70" stroke-width="1"/>`}
  o+=`<circle cx="${x+w-7}" cy="${y+h-7}" r="5" fill="#f3d64a" stroke="#d9b62a" stroke-width=".6"/><path d="M${x+w-7} ${y+h-12}v10M${x+w-12} ${y+h-7}h10" stroke="#fff6bf" stroke-width=".6"/>`;break;
 case 'sobrecoxa':for(let i=0;i<2;i++){const a=x+w*.27+i*w*.44,b=cy+(i?3:-3);o+=`<ellipse cx="${a}" cy="${b}" rx="${w*.23}" ry="${h*.33}" fill="#c27f35" stroke="#8f5620" stroke-width=".8"/><ellipse cx="${a-1}" cy="${b-2}" rx="${w*.12}" ry="${h*.14}" fill="#d9a04f"/>`}scat(14,(a,b)=>`<circle cx="${a}" cy="${b}" r=".7" fill="#e7b83a"/>`);break;
 case 'batata':{const n=Math.floor(w*h/40);for(let i=0;i<n;i++){const a=R(x+1,x+w-7),b=R(y+1,y+h-7);o+=`<rect x="${a}" y="${b}" width="6" height="6" rx="1.2" fill="#e8812f" stroke="#c45f17" stroke-width=".4" transform="rotate(${R(-20,20)} ${a+3} ${b+3})"/><rect x="${a+1}" y="${b+1}" width="2.5" height="1.2" rx=".6" fill="#f6a865"/>`}}break;
 case 'mandioca':{const n=Math.floor(w*h/55);for(let i=0;i<n;i++){const a=R(x+2,x+w-14),b=R(y+2,y+h-5);o+=`<rect x="${a}" y="${b}" width="13" height="4.4" rx="2" fill="#f1e2ae" stroke="#cdb672" stroke-width=".4" transform="rotate(${R(-30,30)} ${a+6} ${b+2})"/>`}}break;
 case 'legumes':scat(w*h/60,(a,b)=>`<g><rect x="${a-.6}" y="${b}" width="1.2" height="3" fill="#8bb36a"/><circle cx="${a-1.3}" cy="${b-.3}" r="1.6" fill="#3f8a3a"/><circle cx="${a+1.3}" cy="${b-.3}" r="1.6" fill="#357d31"/><circle cx="${a}" cy="${b-1.5}" r="1.7" fill="#4a983f"/></g>`);
  scat(w*h/70,(a,b)=>`<circle cx="${a}" cy="${b}" r="2" fill="#f08a24" stroke="#d26c10" stroke-width=".4"/><circle cx="${a}" cy="${b}" r=".9" fill="#f7a957"/>`);
  scat(w*h/90,(a,b)=>`<path d="M${a-2} ${b}a2 2 0 0 0 4 0z" fill="#a8d07a" stroke="#6f9a3f" stroke-width=".4"/>`);break;
 case 'salada':scat(w*h/30,(a,b)=>`<ellipse cx="${a}" cy="${b}" rx="3.2" ry="1.6" transform="rotate(${R(0,180)} ${a} ${b})" fill="${r()<.5?'#6fb24b':'#4e9a3a'}"/>`);scat(w*h/110,(a,b)=>`<circle cx="${a}" cy="${b}" r="2.4" fill="#e2412f"/><circle cx="${a}" cy="${b}" r="1.3" fill="#f07a5e"/>`);break;
 case 'ovos':scat(w*h/18,(a,b)=>`<circle cx="${a}" cy="${b}" r="${R(2,3.6)}" fill="${r()<.5?'#f5cf4a':'#f8df7d'}" stroke="#e5b52a" stroke-width=".3"/>`);scat(6,(a,b)=>`<circle cx="${a}" cy="${b}" r=".5" fill="#4f9a3a"/>`);break;
 case 'pao':o+=`<ellipse cx="${cx}" cy="${cy}" rx="${w/2}" ry="${h/2.2}" fill="#d49449" stroke="#a96a2a" stroke-width=".7"/><ellipse cx="${cx-2}" cy="${cy-1.5}" rx="${w/3}" ry="${h/4.5}" fill="#e3ad66"/><path d="M${cx-w*.3} ${cy+1}q${w*.3} ${-h*.25} ${w*.6} 0" stroke="#f3d29b" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;break;
 case 'mamao':for(let i=0;i<3;i++){const a=x+3+i*(w/3.2),b=y+2;o+=`<path d="M${a} ${b+h-4}q${w*.13} ${-h*1.05} ${w*.26} 0q${-w*.13} ${-h*.5} ${-w*.26} 0z" fill="#f08a3c" stroke="#d66a1e" stroke-width=".5"/>`;for(let k=0;k<3;k++)o+=`<circle cx="${a+w*.11+k*1.6}" cy="${b+h-8-k*.5}" r=".7" fill="#2b2620"/>`}break;
 case 'panqueca':for(let i=2;i>=0;i--)o+=`<ellipse cx="${cx}" cy="${cy+i*2}" rx="${w/2.1}" ry="${h/2.5}" fill="${i?'#b97a38':'#d39a52'}" stroke="#94591f" stroke-width=".5"/>`;
  scat(6,(a,b)=>`<circle cx="${(a+cx)/2}" cy="${(b+cy)/2-2}" r="3" fill="#f6e9b3" stroke="#e0cd82" stroke-width=".4"/><circle cx="${(a+cx)/2}" cy="${(b+cy)/2-2}" r=".6" fill="#c9b36a"/>`);break;
 case 'iogurte':o+=`<circle cx="${cx}" cy="${cy}" r="${Math.min(w,h)/2}" fill="#ffffff" stroke="#d7d3ca" stroke-width="1"/><circle cx="${cx}" cy="${cy}" r="${Math.min(w,h)/2-2.5}" fill="#f4f0e6"/>`;scat(5,(a,b)=>`<circle cx="${(a+cx*2)/3}" cy="${(b+cy*2)/3}" r="1.8" fill="#f6e9b3" stroke="#e0cd82" stroke-width=".3"/>`);break;
 case 'banana':o+=`<path d="M${x+2} ${y+h*.3}q${w*.45} ${h*.9} ${w-4} ${-h*.05}q${-w*.45} ${h*.45} ${-(w-4)} ${h*.05}z" fill="#f2d14a" stroke="#c9a52c" stroke-width=".7"/><circle cx="${x+w-2.5}" cy="${y+h*.26}" r="1.1" fill="#5d4a22"/>`;break;
 case 'maca':o+=`<circle cx="${cx}" cy="${cy+1}" r="${Math.min(w,h)/2.2}" fill="#d13b2d" stroke="#a5261a" stroke-width=".6"/><ellipse cx="${cx-3}" cy="${cy-2}" rx="2.4" ry="3.6" fill="#e8705e" opacity=".7"/><path d="M${cx} ${cy-h*.38}l1 -3" stroke="#6b4a2a" stroke-width="1"/><ellipse cx="${cx+3}" cy="${cy-h*.42}" rx="3" ry="1.3" fill="#5ea13f" transform="rotate(-25 ${cx+3} ${cy-h*.42})"/>`;break;
 case 'ovoscoz':for(let i=0;i<3;i++){const a=x+w*(.2+i*.3),b=cy+(i%2?3:-2);o+=`<ellipse cx="${a}" cy="${b}" rx="${w*.15}" ry="${h*.3}" fill="#fbfaf5" stroke="#ddd8cc" stroke-width=".5"/><circle cx="${a}" cy="${b+1}" r="${w*.075}" fill="#f2c23a"/>`}break;
 case 'wrap':for(let i=0;i<2;i++){const b=y+i*(h/2)+2,L=w*.8,a=x+(i?w*.18:0);o+=`<rect x="${a}" y="${b}" width="${L}" height="${h/2-4}" rx="${h/4-2}" fill="#e7d0a1" stroke="#c7a466" stroke-width=".6"/><circle cx="${a+L-h/4+2}" cy="${b+h/4-2}" r="${h/4-3}" fill="#f0e0bd" stroke="#c7a466" stroke-width=".5"/><circle cx="${a+L-h/4+2}" cy="${b+h/4-2}" r="${h/4-6}" fill="#e3b77a"/><circle cx="${a+L-h/4+1}" cy="${b+h/4-3}" r="1.6" fill="#5ea13f"/><circle cx="${a+L-h/4+3.5}" cy="${b+h/4-1}" r="1.1" fill="#e2412f"/>`}break;
 case 'sanduiche':for(let i=0;i<2;i++){const a=x+i*w*.45,b=y+i*h*.22;o+=`<path d="M${a+2} ${b+h*.7}L${a+w*.5} ${b+2}L${a+w*.55} ${b+h*.72}z" fill="#c8955a" stroke="#9c6a32" stroke-width=".7"/><path d="M${a+5} ${b+h*.66}L${a+w*.49} ${b+7}L${a+w*.52} ${b+h*.68}z" fill="#ead2a9"/><path d="M${a+3} ${b+h*.72}L${a+w*.55} ${b+h*.74}" stroke="#5ea13f" stroke-width="1.8"/><path d="M${a+4} ${b+h*.76}L${a+w*.54} ${b+h*.78}" stroke="#e2c89a" stroke-width="1.5"/>`}break;
 case 'omelete':o+=`<path d="M${x} ${cy}a${w/2} ${h/2} 0 0 0 ${w} 0z" fill="#f2c94c" stroke="#d9a62a" stroke-width=".8"/><path d="M${x} ${cy}h${w}" stroke="#d9a62a" stroke-width="1"/>`;for(let i=0;i<12;i++){const a=R(x+6,x+w-6),b=R(cy+2,cy+h*.35);o+=`<circle cx="${a}" cy="${b}" r=".9" fill="${['#4f9a3a','#e2412f','#7fb04f'][i%3]}"/>`}break;
 case 'tapioca':o+=`<path d="M${x} ${cy}a${w/2} ${h/2} 0 0 1 ${w} 0z" fill="#fbf8ef" stroke="#e6dcc3" stroke-width=".8"/><path d="M${x+3} ${cy}q${w/2-3} 4 ${w-6} 0" fill="#e8bf7e" stroke="#f5d55a" stroke-width="1.4"/>`;scat(10,(a,b)=>`<circle cx="${a}" cy="${Math.min(b,cy-1)}" r=".45" fill="#e6dcc3"/>`);break;
 case 'livre':o+=`<text x="${cx}" y="${cy+2}" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="11" fill="#2f8f4e">LIVRE</text><path d="M${x+4} ${y+6}v${h-10}M${x+1.5} ${y+6}v8M${x+6.5} ${y+6}v8M${x+w-5} ${y+6}q3 6 0 14v${h-24}" stroke="#9aa0a8" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;break;
 }
 return `<g class="cp" data-t="${t}">${o}</g>`}
function artSVG(id){const D=DI[id];let bg='';
 if(D.c==='pote')bg=`<rect x="2" y="2" width="96" height="71" rx="10" fill="#e9edf0" stroke="#c4cbd1" stroke-width="1.2"/><rect x="5" y="5" width="90" height="65" rx="8" fill="#f8f9fa"/><path d="M49.5 7v61" stroke="#dfe3e7" stroke-width="1"/>`;
 else if(D.c==='prato')bg=`<ellipse cx="50" cy="38" rx="45" ry="35" fill="#fdfcf9" stroke="#e3ded3" stroke-width="1"/><ellipse cx="50" cy="38" rx="36" ry="27" fill="none" stroke="#efeae0" stroke-width="1"/>`;
 else bg=`<rect x="3" y="6" width="94" height="63" rx="9" fill="#d8b688"/><path d="M8 20h84M8 36h84M8 52h84" stroke="#c9a473" stroke-width=".6" opacity=".7"/>`;
 return `<svg viewBox="0 0 100 75" role="img" aria-label="Ilustração: ${D.n}"><ellipse cx="51" cy="73" rx="44" ry="2.4" fill="#000" opacity=".08"/>${bg}${D.art.map(a=>comp(...a)).join('')}</svg>`}

/* tela de alimentação */
function food(){
 const di=env.day(),ids=MENU[di],tot=[0,0,0,0];ids.forEach(id=>MAC(id).forEach((v,i)=>tot[i]+=v));
 const dt=env.date(),note=FNOTES[env.iso(dt)],tr=env.train(di);
 const bar=(l,v,goal,u,c)=>`<div class="stat"><span>${l}</span><b>${fmtk(v)}<small> ${u}</small></b>${goal?`<i><em style="width:${Math.min(100,v/goal*100)}%;background:${c}"></em></i><small>meta ${fmtk(goal)} ${u}</small>`:''}</div>`;
 $('#fsum').innerHTML=`<div class="fh"><h2>${env.dayName(di)} ${env.dm(dt)} · cardápio</h2><p>Dia de ${tr.t.toLowerCase()}${ids.includes('LIVRE')?' · inclui a refeição livre (estimada)':''}${note?'<br><b>'+note+'</b>':''}</p></div>
 <div class="stats">${bar('Calorias',tot[0],2000,'kcal','#2f8f4e')}${bar('Proteína',tot[1],160,'g','#e0402a')}${bar('Carbo',tot[2],0,'g')}${bar('Gordura',tot[3],0,'g')}</div>`;
 $('#meals').innerHTML=ids.map((id,k)=>{const D=DI[id],m=MAC(id);
  return`<button class="meal" data-id="${id}"><span class="art">${artSVG(id)}<small>ilustração</small></span><span class="mb"><span class="ml">${MEALS[k]}${D.c==='pote'?' · marmita':''}</span><span class="mn">${D.n}</span>
  <span class="mm"><span><b>${m[0]}</b> kcal</span><span><b>${m[1]}</b> g prot</span><span><b>${m[2]}</b> g carbo</span><span><b>${m[3]}</b> g gord</span></span><span class="go">${D.free?'Ver regras':'Como preparar'} →</span></span></button>`}).join('');
}
$('#meals').addEventListener('click',e=>{const b=e.target.closest('.meal');if(b)openSheet(b.dataset.id)});

/* modo preparo */
let P=null;
function openSheet(id){const D=DI[id],m=MAC(id),n=COUNT[id]||1;
 const sh=$('#sheet');P={id,i:0,t:0,play:true,mult:1,timer:null};
 const ingH=mult=>D.ing.map(([f,g,l,x])=>`<li><b>${Math.round(g*mult)} g</b><span>${l}${x?` <em>${mult>1&&x.startsWith('≈')?'≈ '+Math.round(parseInt(x.replace(/\D/g,''))*mult)+' g '+x.split(' ').pop():x}</em>`:''}</span></li>`).join('');
 $('#shbody').innerHTML=D.free?`<h2>${D.n}</h2><p class="rx">Estimativa: ~${D.est[0]} kcal · ${D.est[1]} g proteína</p><div class="big">${artSVG(id)}</div><ul class="rules">${D.rules.map(r=>`<li>${r}</li>`).join('')}</ul>`:
 `<h2>${D.n}</h2>
 <div class="mm big2"><span><b>${m[0]}</b> kcal</span><span><b>${m[1]}</b> g prot</span><span><b>${m[2]}</b> g carbo</span><span><b>${m[3]}</b> g gord</span></div>
 <div class="player"><div class="bars">${D.st.map(()=>'<i><em></em></i>').join('')}</div>
  <div class="big" id="pstage">${artSVG(id)}<span class="pill2" id="pnum"></span></div>
  <p class="stxt" id="stxt"></p>
  <div class="pc"><button id="pprev" aria-label="Passo anterior">◀</button><button id="pplay">Pausar</button><button id="pnext" aria-label="Próximo passo">▶</button><button id="ptimer" hidden></button></div></div>
 <div class="ingw"><div class="ingh"><h3>Ingredientes</h3><div class="seg" role="group" aria-label="Quantidade"><button data-m="1" aria-pressed="true">1 porção</button>${n>1?`<button data-m="${n}" aria-pressed="false">${n} porções (semana)</button>`:''}</div></div>
  <ul class="ing" id="ing">${ingH(1)}</ul><p class="ex">${D.ex}</p>${D.tip?`<p class="tip"><b>Dica:</b> ${D.tip}</p>`:''}
  <a class="yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent(D.yt)}" target="_blank" rel="noopener">Ver vídeos dessa receita no YouTube ↗</a></div>`;
 sh.hidden=false;document.body.style.overflow='hidden';$('#shclose').focus();
 if(D.free)return;
 $('#shbody .seg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const k=+b.dataset.m;$('#ing').innerHTML=ingH(k);$('#shbody .seg').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 $('#pprev').onclick=()=>go(P.i-1);$('#pnext').onclick=()=>go(P.i+1);
 $('#pplay').onclick=()=>{P.play=!P.play;if(P.play&&P.i===D.st.length-1&&P.t>=dur(P.i))go(0);$('#pplay').textContent=P.play?'Pausar':'Continuar'};
 $('#ptimer').onclick=()=>startTimer();
 go(0);last2=performance.now();requestAnimationFrame(tick)}
const dur=i=>{const s=DI[P.id].st[i][0];return 3.2+s.length*.045};
function go(i){const D=DI[P.id];P.i=Math.max(0,Math.min(D.st.length-1,i));P.t=0;const [txt,show,tm]=D.st[P.i];
 const seen=new Set();for(let k=0;k<=P.i;k++)D.st[k][1].forEach(x=>seen.add(x));
 document.querySelectorAll('#pstage .cp').forEach(g=>{const t=g.dataset.t;g.classList.toggle('off',!seen.has(t));g.classList.toggle('now',show.includes(t)&&P.i<D.st.length-1)});
 $('#stxt').textContent=txt;$('#pnum').textContent=`Passo ${P.i+1} de ${D.st.length}`;
 const tb=$('#ptimer');clearInterval(P.timer);P.timer=null;tb.hidden=!tm;if(tm)tb.textContent=`Timer de ${tm} min`;
 document.querySelectorAll('.bars em').forEach((e,k)=>e.style.width=k<P.i?'100%':'0%')}
function startTimer(){const tm=DI[P.id].st[P.i][2];let s=tm*60;const tb=$('#ptimer');P.play=false;$('#pplay').textContent='Continuar';clearInterval(P.timer);
 const show=()=>tb.textContent=s>0?`⏱ ${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`:'Pronto!';show();P.timer=setInterval(()=>{s--;show();if(s<=0)clearInterval(P.timer)},1000)}
let last2=0;
function tick(now){if(!P||$('#sheet').hidden)return;const dt=(now-last2)/1000;last2=now;const D=DI[P.id];
 if(P.play){P.t+=dt;const d=dur(P.i);const e=document.querySelectorAll('.bars em')[P.i];if(e)e.style.width=Math.min(100,P.t/d*100)+'%';
  if(P.t>=d){if(P.i<D.st.length-1)go(P.i+1);else{P.play=false;$('#pplay').textContent='Rever'}}}
 requestAnimationFrame(tick)}
function closeSheet(){$('#sheet').hidden=true;document.body.style.overflow='';if(P)clearInterval(P.timer);P=null}
$('#shclose').addEventListener('click',closeSheet);
$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)closeSheet()});

return {render:food,dayKcal:(di)=>MENU[di].reduce((a,id)=>a+MAC(id)[0],0)};
}
