"use strict";
/* ================= MONTAGEM DOS MÓDULOS ================= */
var MODULOS_PROG=[
{nome:"1. Lógica: pensar como um computador",desc:"Antes de qualquer linguagem: dar ordens claras, passo a passo, como uma receita de bolo — com muita prática guiada.",mercado:"Toda vaga pede raciocínio lógico — é a base de tudo.",projeto:"Tabuada e contagens automáticas.",tempo:"~1 semana",licoes:LICOES_PROG_12.modulo1},
{nome:"2. HTML e CSS: a cara dos sites",desc:"HTML monta a estrutura da página (títulos, botões, textos). CSS deixa bonito (cores, tamanhos, espaçamentos) e organiza o layout.",mercado:"Base de toda vaga front-end e full stack.",projeto:"Sua página pessoal completa.",tempo:"~2 semanas",licoes:LICOES_PROG_12.modulo2},
{nome:"3. JavaScript: a página ganha vida",desc:"A linguagem que faz botões responderem, contas acontecerem e telas mudarem sem recarregar — funções, listas, objetos e projeto.",mercado:"A linguagem mais pedida nas vagas júnior do Brasil.",projeto:"Calculadora de gastos e lista de tarefas.",tempo:"~4 semanas",licoes:LICOES_PROG_34.modulo3},
{nome:"4. React: sites profissionais",desc:"A biblioteca que as empresas usam para construir telas modernas: componentes, props, memória da tela (useState), listas e formulários — rodando de verdade aqui no app.",mercado:"React é o item nº 1 das vagas front-end júnior.",projeto:"Lista de tarefas completa com busca.",tempo:"~4 semanas",licoes:LICOES_PROG_34.modulo4},
{nome:"5. Node e APIs: o bastidor",desc:"Node roda JavaScript no servidor. API é a ponte que liga a tela aos dados — como o garçom entre você e a cozinha.",mercado:"Full stack júnior pede Node + API REST.",projeto:"API simples de tarefas.",tempo:"~3 semanas",licoes:[]},
{nome:"6. SQL: conversando com o banco de dados",desc:"Onde ficam guardados usuários, produtos e pedidos — e como buscar só o que você precisa.",mercado:"SQL aparece em ~14% das vagas de entrada e sobe com a senioridade.",projeto:"Banco de uma lojinha com consultas reais.",tempo:"~2 semanas",licoes:[]},
{nome:"7. Git e GitHub: seu portfólio vivo",desc:"Salvar versões do código e mostrar seu trabalho para o mundo (e para o recrutador).",mercado:"Toda empresa usa Git; GitHub é seu currículo prático.",projeto:"Publicar seus 3 melhores projetos.",tempo:"~1 semana",licoes:[]},
{nome:"8. Programar com IA do jeito certo",desc:"Usar copilotos de IA para acelerar — sabendo revisar, testar e entender o que ela gera.",mercado:"Vagas de entrada pedindo IA saltaram de 0,45% para 5,9% (Gupy).",projeto:"Refazer um projeto com ajuda de IA, documentando as decisões.",tempo:"~1 semana",licoes:[]},
{nome:"9. Python: dados, automação e IA",desc:"A linguagem queridinha de dados e inteligência artificial, ótima segunda linguagem.",mercado:"Top 3 para júnior; forte em fintechs, dados e automação.",projeto:"Automatizar uma tarefa chata do seu dia.",tempo:"~3 semanas",licoes:[]},
{nome:"10. Portfólio e entrevista",desc:"Currículo, LinkedIn, GitHub arrumado e treino das perguntas que realmente caem.",mercado:"É aqui que o estudo vira emprego.",projeto:"Portfólio publicado + 5 candidaturas reais.",tempo:"~2 semanas",licoes:[]},
{nome:"11. Inglês técnico para devs",desc:"Ler documentação e mensagens de erro sem travar — o inglês que destrava salário.",mercado:"Diferencial forte nas vagas que pagam mais.",projeto:"Ler uma documentação real e resumir em português.",tempo:"contínuo",licoes:[]},
{nome:"12. Projeto final: do zero ao portfólio",desc:"Juntar tudo num projeto completo, publicado e apresentável — a prova viva do que você aprendeu.",mercado:"Recrutador contrata quem mostra projeto funcionando.",projeto:"Um app completo seu, no ar, com README caprichado.",tempo:"~2 semanas",licoes:[]}
];
var MODULOS_HACKER=[
{nome:"1. Redes: como a internet conversa",desc:"IP, DNS, portas e o caminho que uma mensagem faz até chegar do outro lado do mundo — com investigações práticas.",mercado:"Base obrigatória de toda vaga de segurança.",projeto:"Mapa da sua rede de casa.",tempo:"~2 semanas",licoes:LICOES_HACKER.modulo1},
{nome:"2. Linux: o sistema dos servidores",desc:"A maioria dos servidores do mundo roda Linux. Aprenda a se virar na tela preta (terminal), permissões e leitura de registros.",mercado:"Linux aparece em praticamente toda vaga de segurança e infraestrutura.",projeto:"Seu laboratório Linux virtual.",tempo:"~3 semanas",licoes:LICOES_HACKER.modulo2},
{nome:"3. Defesa e SOC: a porta de entrada",desc:"Monitorar alertas, investigar suspeitas e responder a incidentes — o trabalho real de quem começa em segurança, com plantão simulado.",mercado:"SOC júnior é a porta de entrada mais comum (R$ 4–6 mil).",projeto:"Relatório de investigação de um plantão simulado.",tempo:"~4 semanas",licoes:LICOES_HACKER.modulo3},
{nome:"4. Pentest em laboratório legal",desc:"Pensar como o atacante — só em ambientes feitos para treinar (TryHackMe, HackTheBox, CTFs) e programas de bug bounty.",mercado:"Especialização valorizada, depois da base sólida.",projeto:"Primeira máquina resolvida num laboratório legal.",tempo:"~6 semanas",licoes:[]},
{nome:"5. Cloud security: a nuvem segura",desc:"Proteger sistemas na AWS/Azure/GCP, onde as empresas guardam tudo hoje.",mercado:"Área mais valorizada da cibersegurança em 2026.",projeto:"Checklist de segurança de uma conta cloud gratuita.",tempo:"~4 semanas",licoes:[]},
{nome:"6. Certificações e carreira",desc:"Security+ como porta de entrada e o mapa das próximas (CEH, OSCP) sem gastar à toa.",mercado:"91% dos líderes preferem candidatos com certificação (Fortinet).",projeto:"Plano de estudos para a Security+.",tempo:"~8 semanas",licoes:[]}
];
var CHECKLIST=["Terminar uma trilha inteira (não pular de galho em galho)","3 projetos reais publicados no GitHub, com README explicando cada um","LinkedIn arrumado: foto, título com a área e projetos fixados","Currículo de 1 página focado em projetos e habilidades","Treinar explicar seus projetos em voz alta (simulador aqui do app)","Candidatar-se toda semana, mesmo sem cumprir 100% dos requisitos","Inglês técnico: 15 min por dia lendo documentação"];
var PERGUNTAS=[
{p:"Me conte sobre você e por que quer trabalhar com tecnologia.",d:"Dica: passado em 1 frase, o que estudou, um projeto concreto e onde quer chegar. Máximo 2 minutos."},
{p:"Qual projeto você fez e qual foi o maior desafio nele?",d:"Dica: conte o problema, o que tentou, o que aprendeu. Recrutador ama história de superação com detalhe técnico."},
{p:"Como você aprende uma tecnologia nova?",d:"Dica: documentação oficial, projeto pequeno para testar, anotar o que aprendeu. Mostre método, não só vontade."},
{p:"O que você faz quando o código dá erro e você trava?",d:"Dica: ler a mensagem de erro, isolar o problema, pesquisar, testar hipóteses. Nunca diga 'chamo alguém na hora'."},
{p:"Por que devemos contratar você, mesmo sendo júnior?",d:"Dica: portfólio, constância (mostre sua sequência de estudos) e vontade de aprender com o time."}
];
var CONQUISTAS=[
{id:"primeiro",emoji:"🌱",nome:"Primeiro passo",desc:"Completou a primeira lição"},
{id:"quiz",emoji:"🎯",nome:"Quiz perfeito",desc:"Acertou um quiz de primeira"},
{id:"modulo",emoji:"🏆",nome:"Módulo dominado",desc:"Terminou um módulo inteiro"},
{id:"defensor",emoji:"🛡️",nome:"Defensor em formação",desc:"Começou a trilha Hacker Ético"},
{id:"xp500",emoji:"⭐",nome:"500 XP",desc:"Acumulou 500 XP"},
{id:"streak3",emoji:"🔥",nome:"Constância",desc:"3 dias seguidos estudando"},
{id:"pratica",emoji:"🛠️",nome:"Mão na massa",desc:"Completou 15 desafios práticos"},
{id:"react",emoji:"⚛️",nome:"React de verdade",desc:"Completou um desafio React difícil ou de projeto"}
];
/* ============ ESTADO (mesma chave da v1: progresso preservado) ============ */
var estado;
try{estado=JSON.parse(localStorage.getItem("aprenda-programar-v1"))||null;}catch(e){estado=null;}
if(!estado)estado={xp:0,feitas:{},quizCerto:{},dias:[],check:{},conquistas:{}};
if(!estado.desafiosFeitos)estado.desafiosFeitos={};
function salvar(){try{localStorage.setItem("aprenda-programar-v1",JSON.stringify(estado));}catch(e){}}
function hoje(){return new Date().toISOString().slice(0,10);}
function streak(){var dias=estado.dias.slice().sort();if(!dias.length)return 0;var n=0;var d=new Date();for(var i=0;i<365;i++){var chave=d.toISOString().slice(0,10);if(dias.indexOf(chave)>=0){n++;d.setDate(d.getDate()-1);}else if(i===0){d.setDate(d.getDate()-1);}else break;}return n;}
function nivel(){return Math.floor(estado.xp/200)+1;}
function ganharXP(qtd){estado.xp+=qtd;if(estado.dias.indexOf(hoje())<0)estado.dias.push(hoje());if(estado.xp>=500)estado.conquistas.xp500=true;if(streak()>=3)estado.conquistas.streak3=true;salvar();atualizarHUD();}
function atualizarHUD(){document.getElementById("hud-xp").textContent=estado.xp;document.getElementById("hud-nivel").textContent=nivel();document.getElementById("hud-streak").textContent=streak();}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
/* ============ NAVEGAÇÃO ============ */
document.querySelectorAll("nav button").forEach(function(b){b.addEventListener("click",function(){
document.querySelectorAll("nav button").forEach(function(x){x.classList.remove("ativa");});
document.querySelectorAll(".aba").forEach(function(x){x.classList.remove("ativa");});
b.classList.add("ativa");document.getElementById("aba-"+b.dataset.aba).classList.add("ativa");
document.getElementById("tela-licao").innerHTML="";
if(b.dataset.aba==="progresso")renderProgresso();
window.scrollTo({top:0,behavior:"smooth"});
});});
/* ============ TRILHAS ============ */
function chaveLicao(trilha,mi,li){return trilha+"-"+mi+"-"+li;}
function moduloFeito(trilha,mi,mod){return mod.licoes.length>0&&mod.licoes.every(function(_,li){return estado.feitas[chaveLicao(trilha,mi,li)];});}
function renderTrilha(elId,trilha,modulos){
var el=document.getElementById(elId);el.innerHTML="";
modulos.forEach(function(mod,mi){
var jogavel=mod.licoes.length>0;var feito=moduloFeito(trilha,mi,mod);
var feitas=mod.licoes.filter(function(_,li){return estado.feitas[chaveLicao(trilha,mi,li)];}).length;
var nDesafios=mod.licoes.reduce(function(a,l){return a+(l.desafios?l.desafios.length:0);},0);
var div=document.createElement("div");div.className="modulo";
var selo=feito?'<span class="selo feito">✓ concluído</span>':(jogavel?'<span class="selo jogavel">jogável</span>':'<span class="selo breve">em breve</span>');
div.innerHTML="<h3>"+mod.nome+" "+selo+"</h3><p>"+mod.desc+"</p>"+
'<div class="tags"><span>💼 '+mod.mercado+"</span><span>🛠️ Projeto: "+mod.projeto+"</span><span>⏱️ "+mod.tempo+"</span>"+
(jogavel?"<span>📚 "+feitas+"/"+mod.licoes.length+" lições · "+nDesafios+" desafios</span>":"")+"</div>";
if(jogavel){var btn=document.createElement("button");btn.className="acao";btn.textContent=feito?"Revisar lições":"▶ Começar / continuar";
btn.addEventListener("click",function(){abrirModulo(trilha,mi,modulos);});div.appendChild(btn);}
el.appendChild(div);
});}
function renderTudo(){renderTrilha("trilha-prog","prog",MODULOS_PROG);renderTrilha("trilha-hacker","hacker",MODULOS_HACKER);atualizarHUD();}
function abrirModulo(trilha,mi,modulos){
var mod=modulos[mi];var tela=document.getElementById("tela-licao");
document.querySelectorAll(".aba").forEach(function(x){x.classList.remove("ativa");});
tela.innerHTML='<div class="licao"><h3>'+mod.nome+'</h3><p>'+mod.desc+'</p><p><strong>Escolha uma lição</strong> (recomendado: na ordem):</p><div id="lista-licoes"></div><button class="sec" id="voltar">← Voltar para a trilha</button></div>';
var lista=document.getElementById("lista-licoes");
mod.licoes.forEach(function(lic,li){
var b=document.createElement("button");b.className="quiz-op";
b.innerHTML=(estado.feitas[chaveLicao(trilha,mi,li)]?"✅ ":"▶ ")+"<strong>"+(li+1)+". "+esc(lic.t)+"</strong><br><small style='color:var(--muted)'>"+(lic.desafios?lic.desafios.length:0)+" desafios práticos</small>";
b.addEventListener("click",function(){abrirLicao(trilha,mi,li,modulos);});lista.appendChild(b);});
document.getElementById("voltar").addEventListener("click",function(){tela.innerHTML="";document.getElementById("aba-"+trilha).classList.add("ativa");renderTudo();});
window.scrollTo({top:0,behavior:"smooth"});
}
