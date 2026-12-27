/* ============ LIÇÃO EM CARTÕES ============ */
var ETAPAS=["Antes","Passo a passo","Exemplo","Erros comuns","Quiz","Desafios","Resumo"];
function abrirLicao(trilha,mi,li,modulos){
var mod=modulos[mi],lic=mod.licoes[li],chave=chaveLicao(trilha,mi,li);
var tela=document.getElementById("tela-licao");
var etapa=0,quizOk=!!estado.quizCerto[chave]&&false; /* quiz refeito a cada visita, XP só 1x */
quizOk=false;
var desafiosOk={};
(lic.desafios||[]).forEach(function(_,di){if(estado.desafiosFeitos[chave+"-d"+di])desafiosOk[di]=true;});
function todosDesafios(){return (lic.desafios||[]).every(function(_,di){return desafiosOk[di];});}
tela.innerHTML='<div class="licao"><p style="color:var(--muted);margin:0">'+mod.nome+" · Lição "+(li+1)+" de "+mod.licoes.length+'</p><h3>'+esc(lic.t)+'</h3><div class="etapas" id="etapas"></div><div id="etapa-corpo"></div>'+
'<div class="botoes"><button class="sec" id="btn-anterior">← Anterior</button><button class="acao" id="btn-continuar">Continuar →</button><button class="sec" id="voltar2">Voltar às lições</button></div></div>';
window.scrollTo({top:0,behavior:"smooth"});
var corpo=document.getElementById("etapa-corpo");
var btnAnt=document.getElementById("btn-anterior"),btnCont=document.getElementById("btn-continuar");
document.getElementById("voltar2").addEventListener("click",function(){abrirModulo(trilha,mi,modulos);});
btnAnt.addEventListener("click",function(){if(etapa>0){etapa--;renderEtapa();}});
btnCont.addEventListener("click",function(){if(etapa<ETAPAS.length-1){etapa++;renderEtapa();}});
function renderEtapa(){
var et=document.getElementById("etapas");et.innerHTML="";
ETAPAS.forEach(function(nome,i){var s=document.createElement("span");s.textContent=nome;
s.className=i===etapa?"atual":(i<etapa?"ok":"");et.appendChild(s);});
btnAnt.disabled=etapa===0;
btnCont.style.display=etapa===ETAPAS.length-1?"none":"";
btnCont.textContent=etapa===4?"Ir para os desafios →":(etapa===5?"Ver o resumo →":"Continuar →");
corpo.innerHTML="";
if(etapa===0){
corpo.innerHTML='<div class="antes"><h4 style="margin:0 0 8px">🌍 Antes de começar</h4><p style="margin:0">'+lic.antes+'</p></div><div class="analogia">'+lic.analogia+"</div>"+
'<p>Sem pressa: leia, respire, e só avance quando fizer sentido. Você pode voltar quantas vezes quiser — ninguém está cronometrando.</p>';
}
else if(etapa===1){
(lic.passos||[]).forEach(function(p,i){
var c=document.createElement("div");c.className="cartao";
c.innerHTML="<h4>Passo "+(i+1)+" — "+esc(p.titulo)+"</h4><p style='margin:0'>"+p.texto+"</p>"+(p.codigo?"<pre>"+esc(p.codigo)+"</pre>":"");
corpo.appendChild(c);});
}
else if(etapa===2){
var ex=lic.exemplo||{codigo:"",linhas:[]};
corpo.innerHTML='<div class="cartao"><h4>👀 Exemplo guiado</h4><p>Leia o código devagar. Logo abaixo, cada linha é explicada em português simples.</p><pre>'+esc(ex.codigo)+"</pre>"+
(ex.linhas||[]).map(function(l,i){return '<p class="linha-exp"><strong>Linha '+(i+1)+":</strong> "+l+"</p>";}).join("")+"</div>";
}
else if(etapa===3){
corpo.innerHTML="<p>Todo mundo erra nisto no começo — inclusive quem hoje trabalha na área. Conhecer o erro antes economiza horas de frustração:</p>";
(lic.erros||[]).forEach(function(e){
var c=document.createElement("div");c.className="erro-card";
c.innerHTML="<p style='margin:0 0 6px'>❌ <strong>"+e.erro+"</strong></p><p style='margin:0'>✅ "+e.correcao+"</p>";
corpo.appendChild(c);});
}
else if(etapa===4){renderQuiz();}
else if(etapa===5){renderDesafios();}
else if(etapa===6){
var podeConcluir=quizOk&&todosDesafios();
corpo.innerHTML='<div class="resumo-card"><h4 style="margin:0 0 8px">📌 O que você aprendeu</h4><ul style="margin:0;padding-left:20px">'+
(lic.resumo||[]).map(function(r){return "<li>"+r+"</li>";}).join("")+"</ul></div>"+
(podeConcluir?"<p>Quiz e desafios completos. 🎉</p>":"<p>Para concluir a lição, acerte o quiz e complete todos os desafios. Use as dicas sem vergonha — é para isso que elas existem.</p>")+
'<button class="acao" id="btn-concluir" '+(podeConcluir?"":"disabled")+">Concluir lição (+50 XP)</button>";
var bc=document.getElementById("btn-concluir");
if(bc)bc.addEventListener("click",function(){
if(!estado.feitas[chave]){estado.feitas[chave]=true;ganharXP(50);
if(Object.keys(estado.feitas).length===1)estado.conquistas.primeiro=true;
if(trilha==="hacker")estado.conquistas.defensor=true;
if(moduloFeito(trilha,mi,mod))estado.conquistas.modulo=true;
salvar();}
alert("🎉 Lição concluída! Continue assim, um passo por dia.");
abrirModulo(trilha,mi,modulos);renderTudo();});
}
window.scrollTo({top:0,behavior:"smooth"});
}
function renderQuiz(){
corpo.innerHTML="<h4>🧠 Quiz rapidinho (+20 XP se acertar de primeira)</h4><p><strong>"+lic.quiz.p+'</strong></p><div id="quiz-ops"></div><p class="feedback" id="quiz-fb"></p>';
var ops=document.getElementById("quiz-ops");var tentou=false;
lic.quiz.ops.forEach(function(op,i){var b=document.createElement("button");b.className="quiz-op";b.textContent=op;
b.addEventListener("click",function(){
if(quizOk)return;
if(i===lic.quiz.certa){b.classList.add("certa");quizOk=true;
document.getElementById("quiz-fb").textContent="✅ "+lic.quiz.exp;
if(!tentou&&!estado.quizCerto[chave]){estado.quizCerto[chave]=true;estado.conquistas.quiz=true;ganharXP(20);}}
else{b.classList.add("errada");tentou=true;document.getElementById("quiz-fb").textContent="❌ Quase! Volte um cartão, releia a analogia e tente outra opção.";}
});ops.appendChild(b);});
}
function renderDesafios(){
corpo.innerHTML="<h4>🛠️ Desafios práticos — uma escada, um degrau de cada vez</h4><p>Complete na ordem. Cada desafio verifica seu código automaticamente e diz o que faltou. Dicas e solução comentada estão em cada cartão.</p><div id='lista-desafios'></div>";
var lista=document.getElementById("lista-desafios");
(lic.desafios||[]).forEach(function(d,di){
var liberado=di===0||desafiosOk[di-1]||desafiosOk[di];
var card=document.createElement("div");
card.className="desafio"+(desafiosOk[di]?" feito":"")+(liberado?"":" travado");
card.id="desafio-"+di;
card.innerHTML='<p style="margin:0 0 8px"><span class="nivel '+d.nivel+'">'+d.nivel+"</span> <strong>Desafio "+(di+1)+" de "+lic.desafios.length+"</strong>"+(desafiosOk[di]?" ✅":"")+"</p><p>"+d.enunciado+"</p>"+
(liberado?'<div class="desafio-area"></div><p class="feedback desafio-fb"></p><div class="dicas"></div><div class="botoes"><button class="sec btn-dica">💡 Preciso de uma dica</button><button class="sec btn-solucao">👀 Ver solução comentada</button></div><div class="solucao" style="display:none"><pre>'+esc(d.solucao||"")+"</pre></div>"
:"<p>🔒 Complete o desafio anterior para liberar este.</p>");
lista.appendChild(card);
if(!liberado)return;
var nDicas=0;
card.querySelector(".btn-dica").addEventListener("click",function(){
var dicas=(d.dicas||[]).slice();
if(dicas.length<2&&d.passos&&d.passos[0])dicas.push("O primeiro comando começa com \""+d.passos[0].cmd[0].split(" ")[0]+"\". Confira o enunciado e monte o resto com calma.");
if(dicas.length<2)dicas.push("Compare com o exemplo guiado da lição: a estrutura é a mesma, mudam os valores.");
if(nDicas<dicas.length){var div=document.createElement("div");div.className="dica";
div.innerHTML="💡 <strong>Dica "+(nDicas+1)+":</strong> "+dicas[nDicas];
card.querySelector(".dicas").appendChild(div);nDicas++;}
else this.textContent="Sem mais dicas — veja a solução e tente refazer sozinho depois 😉";
});
card.querySelector(".btn-solucao").addEventListener("click",function(){
var s=card.querySelector(".solucao");s.style.display=s.style.display==="none"?"block":"none";});
montarDesafio(card,d,function(){
if(!desafiosOk[di]){desafiosOk[di]=true;
var xp=d.nivel==="Projeto"?30:(d.nivel==="Difícil"?20:(d.nivel==="Médio"?15:10));
if(!estado.desafiosFeitos[chave+"-d"+di]){estado.desafiosFeitos[chave+"-d"+di]=true;ganharXP(xp);
if(Object.keys(estado.desafiosFeitos).length>=15)estado.conquistas.pratica=true;
if(d.tipo==="react"&&(d.nivel==="Difícil"||d.nivel==="Projeto"))estado.conquistas.react=true;
salvar();}
card.classList.add("feito");
setTimeout(renderDesafios,600);}
});
});
}
renderEtapa();
}
function xpTexto(d){return d.nivel==="Projeto"?30:(d.nivel==="Difícil"?20:(d.nivel==="Médio"?15:10));}
