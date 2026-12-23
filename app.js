// La app del jugador: dibujo en canvas (para el 3D), versión que funciona y taller para armarla
const AppKit=(()=>{
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),IMG={};
const def=()=>({biz:0,name:'',slug:'',ext:0,ssl:null,col:0,font:0,round:1,phr:null,tone:0,tools:[],feat:[],grid:0,data:[]});
const nom=a=>a.name.trim()||BIZ[a.biz].d,slug=a=>(a.slug||nom(a)).toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g,'').slice(0,24)||'miapp',dom=a=>slug(a)+EXT[a.ext],cop=n=>'$'+String(n).replace(/\B(?=(\d{3})+$)/g,'.');
const FN=['"Lilita One","Arial Black",sans-serif','Nunito,system-ui,sans-serif','Georgia,serif'];
const rr=(q,x,y,w,h,r,c)=>{q.fillStyle=c;q.beginPath();q.roundRect(x,y,w,h,r);q.fill()};
const txt=(q,s,x,y,w,px,c,f,al='left')=>{q.fillStyle=c;q.textAlign=al;q.textBaseline='middle';do q.font=`${f===FN[0]?'':'900 '}${px}px ${f}`;while(q.measureText(s).width>w&&--px>9);q.fillText(s,x,y)};
const pic=(q,k,x,y,s)=>{if(IMG[k])q.drawImage(IMG[k],x,y,s,s);else rr(q,x+s*.2,y+s*.2,s*.6,s*.6,s*.2,'#ffc531')};
// Pantalla de celular, base 560 x 1052
const draw=(q,W,H,a,o={})=>{const k=W/560;q.save();q.scale(k,k);H/=k;const c=COL[a.col],f=FN[a.font],B=BIZ[a.biz],r=a.round?26:4;q.fillStyle='#fff';q.fillRect(0,0,560,H);
 rr(q,18,18,524,56,28,'#eef1f7');const ok=a.ssl===1;txt(q,(a.ssl===null?'':ok?'https://':'No es seguro  ')+dom(a),62,47,460,25,a.ssl===0?'#a92516':'#1d2543',FN[1]);rr(q,34,38,16,16,4,ok?'#11703a':a.ssl===0?'#a92516':'#8a96b6');if(ok){q.strokeStyle='#11703a';q.lineWidth=4;q.beginPath();q.arc(42,38,6,Math.PI,0);q.stroke()}
 q.fillStyle=c;q.fillRect(0,92,560,190);txt(q,nom(a),280,160,510,62,'#fff',f,'center');txt(q,a.phr==null?B.n:PHR[a.phr],280,228,510,27,'#fff',FN[1],'center');
 let y=306;if(a.feat.includes(1)){rr(q,24,y,512,58,r,'#eef1f7');txt(q,'Buscar…',50,y+30,300,25,'#55607f',FN[1]);y+=76}
 if(a.grid){B.p.forEach((p,i)=>{const x=24+(i%2)*264,yy=y+Math.floor(i/2)*262;rr(q,x,yy,248,248,r,'#f3f5fa');pic(q,p[2],x+54,yy+4,140);txt(q,p[0],x+124,yy+164,226,26,'#1d2543',FN[1],'center');txt(q,o.neg?'-'+cop(p[1]):cop(p[1]),x+124,yy+206,226,26,c,FN[1],'center')});y+=524}
 else{B.p.forEach((p,i)=>{rr(q,24,y,512,136,r,'#f3f5fa');pic(q,p[2],36,y+6,124);txt(q,p[0],176,y+46,250,29,'#1d2543',FN[1]);txt(q,o.neg?'-'+cop(p[1]):cop(p[1]),176,y+90,200,27,c,FN[1]);rr(q,440,y+38,72,60,r,c);txt(q,'+',476,y+68,60,40,'#fff',FN[1],'center');if(a.feat.includes(2)){q.fillStyle='#e8503a';q.beginPath();q.arc(505,y+18,9,0,7);q.fill()}y+=150})}
 if(a.feat.includes(0)||o.total){txt(q,'Total',30,y+26,200,30,'#1d2543',FN[1]);txt(q,o.neg?'-$9.500':'$0',530,y+26,220,32,o.neg?'#a92516':'#1d2543',FN[1],'right');y+=54}
 if(!o.nob){rr(q,24,H-104,a.tools.length?400:512,80,r,c);txt(q,'Pedir ahora',a.tools.length?224:280,H-63,380,34,'#fff',f,'center')}
 if(a.tools.length){q.fillStyle='#ffc531';q.beginPath();q.arc(488,H-64,42,0,7);q.fill();rr(q,464,H-80,48,30,10,'#1d2543');q.fillStyle='#6df3ff';q.fillRect(474,H-71,8,12);q.fillRect(494,H-71,8,12)}
 if(o.cap){rr(q,60,H*.42,440,110,24,'#a92516');txt(q,o.cap,280,H*.42+56,400,40,'#fff',FN[1],'center')}q.restore()};
const bill=(q,W,H,a)=>{q.fillStyle=COL[a.col];q.fillRect(0,0,W,H);txt(q,nom(a),W/2,H*.2,W*.9,86,'#fff',FN[a.font],'center');BIZ[a.biz].p.forEach((p,i)=>{rr(q,28+i*214,H*.35,196,196,30,'#fff');pic(q,p[2],36+i*214,H*.35+8,180)});txt(q,dom(a),W/2,H*.9,W*.86,46,'#fff',FN[1],'center')};
/* Pasos del taller. Devuelve html, si se puede seguir y el comentario de Bit */
const pick=(k,ls,cur)=>`<div class="ops dos">${ls.map((t,i)=>`<button data-a="opt" data-k="${k}" data-i="${i}" aria-pressed="${cur===i}" class="${cur===i?'on':''}">${t}</button>`).join('')}</div>`;
const many=(k,ls,cur)=>`<div class="ops">${ls.map((t,i)=>`<button data-a="tog" data-k="${k}" data-i="${i}" aria-pressed="${cur.includes(i)}" class="ck ${cur.includes(i)?'on':''}">${t}</button>`).join('')}</div>`;
const inp=(id,l,v,ph,n)=>`<label class="lb" for="${id}">${l}</label><input class="tx" id="${id}" maxlength="${n}" autocomplete="off" value="${esc(v)}" placeholder="${esc(ph)}">`;
const step=(i,a)=>{let h='',ok=true,s='';
 if(i===0){h=pick('biz',BIZ.map(b=>b.n),a.biz)+inp('anom','¿Cómo se llama tu negocio?',a.name,BIZ[a.biz].d,22);s='Lo que ves es el frontend. La cocina de esta app, el backend, es de mentiras: los productos y precios son de ejemplo.'}
 if(i===1){h=inp('aslug','Escribe el nombre de tu dominio',a.slug,slug(a),24)+pick('ext',EXT,a.ext);s=`Tu dirección sería <b id="domv">${dom(a)}</b>. Los dominios no llevan espacios ni tildes en este ejercicio, y antes de usar uno hay que revisar si está libre.`}
 if(i===2){h=pick('ssl',['Sin certificado','Con certificado SSL'],a.ssl);ok=a.ssl===1;s=a.ssl===0?'Mira arriba: el navegador avisa «No es seguro». Así nadie te va a dejar sus datos. Prueba la otra opción.':ok?'Ahora la dirección empieza por https:// y los datos viajan en sobre sellado.':'Prueba las dos opciones y mira qué cambia en la barra de dirección.'}
 if(i===3){h=`<p class="lb">Color</p><div class="sw" style="justify-content:flex-start">${COL.map((c,j)=>`<button data-a="opt" data-k="col" data-i="${j}" aria-pressed="${a.col===j}" aria-label="Color ${j+1}" style="background:${c}"></button>`).join('')}</div><p class="lb">Letra</p>${pick('font',FONT.map(f=>f[0]),a.font)}<p class="lb">Botones</p>${pick('round',['Rectos','Redondos'],a.round)}`;s='Escogí colores oscuros a propósito: con letra blanca encima se leen bien. Eso es accesibilidad.'}
 if(i===4){h=`<div class="ops">${PHR.map((t,j)=>`<button data-a="opt" data-k="phr" data-i="${j}" aria-pressed="${a.phr===j}" class="${a.phr===j?(j===2?'no':'on'):''}">${t}</button>`).join('')}</div>`;ok=a.phr===0||a.phr===1;s=a.phr===2?'¡Pillada! Nadie te dio ese dato: la IA lo inventó para sonar bien. Si lo publicas, le mientes a tus clientes. Elige otra.':ok?'Bien. Esa frase no promete nada falso.':'Lee con calma: ¿cuál tiene un dato que nadie puede comprobar?'}
 if(i===5){h=pick('tone',TONE.map(t=>t[0]),a.tone)+`<div class="chat"><p class="bot">${TONE[a.tone][1]}</p></div>`;s='Ese tono es una instrucción permanente: el asistente la recuerda en cada conversación. Aquí las respuestas ya están escritas; en una app real las daría un modelo de IA.'}
 if(i===6){h=many('tools',TOOLS,a.tools);const bad=a.tools.includes(3);ok=a.tools.length>0&&!bad;s=bad?'¡Cuidado! Un asistente que habla con desconocidos no debería poder borrar todo. Quita ese permiso.':ok?'Bien: tiene herramientas útiles y ningún permiso peligroso.':'Sin herramientas solo sabe saludar. Dale al menos una.'}
 if(i===7){h=many('feat',FEAT,a.feat);ok=a.feat.length>0;s=ok?'Estas funciones sirven de verdad: pruébalas con el botón «Probar mi app».':'Elige al menos una función. En la vida real las pides de a una y las pruebas.'}
 if(i===8){h=pick('grid',['Versión principal: lista','Rama de prueba: cuadrícula'],a.grid);s=a.grid?'Estás viendo la rama. Si te gusta, sigue y quedará unida a tu versión. Si no, vuelve a la lista.':'Mira la otra opción sin miedo: la versión principal no se pierde.'}
 if(i===9){h=many('data',DATA,a.data);const bad=a.data.some(d=>d>1);ok=a.data.length>0&&!bad;s=bad?`Para un pedido no necesitas ${a.data.includes(2)?'la cédula':'la fecha de nacimiento'}. El dato que no pides no se te puede filtrar.`:ok?'Justo lo necesario para atender el pedido.':'Elige qué dato te hace falta para poder responderle al cliente.'}
 return {h,ok,s}};
/* App que funciona. d = estado de la prueba */
const demo=(a,d)=>{const B=BIZ[a.biz],n=d.c.reduce((x,y)=>x+y,0),tot=B.p.reduce((s,p,i)=>s+p[1]*d.c[i],0),im=k=>IMG[k]?`<img alt="" src="${IMG[k].toDataURL()}">`:'<i></i>';
 return `<div class="live" style="--c:${COL[a.col]};--f:${esc(FN[a.font]).replace(/&#34;/g,"'")};--r:${a.round?18:3}px"><div class="url ${a.ssl===0?'bad':''}">${a.ssl===1?'https://':''}${dom(a)}</div><header><strong>${esc(nom(a))}</strong><span>${a.phr==null?B.n:PHR[a.phr]}</span></header>
 ${d.s==='form'?`<div class="lf"><b>Tu pedido: ${n} ${n===1?'producto':'productos'}${a.feat.includes(0)?`, ${cop(tot)}`:''}</b>${(a.data.length?a.data:[0]).map(k=>`<label for="dd${k}">${DATA[k]}</label><input class="tx" id="dd${k}" autocomplete="off">`).join('')}<p id="derr" role="status"></p><button class="lb1" data-a="dsend">Enviar pedido</button><button class="lb2" data-a="dback">Volver</button></div>`
 :d.s==='ok'?`<div class="lf"><b style="font-size:22px">¡Pedido recibido!</b><p>En una app real, el backend lo guardaría en la base de datos. Aquí no se envió ni se guardó nada.</p><button class="lb1" data-a="dback">Hacer otro pedido</button></div>`
 :`<div class="lb0">${a.feat.includes(1)?'<input class="tx" id="dq" type="search" placeholder="Buscar…" aria-label="Buscar productos" autocomplete="off">':''}<div class="${a.grid?'g2':''}" id="dl">${B.p.map((p,i)=>`<div class="pi" data-n="${p[0].toLowerCase()}">${im(p[2])}<div><b>${p[0]}</b><span>${cop(p[1])}</span></div><div class="pb">${a.feat.includes(2)?`<button data-a="dfav" data-i="${i}" aria-pressed="${!!d.f[i]}" aria-label="Favorito: ${p[0]}" class="hv"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21S2.500 15 2.500 8.500C2.500 5.500 4.800 3.500 7.300 3.500 9.500 3.500 11.200 4.800 12 6.500c.8-1.700 2.500-3 4.700-3 2.500 0 4.800 2 4.800 5C21.500 15 12 21 12 21z" fill="${d.f[i]?'#d53a22':'none'}" stroke="#d53a22" stroke-width="2"/></svg></button>`:''}<button data-a="dadd" data-i="${i}" class="ad" aria-label="Agregar ${p[0]}, llevas ${d.c[i]}">${d.c[i]?d.c[i]+' +':'+'}</button></div></div>`).join('')}</div>${a.feat.includes(0)?`<p class="tt"><b>Total</b><b>${cop(tot)}</b></p>`:''}<button class="lb1" data-a="dform" ${n?'':'disabled'}>${n?'Pedir ahora':'Agrega algo para pedir'}</button></div>`}
 ${a.tools.length?`<div class="chat"><b>Asistente</b>${[TONE[a.tone][1],...d.m].map((m,i)=>`<p class="${i%2?'yo':'bot'}">${m}</p>`).join('')}<div class="qs">${['¿A qué hora abren?','Quiero pedir','Quiero una cita'].map((t,i)=>`<button data-a="dchat" data-i="${i}">${t}</button>`).join('')}</div></div>`:''}</div>`};
const reply=(a,i)=>a.tools.includes(i)?['Consulté el horario: abrimos de 8 a 6 (ejemplo).','Listo, agrega tus productos arriba y toca «Pedir ahora».','Te agendé una cita de ejemplo para mañana a las 10.'][i]:'No tengo una herramienta para eso. Mi creador me la puede agregar en el nivel 7.';
const L_=(ls,s)=>s.map(i=>ls[i].toLowerCase()).join(', ');
const prompt=a=>`Quiero crear una página web para mi negocio «${nom(a)}» (${BIZ[a.biz].n.toLowerCase()}). No tengo experiencia programando.

Qué debe tener:
- Encabezado con el nombre y la frase: «${PHR[a.phr??0]}».
- Productos en ${a.grid?'cuadrícula':'lista'}: ${BIZ[a.biz].p.map(p=>p[0]).join(', ')}. Los precios te los doy yo; no los inventes.
- Funciones: ${a.feat.length?L_(FEAT,a.feat):'ninguna por ahora'}.
- Formulario de pedido que solo pida: ${L_(DATA,a.data.length?a.data:[0,1])}.
${a.tools.length?`- Más adelante, un asistente con tono ${TONE[a.tone][0].toLowerCase()} que pueda ${L_(TOOLS,a.tools.filter(t=>t<3))}.\n`:''}
Cómo la quiero: fondo blanco, color principal ${COL[a.col]}, letra ${FONT[a.font][0].toLowerCase()}, botones ${a.round?'redondos':'rectos'}, fácil de usar en el celular.

Cómo trabajar conmigo:
1. Hazme primero las preguntas que necesites.
2. Haz la versión más pequeña que funcione y dime cómo probarla.
3. Después dime dónde guardar los pedidos, cómo publicarla con HTTPS en un dominio como ${dom(a)} (revisando si está libre) y cuánto cuesta hoy.
4. No pongas claves secretas en el código visible.`;
return {IMG,def,draw,bill,step,demo,reply,prompt,dom,nom,slug};
})();
