/* ============ MOTORES DE DESAFIO ============ */
function montarDesafio(card,d,aoPassar){
var area=card.querySelector(".desafio-area");
var fb=card.querySelector(".desafio-fb");
function passou(msg){fb.textContent="✅ "+(msg||"Funcionou!")+" (+"+xpTexto(d)+" XP)";aoPassar();}
function falhou(msg){fb.textContent="🤔 "+msg;}
if(d.tipo==="terminalSeq"||d.tipo==="terminal"){
var passos=d.passos||[{cmd:[d.esperado],resposta:d.resposta,explicacao:""}];
var passoAtual=0;
area.innerHTML='<div class="saida term-hist">Terminal simulado pronto. Digite um comando e aperte Enter. (Digite "ajuda" se travar.)</div><input type="text" class="term-input" placeholder="Digite o comando aqui" autocomplete="off" autocapitalize="none" style="margin-top:8px">';
var hist=area.querySelector(".term-hist"),inp=area.querySelector(".term-input");
function imprimir(t){hist.textContent+="\n"+t;hist.scrollTop=hist.scrollHeight;}
inp.addEventListener("keydown",function(e){if(e.key!=="Enter")return;
var cmd=inp.value.trim();inp.value="";if(!cmd)return;
imprimir("$ "+cmd);
var norm=cmd.toLowerCase().replace(/\s+/g," ");
if(norm==="ajuda"){imprimir("Comandos deste exercício: "+passos.map(function(p){return p.cmd[0];}).join(" · "));return;}
var esperado=passos[passoAtual];
var aceitos=esperado.cmd.map(function(c){return c.toLowerCase().replace(/\s+/g," ");});
if(aceitos.indexOf(norm)>=0){
imprimir(esperado.resposta);
if(esperado.explicacao)imprimir("→ "+esperado.explicacao);
passoAtual++;
if(passoAtual>=passos.length)passou("Investigação completa! Você usou o terminal como um profissional.");
else fb.textContent="✅ Passo "+passoAtual+" de "+passos.length+" feito. Continue a sequência.";
}else{
imprimir("Comando não reconhecido neste exercício. Confira o enunciado — ou digite \"ajuda\".");
falhou("Esse comando não é o próximo passo. Releia o enunciado com calma.");
}});
return;
}
/* desafios com editor de código */
area.innerHTML='<textarea spellcheck="false" autocapitalize="none"></textarea>'+
(d.tipo==="html"?'<p style="margin:10px 0 0"><strong>Prévia ao vivo</strong> (como a página fica):</p><iframe class="preview"></iframe>':"")+
(d.tipo==="react"?'<p style="margin:10px 0 0"><strong>Prévia ao vivo</strong> (seu componente React de verdade):</p><div class="preview-react"></div>':"")+
'<div class="botoes"><button class="acao btn-rodar">▶ Rodar e verificar</button></div><div class="saida">A saída aparece aqui.</div>';
var ta=area.querySelector("textarea");ta.value=d.inicial||"";
var saida=area.querySelector(".saida");
var iframe=area.querySelector("iframe.preview");
function previaHtml(){if(iframe)iframe.srcdoc=ta.value;}
if(iframe){ta.addEventListener("input",previaHtml);previaHtml();}
var reactRoot=null;
function rodarReact(codigo){
var previewEl=area.querySelector(".preview-react");
if(!window.React||!window.ReactDOM)throw new Error("React não carregou");
if(reactRoot){try{reactRoot.unmount();}catch(e){}reactRoot=null;}
previewEl.innerHTML="";
var h=React.createElement;
var fn=new Function("React","ReactDOM","h","useState","useEffect",
codigo+"\n;if(typeof App==='undefined')throw new Error('Defina function App(){ ... }');return App;");
var App=fn(React,ReactDOM,h,React.useState,React.useEffect);
reactRoot=ReactDOM.createRoot(previewEl);
reactRoot.render(h(App));
return previewEl;
}
if(d.tipo==="react"){try{rodarReact(ta.value);}catch(e){saida.textContent="Prévia inicial: "+e.message;}}
area.querySelector(".btn-rodar").addEventListener("click",function(){
var codigo=ta.value;
var ctx={codigo:codigo,logs:[],saida:"",previewDoc:null,previewEl:null,
esperar:function(ms){return new Promise(function(r){setTimeout(r,ms);});}};
try{
if(d.tipo==="html"){previaHtml();
ctx.previewDoc=iframe.contentDocument;ctx.previewEl=iframe;
saida.textContent="✓ Página atualizada na prévia acima. Verificando…";}
else if(d.tipo==="react"){ctx.previewEl=rodarReact(codigo);
saida.textContent="✓ Componente renderizado na prévia. Verificando…";}
else if(d.tipo==="codigo"){ctx.logs=rodarMiniLinguagem(codigo);
ctx.saida=ctx.logs.join("\n");saida.textContent=ctx.saida||"(rodou, mas não mostrou nada — use mostrar(...))";}
else{ /* js */
var logs=[];
var fn2=new Function("console",codigo);
fn2({log:function(){logs.push(Array.prototype.map.call(arguments,function(a){
return typeof a==="object"?JSON.stringify(a):String(a);}).join(" "));}});
ctx.logs=logs;ctx.saida=logs.join("\n");
saida.textContent=ctx.saida||"(rodou, mas não mostrou nada — use console.log(...))";}
}catch(e){
saida.textContent="⚠️ Erro: "+e.message+"\nConfira aspas, parênteses e chaves — um errinho de digitação já para tudo. Faz parte!";
falhou("O código deu erro antes de terminar. Leia a mensagem acima: ela aponta o problema.");
return;}
var resultado;
try{resultado=(d.tipo==="react"||d.tipo==="html")
?ctx.esperar(90).then(function(){if(d.tipo==="html")ctx.previewDoc=iframe.contentDocument;return d.teste?d.teste(ctx):{ok:true,msg:"Funcionou!"};})
:(d.teste?d.teste(ctx):{ok:true,msg:"Funcionou!"});}
catch(e){resultado={ok:false,msg:"A verificação tropeçou: "+e.message};}
Promise.resolve(resultado).then(function(r){
if(r&&r.ok)passou(r.msg);
else falhou((r&&r.msg)||"Quase! Confira o enunciado e tente ajustar.");
}).catch(function(e){falhou("A verificação tropeçou: "+e.message);});
});
}
/* ============ MINI-LINGUAGEM EM PORTUGUÊS ============ */
function rodarMiniLinguagem(codigo){
var linhas=codigo.split("\n").map(function(raw){
var indent=raw.match(/^\s*/)[0].replace(/\t/g,"    ").length;
var texto=raw.trim(),emAspas=false,corte=-1;
for(var ci=0;ci<texto.length;ci++){if(texto[ci]==='"')emAspas=!emAspas;if(texto[ci]==="#"&&!emAspas){corte=ci;break;}}
if(corte>=0)texto=texto.slice(0,corte).trim();
return {texto:texto,indent:indent};}).filter(function(l){return l.texto;});
var vars={},saida=[],passos=0;
function avaliar(expr){
expr=expr.trim();
if(/^".*"$/.test(expr)||/^'.*'$/.test(expr))return expr.slice(1,-1);
/* expressão com variáveis, números, textos e + - * / ( ) */
if(!/^[A-Za-z0-9_+\-*/().\s"']+$/.test(expr))throw new Error("não entendi a expressão: "+expr);
var nomes=Object.keys(vars);
var fn=new Function(nomes.join(","),"return ("+expr+");");
return fn.apply(null,nomes.map(function(n){return vars[n];}));
}
function condicao(expr){
var m=expr.match(/^(.+?)\s*(>=|<=|==|!=|>|<)\s*(.+)$/);
if(!m)throw new Error("condição estranha: "+expr);
var a=avaliar(m[1]),b=avaliar(m[3]);
switch(m[2]){case ">=":return a>=b;case "<=":return a<=b;case ">":return a>b;
case "<":return a<b;case "==":return a==b;case "!=":return a!=b;}
}
function executar(inicio,fim,indentBase){
var i=inicio;
while(i<fim){
if(++passos>5000)throw new Error("repetiu demais! Confira o número de repetições.");
var l=linhas[i],m;
if(m=l.texto.match(/^mostrar\((.*)\)$/)){saida.push(String(avaliar(m[1])));i++;}
else if(m=l.texto.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.+)$/)){vars[m[1]]=avaliar(m[2]);i++;}
else if(m=l.texto.match(/^se\s+(.+):$/)){
var j=i+1;while(j<fim&&linhas[j].indent>l.indent)j++;
var k=j,temSenao=j<fim&&linhas[k].texto==="senao:";
var fimSenao=k;
if(temSenao){fimSenao=k+1;while(fimSenao<fim&&linhas[fimSenao].indent>linhas[k].indent)fimSenao++;}
if(condicao(m[1]))executar(i+1,j,l.indent);
else if(temSenao)executar(k+1,fimSenao,linhas[k].indent);
i=temSenao?fimSenao:j;}
else if(m=l.texto.match(/^repita\s+(.+?)\s+vezes:$/)){
var vezes=avaliar(m[1]);
var j2=i+1;while(j2<fim&&linhas[j2].indent>l.indent)j2++;
for(var v=1;v<=vezes;v++){vars.vez=v;executar(i+1,j2,l.indent);
if(++passos>5000)throw new Error("repetiu demais!");}
i=j2;}
else if(l.texto==="senao:"){i++;}
else throw new Error("não entendi esta linha: \""+l.texto+"\"");
}
}
executar(0,linhas.length,-1);
return saida;
}
/* ============ MERCADO ============ */
var chk=document.getElementById("checklist");
CHECKLIST.forEach(function(item,i){var l=document.createElement("label");l.className="check";
var c=document.createElement("input");c.type="checkbox";c.checked=!!estado.check[i];
c.addEventListener("change",function(){estado.check[i]=c.checked;salvar();});
l.appendChild(c);l.appendChild(document.createTextNode(item));chk.appendChild(l);});
var ultimaPergunta=-1;
document.getElementById("btn-entrevista").addEventListener("click",function(){
var i;do{i=Math.floor(Math.random()*PERGUNTAS.length);}while(i===ultimaPergunta&&PERGUNTAS.length>1);
ultimaPergunta=i;document.getElementById("pergunta-entrevista").innerHTML="<strong>“"+PERGUNTAS[i].p+"”</strong>";
document.getElementById("dica-entrevista").textContent=PERGUNTAS[i].d;});
/* ============ PROGRESSO ============ */
function pctTrilha(trilha,modulos){var total=0,feitas=0;
modulos.forEach(function(mod,mi){mod.licoes.forEach(function(_,li){total++;if(estado.feitas[chaveLicao(trilha,mi,li)])feitas++;});});
return total?Math.round(feitas/total*100):0;}
function renderProgresso(){
document.getElementById("prog-xp").textContent=estado.xp;
document.getElementById("prog-nivel").textContent=nivel();
document.getElementById("prog-streak").textContent=streak();
document.getElementById("barra-prog").style.width=pctTrilha("prog",MODULOS_PROG)+"%";
document.getElementById("barra-hacker").style.width=pctTrilha("hacker",MODULOS_HACKER)+"%";
var el=document.getElementById("conquistas");el.innerHTML="";
CONQUISTAS.forEach(function(c){var d=document.createElement("div");
d.className="conquista"+(estado.conquistas[c.id]?" ganha":"");
d.innerHTML='<div class="emoji">'+c.emoji+"</div><strong>"+c.nome+"</strong><p>"+c.desc+"</p>";el.appendChild(d);});
}
document.getElementById("btn-reset").addEventListener("click",function(){
if(confirm("Apagar todo o progresso e recomeçar do zero?")){
estado={xp:0,feitas:{},quizCerto:{},dias:[],check:{},conquistas:{},desafiosFeitos:{}};salvar();renderTudo();renderProgresso();
document.querySelectorAll("#checklist input").forEach(function(c){c.checked=false;});}});
renderTudo();
