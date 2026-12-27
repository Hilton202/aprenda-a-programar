const LICOES_HACKER = {
modulo1: [
{
t: "IP: o endereço de cada aparelho",
antes: "No trabalho de SOC júnior (centro de operações de segurança, a equipe que vigia alertas), quase todo alerta começa com um IP. Saber ler um IP é saber de onde veio uma conexão.",
analogia: "🏠 IP é como o endereço de uma casa: sem ele, o correio da internet não sabe onde entregar nada.",
passos: [
{titulo: "O que é IP", texto: "IP (Internet Protocol, protocolo de internet) é um número que identifica um aparelho na rede, ex.: 192.168.0.10. Cada aparelho conectado tem um."},
{titulo: "Público x privado", texto: "IP privado é o de dentro da sua casa ou empresa (começa com 192.168, 10. ou 172.16 a 172.31). IP público é o que a internet enxerga, do seu roteador."},
{titulo: "Descobrir o seu", texto: "No Windows use ipconfig; no Linux, ip a. Você vê seu IP privado, a máscara (tamanho da rede) e o gateway (a porta de saída, geralmente o roteador).", codigo: "ipconfig\nip a"},
{titulo: "Testar se responde", texto: "ping envia pacotinhos de teste e espera resposta. Se responde, o aparelho está ligado e alcançável. Em defesa, usamos só em rede própria ou autorizada.", codigo: "ping 192.168.0.1"}
],
exemplo: {codigo: "ipconfig\n# IPv4: 192.168.0.10\n# Gateway: 192.168.0.1\nping 192.168.0.1", linhas: ["ipconfig mostra os endereços do seu PC (Windows).", "192.168.0.10 é seu IP privado, só vale dentro da rede local.", "192.168.0.1 é o gateway: a saída para a internet.", "ping testa se o roteador responde e em quanto tempo."]},
erros: [
{erro: "Confundir IP privado com público e passar 192.168.x.x para alguém de fora acessar.", correcao: "IP privado só funciona dentro da rede. De fora, só o IP público do roteador é visível."},
{erro: "Achar que ping sem resposta prova que o aparelho está desligado.", correcao: "Muitos sistemas bloqueiam ping por segurança. Sem resposta pode ser só bloqueio, não desligado."}
],
resumo: ["IP identifica cada aparelho na rede, como endereço de casa.", "Privado = dentro da rede (192.168...). Público = visível na internet.", "ipconfig / ip a mostram o seu; ping testa alcance, só com autorização."],
quiz: {p: "Um alerta mostra origem 192.168.0.25. O que isso indica?", ops: ["Um IP de outro país", "Um aparelho dentro da própria rede local", "Um site falso"], certa: 1, exp: "192.168.x.x é faixa privada: o aparelho está dentro da rede local, o que muda a investigação."},
desafios: [
{nivel: "Fácil", enunciado: "Descubra o IP do seu PC (Windows) e teste o roteador 192.168.0.1.", tipo: "terminalSeq", dicas: ["Comando do Windows para ver IP: ipconfig", "Depois ping no gateway."], solucao: "ipconfig\nping 192.168.0.1", passos: [
{cmd: ["ipconfig"], resposta: "IPv4: 192.168.0.10\nGateway: 192.168.0.1", explicacao: "Seu IP privado é .10 e a saída é o roteador .1."},
{cmd: ["ping 192.168.0.1"], resposta: "Resposta de 192.168.0.1: tempo=2ms", explicacao: "Roteador respondeu rápido: rede local ok."}
]},
{nivel: "Médio", enunciado: "No Linux, descubra seu IP, teste o gateway e depois teste um IP público conhecido 8.8.8.8 (DNS do Google) para separar problema local de internet.", tipo: "terminalSeq", dicas: ["Linux: ip a", "ping no gateway, depois ping 8.8.8.8"], solucao: "ip a\nping 192.168.0.1\nping 8.8.8.8", passos: [
{cmd: ["ip a", "ip addr"], resposta: "inet 192.168.0.10/24\ndefault via 192.168.0.1", explicacao: "Seu IP e o gateway aparecem aqui."},
{cmd: ["ping 192.168.0.1"], resposta: "64 bytes: time=1.8 ms", explicacao: "Rede local responde."},
{cmd: ["ping 8.8.8.8"], resposta: "64 bytes: time=18 ms", explicacao: "Internet também responde: conexão saudável."}
]},
{nivel: "Difícil", enunciado: "Investigação: um alerta cita origem 10.0.0.57 e destino 185.220.10.44. Identifique qual é interno, teste o interno e registre o externo sem atacar nada: só ping autorizado no interno e consulta de informações públicas simulada com whois.", tipo: "terminalSeq", dicas: ["10.x é privado/interno.", "whois mostra dono público de um IP, sem invadir."], solucao: "ping 10.0.0.57\nwhois 185.220.10.44", passos: [
{cmd: ["ping 10.0.0.57"], resposta: "64 bytes: time=3 ms", explicacao: "10.0.0.57 é interno e está ativo: é a máquina a verificar."},
{cmd: ["whois 185.220.10.44"], resposta: "Org: Example Hosting BV\nCountry: NL", explicacao: "185.220.10.44 é público, de hospedagem na Holanda: anote para o relatório."}
]}
]
},
{
t: "DNS: a lista telefônica da internet",
antes: "Você digita um nome, o computador precisa do número. No SOC, DNS aparece em alertas de site falso e de malware (programa malicioso) se comunicando com o criminoso.",
analogia: "📒 DNS é a lista telefônica: você sabe o nome da pessoa, ela devolve o número (IP).",
passos: [
{titulo: "Nome vira número", texto: "DNS (Domain Name System, sistema de nomes) traduz nomes como exemplo.com para IP. Sem DNS, só decorando números."},
{titulo: "Consultar", texto: "nslookup pergunta ao DNS qual IP um nome tem. É consulta pública e defensiva, ótima para investigar domínio suspeito.", codigo: "nslookup exemplo.com"},
{titulo: "Tipos de registro", texto: "Registro A = IP do site. MX = servidor de e-mail. TXT = texto de verificação. No SOC, MX e TXT ajudam a checar e-mail falso."},
{titulo: "DNS falso", texto: "Phishing (golpe que imita site/empresa) usa nome parecido, ex.: banc0-exemplo.com. Conferir o nome exato e o IP no nslookup ajuda a desmascarar."}
],
exemplo: {codigo: "nslookup exemplo.com\n# Server: 192.168.0.1\n# Name: exemplo.com\n# Address: 93.184.216.34", linhas: ["nslookup pergunta ao servidor DNS configurado.", "Server é quem respondeu (seu roteador).", "Name é o nome consultado.", "Address é o IP traduzido: para onde o navegador vai."]},
erros: [
{erro: "Achar que site fora do ar é sempre problema do site.", correcao: "Pode ser DNS: se nslookup falha mas ping no IP funciona, o problema é tradução de nome."},
{erro: "Confiar em nome parecido sem ler letra por letra.", correcao: "Golpistas trocam letras (0 por o). Compare com o nome oficial antes de clicar."}
],
resumo: ["DNS traduz nome em IP, como lista telefônica.", "nslookup consulta essa tradução de forma pública e segura.", "Nome parecido + IP estranho = sinal de phishing para investigar."],
quiz: {p: "nslookup de um domínio suspeito retorna um IP de hospedagem barata em outro país, diferente do site oficial. Isso é:", ops: ["Prova final de crime", "Um sinal forte para investigar e bloquear com cautela", "Irrelevante"], certa: 1, exp: "É evidência, não prova sozinha. No SOC, juntamos sinais antes de concluir."},
desafios: [
{nivel: "Fácil", enunciado: "Descubra o IP de exemplo.com e teste se ele responde.", tipo: "terminalSeq", dicas: ["nslookup exemplo.com", "ping no IP retornado."], solucao: "nslookup exemplo.com\nping 93.184.216.34", passos: [
{cmd: ["nslookup exemplo.com"], resposta: "Name: exemplo.com\nAddress: 93.184.216.34", explicacao: "O nome virou o IP 93.184.216.34."},
{cmd: ["ping 93.184.216.34"], resposta: "64 bytes: time=95 ms", explicacao: "Servidor responde: nome e alcance ok."}
]},
{nivel: "Médio", enunciado: "Um e-mail diz ser do banco, mas o link é banc0-seguro.example. Consulte o DNS dele e compare com o domínio oficial banco.example.", tipo: "terminalSeq", dicas: ["nslookup nos dois nomes.", "Compare os IPs retornados."], solucao: "nslookup banc0-seguro.example\nnslookup banco.example", passos: [
{cmd: ["nslookup banc0-seguro.example"], resposta: "Address: 185.220.10.44", explicacao: "IP suspeito, o mesmo que aparecerá no módulo 3."},
{cmd: ["nslookup banco.example"], resposta: "Address: 200.150.10.20", explicacao: "IP oficial é outro: o link do e-mail é falso."}
]},
{nivel: "Difícil", enunciado: "Usuários dizem que a internet caiu. Separe DNS de conexão: ping em IP público, nslookup de um nome e ping no nome.", tipo: "terminalSeq", dicas: ["ping 8.8.8.8 testa internet sem DNS.", "Se IP funciona e nome não, é DNS."], solucao: "ping 8.8.8.8\nnslookup exemplo.com\nping exemplo.com", passos: [
{cmd: ["ping 8.8.8.8"], resposta: "64 bytes: time=17 ms", explicacao: "Internet funciona sem precisar de nome."},
{cmd: ["nslookup exemplo.com"], resposta: "Address: 93.184.216.34", explicacao: "DNS também traduz."},
{cmd: ["ping exemplo.com"], resposta: "64 bytes: time=94 ms", explicacao: "Tudo ok: problema pode ser só um site específico."}
]}
]
},
{
t: "Portas: as portas e ramais do prédio",
antes: "Um mesmo servidor oferece vários serviços. No SOC, porta aberta inesperada é um dos alertas mais comuns: pode ser serviço esquecido ou porta de entrada de invasor.",
analogia: "🏢 IP é o prédio; porta é o ramal/apartamento: 80 é a recepção web, 443 a recepção com sigilo, 22 a sala dos administradores.",
passos: [
{titulo: "O que é porta", texto: "Porta é um número de 0 a 65535 que separa serviços no mesmo IP. O navegador usa 80 (HTTP) ou 443 (HTTPS); administração remota segura usa 22 (SSH)."},
{titulo: "Portas famosas", texto: "22 SSH (acesso remoto seguro), 53 DNS, 80 HTTP, 443 HTTPS, 3389 RDP (área de trabalho remota do Windows, muito atacada se exposta)."},
{titulo: "Testar uma porta", texto: "Em laboratório ou rede autorizada, nc -zv testa se uma porta aceita conexão, sem invadir. No Windows, Test-NetConnection faz o mesmo.", codigo: "nc -zv 192.168.0.10 443"},
{titulo: "Porta aberta = risco?", texto: "Depende: 443 aberta num site é normal. 3389 aberta para a internet inteira é risco alto. Contexto manda."}
],
exemplo: {codigo: "nc -zv 192.168.0.10 443\n# Connection succeeded\nnc -zv 192.168.0.10 3389\n# Connection refused", linhas: ["Testamos a porta 443 do servidor do laboratório.", "Succeeded: há serviço web seguro respondendo.", "Testamos 3389 (RDP).", "Refused: fechada, ótimo: ninguém entra por ali."]},
erros: [
{erro: "Testar portas de sistemas de terceiros sem autorização.", correcao: "Isso pode ser ilegal e gerar alerta. Só em laboratório próprio, empresa onde trabalha ou bug bounty autorizado."},
{erro: "Achar que porta aberta já significa invasão.", correcao: "Porta aberta é serviço exposto. Investigamos qual serviço, de quem e se deveria estar ali."}
],
resumo: ["Porta separa serviços no mesmo IP, como ramal no prédio.", "443/80 web, 22 SSH, 3389 RDP (perigosa exposta).", "nc -zv / Test-NetConnection testam, só com autorização."],
quiz: {p: "Servidor da empresa com 3389 aberta para toda a internet. Prioridade?", ops: ["Baixa, é normal", "Alta: RDP exposto é alvo clássico de ataque de senha", "Nenhuma"], certa: 1, exp: "RDP exposto sofre tentativas constantes de adivinhar senha. Fechar ou restringir é urgente."},
desafios: [
{nivel: "Fácil", enunciado: "No laboratório, teste se o servidor 192.168.0.10 tem web segura (443) aberta.", tipo: "terminalSeq", dicas: ["nc -zv IP porta"], solucao: "nc -zv 192.168.0.10 443", passos: [
{cmd: ["nc -zv 192.168.0.10 443"], resposta: "Connection to 192.168.0.10 443 port [tcp/https] succeeded!", explicacao: "Porta 443 aberta: serviço HTTPS no ar."}
]},
{nivel: "Médio", enunciado: "Confira 443 e 3389 no servidor do laboratório e conclua o risco.", tipo: "terminalSeq", dicas: ["Teste as duas portas, uma por vez."], solucao: "nc -zv 192.168.0.10 443\nnc -zv 192.168.0.10 3389", passos: [
{cmd: ["nc -zv 192.168.0.10 443"], resposta: "succeeded!", explicacao: "Web segura aberta, esperado."},
{cmd: ["nc -zv 192.168.0.10 3389"], resposta: "Connection refused", explicacao: "RDP fechado: risco baixo neste servidor."}
]},
{nivel: "Difícil", enunciado: "Alerta: PC interno 10.0.0.57 conectou em 185.220.10.44 na porta 4444 (porta incomum, muito usada por malware). Verifique no laboratório se 4444 responde e consulte o dono do IP.", tipo: "terminalSeq", dicas: ["nc -zv no IP e porta do alerta (simulação autorizada).", "whois para o dono."], solucao: "nc -zv 185.220.10.44 4444\nwhois 185.220.10.44", passos: [
{cmd: ["nc -zv 185.220.10.44 4444"], resposta: "Connection succeeded!", explicacao: "Há algo escutando numa porta típica de controle de malware: escalar alerta."},
{cmd: ["whois 185.220.10.44"], resposta: "Org: Example Hosting BV\nCountry: NL", explicacao: "Hospedagem estrangeira, sem relação com a empresa: evidência forte."}
]}
]
},
{
t: "HTTP, HTTPS e o cadeado: abrindo um site",
antes: "Todo dia você abre sites; no SOC, entender essa conversa ajuda a reconhecer site falso, certificado vencido e dados vazando sem proteção.",
analogia: "✉️ HTTP é cartão-postal (todos leem no caminho); HTTPS é carta em envelope lacrado com identidade conferida na entrega.",
passos: [
{titulo: "A conversa", texto: "Ao abrir um site: DNS traduz o nome, o navegador conecta na porta 443 e pede a página. HTTP é o idioma desse pedido; HTTPS é o mesmo, cifrado (embaralhado)."},
{titulo: "O cadeado", texto: "O cadeado indica certificado válido: o site provou ser quem diz ser e a conversa está cifrada. Não garante que a empresa é honesta."},
{titulo: "Ver por comando", texto: "curl -I pede só o cabeçalho (resumo da resposta). Código 200 = ok, 301 = mudou de endereço, 404 = não existe, 500 = erro do servidor.", codigo: "curl -I https://exemplo.com"},
{titulo: "Sinal de golpe", texto: "Site de banco sem cadeado, nome com erro de ortografia ou certificado para outro nome: pare e investigue antes de digitar senha."}
],
exemplo: {codigo: "curl -I https://exemplo.com\n# HTTP/2 200\n# content-type: text/html", linhas: ["Pedimos só o cabeçalho, sem baixar a página toda.", "200 significa sucesso.", "content-type diz que é uma página HTML."]},
erros: [
{erro: "Achar que cadeado significa site confiável para comprar.", correcao: "Cadeado = conversa cifrada e identidade do domínio. Golpista também consegue certificado para o domínio falso dele."},
{erro: "Digitar senha em página HTTP comum.", correcao: "Sem HTTPS, a senha pode ser lida no caminho. Site sério de login sempre usa HTTPS."}
],
resumo: ["Abrir site = DNS + conexão 443 + pedido HTTP.", "HTTPS cifra e autentica o domínio; não atesta honestidade.", "curl -I mostra código: 200 ok, 404 não existe, 500 erro."],
quiz: {p: "Site com cadeado, mas nome banc0-seguro.example. Você digita a senha?", ops: ["Sim, tem cadeado", "Não: o nome é falso, cadeado não salva", "Só se for rápido"], certa: 1, exp: "O certificado é do domínio falso. Nome errado = golpe, mesmo com cadeado."},
desafios: [
{nivel: "Fácil", enunciado: "Verifique o cabeçalho de https://exemplo.com e diga o código.", tipo: "terminalSeq", dicas: ["curl -I endereço"], solucao: "curl -I https://exemplo.com", passos: [
{cmd: ["curl -I https://exemplo.com"], resposta: "HTTP/2 200\ncontent-type: text/html", explicacao: "200: site no ar e respondendo."}
]},
{nivel: "Médio", enunciado: "Compare o site oficial banco.example e o suspeito banc0-seguro.example pelo cabeçalho.", tipo: "terminalSeq", dicas: ["curl -I nos dois.", "Observe servidor e código."], solucao: "curl -I https://banco.example\ncurl -I https://banc0-seguro.example", passos: [
{cmd: ["curl -I https://banco.example"], resposta: "HTTP/2 200\nserver: banco-prod", explicacao: "Servidor oficial identificado."},
{cmd: ["curl -I https://banc0-seguro.example"], resposta: "HTTP/2 200\nserver: nginx", explicacao: "Também responde e tem HTTPS, mas é outro servidor: golpe bem montado."}
]},
{nivel: "Difícil", enunciado: "Investigação completa do link suspeito: DNS, porta 443 e cabeçalho, juntando evidências para o relatório.", tipo: "terminalSeq", dicas: ["nslookup, depois nc -zv 443, depois curl -I."], solucao: "nslookup banc0-seguro.example\nnc -zv 185.220.10.44 443\ncurl -I https://banc0-seguro.example", passos: [
{cmd: ["nslookup banc0-seguro.example"], resposta: "Address: 185.220.10.44", explicacao: "IP já conhecido de alertas anteriores."},
{cmd: ["nc -zv 185.220.10.44 443"], resposta: "succeeded!", explicacao: "Site falso ativo na 443."},
{cmd: ["curl -I https://banc0-seguro.example"], resposta: "HTTP/2 200\nserver: nginx", explicacao: "Página de golpe no ar: recomendar bloqueio do domínio."}
]}
]
}
],
modulo2: [
{
t: "Terminal: conversando por texto",
antes: "Servidores de empresa quase não têm tela gráfica. No SOC e em suporte, você conversa com a máquina por comandos de texto: rápido, preciso e registrável.",
analogia: "⌨️ Terminal é mandar mensagem de texto para o computador: você escreve uma ordem curta, ele responde na hora.",
passos: [
{titulo: "O que é", texto: "Terminal (ou console/shell) é a janela onde você digita comandos. Shell é o programa que interpreta; no Linux, o mais comum é o bash."},
{titulo: "Primeiros comandos", texto: "whoami diz quem você é, pwd onde você está, ls lista arquivos, date mostra data/hora. Tudo minúsculo, sem acento.", codigo: "whoami\npwd\nls"},
{titulo: "Ajuda embutida", texto: "man ls abre o manual do comando; ls --help resume as opções. Profissional consulta manual, não decora tudo.", codigo: "man ls"},
{titulo: "Histórico e cuidado", texto: "Seta para cima repete comandos. Antes de Enter, releia: comando errado em servidor pode derrubar serviço. Em defesa, comece só lendo."}
],
exemplo: {codigo: "whoami\n# aluno\npwd\n# /home/aluno\nls\n# documentos  logs  relatorios", linhas: ["whoami: usuário logado é aluno.", "pwd: estamos na pasta pessoal dele.", "ls: lista o que há nessa pasta."]},
erros: [
{erro: "Digitar comando com maiúsculas ou acento e achar que quebrou.", correcao: "Linux diferencia maiúsculas. ls funciona; LS não. Releia e tente minúsculo."},
{erro: "Colar comando da internet sem entender.", correcao: "Nunca execute o que não entende, ainda mais com sudo (permissão de administrador). Leia cada palavra antes."}
],
resumo: ["Terminal é conversa por texto com a máquina.", "whoami, pwd, ls, date são o kit inicial.", "man comando é o manual; releia antes do Enter."],
quiz: {p: "Você entrou num servidor e não sabe onde está nem quem é. Primeiros comandos?", ops: ["rm e reboot", "whoami e pwd", "formatar o disco"], certa: 1, exp: "Comece lendo: identidade e localização, sem alterar nada."},
desafios: [
{nivel: "Fácil", enunciado: "Identifique-se e descubra em que pasta você está.", tipo: "terminalSeq", dicas: ["whoami depois pwd."], solucao: "whoami\npwd", passos: [
{cmd: ["whoami"], resposta: "aluno", explicacao: "Você está como usuário aluno, sem poderes de administrador."},
{cmd: ["pwd"], resposta: "/home/aluno", explicacao: "Sua pasta pessoal."}
]},
{nivel: "Médio", enunciado: "Liste os arquivos, veja a data e abra ajuda resumida do ls.", tipo: "terminalSeq", dicas: ["ls, date, ls --help"], solucao: "ls\ndate\nls --help", passos: [
{cmd: ["ls"], resposta: "documentos  logs  relatorios", explicacao: "Há uma pasta logs: guarde para depois."},
{cmd: ["date"], resposta: "sáb 26 dez 2026 19:10:00 -03", explicacao: "Data/hora do servidor: essencial para correlacionar alertas."},
{cmd: ["ls --help"], resposta: "Uso: ls [OPÇÃO]... [ARQUIVO]...", explicacao: "Ajuda resumida sem sair do terminal."}
]},
{nivel: "Difícil", enunciado: "Plantão: confirme usuário, pasta, conteúdo e hora, nessa ordem, para abrir o registro da investigação.", tipo: "terminalSeq", dicas: ["whoami, pwd, ls, date"], solucao: "whoami\npwd\nls\ndate", passos: [
{cmd: ["whoami"], resposta: "analista.soc", explicacao: "Conta de trabalho do SOC."},
{cmd: ["pwd"], resposta: "/home/analista.soc", explicacao: "Pasta pessoal do analista."},
{cmd: ["ls"], resposta: "logs  relatorios  casos", explicacao: "Material de casos à mão."},
{cmd: ["date"], resposta: "sáb 26 dez 2026 19:12:00 -03", explicacao: "Hora registrada para o relatório."}
]}
]
},
{
t: "Permissões: quem pode ver o quê",
antes: "Vazamento muitas vezes é arquivo importante aberto para todos. No SOC, checar permissão é checar quem poderia ter lido ou alterado um arquivo.",
analogia: "🔑 Permissão é a chave de cada sala: dono entra e mexe, equipe só olha, visitante nem encosta.",
passos: [
{titulo: "Três públicos", texto: "Cada arquivo tem dono (usuário), grupo (equipe) e outros (todo o resto). Para cada um: ler (r), escrever (w) e executar (x)."},
{titulo: "Ler o ls -l", texto: "ls -l mostra detalhes: -rw-r--r-- significa dono lê/escreve, grupo e outros só leem. Começando com d, é pasta.", codigo: "ls -l"},
{titulo: "Números", texto: "r=4, w=2, x=1. Somando: 6 = ler+escrever, 7 = tudo, 4 = só ler. chmod 600 deixa arquivo só do dono.", codigo: "chmod 600 segredo.txt"},
{titulo: "Sudo", texto: "sudo executa como administrador (root). Poder total exige motivo claro e registro. No SOC, sudo sem necessidade é achado de auditoria."}
],
exemplo: {codigo: "ls -l\n# -rw-r--r-- aluno relatorio.txt\n# -rw------- aluno senhas.txt\n# drwxr-xr-x aluno logs", linhas: ["relatorio.txt: dono lê/escreve, resto só lê.", "senhas.txt: só o dono acessa. Correto para segredo.", "logs é pasta (d) que todos podem atravessar e listar."]},
erros: [
{erro: "chmod 777 para resolver rápido.", correcao: "777 abre para todo mundo ler, escrever e executar. Nunca em arquivo de trabalho: use o mínimo necessário."},
{erro: "Usar sudo para tudo.", correcao: "Se errar como root, o estrago é total. Sudo só quando a tarefa exige, e sabendo o porquê."}
],
resumo: ["Dono, grupo e outros; r ler, w escrever, x executar.", "ls -l revela permissões; 600 = só dono, 777 = perigo.", "Sudo é poder de administrador: pouco e registrado."],
quiz: {p: "Arquivo de senhas com -rw-r--r--. Problema?", ops: ["Nenhum", "Qualquer usuário do sistema pode ler as senhas", "Está executável demais"], certa: 1, exp: "Grupo e outros têm r (leitura). Segredo deve ser 600: -rw-------."},
desafios: [
{nivel: "Fácil", enunciado: "Liste arquivos com detalhes para ver permissões.", tipo: "terminalSeq", dicas: ["ls -l"], solucao: "ls -l", passos: [
{cmd: ["ls -l"], resposta: "-rw-r--r-- aluno relatorio.txt\n-rw------- aluno senhas.txt", explicacao: "Relatório legível por todos; senhas só do dono."}
]},
{nivel: "Médio", enunciado: "Você achou chaves.txt legível por todos. Liste, corrija para só o dono e confira.", tipo: "terminalSeq", dicas: ["ls -l, chmod 600, ls -l de novo."], solucao: "ls -l\nchmod 600 chaves.txt\nls -l", passos: [
{cmd: ["ls -l"], resposta: "-rw-r--r-- aluno chaves.txt", explicacao: "Todos leem: risco confirmado."},
{cmd: ["chmod 600 chaves.txt"], resposta: "", explicacao: "Sem saída é normal: comando funcionou em silêncio."},
{cmd: ["ls -l"], resposta: "-rw------- aluno chaves.txt", explicacao: "Agora só o dono acessa. Registre a correção."}
]},
{nivel: "Difícil", enunciado: "Auditoria rápida: liste a pasta casos, trave o arquivo clientes.txt (600) e confirme listando só ele.", tipo: "terminalSeq", dicas: ["ls -l casos, chmod 600 casos/clientes.txt, ls -l casos/clientes.txt"], solucao: "ls -l casos\nchmod 600 casos/clientes.txt\nls -l casos/clientes.txt", passos: [
{cmd: ["ls -l casos"], resposta: "-rw-r--r-- aluno clientes.txt\n-rw-r--r-- aluno notas.txt", explicacao: "Dados de clientes legíveis por qualquer usuário."},
{cmd: ["chmod 600 casos/clientes.txt"], resposta: "", explicacao: "Acesso restringido ao dono."},
{cmd: ["ls -l casos/clientes.txt"], resposta: "-rw------- aluno casos/clientes.txt", explicacao: "Correção verificada para o relatório de auditoria."}
]}
]
},
{
t: "Navegar por pastas: o mapa do sistema",
antes: "Logs, relatórios e evidências moram em pastas. Quem navega bem no terminal encontra evidência em segundos durante um incidente.",
analogia: "🗂️ Pastas são gavetas dentro de gavetas: / é o armário inteiro, /home/aluno é a sua gaveta.",
passos: [
{titulo: "Onde estou, o que há", texto: "pwd mostra a pasta atual. ls lista; ls -la mostra também arquivos ocultos (começam com ponto).", codigo: "pwd\nls -la"},
{titulo: "Mover-se", texto: "cd pasta entra; cd .. volta um nível; cd ~ vai para sua pasta pessoal; cd / vai para a raiz do sistema.", codigo: "cd logs\ncd .."},
{titulo: "Criar", texto: "mkdir cria pasta; touch cria arquivo vazio (ou atualiza a data dele). Organize cada caso numa pasta própria.", codigo: "mkdir caso-185\ntouch caso-185/notas.txt"},
{titulo: "Ler arquivo", texto: "cat mostra o arquivo inteiro; less mostra por páginas (q sai). Arquivo grande: prefira less ou grep, lição seguinte.", codigo: "cat notas.txt"}
],
exemplo: {codigo: "pwd\n# /home/aluno\nmkdir caso-185\ncd caso-185\ntouch notas.txt\nls", linhas: ["Começamos na pasta pessoal.", "Criamos a pasta do caso do IP 185.220.10.44.", "Entramos nela com cd.", "touch cria o arquivo de notas; ls confirma."]},
erros: [
{erro: "Se perder e não saber em que pasta está.", correcao: "pwd sempre que duvidar. E cd ~ te leva para casa de qualquer lugar."},
{erro: "Criar arquivo sem saber onde ele foi parar.", correcao: "touch cria na pasta atual. Confira com pwd antes e ls depois."}
],
resumo: ["pwd localiza, ls lista, cd move (.. volta, ~ é casa).", "mkdir cria pasta, touch cria arquivo, cat lê.", "Uma pasta por caso mantém evidência organizada."],
quiz: {p: "Você está em /home/aluno/logs e quer voltar para /home/aluno. Comando?", ops: ["cd ..", "cd logs", "mkdir .."], certa: 0, exp: "cd .. sobe um nível, de logs para a pasta pessoal."},
desafios: [
{nivel: "Fácil", enunciado: "Entre na pasta logs, confirme onde está e liste o conteúdo.", tipo: "terminalSeq", dicas: ["cd logs, pwd, ls"], solucao: "cd logs\npwd\nls", passos: [
{cmd: ["cd logs"], resposta: "", explicacao: "Entrou sem erro: silêncio é sucesso."},
{cmd: ["pwd"], resposta: "/home/aluno/logs", explicacao: "Você está dentro de logs."},
{cmd: ["ls"], resposta: "acesso.log  auth.log  erro.log", explicacao: "auth.log guarda logins: material de SOC."}
]},
{nivel: "Médio", enunciado: "Crie a pasta caso-185, entre nela, crie notas.txt e liste.", tipo: "terminalSeq", dicas: ["mkdir, cd, touch, ls"], solucao: "mkdir caso-185\ncd caso-185\ntouch notas.txt\nls", passos: [
{cmd: ["mkdir caso-185"], resposta: "", explicacao: "Pasta do caso criada."},
{cmd: ["cd caso-185"], resposta: "", explicacao: "Dentro da pasta do caso."},
{cmd: ["touch notas.txt"], resposta: "", explicacao: "Arquivo de notas criado vazio."},
{cmd: ["ls"], resposta: "notas.txt", explicacao: "Estrutura pronta para investigar."}
]},
{nivel: "Difícil", enunciado: "Leia o início do caso: vá para logs, leia auth.log com cat, volte um nível e confirme a pasta.", tipo: "terminalSeq", dicas: ["cd logs, cat auth.log, cd .., pwd"], solucao: "cd logs\ncat auth.log\ncd ..\npwd", passos: [
{cmd: ["cd logs"], resposta: "", explicacao: "Na pasta de registros."},
{cmd: ["cat auth.log"], resposta: "19:01 login ok aluno\n19:03 FAILED admin de 185.220.10.44", explicacao: "Falha de login do IP suspeito: evidência encontrada."},
{cmd: ["cd .."], resposta: "", explicacao: "Voltou um nível."},
{cmd: ["pwd"], resposta: "/home/aluno", explicacao: "De volta à pasta pessoal."}
]}
]
},
{
t: "Ler registros e procurar texto: grep no SOC",
antes: "Log (registro de eventos) é a caixa-preta do sistema. SOC júnior passa o dia procurando agulha em palheiro: grep é o ímã.",
analogia: "🔎 grep é o Ctrl+F do terminal: você diz a palavra, ele mostra só as linhas que a contêm.",
passos: [
{titulo: "O que é log", texto: "Log registra quem fez o quê e quando: login ok, login falhou, erro. auth.log cuida de autenticação (login); acesso.log, de visitas ao site."},
{titulo: "grep básico", texto: "grep FAILED auth.log mostra só linhas com FAILED. Aspas protegem textos com espaço ou símbolo.", codigo: "grep FAILED auth.log"},
{titulo: "Contar e ignorar caixa", texto: "grep -c conta linhas; -i ignora maiúsculas/minúsculas. Contar falhas por IP mostra ataque de força bruta (tentar muitas senhas).", codigo: "grep -c FAILED auth.log"},
{titulo: "Combinar", texto: "O símbolo | (pipe, cano) passa a saída de um comando para outro: grep FAILED auth.log | grep 185.220.10.44 filtra duas vezes.", codigo: "grep FAILED auth.log | grep 185.220.10.44"}
],
exemplo: {codigo: "grep FAILED auth.log\n# 19:03 FAILED admin de 185.220.10.44\n# 19:03 FAILED admin de 185.220.10.44\ngrep -c FAILED auth.log\n# 42", linhas: ["grep filtrou só as falhas de login.", "Mesmo IP repetindo: padrão de força bruta.", "grep -c conta: 42 falhas no total."]},
erros: [
{erro: "Abrir log gigante com cat e rolar na mão.", correcao: "Use grep para filtrar e -c para contar. cat só em arquivo pequeno."},
{erro: "Esquecer aspas e o terminal interpretar símbolos.", correcao: "Texto com espaço ou símbolo vai entre aspas: grep \"login failed\" auth.log."}
],
resumo: ["Log é a caixa-preta: quem, o quê, quando.", "grep filtra linhas; -c conta; -i ignora caixa.", "Pipe | combina filtros para isolar um IP."],
quiz: {p: "42 linhas FAILED do mesmo IP em 2 minutos indicam provavelmente:", ops: ["Usuário esquecido", "Força bruta: tentativa automatizada de senhas", "Sistema atualizado"], certa: 1, exp: "Volume e repetição em pouco tempo são assinatura de força bruta."},
desafios: [
{nivel: "Fácil", enunciado: "Mostre só as falhas de login do auth.log.", tipo: "terminalSeq", dicas: ["grep FAILED auth.log"], solucao: "grep FAILED auth.log", passos: [
{cmd: ["grep FAILED auth.log", "grep \"failed\" auth.log"], resposta: "19:03 FAILED admin de 185.220.10.44\n19:04 FAILED admin de 185.220.10.44", explicacao: "Falhas concentradas num IP externo."}
]},
{nivel: "Médio", enunciado: "Conte as falhas totais e depois mostre só as do IP 185.220.10.44.", tipo: "terminalSeq", dicas: ["grep -c FAILED auth.log", "grep 185.220.10.44 auth.log"], solucao: "grep -c FAILED auth.log\ngrep 185.220.10.44 auth.log", passos: [
{cmd: ["grep -c FAILED auth.log"], resposta: "42", explicacao: "42 falhas: muito acima do normal."},
{cmd: ["grep 185.220.10.44 auth.log"], resposta: "19:03 FAILED admin de 185.220.10.44\n19:04 FAILED admin de 185.220.10.44\n19:05 FAILED root de 185.220.10.44", explicacao: "Todas do mesmo IP, tentando admin e root."}
]},
{nivel: "Difícil", enunciado: "Prove se houve sucesso depois das falhas: filtre FAILED do IP, conte, e procure login ok do mesmo IP.", tipo: "terminalSeq", dicas: ["Pipe: grep FAILED auth.log | grep IP", "Depois grep \"login ok\" filtrando o IP."], solucao: "grep FAILED auth.log | grep 185.220.10.44\ngrep -c 185.220.10.44 auth.log\ngrep \"login ok\" auth.log | grep 185.220.10.44", passos: [
{cmd: ["grep FAILED auth.log | grep 185.220.10.44"], resposta: "19:03 FAILED admin de 185.220.10.44\n19:04 FAILED admin de 185.220.10.44", explicacao: "Falhas confirmadas daquele IP."},
{cmd: ["grep -c 185.220.10.44 auth.log"], resposta: "42", explicacao: "42 registros do IP no log inteiro."},
{cmd: ["grep \"login ok\" auth.log | grep 185.220.10.44", "grep \"login ok\" auth.log"], resposta: "", explicacao: "Nenhum sucesso: o ataque falhou, mas deve ser bloqueado e reportado."}
]}
]
}
],
modulo3: [
{
t: "O que é um SOC e um alerta",
antes: "SOC júnior é a porta de entrada mais comum em segurança: você vigia alertas, separa ruído de perigo real e escala o que importa. É trabalho de defesa, 100% legal.",
analogia: "🚨 SOC é a central de monitoramento do prédio: câmeras e sensores geram alertas; o analista confere se é gato no telhado ou invasor de verdade.",
passos: [
{titulo: "O que é SOC", texto: "SOC (Security Operations Center, centro de operações de segurança) é a equipe que monitora sistemas 24h procurando sinais de ataque e respondendo a incidentes (eventos de segurança confirmados)."},
{titulo: "Alerta x incidente", texto: "Alerta é um sinal automático: algo fugiu do padrão. Incidente é quando a investigação confirma problema real. A maioria dos alertas é falso positivo (alarme sem perigo)."},
{titulo: "Seu trabalho júnior", texto: "Triagem: ler o alerta, coletar evidências (log, IP, horário), classificar gravidade e escalar para o analista sênior com um resumo claro."},
{titulo: "Regra de ouro ética", texto: "Só sistemas da empresa ou com autorização escrita (laboratório, bug bounty). Defender e investigar é a profissão; invadir sistema alheio é crime."}
],
exemplo: {codigo: "ALERTA 19:05 - multiplas falhas de login\norigem: 185.220.10.44  destino: servidor-ssh\ngravidade: alta  acao: investigar e escalar", linhas: ["Horário e tipo do alerta: falhas de login em sequência.", "Origem externa desconhecida, destino é servidor importante.", "Gravidade alta pede investigação imediata e escalação."]},
erros: [
{erro: "Ignorar alerta porque ontem era falso positivo.", correcao: "Cada alerta se verifica. O ataque real costuma parecer igual ao ruído no começo."},
{erro: "Escalar sem evidência: só dizer que deu alerta.", correcao: "Escale com IP, horário, quantidade e o que você já conferiu. Isso economiza o tempo do sênior."}
],
resumo: ["SOC monitora e responde; júnior faz triagem e escala.", "Alerta é sinal; incidente é perigo confirmado.", "Só defesa autorizada: empresa, laboratório ou bug bounty."],
quiz: {p: "Alerta de 42 falhas de login de IP externo desconhecido. Primeiro passo do júnior?", ops: ["Desligar o servidor", "Coletar evidências no log e classificar a gravidade", "Ignorar, deve ser erro"], certa: 1, exp: "Triagem: evidência primeiro, decisão depois, com registro de tudo."},
desafios: [
{nivel: "Fácil", enunciado: "Comece o plantão: confirme usuário, hora e liste a pasta de logs.", tipo: "terminalSeq", dicas: ["whoami, date, ls logs"], solucao: "whoami\ndate\nls logs", passos: [
{cmd: ["whoami"], resposta: "analista.soc", explicacao: "Você está na conta de trabalho."},
{cmd: ["date"], resposta: "sáb 26 dez 2026 19:05:00 -03", explicacao: "Hora do plantão registrada."},
{cmd: ["ls logs"], resposta: "acesso.log  auth.log  erro.log", explicacao: "auth.log é onde login aparece."}
]},
{nivel: "Médio", enunciado: "Alerta novo: falhas de login. Conte as falhas e veja as linhas do IP suspeito.", tipo: "terminalSeq", dicas: ["grep -c FAILED logs/auth.log", "grep 185.220.10.44 logs/auth.log"], solucao: "grep -c FAILED logs/auth.log\ngrep 185.220.10.44 logs/auth.log", passos: [
{cmd: ["grep -c FAILED logs/auth.log"], resposta: "42", explicacao: "Volume alto: não é usuário esquecido."},
{cmd: ["grep 185.220.10.44 logs/auth.log"], resposta: "19:03 FAILED admin de 185.220.10.44\n19:04 FAILED root de 185.220.10.44", explicacao: "Tentando contas poderosas: gravidade alta."}
]},
{nivel: "Difícil", enunciado: "Triagem completa: conte falhas, confirme se houve login ok do IP e consulte o dono do IP para escalar.", tipo: "terminalSeq", dicas: ["grep -c, grep login ok com pipe, whois."], solucao: "grep -c FAILED logs/auth.log\ngrep \"login ok\" logs/auth.log | grep 185.220.10.44\nwhois 185.220.10.44", passos: [
{cmd: ["grep -c FAILED logs/auth.log"], resposta: "42", explicacao: "42 tentativas registradas."},
{cmd: ["grep \"login ok\" logs/auth.log | grep 185.220.10.44", "grep \"login ok\" logs/auth.log"], resposta: "", explicacao: "Sem sucesso do atacante: boa notícia para o relatório."},
{cmd: ["whois 185.220.10.44"], resposta: "Org: Example Hosting BV\nCountry: NL", explicacao: "Origem externa sem relação com a empresa: escalar como alta."}
]}
]
},
{
t: "Investigação guiada: IP estranho no log",
antes: "Esta é a investigação clássica de entrevista para SOC júnior: um IP estranho aparece no log e você precisa dizer o que aconteceu, com evidências.",
analogia: "🕵️ Investigar é seguir pegadas na lama: cada linha de log é uma pegada com hora, direção e tamanho.",
passos: [
{titulo: "Pergunta 1: o que fez?", texto: "Filtre o IP no log inteiro: grep IP auth.log. Veja ações, contas tentadas e horários de início e fim."},
{titulo: "Pergunta 2: conseguiu?", texto: "Procure sucesso do mesmo IP: grep \"login ok\" com pipe para o IP. Sem sucesso = tentativa barrada; com sucesso = incidente grave."},
{titulo: "Pergunta 3: quem é?", texto: "whois mostra dono e país do IP público; nslookup pode revelar domínio associado. Informação pública, sem tocar no sistema alheio.", codigo: "whois 185.220.10.44"},
{titulo: "Concluir e recomendar", texto: "Resumo em 4 linhas: o quê, quando, impacto, recomendação (bloquear IP no firewall, reforçar senha, ativar 2FA - segundo fator de login)."}
],
exemplo: {codigo: "grep 185.220.10.44 logs/auth.log | head\n# 19:03 FAILED admin\n# 19:05 FAILED root\ngrep \"login ok\" logs/auth.log | grep 185.220.10.44\n# (nada)", linhas: ["head mostra as primeiras linhas do IP.", "Ele tentou admin e root, contas de poder.", "Nenhum login ok: ataque não entrou."]},
erros: [
{erro: "Concluir invasão só pelas falhas.", correcao: "Falha é tentativa. Invasão exige sucesso ou outra evidência. Precisão no relatório é credibilidade."},
{erro: "Tentar contra-atacar o IP suspeito.", correcao: "Ilegal e fora do papel. Defesa é bloquear, registrar e escalar, nunca revidar."}
],
resumo: ["Investigar = o que fez, conseguiu?, quem é?", "grep filtra, whois identifica dono público.", "Conclusão curta com recomendação defensiva."],
quiz: {p: "42 falhas, nenhum sucesso, IP de hospedagem estrangeira. Conclusão correta?", ops: ["Empresa invadida", "Tentativa de força bruta barrada; recomendar bloqueio do IP", "Nada aconteceu"], certa: 1, exp: "Tentativa real, impacto zero até aqui, ação defensiva clara."},
desafios: [
{nivel: "Fácil", enunciado: "Veja tudo que o IP 185.220.10.44 fez no auth.log.", tipo: "terminalSeq", dicas: ["grep IP logs/auth.log"], solucao: "grep 185.220.10.44 logs/auth.log", passos: [
{cmd: ["grep 185.220.10.44 logs/auth.log"], resposta: "19:03 FAILED admin de 185.220.10.44\n19:04 FAILED root de 185.220.10.44\n19:05 FAILED admin de 185.220.10.44", explicacao: "Só falhas, mirando contas poderosas."}
]},
{nivel: "Médio", enunciado: "Conte os registros do IP e verifique se algum login dele deu certo.", tipo: "terminalSeq", dicas: ["grep -c IP", "grep login ok com pipe."], solucao: "grep -c 185.220.10.44 logs/auth.log\ngrep \"login ok\" logs/auth.log | grep 185.220.10.44", passos: [
{cmd: ["grep -c 185.220.10.44 logs/auth.log"], resposta: "42", explicacao: "42 tentativas em poucos minutos."},
{cmd: ["grep \"login ok\" logs/auth.log | grep 185.220.10.44", "grep \"login ok\" logs/auth.log"], resposta: "", explicacao: "Zero sucesso: barreira funcionou."}
]},
{nivel: "Difícil", enunciado: "Feche a identidade: whois do IP, nslookup do domínio de golpe ligado a ele e teste da porta 4444 no laboratório autorizado.", tipo: "terminalSeq", dicas: ["whois, nslookup banc0-seguro.example, nc -zv IP 4444"], solucao: "whois 185.220.10.44\nnslookup banc0-seguro.example\nnc -zv 185.220.10.44 4444", passos: [
{cmd: ["whois 185.220.10.44"], resposta: "Org: Example Hosting BV\nCountry: NL", explicacao: "Hospedagem estrangeira, sem vínculo com a empresa."},
{cmd: ["nslookup banc0-seguro.example"], resposta: "Address: 185.220.10.44", explicacao: "O mesmo IP hospeda o site de golpe: mesmo ator provável."},
{cmd: ["nc -zv 185.220.10.44 4444"], resposta: "Connection succeeded!", explicacao: "Porta típica de controle de malware aberta: escalar como crítico."}
]}
]
},
{
t: "Projeto: plantão simulado completo",
antes: "Projeto final da trilha: um plantão inteiro, do alerta ao relatório curto. É exatamente o roteiro que você contaria numa entrevista para SOC júnior.",
analogia: "🧯 Plantão é como bombeiro de prontidão: alarme toca, você verifica, contém o fogo e escreve o que aconteceu.",
passos: [
{titulo: "1. Receber e registrar", texto: "Anote hora, alerta e sua identidade no terminal. Registro desde o início protege você e a empresa."},
{titulo: "2. Coletar evidências", texto: "grep no log: quantidade, contas, sucesso ou não. whois e nslookup para identidade pública do IP/domínio."},
{titulo: "3. Classificar", texto: "Gravidade por impacto e sucesso: tentativa barrada = alta para bloquear; sucesso do atacante = crítica, escalar na hora."},
{titulo: "4. Relatório curto", texto: "Modelo: O quê / Quando / Evidências / Impacto / Recomendação. Cinco linhas claras valem mais que duas páginas confusas."}
],
exemplo: {codigo: "# RELATORIO - 26/12 19:10\n# O que: forca bruta SSH de 185.220.10.44\n# Quando: 19:03-19:05, 42 tentativas\n# Impacto: nenhum login com sucesso\n# Acao: bloquear IP, revisar 2FA, escalar", linhas: ["Título com data e hora do relatório.", "O quê e quem, numa linha.", "Janela de tempo e volume provam padrão automatizado.", "Impacto zero declarado com base no log.", "Recomendação defensiva e escalação fecham o caso."]},
erros: [
{erro: "Relatório sem números nem horários.", correcao: "Sem 42 tentativas e 19:03-19:05, o sênior não avalia gravidade. Evidência quantificada sempre."},
{erro: "Apagar ou editar log durante a investigação.", correcao: "Log é evidência: só leia e copie. Alterar destrói prova e pode ser falta grave."}
],
resumo: ["Plantão: registrar, coletar, classificar, relatar.", "Evidência com número e hora sustenta a conclusão.", "Relatório de 5 linhas: o quê, quando, impacto, ação."],
quiz: {p: "No meio do plantão você descobre login ok do IP suspeito. Mudança imediata?", ops: ["Continuar tranquilo", "Virar incidente crítico e escalar na hora", "Apagar o log"], certa: 1, exp: "Sucesso do atacante muda tudo: contenção e escalação imediatas."},
desafios: [
{nivel: "Fácil", enunciado: "Abertura do plantão: quem é você, que horas são e quais logs existem?", tipo: "terminalSeq", dicas: ["whoami, date, ls logs"], solucao: "whoami\ndate\nls logs", passos: [
{cmd: ["whoami"], resposta: "analista.soc", explicacao: "Identidade registrada."},
{cmd: ["date"], resposta: "sáb 26 dez 2026 19:10:00 -03", explicacao: "Início do plantão."},
{cmd: ["ls logs"], resposta: "acesso.log  auth.log  erro.log", explicacao: "Fontes de evidência disponíveis."}
]},
{nivel: "Médio", enunciado: "Alerta de força bruta: conte falhas, isole o IP e confirme que não houve sucesso.", tipo: "terminalSeq", dicas: ["grep -c FAILED", "grep IP", "grep login ok com pipe"], solucao: "grep -c FAILED logs/auth.log\ngrep 185.220.10.44 logs/auth.log\ngrep \"login ok\" logs/auth.log | grep 185.220.10.44", passos: [
{cmd: ["grep -c FAILED logs/auth.log"], resposta: "42", explicacao: "Volume de ataque automatizado."},
{cmd: ["grep 185.220.10.44 logs/auth.log"], resposta: "19:03 FAILED admin de 185.220.10.44\n19:05 FAILED root de 185.220.10.44", explicacao: "Contas poderosas na mira."},
{cmd: ["grep \"login ok\" logs/auth.log | grep 185.220.10.44", "grep \"login ok\" logs/auth.log"], resposta: "", explicacao: "Sem sucesso: impacto zero até aqui."}
]},
{nivel: "Projeto", enunciado: "Plantão completo: conte falhas, identifique o dono do IP, ligue ao domínio de golpe e confirme a porta 4444. Depois, mentalmente, monte o relatório de 5 linhas.", tipo: "terminalSeq", dicas: ["grep -c, whois, nslookup, nc -zv.", "Relatório: o quê/quando/evidência/impacto/ação."], solucao: "grep -c FAILED logs/auth.log\nwhois 185.220.10.44\nnslookup banc0-seguro.example\nnc -zv 185.220.10.44 4444", passos: [
{cmd: ["grep -c FAILED logs/auth.log"], resposta: "42", explicacao: "42 tentativas: força bruta confirmada."},
{cmd: ["whois 185.220.10.44"], resposta: "Org: Example Hosting BV\nCountry: NL", explicacao: "Origem externa identificada."},
{cmd: ["nslookup banc0-seguro.example"], resposta: "Address: 185.220.10.44", explicacao: "Mesmo IP do golpe: casos ligados."},
{cmd: ["nc -zv 185.220.10.44 4444"], resposta: "Connection succeeded!", explicacao: "Porta de controle aberta. Relatório: bloquear IP e domínio, escalar crítico, revisar 2FA."}
]}
]
}
]
};
