(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const Dl="2026-12-14",Ul=["Seg","Ter","Qua","Qui","Sex","Sáb","Dom"],Il=[{tag:"",note:"Começo de ciclo: carga de trabalho normal, parando 1–2 reps antes da falha.",steps:8,incl:6,min:30,kq:234,bk:15,kb:90,ks:150,sat:{t:"esteira",incl:6,min:30,k:234},dom:{incl:6,min:40,k:312},noteFirst:"Semana de retorno: uns 70% da carga, parando 3–4 reps antes da falha.",tagFirst:"Retorno"},{tag:"",note:"Carga normal de volta.",steps:9,incl:9,min:35,kq:340,bk:20,kb:120,ks:180,sat:{t:"hiit",x:8,min:16,k:160},dom:{incl:9,min:45,k:437}},{tag:"",note:"Cardio mais longo nos dias de academia.",steps:10,incl:9,min:40,kq:388,bk:20,kb:120,ks:200,sat:{t:"hiit",x:10,min:20,k:200},dom:{incl:9,alt:1,min:50,k:540}},{tag:"",note:"Inclinação 12 na esteira.",steps:10,incl:12,min:35,kq:413,bk:20,kb:120,ks:200,sat:{t:"hiit",x:10,min:20,k:200},dom:{incl:12,min:50,k:590}},{tag:"Leve",deload:!0,note:"Semana leve (deload): 2 séries a menos por exercício e ~60% da carga. Serve pra recuperar antes do próximo ciclo.",steps:8,incl:6,min:30,kq:234,bk:15,kb:90,ks:150,sat:{t:"esteira",incl:6,min:30,k:234},dom:{incl:6,min:40,k:312}}],Nl={"2026-12-24":"Véspera de Natal: se não der, passe pro domingo.","2026-12-25":"Natal: se a academia fechar, faça 40 min de caminhada.","2026-12-31":"Réveillon: treine cedo.","2027-01-01":"Ano Novo: se a academia fechar, faça 40 min de caminhada.","2027-01-10":"Refaça a bioimpedância nesta semana (em jejum, mesmo horário)."},Fl=[{t:"Presencial",s:"Sem academia",g:"cardio",items:[],cardio:"walk",note:"Dia de escritório: o objetivo é bater os passos."},{t:"Presencial",s:"Sem academia",g:"cardio",items:[],cardio:"walk",note:"Dia de escritório: o objetivo é bater os passos."},{t:"Push",s:"Peito, ombro, tríceps",g:"push",items:["supino","inclinado","desenv","lateral","triceps","mergulho"],cardio:"tread"},{t:"Pull",s:"Costas, bíceps",g:"pull",items:["puxada","apoiada","facepull","rosca"],cardio:"tread"},{t:"Pernas",s:"Pernas + core",g:"legs",items:["agacha","stiff","afundo","extensora","pantu","prancha"],cardio:"bike"},{t:"Full body",tFirst:"Full body leve",s:"+ HIIT",sFirst:"+ esteira",g:"full",items:["terra","inclinado","uni","swing"],cardio:"sat"},{t:"Cardio longo",s:"Sem musculação",g:"cardio",items:[],cardio:"dom"}],Ol={start:Dl,dayNames:Ul,weeks:Il,notes:Nl,days:Fl},zl={peito:"Peito (empurrar na horizontal)",ombro:"Ombro (empurrar pra cima)","ombro-iso":"Ombro (isolado)",puxada:"Costas (puxar de cima)",remada:"Costas (remada)",biceps:"Bíceps",triceps:"Tríceps",quadriceps:"Pernas (agachar)",posterior:"Posterior e quadril",panturrilha:"Panturrilha",core:"Core",cardio:"Cardio"},Bl={supino:{n:"Supino reto com barra",g:"peito",pat:"bench",p:{tool:"bar",angle:0},rx:"4 × 6–8 · descanso 2 min",m:["peito triceps ombroF",""],lab:["Desce controlando · 2 s","Empurra · 1 s"],tm:[2,1.1],c:["Escápulas juntas e pés firmes no chão","A barra desce até a linha do mamilo","Cotovelos a uns 45–70° do tronco, não abertos a 90°"]},"supino-halteres":{n:"Supino reto com halteres",g:"peito",pat:"bench",p:{tool:"db",angle:0},rx:"4 × 8–10 · descanso 90 s",m:["peito triceps ombroF",""],lab:["Desce controlando · 2 s","Empurra · 1 s"],tm:[2,1.1],c:["Halteres descem ao lado do peito","Antebraços na vertical embaixo dos halteres","Junte em cima sem bater um no outro"]},inclinado:{n:"Supino inclinado com halteres",g:"peito",pat:"bench",p:{tool:"db",angle:30},rx:"3 × 8–10 · descanso 90 s",m:["peito ombroF","triceps","Ênfase na parte de cima do peitoral."],lab:["Desce controlando · 2 s","Empurra · 1 s"],tm:[2,1.1],c:["Banco a 30°","Os halteres descem até a linha do peito","Junte os halteres em cima, sem bater"]},"inclinado-barra":{n:"Supino inclinado com barra",g:"peito",pat:"bench",p:{tool:"bar",angle:30},rx:"3 × 6–8 · descanso 2 min",m:["peito ombroF","triceps","Ênfase na parte de cima do peitoral."],lab:["Desce controlando · 2 s","Empurra · 1 s"],tm:[2,1.1],c:["Banco a 30°","A barra desce na parte de cima do peito","Sobe em linha reta, acima dos ombros"]},crucifixo:{n:"Crucifixo com halteres",g:"peito",pat:"fly",p:{},rx:"3 × 10–12 · descanso 60 s",m:["peito","ombroF"],lab:["Abre devagar · 2 s","Fecha · 1 s"],tm:[2,1.1],c:["Cotovelos levemente dobrados e fixos","Abra até sentir o peito alongar, não além do ombro","Feche como se abraçasse uma árvore"]},"chest-press":{n:"Supino na máquina (chest press)",g:"peito",pat:"chestMachine",p:{},rx:"3 × 10–12 · descanso 60 s",m:["peito triceps ombroF",""],lab:["Volta controlando · 2 s","Empurra · 1 s"],tm:[2,1.1],c:["Ajuste o banco: pegadores na linha do meio do peito","Costas coladas no encosto","Estenda sem travar os cotovelos"]},flexao:{n:"Flexão de braço",g:"peito",pat:"pushup",p:{},rx:"3 × máx. (até 15) · descanso 60 s",m:["peito triceps","ombroF abdomen"],lab:["Desce · 2 s","Sobe · 1 s"],tm:[1.8,1],c:["Corpo em linha reta da cabeça aos calcanhares","Cotovelos a uns 45° do tronco","Peito quase encosta no chão"]},mergulho:{n:"Mergulho nas paralelas",g:"peito",pat:"dips",p:{},rx:"3 × 8–12 · descanso 90 s",m:["peito triceps","ombroF","Tronco inclinado puxa mais pro peito; reto, mais pro tríceps."],lab:["Desce · 2 s","Sobe · 1 s"],tm:[2,1.1],c:["Tronco um pouco inclinado à frente","Desce até o braço ficar paralelo ao chão","Se o ombro doer, troque por mergulho no banco"]},desenv:{n:"Desenvolvimento com halteres",g:"ombro",pat:"ohp",p:{tool:"db"},rx:"3 × 8–10 · descanso 90 s",m:["ombroF ombroL","triceps trapezio"],lab:["Empurra · 1 s","Desce controlando · 2 s"],tm:[1.1,2],c:["Costas apoiadas e abdômen firme","Os halteres partem da altura das orelhas","Sobe até quase estender, sem travar o cotovelo"]},militar:{n:"Desenvolvimento militar com barra (em pé)",g:"ombro",pat:"ohp",p:{tool:"bar"},rx:"4 × 6–8 · descanso 2 min",m:["ombroF ombroL","triceps trapezio abdomen"],lab:["Empurra · 1 s","Desce controlando · 2 s"],tm:[1.1,2],c:["Barra parte da clavícula, cotovelos um pouco à frente","Tire o rosto do caminho e passe a cabeça por baixo no final","Glúteo e abdômen contraídos: sem arquear a lombar"]},"desenv-maquina":{n:"Desenvolvimento na máquina",g:"ombro",pat:"ohp",p:{tool:"machine"},rx:"3 × 10–12 · descanso 60 s",m:["ombroF ombroL","triceps"],lab:["Empurra · 1 s","Desce controlando · 2 s"],tm:[1.1,2],c:["Pegadores na altura das orelhas no início","Costas apoiadas","Sobe sem travar os cotovelos"]},lateral:{n:"Elevação lateral",g:"ombro-iso",pat:"raise",p:{dir:"side"},rx:"4 × 12–15 · descanso 60 s",m:["ombroL","trapezio"],lab:["Sobe · 1 s","Desce · 2 s"],tm:[1,1.8],c:["Cotovelo levemente dobrado e fixo","Sobe até a linha do ombro, não acima","Desce em 2 s, sem balançar o tronco"]},frontal:{n:"Elevação frontal",g:"ombro-iso",pat:"raise",p:{dir:"front"},rx:"3 × 12 · descanso 60 s",m:["ombroF","peito"],lab:["Sobe · 1 s","Desce · 2 s"],tm:[1,1.8],c:["Sobe até a altura dos olhos","Tronco parado, sem jogar o corpo","Desce devagar"]},"crucifixo-inverso":{n:"Crucifixo inverso com halteres",g:"ombro-iso",pat:"raise",p:{dir:"rear"},rx:"3 × 12–15 · descanso 60 s",m:["ombroP trapezio","dorsal"],lab:["Abre · 1 s","Desce · 2 s"],tm:[1,1.8],c:["Tronco inclinado, quase paralelo ao chão","Abra os braços pros lados, cotovelos levemente dobrados","Junte as escápulas no alto"]},facepull:{n:"Face pull na polia",g:"ombro-iso",pat:"facepull",p:{},rx:"3 × 15 · descanso 45 s",m:["ombroP trapezio","","Equilibra a postura de quem passa o dia sentado."],lab:["Puxa até o rosto · 1 s","Volta · 2 s"],tm:[1.1,1.8],c:["Polia na altura dos olhos","Puxe a corda até o rosto com os cotovelos altos","Abra as mãos no final: compensa o dia sentado"]},puxada:{n:"Puxada alta (pegada aberta)",g:"puxada",pat:"pulldown",p:{grip:"wide"},rx:"4 × 6–10 · descanso 2 min",m:["dorsal","biceps trapezio ombroP"],lab:["Puxa até o peito · 1 s","Volta controlando · 2 s"],tm:[1.1,2],c:["Pegada um pouco mais aberta que os ombros","Puxe a barra até o alto do peito, peito pra cima","Sem jogar o tronco pra trás pra ajudar"]},"puxada-fechada":{n:"Puxada com triângulo (pegada fechada)",g:"puxada",pat:"pulldown",p:{grip:"close"},rx:"3 × 8–10 · descanso 90 s",m:["dorsal","biceps trapezio"],lab:["Puxa até o peito · 1 s","Volta controlando · 2 s"],tm:[1.1,2],c:["Pegada neutra, palmas viradas uma pra outra","Leve o triângulo até o meio do peito","Cotovelos descem rente ao corpo"]},"barra-fixa":{n:"Barra fixa",g:"puxada",pat:"pullup",p:{},rx:"4 × máx. (use elástico se precisar)",m:["dorsal biceps","trapezio abdomen"],lab:["Sobe · 1 s","Desce controlando · 2 s"],tm:[1.1,2],c:["Pegada pronada, um pouco mais aberta que os ombros","Suba até o queixo passar a barra","Desça até estender os braços, sem balançar"]},apoiada:{n:"Remada apoiada no banco inclinado",g:"remada",pat:"row",p:{style:"chest"},rx:"4 × 8–10 · descanso 90 s",m:["dorsal trapezio","biceps ombroP"],lab:["Puxa · 1 s","Desce · 2 s"],tm:[1.1,2],c:["Peito apoiado no banco a 30–45°","Puxe os halteres em direção ao quadril","Junte as escápulas no final"]},uni:{n:"Remada unilateral com halter",g:"remada",pat:"row",p:{style:"one"},rx:"3 × 10 por lado · descanso 60 s",m:["dorsal","trapezio biceps ombroP"],lab:["Puxa · 1 s","Desce · 2 s"],tm:[1.1,2],c:["Mão e joelho apoiados no banco, costas retas","Puxe o halter em direção ao quadril","Sem girar o tronco"]},curvada:{n:"Remada curvada com barra",g:"remada",pat:"row",p:{style:"bent"},rx:"4 × 6–8 · descanso 2 min",m:["dorsal trapezio","biceps lombar posterior"],lab:["Puxa · 1 s","Desce · 2 s"],tm:[1.1,2],c:["Tronco inclinado uns 45°, coluna neutra","A barra sobe até a parte de baixo do peito","Joelhos levemente dobrados e fixos"]},"remada-baixa":{n:"Remada baixa na polia",g:"remada",pat:"row",p:{style:"cable"},rx:"3 × 10–12 · descanso 60 s",m:["dorsal trapezio","biceps ombroP"],lab:["Puxa · 1 s","Volta · 2 s"],tm:[1.1,2],c:["Peito alto, tronco quase na vertical","Puxe o triângulo até o umbigo","Deixe os ombros irem à frente na volta"]},rosca:{n:"Rosca direta (barra W)",g:"biceps",pat:"curl",p:{tool:"ez"},rx:"3 × 10–12 · descanso 60 s",m:["biceps","antebraco"],lab:["Sobe · 1 s","Desce em 2–3 s"],tm:[1.1,2.2],c:["Cotovelos fixos ao lado do corpo","Desce em 2–3 s","Sem jogar o tronco pra trás"]},"rosca-halteres":{n:"Rosca com halteres",g:"biceps",pat:"curl",p:{tool:"db"},rx:"3 × 10–12 · descanso 60 s",m:["biceps","antebraco"],lab:["Sobe · 1 s","Desce em 2–3 s"],tm:[1.1,2.2],c:["Palmas viradas pra frente","Cotovelos parados ao lado do tronco","Desce até estender quase todo o braço"]},martelo:{n:"Rosca martelo",g:"biceps",pat:"curl",p:{tool:"hammer"},rx:"3 × 10–12 · descanso 60 s",m:["biceps antebraco",""],lab:["Sobe · 1 s","Desce em 2–3 s"],tm:[1.1,2.2],c:["Pegada neutra, como quem segura um martelo","Cotovelos parados","Sobe até o halter chegar perto do ombro"]},triceps:{n:"Tríceps na corda",g:"triceps",pat:"pushdown",p:{rope:!0},rx:"3 × 10–12 · descanso 60 s",m:["triceps",""],lab:["Estende · 1 s","Volta · 1,5 s"],tm:[1,1.6],c:["Cotovelos colados ao corpo","Estende tudo e abre a corda no final","Só o antebraço se mexe"]},"triceps-barra":{n:"Tríceps na polia com barra",g:"triceps",pat:"pushdown",p:{rope:!1},rx:"3 × 10–12 · descanso 60 s",m:["triceps",""],lab:["Estende · 1 s","Volta · 1,5 s"],tm:[1,1.6],c:["Pegada pronada na largura dos ombros","Cotovelos fixos ao lado do corpo","Estenda até travar e volte devagar"]},frances:{n:"Tríceps francês com halter",g:"triceps",pat:"overheadExt",p:{},rx:"3 × 10–12 · descanso 60 s",m:["triceps",""],lab:["Estende · 1 s","Desce · 2 s"],tm:[1.1,2],c:["Halter seguro com as duas mãos atrás da cabeça","Cotovelos apontando pra cima, perto da cabeça","Estenda até os braços ficarem retos"]},testa:{n:"Tríceps testa com barra W",g:"triceps",pat:"skull",p:{},rx:"3 × 10–12 · descanso 60 s",m:["triceps",""],lab:["Desce · 2 s","Estende · 1 s"],tm:[2,1.1],c:["Braços apontando pro teto, cotovelos fixos","A barra desce até perto da testa","Estenda sem abrir os cotovelos"]},agacha:{n:"Agachamento livre",g:"quadriceps",pat:"squat",p:{tool:"bar"},rx:"4 × 6–8 · descanso 2–3 min",m:["quadriceps gluteo","posterior lombar abdomen"],lab:["Desce · 2 s","Sobe · 1 s"],tm:[2,1.1],c:["Barra no trapézio, pés na largura dos ombros","Joelhos seguem a direção dos pés","Desce até a coxa ficar paralela ao chão ou um pouco abaixo"]},goblet:{n:"Agachamento goblet",g:"quadriceps",pat:"squat",p:{tool:"goblet"},rx:"3 × 10–12 · descanso 90 s",m:["quadriceps gluteo","abdomen"],lab:["Desce · 2 s","Sobe · 1 s"],tm:[2,1.1],c:["Halter em pé, colado no peito","Tronco bem ereto","Cotovelos passam por dentro dos joelhos lá embaixo"]},smith:{n:"Agachamento no Smith",g:"quadriceps",pat:"squat",p:{tool:"smith"},rx:"4 × 8–10 · descanso 2 min",m:["quadriceps gluteo","posterior"],lab:["Desce · 2 s","Sobe · 1 s"],tm:[2,1.1],c:["Pés um pouco à frente da barra","A barra corre na guia: só controle a descida","Destrave e trave a barra girando o punho"]},"leg-press":{n:"Leg press 45°",g:"quadriceps",pat:"legpress",p:{},rx:"4 × 10–12 · descanso 2 min",m:["quadriceps gluteo","posterior"],lab:["Desce controlando · 2 s","Empurra · 1 s"],tm:[2,1.1],c:["Pés na largura do quadril, no meio da plataforma","Desce até uns 90° no joelho sem tirar o quadril do banco","Não trave os joelhos em cima"]},afundo:{n:"Afundo (passada parada)",g:"quadriceps",pat:"lunge",p:{rear:"floor"},rx:"3 × 10 por perna · descanso 60 s",m:["quadriceps gluteo","posterior panturrilha"],lab:["Desce · 2 s","Sobe · 1 s"],tm:[1.8,1.1],c:["Passo longo e tronco reto","O joelho de trás quase toca o chão","Empurre pelo calcanhar da frente pra subir"]},bulgaro:{n:"Agachamento búlgaro",g:"quadriceps",pat:"lunge",p:{rear:"bench"},rx:"3 × 8–10 por perna · descanso 90 s",m:["quadriceps gluteo","posterior"],lab:["Desce · 2 s","Sobe · 1 s"],tm:[1.8,1.1],c:["Peito do pé de trás apoiado no banco","Pé da frente longe o bastante pro joelho não passar muito da ponta do pé","Desce reto, sem jogar o peso no pé de trás"]},extensora:{n:"Cadeira extensora",g:"quadriceps",pat:"legExt",p:{},rx:"3 × 12–15 · descanso 60 s",m:["quadriceps",""],lab:["Estende e segura 1 s","Desce · 2 s"],tm:[1.1,2],h:[.3,.8],c:["Joelho alinhado com o eixo da máquina","Estenda tudo e segure 1 s em cima","Desça em 2 s sem deixar o peso bater"]},terra:{n:"Levantamento terra",g:"posterior",pat:"hinge",p:{style:"deadlift"},rx:"4 × 5 · descanso 3 min",m:["gluteo posterior lombar","quadriceps trapezio dorsal antebraco"],lab:["Puxa · 1 s","Desce controlando · 2 s"],tm:[1.2,2],h:[.6,.3],c:["Barra sobre o meio do pé, canela quase encostando","Peito aberto e lombar neutra antes de puxar","Empurre o chão: a barra sobe raspando nas pernas"]},stiff:{n:"Stiff com barra",g:"posterior",pat:"hinge",p:{style:"rdl",tool:"bar"},rx:"3 × 8–10 · descanso 90 s",m:["posterior gluteo","lombar"],lab:["Quadril pra trás · 2 s","Sobe · 1 s"],tm:[2,1.2],c:["Joelhos levemente dobrados e fixos","Leve o quadril pra trás com a coluna neutra","A barra desce raspando nas coxas até sentir o posterior"]},"stiff-halteres":{n:"Stiff com halteres",g:"posterior",pat:"hinge",p:{style:"rdl",tool:"db"},rx:"3 × 10–12 · descanso 90 s",m:["posterior gluteo","lombar"],lab:["Quadril pra trás · 2 s","Sobe · 1 s"],tm:[2,1.2],c:["Halteres na frente das coxas","Quadril pra trás, joelhos quase retos","Pare quando o posterior esticar, antes de arredondar as costas"]},"elevacao-pelvica":{n:"Elevação pélvica com barra",g:"posterior",pat:"hipThrust",p:{},rx:"4 × 8–10 · descanso 90 s",m:["gluteo","posterior quadriceps"],lab:["Sobe e segura 1 s","Desce · 2 s"],tm:[1.1,2],h:[.3,.6],c:["Parte de cima das costas apoiada no banco","Canelas na vertical no topo","Contraia o glúteo e não arqueie a lombar"]},flexora:{n:"Cadeira flexora",g:"posterior",pat:"legCurl",p:{},rx:"3 × 10–12 · descanso 60 s",m:["posterior","panturrilha"],lab:["Flexiona · 1 s","Volta · 2 s"],tm:[1.1,2],c:["Joelho alinhado com o eixo da máquina","Apoio de coxa bem firme","Volte devagar sem deixar o peso bater"]},abdutora:{n:"Cadeira abdutora",g:"posterior",pat:"abduction",p:{},rx:"3 × 15 · descanso 45 s",m:["gluteo",""],lab:["Abre · 1 s","Fecha · 2 s"],tm:[1,1.8],c:["Costas apoiadas","Abra o máximo que der e segure 1 s","Feche devagar"]},swing:{n:"Kettlebell swing",g:"posterior",pat:"swing",p:{},rx:"3 × 15 · descanso 60 s",m:["gluteo posterior","lombar abdomen ombroF"],lab:["Quadril explode","Desce entre as pernas"],tm:[.55,.7],h:[.05,.12],c:["A força vem do quadril, não dos braços","Contraia o glúteo forte no topo","KB até a altura do peito"]},pantu:{n:"Panturrilha em pé",g:"panturrilha",pat:"calf",p:{mode:"standing"},rx:"4 × 15 · descanso 45 s",m:["panturrilha",""],lab:["Sobe e segura 1 s","Desce devagar"],tm:[.9,1.5],h:[.3,.9],c:["Suba o máximo na ponta dos pés","Segure 1 s em cima","Desça devagar até alongar"]},"pantu-sentado":{n:"Panturrilha sentado",g:"panturrilha",pat:"calf",p:{mode:"seated"},rx:"4 × 15 · descanso 45 s",m:["panturrilha",""],lab:["Sobe e segura 1 s","Desce devagar"],tm:[.9,1.5],h:[.3,.9],c:["Apoio sobre os joelhos","Ponta dos pés na borda do apoio","Amplitude completa: desce bem e sobe tudo"]},prancha:{n:"Prancha",g:"core",pat:"plank",p:{},rx:"3 × 40 s · descanso 45 s",m:["abdomen","ombroF gluteo lombar"],lab:["Segura firme","Respira"],tm:[2,2],h:[.2,.2],c:["Cotovelos embaixo dos ombros","Contraia glúteo e abdômen, quadril alinhado","Não deixe o quadril cair nem subir demais"]},abdominal:{n:"Abdominal crunch",g:"core",pat:"crunch",p:{},rx:"3 × 15–20 · descanso 45 s",m:["abdomen",""],lab:["Sobe · 1 s","Desce · 1,5 s"],tm:[1,1.5],c:["Lombar fica no chão","Tire só as escápulas do chão","Solte o ar na subida"]},"elevacao-joelhos":{n:"Elevação de joelhos na barra",g:"core",pat:"kneeRaise",p:{},rx:"3 × 10–12 · descanso 60 s",m:["abdomen","antebraco"],lab:["Sobe · 1 s","Desce · 2 s"],tm:[1.1,2],c:["Pendurado com os braços estendidos","Suba os joelhos até a altura do quadril ou acima","Sem balançar o corpo"]},esteira:{n:"Esteira inclinada",g:"cardio",k:"walk",p:{tread:1},m:["gluteo panturrilha","quadriceps posterior","A inclinação aumenta o trabalho de glúteo e panturrilha."],c:["Não segure no corrimão: o gasto cai bastante","Ritmo de conversa: ofegante, mas ainda consegue falar","Passos curtos, tronco levemente à frente"]},caminhada:{n:"Caminhada (meta de passos)",g:"cardio",k:"walk",p:{tread:0},m:["quadriceps panturrilha","gluteo posterior"],c:["Desça um ponto antes ou ande no almoço","Prefira a escada ao elevador","Passo rápido: dá pra conversar, mas não pra cantar"]},bike:{n:"Bike leve",g:"cardio",k:"bike",p:{},m:["quadriceps","gluteo panturrilha posterior"],c:["Banco na altura do quadril: a perna quase estica embaixo","Carga leve, giro solto (~80 rpm)","Serve de recuperação depois das pernas"]},hiit:{n:"HIIT na bike",g:"cardio",k:"bike",p:{hiit:1},m:["quadriceps gluteo","panturrilha posterior"],c:["30 s forte: carga média e giro máximo","90 s leve: giro solto até recuperar","Se a respiração não baixar no leve, encurte o forte"]},remo:{n:"Remo ergômetro",g:"cardio",k:"rower",p:{},m:["quadriceps dorsal gluteo","posterior biceps trapezio abdomen"],c:["Ordem na puxada: pernas, depois tronco, depois braços","Na volta, ao contrário: braços, tronco, pernas","Ritmo de 24–28 remadas por minuto"]}},Lc={groups:zl,list:Bl};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qs="170",kl=0,go=1,Hl=2,Dc=1,Uc=2,An=3,ti=0,Wt=1,Rn=2,Jn=0,Vi=1,_o=2,vo=3,xo=4,Vl=5,hi=100,Gl=101,Wl=102,$l=103,Xl=104,ql=200,Yl=201,jl=202,Kl=203,rs=204,as=205,Zl=206,Jl=207,Ql=208,eu=209,tu=210,nu=211,iu=212,ru=213,au=214,ss=0,os=1,cs=2,Xi=3,ls=4,us=5,ds=6,hs=7,Ic=0,su=1,ou=2,Qn=0,cu=1,lu=2,uu=3,du=4,hu=5,fu=6,pu=7,Nc=300,qi=301,Yi=302,fs=303,ps=304,ga=306,la=1e3,pi=1001,ms=1002,ln=1003,mu=1004,Cr=1005,gn=1006,Ea=1007,mi=1008,Fn=1009,Fc=1010,Oc=1011,Mr=1012,Ys=1013,xi=1014,Ln=1015,Sr=1016,js=1017,Ks=1018,ji=1020,zc=35902,Bc=1021,kc=1022,cn=1023,Hc=1024,Vc=1025,Gi=1026,Ki=1027,Gc=1028,Zs=1029,Wc=1030,Js=1031,Qs=1033,Qr=33776,ea=33777,ta=33778,na=33779,gs=35840,_s=35841,vs=35842,xs=35843,Ms=36196,Ss=37492,bs=37496,ys=37808,Es=37809,Ts=37810,As=37811,ws=37812,Rs=37813,Cs=37814,Ps=37815,Ls=37816,Ds=37817,Us=37818,Is=37819,Ns=37820,Fs=37821,ia=36492,Os=36494,zs=36495,$c=36283,Bs=36284,ks=36285,Hs=36286,gu=3200,_u=3201,Xc=0,vu=1,jn="",Zt="srgb",bi="srgb-linear",_a="linear",lt="srgb",Ti=7680,Mo=519,xu=512,Mu=513,Su=514,qc=515,bu=516,yu=517,Eu=518,Tu=519,So=35044,bo="300 es",Dn=2e3,ua=2001;class tr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const r=n.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ta=Math.PI/180,Vs=180/Math.PI;function br(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function zt(i,e,t){return Math.max(e,Math.min(t,i))}function Au(i,e){return(i%e+e)%e}function Aa(i,e,t){return(1-t)*i+t*e}function ur(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class je{constructor(e=0,t=0){je.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*n-s*r+e.x,this.y=a*r+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,n,r,a,s,o,c,u){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,c,u)}set(e,t,n,r,a,s,o,c,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=n,d[7]=s,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[3],c=n[6],u=n[1],d=n[4],h=n[7],p=n[2],m=n[5],v=n[8],_=r[0],f=r[3],l=r[6],E=r[1],x=r[4],g=r[7],H=r[2],w=r[5],R=r[8];return a[0]=s*_+o*E+c*H,a[3]=s*f+o*x+c*w,a[6]=s*l+o*g+c*R,a[1]=u*_+d*E+h*H,a[4]=u*f+d*x+h*w,a[7]=u*l+d*g+h*R,a[2]=p*_+m*E+v*H,a[5]=p*f+m*x+v*w,a[8]=p*l+m*g+v*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],u=e[7],d=e[8];return t*s*d-t*o*u-n*a*d+n*o*c+r*a*u-r*s*c}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],u=e[7],d=e[8],h=d*s-o*u,p=o*c-d*a,m=u*a-s*c,v=t*h+n*p+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/v;return e[0]=h*_,e[1]=(r*u-d*n)*_,e[2]=(o*n-r*s)*_,e[3]=p*_,e[4]=(d*t-r*c)*_,e[5]=(r*a-o*t)*_,e[6]=m*_,e[7]=(n*c-u*t)*_,e[8]=(s*t-n*a)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,a,s,o){const c=Math.cos(a),u=Math.sin(a);return this.set(n*c,n*u,-n*(c*s+u*o)+s+e,-r*u,r*c,-r*(-u*s+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const wa=new Ge;function Yc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wu(){const i=da("canvas");return i.style.display="block",i}const yo={};function gr(i){i in yo||(yo[i]=!0,console.warn(i))}function Ru(i,e,t){return new Promise(function(n,r){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}function Cu(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Pu(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:bi,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===lt&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===lt&&(i.r=Wi(i.r),i.g=Wi(i.g),i.b=Wi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===jn?_a:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Eo=[.64,.33,.3,.6,.15,.06],To=[.2126,.7152,.0722],Ao=[.3127,.329],wo=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ro=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[bi]:{primaries:Eo,whitePoint:Ao,transfer:_a,toXYZ:wo,fromXYZ:Ro,luminanceCoefficients:To,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:Eo,whitePoint:Ao,transfer:lt,toXYZ:wo,fromXYZ:Ro,luminanceCoefficients:To,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}});let Ai;class Lu{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ai===void 0&&(Ai=da("canvas")),Ai.width=e.width,Ai.height=e.height;const n=Ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=da("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const r=n.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Nn(a[s]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Du=0;class jc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=br(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(Ra(r[s].image)):a.push(Ra(r[s]))}else a=Ra(r);n.url=a}return t||(e.images[this.uuid]=n),n}}function Ra(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Uu=0;class kt extends tr{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,n=pi,r=pi,a=gn,s=mi,o=cn,c=Fn,u=kt.DEFAULT_ANISOTROPY,d=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=br(),this.name="",this.source=new jc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case la:e.x=e.x-Math.floor(e.x);break;case pi:e.x=e.x<0?0:1;break;case ms:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case la:e.y=e.y-Math.floor(e.y);break;case pi:e.y=e.y<0?0:1;break;case ms:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=Nc;kt.DEFAULT_ANISOTROPY=1;class xt{constructor(e=0,t=0,n=0,r=1){xt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*n+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*n+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*n+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,a;const c=e.elements,u=c[0],d=c[4],h=c[8],p=c[1],m=c[5],v=c[9],_=c[2],f=c[6],l=c[10];if(Math.abs(d-p)<.01&&Math.abs(h-_)<.01&&Math.abs(v-f)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+_)<.1&&Math.abs(v+f)<.1&&Math.abs(u+m+l-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(u+1)/2,g=(m+1)/2,H=(l+1)/2,w=(d+p)/4,R=(h+_)/4,C=(v+f)/4;return x>g&&x>H?x<.01?(n=0,r=.707106781,a=.707106781):(n=Math.sqrt(x),r=w/n,a=R/n):g>H?g<.01?(n=.707106781,r=0,a=.707106781):(r=Math.sqrt(g),n=w/r,a=C/r):H<.01?(n=.707106781,r=.707106781,a=0):(a=Math.sqrt(H),n=R/a,r=C/a),this.set(n,r,a,t),this}let E=Math.sqrt((f-v)*(f-v)+(h-_)*(h-_)+(p-d)*(p-d));return Math.abs(E)<.001&&(E=1),this.x=(f-v)/E,this.y=(h-_)/E,this.z=(p-d)/E,this.w=Math.acos((u+m+l-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iu extends tr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t);const r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new kt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const s=n.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new jc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends Iu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kc extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nu extends kt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class On{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,a,s,o){let c=n[r+0],u=n[r+1],d=n[r+2],h=n[r+3];const p=a[s+0],m=a[s+1],v=a[s+2],_=a[s+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(h!==_||c!==p||u!==m||d!==v){let f=1-o;const l=c*p+u*m+d*v+h*_,E=l>=0?1:-1,x=1-l*l;if(x>Number.EPSILON){const H=Math.sqrt(x),w=Math.atan2(H,l*E);f=Math.sin(f*w)/H,o=Math.sin(o*w)/H}const g=o*E;if(c=c*f+p*g,u=u*f+m*g,d=d*f+v*g,h=h*f+_*g,f===1-o){const H=1/Math.sqrt(c*c+u*u+d*d+h*h);c*=H,u*=H,d*=H,h*=H}}e[t]=c,e[t+1]=u,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,r,a,s){const o=n[r],c=n[r+1],u=n[r+2],d=n[r+3],h=a[s],p=a[s+1],m=a[s+2],v=a[s+3];return e[t]=o*v+d*h+c*m-u*p,e[t+1]=c*v+d*p+u*h-o*m,e[t+2]=u*v+d*m+o*p-c*h,e[t+3]=d*v-o*h-c*p-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,u=o(n/2),d=o(r/2),h=o(a/2),p=c(n/2),m=c(r/2),v=c(a/2);switch(s){case"XYZ":this._x=p*d*h+u*m*v,this._y=u*m*h-p*d*v,this._z=u*d*v+p*m*h,this._w=u*d*h-p*m*v;break;case"YXZ":this._x=p*d*h+u*m*v,this._y=u*m*h-p*d*v,this._z=u*d*v-p*m*h,this._w=u*d*h+p*m*v;break;case"ZXY":this._x=p*d*h-u*m*v,this._y=u*m*h+p*d*v,this._z=u*d*v+p*m*h,this._w=u*d*h-p*m*v;break;case"ZYX":this._x=p*d*h-u*m*v,this._y=u*m*h+p*d*v,this._z=u*d*v-p*m*h,this._w=u*d*h+p*m*v;break;case"YZX":this._x=p*d*h+u*m*v,this._y=u*m*h+p*d*v,this._z=u*d*v-p*m*h,this._w=u*d*h-p*m*v;break;case"XZY":this._x=p*d*h-u*m*v,this._y=u*m*h-p*d*v,this._z=u*d*v+p*m*h,this._w=u*d*h+p*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],r=t[4],a=t[8],s=t[1],o=t[5],c=t[9],u=t[2],d=t[6],h=t[10],p=n+o+h;if(p>0){const m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(d-c)*m,this._y=(a-u)*m,this._z=(s-r)*m}else if(n>o&&n>h){const m=2*Math.sqrt(1+n-o-h);this._w=(d-c)/m,this._x=.25*m,this._y=(r+s)/m,this._z=(a+u)/m}else if(o>h){const m=2*Math.sqrt(1+o-n-h);this._w=(a-u)/m,this._x=(r+s)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+h-n-o);this._w=(s-r)/m,this._x=(a+u)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,r=e._y,a=e._z,s=e._w,o=t._x,c=t._y,u=t._z,d=t._w;return this._x=n*d+s*o+r*u-a*c,this._y=r*d+s*c+a*o-n*u,this._z=a*d+s*u+n*c-r*o,this._w=s*d-n*o-r*c-a*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,r=this._y,a=this._z,s=this._w;let o=s*e._w+n*e._x+r*e._y+a*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=r,this._z=a,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*s+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*a+t*this._z,this.normalize(),this}const u=Math.sqrt(c),d=Math.atan2(u,o),h=Math.sin((1-t)*d)/u,p=Math.sin(t*d)/u;return this._w=s*h+this._w*p,this._x=n*h+this._x*p,this._y=r*h+this._y*p,this._z=a*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,n=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Co.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Co.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*r,this.y=a[1]*t+a[4]*n+a[7]*r,this.z=a[2]*t+a[5]*n+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*n+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*n+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*n+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,n=this.y,r=this.z,a=e.x,s=e.y,o=e.z,c=e.w,u=2*(s*r-o*n),d=2*(o*t-a*r),h=2*(a*n-s*t);return this.x=t+c*u+s*h-o*d,this.y=n+c*d+o*u-a*h,this.z=r+c*h+a*d-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r,this.y=a[1]*t+a[5]*n+a[9]*r,this.z=a[2]*t+a[6]*n+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,r=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=r*c-a*o,this.y=a*s-n*c,this.z=n*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ca.copy(this).projectOnVector(e),this.sub(Ca)}reflect(e){return this.sub(Ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(zt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new G,Co=new On;class yr{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(tn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(tn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=tn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,tn):tn.fromBufferAttribute(a,s),tn.applyMatrix4(e.matrixWorld),this.expandByPoint(tn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(e.matrixWorld),this.union(Pr)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,tn),tn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Lr.subVectors(this.max,dr),wi.subVectors(e.a,dr),Ri.subVectors(e.b,dr),Ci.subVectors(e.c,dr),Hn.subVectors(Ri,wi),Vn.subVectors(Ci,Ri),ii.subVectors(wi,Ci);let t=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ii.z,ii.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ii.z,0,-ii.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ii.y,ii.x,0];return!Pa(t,wi,Ri,Ci,Lr)||(t=[1,0,0,0,1,0,0,0,1],!Pa(t,wi,Ri,Ci,Lr))?!1:(Dr.crossVectors(Hn,Vn),t=[Dr.x,Dr.y,Dr.z],Pa(t,wi,Ri,Ci,Lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,tn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(tn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Sn=[new G,new G,new G,new G,new G,new G,new G,new G],tn=new G,Pr=new yr,wi=new G,Ri=new G,Ci=new G,Hn=new G,Vn=new G,ii=new G,dr=new G,Lr=new G,Dr=new G,ri=new G;function Pa(i,e,t,n,r){for(let a=0,s=i.length-3;a<=s;a+=3){ri.fromArray(i,a);const o=r.x*Math.abs(ri.x)+r.y*Math.abs(ri.y)+r.z*Math.abs(ri.z),c=e.dot(ri),u=t.dot(ri),d=n.dot(ri);if(Math.max(-Math.max(c,u,d),Math.min(c,u,d))>o)return!1}return!0}const Fu=new yr,hr=new G,La=new G;class va{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Fu.setFromPoints(e).getCenter(n);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(hr,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(La.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add(La)),this.expandByPoint(hr.copy(e.center).sub(La))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const bn=new G,Da=new G,Ur=new G,Gn=new G,Ua=new G,Ir=new G,Ia=new G;class Zc{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=bn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bn.copy(this.origin).addScaledVector(this.direction,t),bn.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Da.copy(e).add(t).multiplyScalar(.5),Ur.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Da);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Ur),o=Gn.dot(this.direction),c=-Gn.dot(Ur),u=Gn.lengthSq(),d=Math.abs(1-s*s);let h,p,m,v;if(d>0)if(h=s*c-o,p=s*o-c,v=a*d,h>=0)if(p>=-v)if(p<=v){const _=1/d;h*=_,p*=_,m=h*(h+s*p+2*o)+p*(s*h+p+2*c)+u}else p=a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*c)+u;else p=-a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*c)+u;else p<=-v?(h=Math.max(0,-(-s*a+o)),p=h>0?-a:Math.min(Math.max(-a,-c),a),m=-h*h+p*(p+2*c)+u):p<=v?(h=0,p=Math.min(Math.max(-a,-c),a),m=p*(p+2*c)+u):(h=Math.max(0,-(s*a+o)),p=h>0?a:Math.min(Math.max(-a,-c),a),m=-h*h+p*(p+2*c)+u);else p=s>0?-a:a,h=Math.max(0,-(s*p+o)),m=-h*h+p*(p+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Da).addScaledVector(Ur,p),m}intersectSphere(e,t){bn.subVectors(e.center,this.origin);const n=bn.dot(this.direction),r=bn.dot(bn)-n*n,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=n-s,c=n+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,a,s,o,c;const u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return u>=0?(n=(e.min.x-p.x)*u,r=(e.max.x-p.x)*u):(n=(e.max.x-p.x)*u,r=(e.min.x-p.x)*u),d>=0?(a=(e.min.y-p.y)*d,s=(e.max.y-p.y)*d):(a=(e.max.y-p.y)*d,s=(e.min.y-p.y)*d),n>s||a>r||((a>n||isNaN(n))&&(n=a),(s<r||isNaN(r))&&(r=s),h>=0?(o=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),n>c||o>r)||((o>n||n!==n)&&(n=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bn)!==null}intersectTriangle(e,t,n,r,a){Ua.subVectors(t,e),Ir.subVectors(n,e),Ia.crossVectors(Ua,Ir);let s=this.direction.dot(Ia),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;Gn.subVectors(this.origin,e);const c=o*this.direction.dot(Ir.crossVectors(Gn,Ir));if(c<0)return null;const u=o*this.direction.dot(Ua.cross(Gn));if(u<0||c+u>s)return null;const d=-o*Gn.dot(Ia);return d<0?null:this.at(d/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class gt{constructor(e,t,n,r,a,s,o,c,u,d,h,p,m,v,_,f){gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,a,s,o,c,u,d,h,p,m,v,_,f)}set(e,t,n,r,a,s,o,c,u,d,h,p,m,v,_,f){const l=this.elements;return l[0]=e,l[4]=t,l[8]=n,l[12]=r,l[1]=a,l[5]=s,l[9]=o,l[13]=c,l[2]=u,l[6]=d,l[10]=h,l[14]=p,l[3]=m,l[7]=v,l[11]=_,l[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new gt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,r=1/Pi.setFromMatrixColumn(e,0).length(),a=1/Pi.setFromMatrixColumn(e,1).length(),s=1/Pi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*s,t[9]=n[9]*s,t[10]=n[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,r=e.y,a=e.z,s=Math.cos(n),o=Math.sin(n),c=Math.cos(r),u=Math.sin(r),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const p=s*d,m=s*h,v=o*d,_=o*h;t[0]=c*d,t[4]=-c*h,t[8]=u,t[1]=m+v*u,t[5]=p-_*u,t[9]=-o*c,t[2]=_-p*u,t[6]=v+m*u,t[10]=s*c}else if(e.order==="YXZ"){const p=c*d,m=c*h,v=u*d,_=u*h;t[0]=p+_*o,t[4]=v*o-m,t[8]=s*u,t[1]=s*h,t[5]=s*d,t[9]=-o,t[2]=m*o-v,t[6]=_+p*o,t[10]=s*c}else if(e.order==="ZXY"){const p=c*d,m=c*h,v=u*d,_=u*h;t[0]=p-_*o,t[4]=-s*h,t[8]=v+m*o,t[1]=m+v*o,t[5]=s*d,t[9]=_-p*o,t[2]=-s*u,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const p=s*d,m=s*h,v=o*d,_=o*h;t[0]=c*d,t[4]=v*u-m,t[8]=p*u+_,t[1]=c*h,t[5]=_*u+p,t[9]=m*u-v,t[2]=-u,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const p=s*c,m=s*u,v=o*c,_=o*u;t[0]=c*d,t[4]=_-p*h,t[8]=v*h+m,t[1]=h,t[5]=s*d,t[9]=-o*d,t[2]=-u*d,t[6]=m*h+v,t[10]=p-_*h}else if(e.order==="XZY"){const p=s*c,m=s*u,v=o*c,_=o*u;t[0]=c*d,t[4]=-h,t[8]=u*d,t[1]=p*h+_,t[5]=s*d,t[9]=m*h-v,t[2]=v*h-m,t[6]=o*d,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ou,e,zu)}lookAt(e,t,n){const r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Wn.crossVectors(n,Xt),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Wn.crossVectors(n,Xt)),Wn.normalize(),Nr.crossVectors(Xt,Wn),r[0]=Wn.x,r[4]=Nr.x,r[8]=Xt.x,r[1]=Wn.y,r[5]=Nr.y,r[9]=Xt.y,r[2]=Wn.z,r[6]=Nr.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,r=t.elements,a=this.elements,s=n[0],o=n[4],c=n[8],u=n[12],d=n[1],h=n[5],p=n[9],m=n[13],v=n[2],_=n[6],f=n[10],l=n[14],E=n[3],x=n[7],g=n[11],H=n[15],w=r[0],R=r[4],C=r[8],y=r[12],M=r[1],I=r[5],L=r[9],P=r[13],V=r[2],j=r[6],Z=r[10],ne=r[14],Y=r[3],he=r[7],ue=r[11],ge=r[15];return a[0]=s*w+o*M+c*V+u*Y,a[4]=s*R+o*I+c*j+u*he,a[8]=s*C+o*L+c*Z+u*ue,a[12]=s*y+o*P+c*ne+u*ge,a[1]=d*w+h*M+p*V+m*Y,a[5]=d*R+h*I+p*j+m*he,a[9]=d*C+h*L+p*Z+m*ue,a[13]=d*y+h*P+p*ne+m*ge,a[2]=v*w+_*M+f*V+l*Y,a[6]=v*R+_*I+f*j+l*he,a[10]=v*C+_*L+f*Z+l*ue,a[14]=v*y+_*P+f*ne+l*ge,a[3]=E*w+x*M+g*V+H*Y,a[7]=E*R+x*I+g*j+H*he,a[11]=E*C+x*L+g*Z+H*ue,a[15]=E*y+x*P+g*ne+H*ge,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],r=e[8],a=e[12],s=e[1],o=e[5],c=e[9],u=e[13],d=e[2],h=e[6],p=e[10],m=e[14],v=e[3],_=e[7],f=e[11],l=e[15];return v*(+a*c*h-r*u*h-a*o*p+n*u*p+r*o*m-n*c*m)+_*(+t*c*m-t*u*p+a*s*p-r*s*m+r*u*d-a*c*d)+f*(+t*u*h-t*o*m-a*s*h+n*s*m+a*o*d-n*u*d)+l*(-r*o*d-t*c*h+t*o*p+r*s*h-n*s*p+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],r=e[2],a=e[3],s=e[4],o=e[5],c=e[6],u=e[7],d=e[8],h=e[9],p=e[10],m=e[11],v=e[12],_=e[13],f=e[14],l=e[15],E=h*f*u-_*p*u+_*c*m-o*f*m-h*c*l+o*p*l,x=v*p*u-d*f*u-v*c*m+s*f*m+d*c*l-s*p*l,g=d*_*u-v*h*u+v*o*m-s*_*m-d*o*l+s*h*l,H=v*h*c-d*_*c-v*o*p+s*_*p+d*o*f-s*h*f,w=t*E+n*x+r*g+a*H;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=E*R,e[1]=(_*p*a-h*f*a-_*r*m+n*f*m+h*r*l-n*p*l)*R,e[2]=(o*f*a-_*c*a+_*r*u-n*f*u-o*r*l+n*c*l)*R,e[3]=(h*c*a-o*p*a-h*r*u+n*p*u+o*r*m-n*c*m)*R,e[4]=x*R,e[5]=(d*f*a-v*p*a+v*r*m-t*f*m-d*r*l+t*p*l)*R,e[6]=(v*c*a-s*f*a-v*r*u+t*f*u+s*r*l-t*c*l)*R,e[7]=(s*p*a-d*c*a+d*r*u-t*p*u-s*r*m+t*c*m)*R,e[8]=g*R,e[9]=(v*h*a-d*_*a-v*n*m+t*_*m+d*n*l-t*h*l)*R,e[10]=(s*_*a-v*o*a+v*n*u-t*_*u-s*n*l+t*o*l)*R,e[11]=(d*o*a-s*h*a-d*n*u+t*h*u+s*n*m-t*o*m)*R,e[12]=H*R,e[13]=(d*_*r-v*h*r+v*n*p-t*_*p-d*n*f+t*h*f)*R,e[14]=(v*o*r-s*_*r-v*n*c+t*_*c+s*n*f-t*o*f)*R,e[15]=(s*h*r-d*o*r+d*n*c-t*h*c-s*n*p+t*o*p)*R,this}scale(e){const t=this.elements,n=e.x,r=e.y,a=e.z;return t[0]*=n,t[4]*=r,t[8]*=a,t[1]*=n,t[5]*=r,t[9]*=a,t[2]*=n,t[6]*=r,t[10]*=a,t[3]*=n,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),r=Math.sin(t),a=1-n,s=e.x,o=e.y,c=e.z,u=a*s,d=a*o;return this.set(u*s+n,u*o-r*c,u*c+r*o,0,u*o+r*c,d*o+n,d*c-r*s,0,u*c-r*o,d*c+r*s,a*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,a,s){return this.set(1,n,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){const r=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,u=a+a,d=s+s,h=o+o,p=a*u,m=a*d,v=a*h,_=s*d,f=s*h,l=o*h,E=c*u,x=c*d,g=c*h,H=n.x,w=n.y,R=n.z;return r[0]=(1-(_+l))*H,r[1]=(m+g)*H,r[2]=(v-x)*H,r[3]=0,r[4]=(m-g)*w,r[5]=(1-(p+l))*w,r[6]=(f+E)*w,r[7]=0,r[8]=(v+x)*R,r[9]=(f-E)*R,r[10]=(1-(p+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){const r=this.elements;let a=Pi.set(r[0],r[1],r[2]).length();const s=Pi.set(r[4],r[5],r[6]).length(),o=Pi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(a=-a),e.x=r[12],e.y=r[13],e.z=r[14],nn.copy(this);const u=1/a,d=1/s,h=1/o;return nn.elements[0]*=u,nn.elements[1]*=u,nn.elements[2]*=u,nn.elements[4]*=d,nn.elements[5]*=d,nn.elements[6]*=d,nn.elements[8]*=h,nn.elements[9]*=h,nn.elements[10]*=h,t.setFromRotationMatrix(nn),n.x=a,n.y=s,n.z=o,this}makePerspective(e,t,n,r,a,s,o=Dn){const c=this.elements,u=2*a/(t-e),d=2*a/(n-r),h=(t+e)/(t-e),p=(n+r)/(n-r);let m,v;if(o===Dn)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===ua)m=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,a,s,o=Dn){const c=this.elements,u=1/(t-e),d=1/(n-r),h=1/(s-a),p=(t+e)*u,m=(n+r)*d;let v,_;if(o===Dn)v=(s+a)*h,_=-2*h;else if(o===ua)v=a*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-p,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Pi=new G,nn=new gt,Ou=new G(0,0,0),zu=new G(1,1,1),Wn=new G,Nr=new G,Xt=new G,Po=new gt,Lo=new On;class vn{constructor(e=0,t=0,n=0,r=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],c=r[1],u=r[5],d=r[9],h=r[2],p=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(zt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(zt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-zt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Po.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Po,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lo.setFromEuler(this),this.setFromQuaternion(Lo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Jc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Bu=0;const Do=new G,Li=new On,yn=new gt,Fr=new G,fr=new G,ku=new G,Hu=new On,Uo=new G(1,0,0),Io=new G(0,1,0),No=new G(0,0,1),Fo={type:"added"},Vu={type:"removed"},Di={type:"childadded",child:null},Na={type:"childremoved",child:null};class Lt extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new G,t=new vn,n=new On,r=new G(1,1,1);function a(){n.setFromEuler(t,!1)}function s(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new gt},normalMatrix:{value:new Ge}}),this.matrix=new gt,this.matrixWorld=new gt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(Uo,e)}rotateY(e){return this.rotateOnAxis(Io,e)}rotateZ(e){return this.rotateOnAxis(No,e)}translateOnAxis(e,t){return Do.copy(e).applyQuaternion(this.quaternion),this.position.add(Do.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uo,e)}translateY(e){return this.translateOnAxis(Io,e)}translateZ(e){return this.translateOnAxis(No,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fr.copy(e):Fr.set(e,t,n);const r=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(fr,Fr,this.up):yn.lookAt(Fr,fr,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),Li.setFromRotationMatrix(yn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fo),Di.child=e,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vu),Na.child=e,this.dispatchEvent(Na),Na.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fo),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){const s=this.children[n].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,ku),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,Hu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){const h=c[u];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(a(e.materials,this.material[c]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),u=s(e.textures),d=s(e.images),h=s(e.shapes),p=s(e.skeletons),m=s(e.animations),v=s(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=r,n;function s(o){const c=[];for(const u in o){const d=o[u];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const r=e.children[n];this.add(r.clone())}return this}}Lt.DEFAULT_UP=new G(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const rn=new G,En=new G,Fa=new G,Tn=new G,Ui=new G,Ii=new G,Oo=new G,Oa=new G,za=new G,Ba=new G,ka=new xt,Ha=new xt,Va=new xt;class sn{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),rn.subVectors(e,t),r.cross(rn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,n,r,a){rn.subVectors(r,t),En.subVectors(n,t),Fa.subVectors(e,t);const s=rn.dot(rn),o=rn.dot(En),c=rn.dot(Fa),u=En.dot(En),d=En.dot(Fa),h=s*u-o*o;if(h===0)return a.set(0,0,0),null;const p=1/h,m=(u*c-o*d)*p,v=(s*d-o*c)*p;return a.set(1-m-v,v,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Tn)===null?!1:Tn.x>=0&&Tn.y>=0&&Tn.x+Tn.y<=1}static getInterpolation(e,t,n,r,a,s,o,c){return this.getBarycoord(e,t,n,r,Tn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,Tn.x),c.addScaledVector(s,Tn.y),c.addScaledVector(o,Tn.z),c)}static getInterpolatedAttribute(e,t,n,r,a,s){return ka.setScalar(0),Ha.setScalar(0),Va.setScalar(0),ka.fromBufferAttribute(e,t),Ha.fromBufferAttribute(e,n),Va.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(ka,a.x),s.addScaledVector(Ha,a.y),s.addScaledVector(Va,a.z),s}static isFrontFacing(e,t,n,r){return rn.subVectors(n,t),En.subVectors(e,t),rn.cross(En).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return rn.subVectors(this.c,this.b),En.subVectors(this.a,this.b),rn.cross(En).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,a){return sn.getInterpolation(e,this.a,this.b,this.c,t,n,r,a)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,r=this.b,a=this.c;let s,o;Ui.subVectors(r,n),Ii.subVectors(a,n),Oa.subVectors(e,n);const c=Ui.dot(Oa),u=Ii.dot(Oa);if(c<=0&&u<=0)return t.copy(n);za.subVectors(e,r);const d=Ui.dot(za),h=Ii.dot(za);if(d>=0&&h<=d)return t.copy(r);const p=c*h-d*u;if(p<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(n).addScaledVector(Ui,s);Ba.subVectors(e,a);const m=Ui.dot(Ba),v=Ii.dot(Ba);if(v>=0&&m<=v)return t.copy(a);const _=m*u-c*v;if(_<=0&&u>=0&&v<=0)return o=u/(u-v),t.copy(n).addScaledVector(Ii,o);const f=d*v-m*h;if(f<=0&&h-d>=0&&m-v>=0)return Oo.subVectors(a,r),o=(h-d)/(h-d+(m-v)),t.copy(r).addScaledVector(Oo,o);const l=1/(f+_+p);return s=_*l,o=p*l,t.copy(n).addScaledVector(Ui,s).addScaledVector(Ii,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Qc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Ga(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Qe{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=et.workingColorSpace){if(e=Au(e,1),t=zt(t,0,1),n=zt(n,0,1),t===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+t):n+t-n*t,s=2*n-a;this.r=Ga(s,a,e+1/3),this.g=Ga(s,a,e),this.b=Ga(s,a,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Zt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Zt){const n=Qc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=Wi(e.r),this.g=Wi(e.g),this.b=Wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return et.fromWorkingColorSpace(Ft.copy(this),e),Math.round(zt(Ft.r*255,0,255))*65536+Math.round(zt(Ft.g*255,0,255))*256+Math.round(zt(Ft.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,r=Ft.g,a=Ft.b,s=Math.max(n,r,a),o=Math.min(n,r,a);let c,u;const d=(o+s)/2;if(o===s)c=0,u=0;else{const h=s-o;switch(u=d<=.5?h/(s+o):h/(2-s-o),s){case n:c=(r-a)/h+(r<a?6:0);break;case r:c=(a-n)/h+2;break;case a:c=(n-r)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=d,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Zt){et.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,r=Ft.b;return e!==Zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($n),e.getHSL(Or);const n=Aa($n.h,Or.h,t),r=Aa($n.s,Or.s,t),a=Aa($n.l,Or.l,t);return this.setHSL(n,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*r,this.g=a[1]*t+a[4]*n+a[7]*r,this.b=a[2]*t+a[5]*n+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new Qe;Qe.NAMES=Qc;let Gu=0;class nr extends tr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=br(),this.name="",this.blending=Vi,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rs,this.blendDst=as,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Xi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==rs&&(n.blendSrc=this.blendSrc),this.blendDst!==as&&(n.blendDst=this.blendDst),this.blendEquation!==hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Xi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const r=t.length;n=new Array(r);for(let a=0;a!==r;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class el extends nr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new G,zr=new je;class un{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=So,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ur(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ur(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ur(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ur(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ur(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,a){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),r=Gt(r,this.array),a=Gt(a,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==So&&(e.usage=this.usage),e}}class tl extends un{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class nl extends un{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends un{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Wu=0;const Kt=new gt,Wa=new Lt,Ni=new G,qt=new yr,pr=new yr,Rt=new G;class Ht extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yc(e)?nl:tl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Ge().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kt.makeRotationFromQuaternion(e),this.applyMatrix4(Kt),this}rotateX(e){return Kt.makeRotationX(e),this.applyMatrix4(Kt),this}rotateY(e){return Kt.makeRotationY(e),this.applyMatrix4(Kt),this}rotateZ(e){return Kt.makeRotationZ(e),this.applyMatrix4(Kt),this}translate(e,t,n){return Kt.makeTranslation(e,t,n),this.applyMatrix4(Kt),this}scale(e,t,n){return Kt.makeScale(e,t,n),this.applyMatrix4(Kt),this}lookAt(e){return Wa.lookAt(e),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new _t(n,3))}else{for(let n=0,r=t.count;n<r;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){const a=t[n];qt.setFromBufferAttribute(a),this.morphTargetsRelative?(Rt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Rt),Rt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Rt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new va);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Rt.addVectors(qt.min,pr.min),qt.expandByPoint(Rt),Rt.addVectors(qt.max,pr.max),qt.expandByPoint(Rt)):(qt.expandByPoint(pr.min),qt.expandByPoint(pr.max))}qt.getCenter(n);let r=0;for(let a=0,s=e.count;a<s;a++)Rt.fromBufferAttribute(e,a),r=Math.max(r,n.distanceToSquared(Rt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)Rt.fromBufferAttribute(o,u),c&&(Ni.fromBufferAttribute(e,u),Rt.add(Ni)),r=Math.max(r,n.distanceToSquared(Rt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,r=t.normal,a=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<n.count;C++)o[C]=new G,c[C]=new G;const u=new G,d=new G,h=new G,p=new je,m=new je,v=new je,_=new G,f=new G;function l(C,y,M){u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,y),h.fromBufferAttribute(n,M),p.fromBufferAttribute(a,C),m.fromBufferAttribute(a,y),v.fromBufferAttribute(a,M),d.sub(u),h.sub(u),m.sub(p),v.sub(p);const I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(_.copy(d).multiplyScalar(v.y).addScaledVector(h,-m.y).multiplyScalar(I),f.copy(h).multiplyScalar(m.x).addScaledVector(d,-v.x).multiplyScalar(I),o[C].add(_),o[y].add(_),o[M].add(_),c[C].add(f),c[y].add(f),c[M].add(f))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let C=0,y=E.length;C<y;++C){const M=E[C],I=M.start,L=M.count;for(let P=I,V=I+L;P<V;P+=3)l(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const x=new G,g=new G,H=new G,w=new G;function R(C){H.fromBufferAttribute(r,C),w.copy(H);const y=o[C];x.copy(y),x.sub(H.multiplyScalar(H.dot(y))).normalize(),g.crossVectors(w,y);const I=g.dot(c[C])<0?-1:1;s.setXYZW(C,x.x,x.y,x.z,I)}for(let C=0,y=E.length;C<y;++C){const M=E[C],I=M.start,L=M.count;for(let P=I,V=I+L;P<V;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);const r=new G,a=new G,s=new G,o=new G,c=new G,u=new G,d=new G,h=new G;if(e)for(let p=0,m=e.count;p<m;p+=3){const v=e.getX(p+0),_=e.getX(p+1),f=e.getX(p+2);r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,_),s.fromBufferAttribute(t,f),d.subVectors(s,a),h.subVectors(r,a),d.cross(h),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,f),o.add(d),c.add(d),u.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(f,u.x,u.y,u.z)}else for(let p=0,m=t.count;p<m;p+=3)r.fromBufferAttribute(t,p+0),a.fromBufferAttribute(t,p+1),s.fromBufferAttribute(t,p+2),d.subVectors(s,a),h.subVectors(r,a),d.cross(h),n.setXYZ(p+0,d.x,d.y,d.z),n.setXYZ(p+1,d.x,d.y,d.z),n.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Rt.fromBufferAttribute(e,t),Rt.normalize(),e.setXYZ(t,Rt.x,Rt.y,Rt.z)}toNonIndexed(){function e(o,c){const u=o.array,d=o.itemSize,h=o.normalized,p=new u.constructor(c.length*d);let m=0,v=0;for(let _=0,f=c.length;_<f;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*d;for(let l=0;l<d;l++)p[v++]=u[m++]}return new un(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ht,n=this.index.array,r=this.attributes;for(const o in r){const c=r[o],u=e(c,n);t.setAttribute(o,u)}const a=this.morphAttributes;for(const o in a){const c=[],u=a[o];for(let d=0,h=u.length;d<h;d++){const p=u[d],m=e(p,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const u=s[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const u=n[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let a=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],d=[];for(let h=0,p=u.length;h<p;h++){const m=u[h];d.push(m.toJSON(e.data))}d.length>0&&(r[c]=d,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(t))}const a=e.morphAttributes;for(const u in a){const d=[],h=a[u];for(let p=0,m=h.length;p<m;p++)d.push(h[p].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let u=0,d=s.length;u<d;u++){const h=s[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zo=new gt,ai=new Zc,Br=new va,Bo=new G,kr=new G,Hr=new G,Vr=new G,$a=new G,Gr=new G,ko=new G,Wr=new G;class Tt extends Lt{constructor(e=new Ht,t=new el){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const n=this.geometry,r=n.attributes.position,a=n.morphAttributes.position,s=n.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Gr.set(0,0,0);for(let c=0,u=a.length;c<u;c++){const d=o[c],h=a[c];d!==0&&($a.fromBufferAttribute(h,e),s?Gr.addScaledVector($a,d):Gr.addScaledVector($a.sub(t),d))}t.add(Gr)}return t}raycast(e,t){const n=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(a),ai.copy(e.ray).recast(e.near),!(Br.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Br,Bo)===null||ai.origin.distanceToSquared(Bo)>(e.far-e.near)**2))&&(zo.copy(a).invert(),ai.copy(e.ray).applyMatrix4(zo),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let r;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,u=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,p=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(s))for(let v=0,_=p.length;v<_;v++){const f=p[v],l=s[f.materialIndex],E=Math.max(f.start,m.start),x=Math.min(o.count,Math.min(f.start+f.count,m.start+m.count));for(let g=E,H=x;g<H;g+=3){const w=o.getX(g),R=o.getX(g+1),C=o.getX(g+2);r=$r(this,l,e,n,u,d,h,w,R,C),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let f=v,l=_;f<l;f+=3){const E=o.getX(f),x=o.getX(f+1),g=o.getX(f+2);r=$r(this,s,e,n,u,d,h,E,x,g),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(s))for(let v=0,_=p.length;v<_;v++){const f=p[v],l=s[f.materialIndex],E=Math.max(f.start,m.start),x=Math.min(c.count,Math.min(f.start+f.count,m.start+m.count));for(let g=E,H=x;g<H;g+=3){const w=g,R=g+1,C=g+2;r=$r(this,l,e,n,u,d,h,w,R,C),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=f.materialIndex,t.push(r))}}else{const v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let f=v,l=_;f<l;f+=3){const E=f,x=f+1,g=f+2;r=$r(this,s,e,n,u,d,h,E,x,g),r&&(r.faceIndex=Math.floor(f/3),t.push(r))}}}}function $u(i,e,t,n,r,a,s,o){let c;if(e.side===Wt?c=n.intersectTriangle(s,a,r,!0,o):c=n.intersectTriangle(r,a,s,e.side===ti,o),c===null)return null;Wr.copy(o),Wr.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Wr);return u<t.near||u>t.far?null:{distance:u,point:Wr.clone(),object:i}}function $r(i,e,t,n,r,a,s,o,c,u){i.getVertexPosition(o,kr),i.getVertexPosition(c,Hr),i.getVertexPosition(u,Vr);const d=$u(i,e,t,n,kr,Hr,Vr,ko);if(d){const h=new G;sn.getBarycoord(ko,kr,Hr,Vr,h),r&&(d.uv=sn.getInterpolatedAttribute(r,o,c,u,h,new je)),a&&(d.uv1=sn.getInterpolatedAttribute(a,o,c,u,h,new je)),s&&(d.normal=sn.getInterpolatedAttribute(s,o,c,u,h,new G),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:c,c:u,normal:new G,materialIndex:0};sn.getNormal(kr,Hr,Vr,p.normal),d.face=p,d.barycoord=h}return d}class ir extends Ht{constructor(e=1,t=1,n=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const c=[],u=[],d=[],h=[];let p=0,m=0;v("z","y","x",-1,-1,n,t,e,s,a,0),v("z","y","x",1,-1,n,t,-e,s,a,1),v("x","z","y",1,1,e,n,t,r,s,2),v("x","z","y",1,-1,e,n,-t,r,s,3),v("x","y","z",1,-1,e,t,n,r,a,4),v("x","y","z",-1,-1,e,t,-n,r,a,5),this.setIndex(c),this.setAttribute("position",new _t(u,3)),this.setAttribute("normal",new _t(d,3)),this.setAttribute("uv",new _t(h,2));function v(_,f,l,E,x,g,H,w,R,C,y){const M=g/R,I=H/C,L=g/2,P=H/2,V=w/2,j=R+1,Z=C+1;let ne=0,Y=0;const he=new G;for(let ue=0;ue<Z;ue++){const ge=ue*I-P;for(let He=0;He<j;He++){const rt=He*M-L;he[_]=rt*E,he[f]=ge*x,he[l]=V,u.push(he.x,he.y,he.z),he[_]=0,he[f]=0,he[l]=w>0?1:-1,d.push(he.x,he.y,he.z),h.push(He/R),h.push(1-ue/C),ne+=1}}for(let ue=0;ue<C;ue++)for(let ge=0;ge<R;ge++){const He=p+ge+j*ue,rt=p+ge+j*(ue+1),Q=p+(ge+1)+j*(ue+1),se=p+(ge+1)+j*ue;c.push(He,rt,se),c.push(rt,Q,se),Y+=6}o.addGroup(m,Y,y),m+=Y,p+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ir(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Ot(i){const e={};for(let t=0;t<i.length;t++){const n=Zi(i[t]);for(const r in n)e[r]=n[r]}return e}function Xu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function il(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const qu={clone:Zi,merge:Ot};var Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ju=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ni extends nr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=ju,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zi(e.uniforms),this.uniformsGroups=Xu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class rl extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new gt,this.projectionMatrix=new gt,this.projectionMatrixInverse=new gt,this.coordinateSystem=Dn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Xn=new G,Ho=new je,Vo=new je;class Jt extends rl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vs*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Xn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z),Xn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xn.x,Xn.y).multiplyScalar(-e/Xn.z)}getViewSize(e,t){return this.getViewBounds(e,Ho,Vo),t.subVectors(Vo,Ho)}setViewOffset(e,t,n,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ta*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,u=s.fullHeight;a+=s.offsetX*r/c,t-=s.offsetY*n/u,r*=s.width/c,n*=s.height/u}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Fi=-90,Oi=1;class Ku extends Lt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Jt(Fi,Oi,e,t);r.layers=this.layers,this.add(r);const a=new Jt(Fi,Oi,e,t);a.layers=this.layers,this.add(a);const s=new Jt(Fi,Oi,e,t);s.layers=this.layers,this.add(s);const o=new Jt(Fi,Oi,e,t);o.layers=this.layers,this.add(o);const c=new Jt(Fi,Oi,e,t);c.layers=this.layers,this.add(c);const u=new Jt(Fi,Oi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,r,a,s,o,c]=t;for(const u of t)this.remove(u);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ua)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,u,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,a),e.setRenderTarget(n,1,r),e.render(t,s),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,d),e.setRenderTarget(h,p,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class al extends kt{constructor(e,t,n,r,a,s,o,c,u,d){e=e!==void 0?e:[],t=t!==void 0?t:qi,super(e,t,n,r,a,s,o,c,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zu extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new al(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ir(5,5,5),a=new ni({name:"CubemapFromEquirect",uniforms:Zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Jn});a.uniforms.tEquirect.value=t;const s=new Tt(r,a),o=t.minFilter;return t.minFilter===mi&&(t.minFilter=gn),new Ku(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t,n,r){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,n,r);e.setRenderTarget(a)}}const Xa=new G,Ju=new G,Qu=new Ge;class ui{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const r=Xa.subVectors(n,t).cross(Ju.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Xa),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:t.copy(e.start).addScaledVector(n,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Qu.getNormalMatrix(e),r=this.coplanarPoint(Xa).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const si=new va,Xr=new G;class eo{constructor(e=new ui,t=new ui,n=new ui,r=new ui,a=new ui,s=new ui){this.planes=[e,t,n,r,a,s]}set(e,t,n,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn){const n=this.planes,r=e.elements,a=r[0],s=r[1],o=r[2],c=r[3],u=r[4],d=r[5],h=r[6],p=r[7],m=r[8],v=r[9],_=r[10],f=r[11],l=r[12],E=r[13],x=r[14],g=r[15];if(n[0].setComponents(c-a,p-u,f-m,g-l).normalize(),n[1].setComponents(c+a,p+u,f+m,g+l).normalize(),n[2].setComponents(c+s,p+d,f+v,g+E).normalize(),n[3].setComponents(c-s,p-d,f-v,g-E).normalize(),n[4].setComponents(c-o,p-h,f-_,g-x).normalize(),t===Dn)n[5].setComponents(c+o,p+h,f+_,g+x).normalize();else if(t===ua)n[5].setComponents(o,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),si.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),si.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(si)}intersectsSprite(e){return si.center.set(0,0,0),si.radius=.7071067811865476,si.applyMatrix4(e.matrixWorld),this.intersectsSphere(si)}intersectsSphere(e){const t=this.planes,n=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const r=t[n];if(Xr.x=r.normal.x>0?e.max.x:e.min.x,Xr.y=r.normal.y>0?e.max.y:e.min.y,Xr.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function sl(){let i=null,e=!1,t=null,n=null;function r(a,s){t(a,s),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function ed(i){const e=new WeakMap;function t(o,c){const u=o.array,d=o.usage,h=u.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,u,d),o.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,u){const d=c.array,h=c.updateRanges;if(i.bindBuffer(u,o),h.length===0)i.bufferSubData(u,0,d);else{h.sort((m,v)=>m.start-v.start);let p=0;for(let m=1;m<h.length;m++){const v=h[p],_=h[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++p,h[p]=_)}h.length=p+1;for(let m=0,v=h.length;m<v;m++){const _=h[m];i.bufferSubData(u,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:s}}class Ji extends Ht{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(n),c=Math.floor(r),u=o+1,d=c+1,h=e/o,p=t/c,m=[],v=[],_=[],f=[];for(let l=0;l<d;l++){const E=l*p-s;for(let x=0;x<u;x++){const g=x*h-a;v.push(g,-E,0),_.push(0,0,1),f.push(x/o),f.push(1-l/c)}}for(let l=0;l<c;l++)for(let E=0;E<o;E++){const x=E+u*l,g=E+u*(l+1),H=E+1+u*(l+1),w=E+1+u*l;m.push(x,g,w),m.push(g,H,w)}this.setIndex(m),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ji(e.width,e.height,e.widthSegments,e.heightSegments)}}var td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,od=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,ud=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fd=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,pd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,md=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Ed=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Td=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Ad=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ld="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Nd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Gd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$d=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,qd=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jd=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Qd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,eh=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,th=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,nh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ih=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ah=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,oh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ch=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,uh=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fh=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ph=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mh=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gh=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_h=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vh=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xh=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Mh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sh=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bh=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yh=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Eh=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Th=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ah=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wh=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rh=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ch=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Ph=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lh=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Dh=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uh=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ih=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nh=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fh=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Oh=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,zh=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Bh=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kh=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hh=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Vh=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gh=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Wh=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$h=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xh=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qh=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yh=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jh=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Kh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Qh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tf=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,af=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,of=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,cf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,lf=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,uf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ff=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,mf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,gf=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,_f=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,xf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Mf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,bf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,yf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ef=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Af=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Pf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Lf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Df=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Uf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,If=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:td,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:rd,alphatest_fragment:ad,alphatest_pars_fragment:sd,aomap_fragment:od,aomap_pars_fragment:cd,batching_pars_vertex:ld,batching_vertex:ud,begin_vertex:dd,beginnormal_vertex:hd,bsdfs:fd,iridescence_fragment:pd,bumpmap_pars_fragment:md,clipping_planes_fragment:gd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:vd,clipping_planes_vertex:xd,color_fragment:Md,color_pars_fragment:Sd,color_pars_vertex:bd,color_vertex:yd,common:Ed,cube_uv_reflection_fragment:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:wd,displacementmap_vertex:Rd,emissivemap_fragment:Cd,emissivemap_pars_fragment:Pd,colorspace_fragment:Ld,colorspace_pars_fragment:Dd,envmap_fragment:Ud,envmap_common_pars_fragment:Id,envmap_pars_fragment:Nd,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:qd,envmap_vertex:Od,fog_vertex:zd,fog_pars_vertex:Bd,fog_fragment:kd,fog_pars_fragment:Hd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Gd,lights_lambert_fragment:Wd,lights_lambert_pars_fragment:$d,lights_pars_begin:Xd,lights_toon_fragment:Yd,lights_toon_pars_fragment:jd,lights_phong_fragment:Kd,lights_phong_pars_fragment:Zd,lights_physical_fragment:Jd,lights_physical_pars_fragment:Qd,lights_fragment_begin:eh,lights_fragment_maps:th,lights_fragment_end:nh,logdepthbuf_fragment:ih,logdepthbuf_pars_fragment:rh,logdepthbuf_pars_vertex:ah,logdepthbuf_vertex:sh,map_fragment:oh,map_pars_fragment:ch,map_particle_fragment:lh,map_particle_pars_fragment:uh,metalnessmap_fragment:dh,metalnessmap_pars_fragment:hh,morphinstance_vertex:fh,morphcolor_vertex:ph,morphnormal_vertex:mh,morphtarget_pars_vertex:gh,morphtarget_vertex:_h,normal_fragment_begin:vh,normal_fragment_maps:xh,normal_pars_fragment:Mh,normal_pars_vertex:Sh,normal_vertex:bh,normalmap_pars_fragment:yh,clearcoat_normal_fragment_begin:Eh,clearcoat_normal_fragment_maps:Th,clearcoat_pars_fragment:Ah,iridescence_pars_fragment:wh,opaque_fragment:Rh,packing:Ch,premultiplied_alpha_fragment:Ph,project_vertex:Lh,dithering_fragment:Dh,dithering_pars_fragment:Uh,roughnessmap_fragment:Ih,roughnessmap_pars_fragment:Nh,shadowmap_pars_fragment:Fh,shadowmap_pars_vertex:Oh,shadowmap_vertex:zh,shadowmask_pars_fragment:Bh,skinbase_vertex:kh,skinning_pars_vertex:Hh,skinning_vertex:Vh,skinnormal_vertex:Gh,specularmap_fragment:Wh,specularmap_pars_fragment:$h,tonemapping_fragment:Xh,tonemapping_pars_fragment:qh,transmission_fragment:Yh,transmission_pars_fragment:jh,uv_pars_fragment:Kh,uv_pars_vertex:Zh,uv_vertex:Jh,worldpos_vertex:Qh,background_vert:ef,background_frag:tf,backgroundCube_vert:nf,backgroundCube_frag:rf,cube_vert:af,cube_frag:sf,depth_vert:of,depth_frag:cf,distanceRGBA_vert:lf,distanceRGBA_frag:uf,equirect_vert:df,equirect_frag:hf,linedashed_vert:ff,linedashed_frag:pf,meshbasic_vert:mf,meshbasic_frag:gf,meshlambert_vert:_f,meshlambert_frag:vf,meshmatcap_vert:xf,meshmatcap_frag:Mf,meshnormal_vert:Sf,meshnormal_frag:bf,meshphong_vert:yf,meshphong_frag:Ef,meshphysical_vert:Tf,meshphysical_frag:Af,meshtoon_vert:wf,meshtoon_frag:Rf,points_vert:Cf,points_frag:Pf,shadow_vert:Lf,shadow_frag:Df,sprite_vert:Uf,sprite_frag:If},de={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},mn={basic:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Ot([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Ot([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Ot([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Qe(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Ot([de.points,de.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Ot([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Ot([de.common,de.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Ot([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Ot([de.sprite,de.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Ot([de.common,de.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Ot([de.lights,de.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};mn.physical={uniforms:Ot([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const qr={r:0,b:0,g:0},oi=new vn,Nf=new gt;function Ff(i,e,t,n,r,a,s){const o=new Qe(0);let c=a===!0?0:1,u,d,h=null,p=0,m=null;function v(E){let x=E.isScene===!0?E.background:null;return x&&x.isTexture&&(x=(E.backgroundBlurriness>0?t:e).get(x)),x}function _(E){let x=!1;const g=v(E);g===null?l(o,c):g&&g.isColor&&(l(g,1),x=!0);const H=i.xr.getEnvironmentBlendMode();H==="additive"?n.buffers.color.setClear(0,0,0,1,s):H==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(E,x){const g=v(x);g&&(g.isCubeTexture||g.mapping===ga)?(d===void 0&&(d=new Tt(new ir(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:Zi(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(H,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),oi.copy(x.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,g.isCubeTexture&&g.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),d.material.uniforms.envMap.value=g,d.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Nf.makeRotationFromEuler(oi)),d.material.toneMapped=et.getTransfer(g.colorSpace)!==lt,(h!==g||p!==g.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,h=g,p=g.version,m=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):g&&g.isTexture&&(u===void 0&&(u=new Tt(new Ji(2,2),new ni({name:"BackgroundMaterial",uniforms:Zi(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=g,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.toneMapped=et.getTransfer(g.colorSpace)!==lt,g.matrixAutoUpdate===!0&&g.updateMatrix(),u.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||p!==g.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=g,p=g.version,m=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null))}function l(E,x){E.getRGB(qr,il(i)),n.buffers.color.setClear(qr.r,qr.g,qr.b,x,s)}return{getClearColor:function(){return o},setClearColor:function(E,x=1){o.set(E),c=x,l(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,l(o,c)},render:_,addToRenderList:f}}function Of(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null);let a=r,s=!1;function o(M,I,L,P,V){let j=!1;const Z=h(P,L,I);a!==Z&&(a=Z,u(a.object)),j=m(M,P,L,V),j&&v(M,P,L,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(j||s)&&(s=!1,g(M,I,L,P),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return i.createVertexArray()}function u(M){return i.bindVertexArray(M)}function d(M){return i.deleteVertexArray(M)}function h(M,I,L){const P=L.wireframe===!0;let V=n[M.id];V===void 0&&(V={},n[M.id]=V);let j=V[I.id];j===void 0&&(j={},V[I.id]=j);let Z=j[P];return Z===void 0&&(Z=p(c()),j[P]=Z),Z}function p(M){const I=[],L=[],P=[];for(let V=0;V<t;V++)I[V]=0,L[V]=0,P[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:P,object:M,attributes:{},index:null}}function m(M,I,L,P){const V=a.attributes,j=I.attributes;let Z=0;const ne=L.getAttributes();for(const Y in ne)if(ne[Y].location>=0){const ue=V[Y];let ge=j[Y];if(ge===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ge=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ge=M.instanceColor)),ue===void 0||ue.attribute!==ge||ge&&ue.data!==ge.data)return!0;Z++}return a.attributesNum!==Z||a.index!==P}function v(M,I,L,P){const V={},j=I.attributes;let Z=0;const ne=L.getAttributes();for(const Y in ne)if(ne[Y].location>=0){let ue=j[Y];ue===void 0&&(Y==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),Y==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));const ge={};ge.attribute=ue,ue&&ue.data&&(ge.data=ue.data),V[Y]=ge,Z++}a.attributes=V,a.attributesNum=Z,a.index=P}function _(){const M=a.newAttributes;for(let I=0,L=M.length;I<L;I++)M[I]=0}function f(M){l(M,0)}function l(M,I){const L=a.newAttributes,P=a.enabledAttributes,V=a.attributeDivisors;L[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),V[M]!==I&&(i.vertexAttribDivisor(M,I),V[M]=I)}function E(){const M=a.newAttributes,I=a.enabledAttributes;for(let L=0,P=I.length;L<P;L++)I[L]!==M[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function x(M,I,L,P,V,j,Z){Z===!0?i.vertexAttribIPointer(M,I,L,V,j):i.vertexAttribPointer(M,I,L,P,V,j)}function g(M,I,L,P){_();const V=P.attributes,j=L.getAttributes(),Z=I.defaultAttributeValues;for(const ne in j){const Y=j[ne];if(Y.location>=0){let he=V[ne];if(he===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),he!==void 0){const ue=he.normalized,ge=he.itemSize,He=e.get(he);if(He===void 0)continue;const rt=He.buffer,Q=He.type,se=He.bytesPerElement,Ee=Q===i.INT||Q===i.UNSIGNED_INT||he.gpuType===Ys;if(he.isInterleavedBufferAttribute){const fe=he.data,le=fe.stride,Fe=he.offset;if(fe.isInstancedInterleavedBuffer){for(let Oe=0;Oe<Y.locationSize;Oe++)l(Y.location+Oe,fe.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Oe=0;Oe<Y.locationSize;Oe++)f(Y.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Oe=0;Oe<Y.locationSize;Oe++)x(Y.location+Oe,ge/Y.locationSize,Q,ue,le*se,(Fe+ge/Y.locationSize*Oe)*se,Ee)}else{if(he.isInstancedBufferAttribute){for(let fe=0;fe<Y.locationSize;fe++)l(Y.location+fe,he.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let fe=0;fe<Y.locationSize;fe++)f(Y.location+fe);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let fe=0;fe<Y.locationSize;fe++)x(Y.location+fe,ge/Y.locationSize,Q,ue,ge*se,ge/Y.locationSize*fe*se,Ee)}}else if(Z!==void 0){const ue=Z[ne];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(Y.location,ue);break;case 3:i.vertexAttrib3fv(Y.location,ue);break;case 4:i.vertexAttrib4fv(Y.location,ue);break;default:i.vertexAttrib1fv(Y.location,ue)}}}}E()}function H(){C();for(const M in n){const I=n[M];for(const L in I){const P=I[L];for(const V in P)d(P[V].object),delete P[V];delete I[L]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const I=n[M.id];for(const L in I){const P=I[L];for(const V in P)d(P[V].object),delete P[V];delete I[L]}delete n[M.id]}function R(M){for(const I in n){const L=n[I];if(L[M.id]===void 0)continue;const P=L[M.id];for(const V in P)d(P[V].object),delete P[V];delete L[M.id]}}function C(){y(),s=!0,a!==r&&(a=r,u(a.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:y,dispose:H,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:f,disableUnusedAttributes:E}}function zf(i,e,t){let n;function r(u){n=u}function a(u,d){i.drawArrays(n,u,d),t.update(d,n,1)}function s(u,d,h){h!==0&&(i.drawArraysInstanced(n,u,d,h),t.update(d,n,h))}function o(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,h);let m=0;for(let v=0;v<h;v++)m+=d[v];t.update(m,n,1)}function c(u,d,h,p){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<u.length;v++)s(u[v],d[v],p[v]);else{m.multiDrawArraysInstancedWEBGL(n,u,0,d,0,p,0,h);let v=0;for(let _=0;_<h;_++)v+=d[_]*p[_];t.update(v,n,1)}}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Bf(i,e,t,n){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const C=R===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Fn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ln&&!C)}function c(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=c(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),l=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),H=v>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:f,maxAttributes:l,maxVertexUniforms:E,maxVaryings:x,maxFragmentUniforms:g,vertexTextures:H,maxSamples:w}}function kf(i){const e=this;let t=null,n=0,r=!1,a=!1;const s=new ui,o=new Ge,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const m=h.length!==0||p||n!==0||r;return r=p,n=h.length,m},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,m){const v=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,l=i.get(h);if(!r||v===null||v.length===0||a&&!f)a?d(null):u();else{const E=a?0:n,x=E*4;let g=l.clippingState||null;c.value=g,g=d(v,p,x,m);for(let H=0;H!==x;++H)g[H]=t[H];l.clippingState=g,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,p,m,v){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=c.value,v!==!0||f===null){const l=m+_*4,E=p.matrixWorldInverse;o.getNormalMatrix(E),(f===null||f.length<l)&&(f=new Float32Array(l));for(let x=0,g=m;x!==_;++x,g+=4)s.copy(h[x]).applyMatrix4(E,o),s.normal.toArray(f,g),f[g+3]=s.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}function Hf(i){let e=new WeakMap;function t(s,o){return o===fs?s.mapping=qi:o===ps&&(s.mapping=Yi),s}function n(s){if(s&&s.isTexture){const o=s.mapping;if(o===fs||o===ps)if(e.has(s)){const c=e.get(s).texture;return t(c,s.mapping)}else{const c=s.image;if(c&&c.height>0){const u=new Zu(c.height);return u.fromEquirectangularTexture(i,s),e.set(s,u),s.addEventListener("dispose",r),t(u.texture,s.mapping)}else return null}}return s}function r(s){const o=s.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function a(){e=new WeakMap}return{get:n,dispose:a}}class ol extends rl{constructor(e=-1,t=1,n=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=n-e,s=n+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,s=a+u*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Hi=4,Go=[.125,.215,.35,.446,.526,.582],fi=20,qa=new ol,Wo=new Qe;let Ya=null,ja=0,Ka=0,Za=!1;const di=(1+Math.sqrt(5))/2,zi=1/di,$o=[new G(-di,zi,0),new G(di,zi,0),new G(-zi,0,di),new G(zi,0,di),new G(0,di,-zi),new G(0,di,zi),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class Xo{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Ya=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(e,n,r,a),t>0&&this._blur(a,0,0,t),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ya,ja,Ka),this._renderer.xr.enabled=Za,e.scissorTest=!1,Yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===qi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ya=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),Za=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Sr,format:cn,colorSpace:bi,depthBuffer:!1},r=qo(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qo(e,t,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vf(a)),this._blurMaterial=Gf(a,e,t)}return r}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,qa)}_sceneToCubeUV(e,t,n,r){const o=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(Wo),d.toneMapping=Qn,d.autoClear=!1;const m=new el({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),v=new Tt(new ir,m);let _=!1;const f=e.background;f?f.isColor&&(m.color.copy(f),e.background=null,_=!0):(m.color.copy(Wo),_=!0);for(let l=0;l<6;l++){const E=l%3;E===0?(o.up.set(0,c[l],0),o.lookAt(u[l],0,0)):E===1?(o.up.set(0,0,c[l]),o.lookAt(0,u[l],0)):(o.up.set(0,c[l],0),o.lookAt(0,0,u[l]));const x=this._cubeSize;Yr(r,E*x,l>2?x:0,x,x),d.setRenderTarget(r),_&&d.render(v,o),d.render(e,o)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=p,d.autoClear=h,e.background=f}_textureToCubeUV(e,t){const n=this._renderer,r=e.mapping===qi||e.mapping===Yi;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jo()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yo());const a=r?this._cubemapMaterial:this._equirectMaterial,s=new Tt(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Yr(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(s,qa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let a=1;a<r;a++){const s=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=$o[(r-a-1)%$o.length];this._blur(e,a-1,a,s,o)}t.autoClear=n}_blur(e,t,n,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,n,r,"latitudinal",a),this._halfBlur(s,e,n,n,r,"longitudinal",a)}_halfBlur(e,t,n,r,a,s,o){const c=this._renderer,u=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Tt(this._lodPlanes[r],u),p=u.uniforms,m=this._sizeLods[n]-1,v=isFinite(a)?Math.PI/(2*m):2*Math.PI/(2*fi-1),_=a/v,f=isFinite(a)?1+Math.floor(d*_):fi;f>fi&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${fi}`);const l=[];let E=0;for(let R=0;R<fi;++R){const C=R/_,y=Math.exp(-C*C/2);l.push(y),R===0?E+=y:R<f&&(E+=2*y)}for(let R=0;R<l.length;R++)l[R]=l[R]/E;p.envMap.value=e.texture,p.samples.value=f,p.weights.value=l,p.latitudinal.value=s==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:x}=this;p.dTheta.value=v,p.mipInt.value=x-n;const g=this._sizeLods[r],H=3*g*(r>x-Hi?r-x+Hi:0),w=4*(this._cubeSize-g);Yr(t,H,w,3*g,2*g),c.setRenderTarget(t),c.render(h,qa)}}function Vf(i){const e=[],t=[],n=[];let r=i;const a=i-Hi+1+Go.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);t.push(o);let c=1/o;s>i-Hi?c=Go[s-i+Hi-1]:s===0&&(c=0),n.push(c);const u=1/(o-2),d=-u,h=1+u,p=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,v=6,_=3,f=2,l=1,E=new Float32Array(_*v*m),x=new Float32Array(f*v*m),g=new Float32Array(l*v*m);for(let w=0;w<m;w++){const R=w%3*2/3-1,C=w>2?0:-1,y=[R,C,0,R+2/3,C,0,R+2/3,C+1,0,R,C,0,R+2/3,C+1,0,R,C+1,0];E.set(y,_*v*w),x.set(p,f*v*w);const M=[w,w,w,w,w,w];g.set(M,l*v*w)}const H=new Ht;H.setAttribute("position",new un(E,_)),H.setAttribute("uv",new un(x,f)),H.setAttribute("faceIndex",new un(g,l)),e.push(H),r>Hi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qo(i,e,t){const n=new Mi(i,e,t);return n.texture.mapping=ga,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Gf(i,e,t){const n=new Float32Array(fi),r=new G(0,1,0);return new ni({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Yo(){return new ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function jo(){return new ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:to(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function to(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Wf(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,u=c===fs||c===ps,d=c===qi||c===Yi;if(u||d){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Xo(i)),h=u?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return u&&m&&m.height>0||d&&m&&r(m)?(t===null&&(t=new Xo(i)),h=u?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",a),h.texture):null}}}return o}function r(o){let c=0;const u=6;for(let d=0;d<u;d++)o[d]!==void 0&&c++;return c===u}function a(o){const c=o.target;c.removeEventListener("dispose",a);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function s(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:s}}function $f(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const r=t(n);return r===null&&gr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Xf(i,e,t,n){const r={},a=new WeakMap;function s(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const v in p.attributes)e.remove(p.attributes[v]);for(const v in p.morphAttributes){const _=p.morphAttributes[v];for(let f=0,l=_.length;f<l;f++)e.remove(_[f])}p.removeEventListener("dispose",s),delete r[p.id];const m=a.get(p);m&&(e.remove(m),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",s),r[p.id]=!0,t.memory.geometries++),p}function c(h){const p=h.attributes;for(const v in p)e.update(p[v],i.ARRAY_BUFFER);const m=h.morphAttributes;for(const v in m){const _=m[v];for(let f=0,l=_.length;f<l;f++)e.update(_[f],i.ARRAY_BUFFER)}}function u(h){const p=[],m=h.index,v=h.attributes.position;let _=0;if(m!==null){const E=m.array;_=m.version;for(let x=0,g=E.length;x<g;x+=3){const H=E[x+0],w=E[x+1],R=E[x+2];p.push(H,w,w,R,R,H)}}else if(v!==void 0){const E=v.array;_=v.version;for(let x=0,g=E.length/3-1;x<g;x+=3){const H=x+0,w=x+1,R=x+2;p.push(H,w,w,R,R,H)}}else return;const f=new(Yc(p)?nl:tl)(p,1);f.version=_;const l=a.get(h);l&&e.remove(l),a.set(h,f)}function d(h){const p=a.get(h);if(p){const m=h.index;m!==null&&p.version<m.version&&u(h)}else u(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function qf(i,e,t){let n;function r(p){n=p}let a,s;function o(p){a=p.type,s=p.bytesPerElement}function c(p,m){i.drawElements(n,m,a,p*s),t.update(m,n,1)}function u(p,m,v){v!==0&&(i.drawElementsInstanced(n,m,a,p*s,v),t.update(m,n,v))}function d(p,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,a,p,0,v);let f=0;for(let l=0;l<v;l++)f+=m[l];t.update(f,n,1)}function h(p,m,v,_){if(v===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let l=0;l<p.length;l++)u(p[l]/s,m[l],_[l]);else{f.multiDrawElementsInstancedWEBGL(n,m,0,a,p,0,_,0,v);let l=0;for(let E=0;E<v;E++)l+=m[E]*_[E];t.update(l,n,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Yf(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,s,o){switch(t.calls++,s){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function jf(i,e,t){const n=new WeakMap,r=new xt;function a(s,o,c){const u=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let p=n.get(o);if(p===void 0||p.count!==h){let M=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",M)};var m=M;p!==void 0&&p.texture.dispose();const v=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,l=o.morphAttributes.position||[],E=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let g=0;v===!0&&(g=1),_===!0&&(g=2),f===!0&&(g=3);let H=o.attributes.position.count*g,w=1;H>e.maxTextureSize&&(w=Math.ceil(H/e.maxTextureSize),H=e.maxTextureSize);const R=new Float32Array(H*w*4*h),C=new Kc(R,H,w,h);C.type=Ln,C.needsUpdate=!0;const y=g*4;for(let I=0;I<h;I++){const L=l[I],P=E[I],V=x[I],j=H*w*4*I;for(let Z=0;Z<L.count;Z++){const ne=Z*y;v===!0&&(r.fromBufferAttribute(L,Z),R[j+ne+0]=r.x,R[j+ne+1]=r.y,R[j+ne+2]=r.z,R[j+ne+3]=0),_===!0&&(r.fromBufferAttribute(P,Z),R[j+ne+4]=r.x,R[j+ne+5]=r.y,R[j+ne+6]=r.z,R[j+ne+7]=0),f===!0&&(r.fromBufferAttribute(V,Z),R[j+ne+8]=r.x,R[j+ne+9]=r.y,R[j+ne+10]=r.z,R[j+ne+11]=V.itemSize===4?r.w:1)}}p={count:h,texture:C,size:new je(H,w)},n.set(o,p),o.addEventListener("dispose",M)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",s.morphTexture,t);else{let v=0;for(let f=0;f<u.length;f++)v+=u[f];const _=o.morphTargetsRelative?1:1-v;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function Kf(i,e,t,n){let r=new WeakMap;function a(c){const u=n.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return h}function s(){r=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:s}}class cl extends kt{constructor(e,t,n,r,a,s,o,c,u,d=Gi){if(d!==Gi&&d!==Ki)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Gi&&(n=xi),n===void 0&&d===Ki&&(n=ji),super(null,r,a,s,o,c,d,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:ln,this.minFilter=c!==void 0?c:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ll=new kt,Ko=new cl(1,1),ul=new Kc,dl=new Nu,hl=new al,Zo=[],Jo=[],Qo=new Float32Array(16),ec=new Float32Array(9),tc=new Float32Array(4);function rr(i,e,t){const n=i[0];if(n<=0||n>0)return i;const r=e*t;let a=Zo[r];if(a===void 0&&(a=new Float32Array(r),Zo[r]=a),e!==0){n.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,i[s].toArray(a,o)}return a}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xa(i,e){let t=Jo[e];t===void 0&&(t=new Int32Array(e),Jo[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Zf(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Jf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),wt(t,e)}}function Qf(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),wt(t,e)}}function ep(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),wt(t,e)}}function tp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;tc.set(n),i.uniformMatrix2fv(this.addr,!1,tc),wt(t,n)}}function np(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;ec.set(n),i.uniformMatrix3fv(this.addr,!1,ec),wt(t,n)}}function ip(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),wt(t,e)}else{if(At(t,n))return;Qo.set(n),i.uniformMatrix4fv(this.addr,!1,Qo),wt(t,n)}}function rp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function ap(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),wt(t,e)}}function sp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),wt(t,e)}}function op(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),wt(t,e)}}function cp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function lp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),wt(t,e)}}function up(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),wt(t,e)}}function dp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),wt(t,e)}}function hp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let a;this.type===i.SAMPLER_2D_SHADOW?(Ko.compareFunction=qc,a=Ko):a=ll,t.setTexture2D(e||a,r)}function fp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||dl,r)}function pp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||hl,r)}function mp(i,e,t){const n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ul,r)}function gp(i){switch(i){case 5126:return Zf;case 35664:return Jf;case 35665:return Qf;case 35666:return ep;case 35674:return tp;case 35675:return np;case 35676:return ip;case 5124:case 35670:return rp;case 35667:case 35671:return ap;case 35668:case 35672:return sp;case 35669:case 35673:return op;case 5125:return cp;case 36294:return lp;case 36295:return up;case 36296:return dp;case 35678:case 36198:case 36298:case 36306:case 35682:return hp;case 35679:case 36299:case 36307:return fp;case 35680:case 36300:case 36308:case 36293:return pp;case 36289:case 36303:case 36311:case 36292:return mp}}function _p(i,e){i.uniform1fv(this.addr,e)}function vp(i,e){const t=rr(e,this.size,2);i.uniform2fv(this.addr,t)}function xp(i,e){const t=rr(e,this.size,3);i.uniform3fv(this.addr,t)}function Mp(i,e){const t=rr(e,this.size,4);i.uniform4fv(this.addr,t)}function Sp(i,e){const t=rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function bp(i,e){const t=rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function yp(i,e){const t=rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Ep(i,e){i.uniform1iv(this.addr,e)}function Tp(i,e){i.uniform2iv(this.addr,e)}function Ap(i,e){i.uniform3iv(this.addr,e)}function wp(i,e){i.uniform4iv(this.addr,e)}function Rp(i,e){i.uniform1uiv(this.addr,e)}function Cp(i,e){i.uniform2uiv(this.addr,e)}function Pp(i,e){i.uniform3uiv(this.addr,e)}function Lp(i,e){i.uniform4uiv(this.addr,e)}function Dp(i,e,t){const n=this.cache,r=e.length,a=xa(t,r);At(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let s=0;s!==r;++s)t.setTexture2D(e[s]||ll,a[s])}function Up(i,e,t){const n=this.cache,r=e.length,a=xa(t,r);At(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||dl,a[s])}function Ip(i,e,t){const n=this.cache,r=e.length,a=xa(t,r);At(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||hl,a[s])}function Np(i,e,t){const n=this.cache,r=e.length,a=xa(t,r);At(n,a)||(i.uniform1iv(this.addr,a),wt(n,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||ul,a[s])}function Fp(i){switch(i){case 5126:return _p;case 35664:return vp;case 35665:return xp;case 35666:return Mp;case 35674:return Sp;case 35675:return bp;case 35676:return yp;case 5124:case 35670:return Ep;case 35667:case 35671:return Tp;case 35668:case 35672:return Ap;case 35669:case 35673:return wp;case 5125:return Rp;case 36294:return Cp;case 36295:return Pp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Dp;case 35679:case 36299:case 36307:return Up;case 35680:case 36300:case 36308:case 36293:return Ip;case 36289:case 36303:case 36311:case 36292:return Np}}class Op{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gp(t.type)}}class zp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Fp(t.type)}}class Bp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],n)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function nc(i,e){i.seq.push(e),i.map[e.id]=e}function kp(i,e,t){const n=i.name,r=n.length;for(Ja.lastIndex=0;;){const a=Ja.exec(n),s=Ja.lastIndex;let o=a[1];const c=a[2]==="]",u=a[3];if(c&&(o=o|0),u===void 0||u==="["&&s+2===r){nc(t,u===void 0?new Op(o,i,e):new zp(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new Bp(o),nc(t,h)),t=h}}}class ra{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){const a=e.getActiveUniform(t,r),s=e.getUniformLocation(t,a.name);kp(a,s,this)}}setValue(e,t,n,r){const a=this.map[t];a!==void 0&&a.setValue(e,n,r)}setOptional(e,t,n){const r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const n=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&n.push(s)}return n}}function ic(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Hp=37297;let Vp=0;function Gp(i,e){const t=i.split(`
`),n=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;n.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return n.join(`
`)}const rc=new Ge;function Wp(i){et._getMatrix(rc,et.workingColorSpace,i);const e=`mat3( ${rc.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case _a:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function ac(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Gp(i.getShaderSource(e),s)}else return r}function $p(i,e){const t=Wp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xp(i,e){let t;switch(e){case cu:t="Linear";break;case lu:t="Reinhard";break;case uu:t="Cineon";break;case du:t="ACESFilmic";break;case fu:t="AgX";break;case pu:t="Neutral";break;case hu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const jr=new G;function qp(){et.getLuminanceCoefficients(jr);const i=jr.x.toFixed(4),e=jr.y.toFixed(4),t=jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_r).join(`
`)}function jp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Kp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){const a=i.getActiveAttrib(e,r),s=a.name;let o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:i.getAttribLocation(e,s),locationSize:o}}return t}function _r(i){return i!==""}function sc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function oc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Zp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gs(i){return i.replace(Zp,Qp)}const Jp=new Map;function Qp(i,e){let t=$e[e];if(t===void 0){const n=Jp.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Gs(t)}const em=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cc(i){return i.replace(em,tm)}function tm(i,e,t,n){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function lc(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function nm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Dc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function im(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case qi:case Yi:e="ENVMAP_TYPE_CUBE";break;case ga:e="ENVMAP_TYPE_CUBE_UV";break}return e}function rm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:e="ENVMAP_MODE_REFRACTION";break}return e}function am(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case su:e="ENVMAP_BLENDING_MIX";break;case ou:e="ENVMAP_BLENDING_ADD";break}return e}function sm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function om(i,e,t,n){const r=i.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=nm(t),u=im(t),d=rm(t),h=am(t),p=sm(t),m=Yp(t),v=jp(a),_=r.createProgram();let f,l,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_r).join(`
`),f.length>0&&(f+=`
`),l=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(_r).join(`
`),l.length>0&&(l+=`
`)):(f=[lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_r).join(`
`),l=[lc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Qn?Xp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,$p("linearToOutputTexel",t.outputColorSpace),qp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(_r).join(`
`)),s=Gs(s),s=sc(s,t),s=oc(s,t),o=Gs(o),o=sc(o,t),o=oc(o,t),s=cc(s),o=cc(o),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,f=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,l=["#define varying in",t.glslVersion===bo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===bo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+l);const x=E+f+s,g=E+l+o,H=ic(r,r.VERTEX_SHADER,x),w=ic(r,r.FRAGMENT_SHADER,g);r.attachShader(_,H),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(I){if(i.debug.checkShaderErrors){const L=r.getProgramInfoLog(_).trim(),P=r.getShaderInfoLog(H).trim(),V=r.getShaderInfoLog(w).trim();let j=!0,Z=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,H,w);else{const ne=ac(r,H,"vertex"),Y=ac(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+L+`
`+ne+`
`+Y)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(P===""||V==="")&&(Z=!1);Z&&(I.diagnostics={runnable:j,programLog:L,vertexShader:{log:P,prefix:f},fragmentShader:{log:V,prefix:l}})}r.deleteShader(H),r.deleteShader(w),C=new ra(r,_),y=Kp(r,_)}let C;this.getUniforms=function(){return C===void 0&&R(this),C};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,Hp)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=H,this.fragmentShader=w,this}let cm=0;class lm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),a=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(a)===!1&&(s.add(a),a.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new um(e),t.set(e,n)),n}}class um{constructor(e){this.id=cm++,this.code=e,this.usedTimes=0}}function dm(i,e,t,n,r,a,s){const o=new Jc,c=new lm,u=new Set,d=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let m=r.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return u.add(y),y===0?"uv":`uv${y}`}function f(y,M,I,L,P){const V=L.fog,j=P.geometry,Z=y.isMeshStandardMaterial?L.environment:null,ne=(y.isMeshStandardMaterial?t:e).get(y.envMap||Z),Y=ne&&ne.mapping===ga?ne.image.height:null,he=v[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const ue=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,ge=ue!==void 0?ue.length:0;let He=0;j.morphAttributes.position!==void 0&&(He=1),j.morphAttributes.normal!==void 0&&(He=2),j.morphAttributes.color!==void 0&&(He=3);let rt,Q,se,Ee;if(he){const ve=mn[he];rt=ve.vertexShader,Q=ve.fragmentShader}else rt=y.vertexShader,Q=y.fragmentShader,c.update(y),se=c.getVertexShaderID(y),Ee=c.getFragmentShaderID(y);const fe=i.getRenderTarget(),le=i.state.buffers.depth.getReversed(),Fe=P.isInstancedMesh===!0,Oe=P.isBatchedMesh===!0,at=!!y.map,We=!!y.matcap,ut=!!ne,O=!!y.aoMap,It=!!y.lightMap,Ae=!!y.bumpMap,ze=!!y.normalMap,Ue=!!y.displacementMap,Je=!!y.emissiveMap,Te=!!y.metalnessMap,A=!!y.roughnessMap,S=y.anisotropy>0,W=y.clearcoat>0,ee=y.dispersion>0,ie=y.iridescence>0,J=y.sheen>0,we=y.transmission>0,pe=S&&!!y.anisotropyMap,me=W&&!!y.clearcoatMap,Ke=W&&!!y.clearcoatNormalMap,ae=W&&!!y.clearcoatRoughnessMap,Me=ie&&!!y.iridescenceMap,Ne=ie&&!!y.iridescenceThicknessMap,De=J&&!!y.sheenColorMap,Se=J&&!!y.sheenRoughnessMap,Ye=!!y.specularMap,ke=!!y.specularColorMap,N=!!y.specularIntensityMap,T=we&&!!y.transmissionMap,k=we&&!!y.thicknessMap,U=!!y.gradientMap,F=!!y.alphaMap,K=y.alphaTest>0,q=!!y.alphaHash,te=!!y.extensions;let ce=Qn;y.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(ce=i.toneMapping);const ye={shaderID:he,shaderType:y.type,shaderName:y.name,vertexShader:rt,fragmentShader:Q,defines:y.defines,customVertexShaderID:se,customFragmentShaderID:Ee,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Oe,batchingColor:Oe&&P._colorsTexture!==null,instancing:Fe,instancingColor:Fe&&P.instanceColor!==null,instancingMorph:Fe&&P.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:bi,alphaToCoverage:!!y.alphaToCoverage,map:at,matcap:We,envMap:ut,envMapMode:ut&&ne.mapping,envMapCubeUVHeight:Y,aoMap:O,lightMap:It,bumpMap:Ae,normalMap:ze,displacementMap:p&&Ue,emissiveMap:Je,normalMapObjectSpace:ze&&y.normalMapType===vu,normalMapTangentSpace:ze&&y.normalMapType===Xc,metalnessMap:Te,roughnessMap:A,anisotropy:S,anisotropyMap:pe,clearcoat:W,clearcoatMap:me,clearcoatNormalMap:Ke,clearcoatRoughnessMap:ae,dispersion:ee,iridescence:ie,iridescenceMap:Me,iridescenceThicknessMap:Ne,sheen:J,sheenColorMap:De,sheenRoughnessMap:Se,specularMap:Ye,specularColorMap:ke,specularIntensityMap:N,transmission:we,transmissionMap:T,thicknessMap:k,gradientMap:U,opaque:y.transparent===!1&&y.blending===Vi&&y.alphaToCoverage===!1,alphaMap:F,alphaTest:K,alphaHash:q,combine:y.combine,mapUv:at&&_(y.map.channel),aoMapUv:O&&_(y.aoMap.channel),lightMapUv:It&&_(y.lightMap.channel),bumpMapUv:Ae&&_(y.bumpMap.channel),normalMapUv:ze&&_(y.normalMap.channel),displacementMapUv:Ue&&_(y.displacementMap.channel),emissiveMapUv:Je&&_(y.emissiveMap.channel),metalnessMapUv:Te&&_(y.metalnessMap.channel),roughnessMapUv:A&&_(y.roughnessMap.channel),anisotropyMapUv:pe&&_(y.anisotropyMap.channel),clearcoatMapUv:me&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:Ke&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Me&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ne&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:De&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Se&&_(y.sheenRoughnessMap.channel),specularMapUv:Ye&&_(y.specularMap.channel),specularColorMapUv:ke&&_(y.specularColorMap.channel),specularIntensityMapUv:N&&_(y.specularIntensityMap.channel),transmissionMapUv:T&&_(y.transmissionMap.channel),thicknessMapUv:k&&_(y.thicknessMap.channel),alphaMapUv:F&&_(y.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ze||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!j.attributes.uv&&(at||F),fog:!!V,useFog:y.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:le,skinning:P.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:He,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:at&&y.map.isVideoTexture===!0&&et.getTransfer(y.map.colorSpace)===lt,decodeVideoTextureEmissive:Je&&y.emissiveMap.isVideoTexture===!0&&et.getTransfer(y.emissiveMap.colorSpace)===lt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Rn,flipSided:y.side===Wt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:te&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&y.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ye.vertexUv1s=u.has(1),ye.vertexUv2s=u.has(2),ye.vertexUv3s=u.has(3),u.clear(),ye}function l(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const I in y.defines)M.push(I),M.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(E(M,y),x(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function E(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function x(y,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),y.push(o.mask)}function g(y){const M=v[y.type];let I;if(M){const L=mn[M];I=qu.clone(L.uniforms)}else I=y.uniforms;return I}function H(y,M){let I;for(let L=0,P=d.length;L<P;L++){const V=d[L];if(V.cacheKey===M){I=V,++I.usedTimes;break}}return I===void 0&&(I=new om(i,M,y,a),d.push(I)),I}function w(y){if(--y.usedTimes===0){const M=d.indexOf(y);d[M]=d[d.length-1],d.pop(),y.destroy()}}function R(y){c.remove(y)}function C(){c.dispose()}return{getParameters:f,getProgramCacheKey:l,getUniforms:g,acquireProgram:H,releaseProgram:w,releaseShaderCache:R,programs:d,dispose:C}}function hm(){let i=new WeakMap;function e(s){return i.has(s)}function t(s){let o=i.get(s);return o===void 0&&(o={},i.set(s,o)),o}function n(s){i.delete(s)}function r(s,o,c){i.get(s)[o]=c}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:a}}function fm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function uc(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function dc(){const i=[];let e=0;const t=[],n=[],r=[];function a(){e=0,t.length=0,n.length=0,r.length=0}function s(h,p,m,v,_,f){let l=i[e];return l===void 0?(l={id:h.id,object:h,geometry:p,material:m,groupOrder:v,renderOrder:h.renderOrder,z:_,group:f},i[e]=l):(l.id=h.id,l.object=h,l.geometry=p,l.material=m,l.groupOrder=v,l.renderOrder=h.renderOrder,l.z=_,l.group=f),e++,l}function o(h,p,m,v,_,f){const l=s(h,p,m,v,_,f);m.transmission>0?n.push(l):m.transparent===!0?r.push(l):t.push(l)}function c(h,p,m,v,_,f){const l=s(h,p,m,v,_,f);m.transmission>0?n.unshift(l):m.transparent===!0?r.unshift(l):t.unshift(l)}function u(h,p){t.length>1&&t.sort(h||fm),n.length>1&&n.sort(p||uc),r.length>1&&r.sort(p||uc)}function d(){for(let h=e,p=i.length;h<p;h++){const m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:a,push:o,unshift:c,finish:d,sort:u}}function pm(){let i=new WeakMap;function e(n,r){const a=i.get(n);let s;return a===void 0?(s=new dc,i.set(n,[s])):r>=a.length?(s=new dc,a.push(s)):s=a[r],s}function t(){i=new WeakMap}return{get:e,dispose:t}}function mm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new Qe};break;case"SpotLight":t={position:new G,direction:new G,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function gm(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let _m=0;function vm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function xm(i){const e=new mm,t=gm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new G);const r=new G,a=new gt,s=new gt;function o(u){let d=0,h=0,p=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let m=0,v=0,_=0,f=0,l=0,E=0,x=0,g=0,H=0,w=0,R=0;u.sort(vm);for(let y=0,M=u.length;y<M;y++){const I=u[y],L=I.color,P=I.intensity,V=I.distance,j=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=L.r*P,h+=L.g*P,p+=L.b*P;else if(I.isLightProbe){for(let Z=0;Z<9;Z++)n.probe[Z].addScaledVector(I.sh.coefficients[Z],P);R++}else if(I.isDirectionalLight){const Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const ne=I.shadow,Y=t.get(I);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=j,n.directionalShadowMatrix[m]=I.shadow.matrix,E++}n.directional[m]=Z,m++}else if(I.isSpotLight){const Z=e.get(I);Z.position.setFromMatrixPosition(I.matrixWorld),Z.color.copy(L).multiplyScalar(P),Z.distance=V,Z.coneCos=Math.cos(I.angle),Z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Z.decay=I.decay,n.spot[_]=Z;const ne=I.shadow;if(I.map&&(n.spotLightMap[H]=I.map,H++,ne.updateMatrices(I),I.castShadow&&w++),n.spotLightMatrix[_]=ne.matrix,I.castShadow){const Y=t.get(I);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=j,g++}_++}else if(I.isRectAreaLight){const Z=e.get(I);Z.color.copy(L).multiplyScalar(P),Z.halfWidth.set(I.width*.5,0,0),Z.halfHeight.set(0,I.height*.5,0),n.rectArea[f]=Z,f++}else if(I.isPointLight){const Z=e.get(I);if(Z.color.copy(I.color).multiplyScalar(I.intensity),Z.distance=I.distance,Z.decay=I.decay,I.castShadow){const ne=I.shadow,Y=t.get(I);Y.shadowIntensity=ne.intensity,Y.shadowBias=ne.bias,Y.shadowNormalBias=ne.normalBias,Y.shadowRadius=ne.radius,Y.shadowMapSize=ne.mapSize,Y.shadowCameraNear=ne.camera.near,Y.shadowCameraFar=ne.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=j,n.pointShadowMatrix[v]=I.shadow.matrix,x++}n.point[v]=Z,v++}else if(I.isHemisphereLight){const Z=e.get(I);Z.skyColor.copy(I.color).multiplyScalar(P),Z.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[l]=Z,l++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=p;const C=n.hash;(C.directionalLength!==m||C.pointLength!==v||C.spotLength!==_||C.rectAreaLength!==f||C.hemiLength!==l||C.numDirectionalShadows!==E||C.numPointShadows!==x||C.numSpotShadows!==g||C.numSpotMaps!==H||C.numLightProbes!==R)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=f,n.point.length=v,n.hemi.length=l,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=g+H-w,n.spotLightMap.length=H,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=R,C.directionalLength=m,C.pointLength=v,C.spotLength=_,C.rectAreaLength=f,C.hemiLength=l,C.numDirectionalShadows=E,C.numPointShadows=x,C.numSpotShadows=g,C.numSpotMaps=H,C.numLightProbes=R,n.version=_m++)}function c(u,d){let h=0,p=0,m=0,v=0,_=0;const f=d.matrixWorldInverse;for(let l=0,E=u.length;l<E;l++){const x=u[l];if(x.isDirectionalLight){const g=n.directional[h];g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(f),h++}else if(x.isSpotLight){const g=n.spot[m];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(f),g.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(f),m++}else if(x.isRectAreaLight){const g=n.rectArea[v];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(f),s.identity(),a.copy(x.matrixWorld),a.premultiply(f),s.extractRotation(a),g.halfWidth.set(x.width*.5,0,0),g.halfHeight.set(0,x.height*.5,0),g.halfWidth.applyMatrix4(s),g.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){const g=n.point[p];g.position.setFromMatrixPosition(x.matrixWorld),g.position.applyMatrix4(f),p++}else if(x.isHemisphereLight){const g=n.hemi[_];g.direction.setFromMatrixPosition(x.matrixWorld),g.direction.transformDirection(f),_++}}}return{setup:o,setupView:c,state:n}}function hc(i){const e=new xm(i),t=[],n=[];function r(d){u.camera=d,t.length=0,n.length=0}function a(d){t.push(d)}function s(d){n.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:s}}function Mm(i){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new hc(i),e.set(r,[o])):a>=s.length?(o=new hc(i),s.push(o)):o=s[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}class Sm extends nr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=gu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bm extends nr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ym=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Em=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Tm(i,e,t){let n=new eo;const r=new je,a=new je,s=new xt,o=new Sm({depthPacking:_u}),c=new bm,u={},d=t.maxTextureSize,h={[ti]:Wt,[Wt]:ti,[Rn]:Rn},p=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:ym,fragmentShader:Em}),m=p.clone();m.defines.HORIZONTAL_PASS=1;const v=new Ht;v.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Tt(v,p),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dc;let l=this.type;this.render=function(w,R,C){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||w.length===0)return;const y=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Jn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const P=l!==An&&this.type===An,V=l===An&&this.type!==An;for(let j=0,Z=w.length;j<Z;j++){const ne=w[j],Y=ne.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);const he=Y.getFrameExtents();if(r.multiply(he),a.copy(Y.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(a.x=Math.floor(d/he.x),r.x=a.x*he.x,Y.mapSize.x=a.x),r.y>d&&(a.y=Math.floor(d/he.y),r.y=a.y*he.y,Y.mapSize.y=a.y)),Y.map===null||P===!0||V===!0){const ge=this.type!==An?{minFilter:ln,magFilter:ln}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Mi(r.x,r.y,ge),Y.map.texture.name=ne.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const ue=Y.getViewportCount();for(let ge=0;ge<ue;ge++){const He=Y.getViewport(ge);s.set(a.x*He.x,a.y*He.y,a.x*He.z,a.y*He.w),L.viewport(s),Y.updateMatrices(ne,ge),n=Y.getFrustum(),g(R,C,Y.camera,ne,this.type)}Y.isPointLightShadow!==!0&&this.type===An&&E(Y,C),Y.needsUpdate=!1}l=this.type,f.needsUpdate=!1,i.setRenderTarget(y,M,I)};function E(w,R){const C=e.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mi(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(R,null,C,p,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(R,null,C,m,_,null)}function x(w,R,C,y){let M=null;const I=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=C.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const L=M.uuid,P=R.uuid;let V=u[L];V===void 0&&(V={},u[L]=V);let j=V[P];j===void 0&&(j=M.clone(),V[P]=j,R.addEventListener("dispose",H)),M=j}if(M.visible=R.visible,M.wireframe=R.wireframe,y===An?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=i.properties.get(M);L.light=C}return M}function g(w,R,C,y,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===An)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);const P=e.update(w),V=w.material;if(Array.isArray(V)){const j=P.groups;for(let Z=0,ne=j.length;Z<ne;Z++){const Y=j[Z],he=V[Y.materialIndex];if(he&&he.visible){const ue=x(w,he,y,M);w.onBeforeShadow(i,w,R,C,P,ue,Y),i.renderBufferDirect(C,null,P,ue,w,Y),w.onAfterShadow(i,w,R,C,P,ue,Y)}}}else if(V.visible){const j=x(w,V,y,M);w.onBeforeShadow(i,w,R,C,P,j,null),i.renderBufferDirect(C,null,P,j,w,null),w.onAfterShadow(i,w,R,C,P,j,null)}}const L=w.children;for(let P=0,V=L.length;P<V;P++)g(L[P],R,C,y,M)}function H(w){w.target.removeEventListener("dispose",H);for(const C in u){const y=u[C],M=w.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Am={[ss]:os,[cs]:ds,[ls]:hs,[Xi]:us,[os]:ss,[ds]:cs,[hs]:ls,[us]:Xi};function wm(i,e){function t(){let T=!1;const k=new xt;let U=null;const F=new xt(0,0,0,0);return{setMask:function(K){U!==K&&!T&&(i.colorMask(K,K,K,K),U=K)},setLocked:function(K){T=K},setClear:function(K,q,te,ce,ye){ye===!0&&(K*=ce,q*=ce,te*=ce),k.set(K,q,te,ce),F.equals(k)===!1&&(i.clearColor(K,q,te,ce),F.copy(k))},reset:function(){T=!1,U=null,F.set(-1,0,0,0)}}}function n(){let T=!1,k=!1,U=null,F=null,K=null;return{setReversed:function(q){if(k!==q){const te=e.get("EXT_clip_control");k?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT);const ce=K;K=null,this.setClear(ce)}k=q},getReversed:function(){return k},setTest:function(q){q?fe(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(q){U!==q&&!T&&(i.depthMask(q),U=q)},setFunc:function(q){if(k&&(q=Am[q]),F!==q){switch(q){case ss:i.depthFunc(i.NEVER);break;case os:i.depthFunc(i.ALWAYS);break;case cs:i.depthFunc(i.LESS);break;case Xi:i.depthFunc(i.LEQUAL);break;case ls:i.depthFunc(i.EQUAL);break;case us:i.depthFunc(i.GEQUAL);break;case ds:i.depthFunc(i.GREATER);break;case hs:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}F=q}},setLocked:function(q){T=q},setClear:function(q){K!==q&&(k&&(q=1-q),i.clearDepth(q),K=q)},reset:function(){T=!1,U=null,F=null,K=null,k=!1}}}function r(){let T=!1,k=null,U=null,F=null,K=null,q=null,te=null,ce=null,ye=null;return{setTest:function(ve){T||(ve?fe(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function(ve){k!==ve&&!T&&(i.stencilMask(ve),k=ve)},setFunc:function(ve,Xe,dt){(U!==ve||F!==Xe||K!==dt)&&(i.stencilFunc(ve,Xe,dt),U=ve,F=Xe,K=dt)},setOp:function(ve,Xe,dt){(q!==ve||te!==Xe||ce!==dt)&&(i.stencilOp(ve,Xe,dt),q=ve,te=Xe,ce=dt)},setLocked:function(ve){T=ve},setClear:function(ve){ye!==ve&&(i.clearStencil(ve),ye=ve)},reset:function(){T=!1,k=null,U=null,F=null,K=null,q=null,te=null,ce=null,ye=null}}}const a=new t,s=new n,o=new r,c=new WeakMap,u=new WeakMap;let d={},h={},p=new WeakMap,m=[],v=null,_=!1,f=null,l=null,E=null,x=null,g=null,H=null,w=null,R=new Qe(0,0,0),C=0,y=!1,M=null,I=null,L=null,P=null,V=null;const j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,ne=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Z=ne>=1):Y.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Z=ne>=2);let he=null,ue={};const ge=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),rt=new xt().fromArray(ge),Q=new xt().fromArray(He);function se(T,k,U,F){const K=new Uint8Array(4),q=i.createTexture();i.bindTexture(T,q),i.texParameteri(T,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(T,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<U;te++)T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,F,0,i.RGBA,i.UNSIGNED_BYTE,K):i.texImage2D(k+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,K);return q}const Ee={};Ee[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),Ee[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ee[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),fe(i.DEPTH_TEST),s.setFunc(Xi),Ae(!1),ze(go),fe(i.CULL_FACE),O(Jn);function fe(T){d[T]!==!0&&(i.enable(T),d[T]=!0)}function le(T){d[T]!==!1&&(i.disable(T),d[T]=!1)}function Fe(T,k){return h[T]!==k?(i.bindFramebuffer(T,k),h[T]=k,T===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=k),T===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=k),!0):!1}function Oe(T,k){let U=m,F=!1;if(T){U=p.get(k),U===void 0&&(U=[],p.set(k,U));const K=T.textures;if(U.length!==K.length||U[0]!==i.COLOR_ATTACHMENT0){for(let q=0,te=K.length;q<te;q++)U[q]=i.COLOR_ATTACHMENT0+q;U.length=K.length,F=!0}}else U[0]!==i.BACK&&(U[0]=i.BACK,F=!0);F&&i.drawBuffers(U)}function at(T){return v!==T?(i.useProgram(T),v=T,!0):!1}const We={[hi]:i.FUNC_ADD,[Gl]:i.FUNC_SUBTRACT,[Wl]:i.FUNC_REVERSE_SUBTRACT};We[$l]=i.MIN,We[Xl]=i.MAX;const ut={[ql]:i.ZERO,[Yl]:i.ONE,[jl]:i.SRC_COLOR,[rs]:i.SRC_ALPHA,[tu]:i.SRC_ALPHA_SATURATE,[Ql]:i.DST_COLOR,[Zl]:i.DST_ALPHA,[Kl]:i.ONE_MINUS_SRC_COLOR,[as]:i.ONE_MINUS_SRC_ALPHA,[eu]:i.ONE_MINUS_DST_COLOR,[Jl]:i.ONE_MINUS_DST_ALPHA,[nu]:i.CONSTANT_COLOR,[iu]:i.ONE_MINUS_CONSTANT_COLOR,[ru]:i.CONSTANT_ALPHA,[au]:i.ONE_MINUS_CONSTANT_ALPHA};function O(T,k,U,F,K,q,te,ce,ye,ve){if(T===Jn){_===!0&&(le(i.BLEND),_=!1);return}if(_===!1&&(fe(i.BLEND),_=!0),T!==Vl){if(T!==f||ve!==y){if((l!==hi||g!==hi)&&(i.blendEquation(i.FUNC_ADD),l=hi,g=hi),ve)switch(T){case Vi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.ONE,i.ONE);break;case vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case Vi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case _o:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case vo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}E=null,x=null,H=null,w=null,R.set(0,0,0),C=0,f=T,y=ve}return}K=K||k,q=q||U,te=te||F,(k!==l||K!==g)&&(i.blendEquationSeparate(We[k],We[K]),l=k,g=K),(U!==E||F!==x||q!==H||te!==w)&&(i.blendFuncSeparate(ut[U],ut[F],ut[q],ut[te]),E=U,x=F,H=q,w=te),(ce.equals(R)===!1||ye!==C)&&(i.blendColor(ce.r,ce.g,ce.b,ye),R.copy(ce),C=ye),f=T,y=!1}function It(T,k){T.side===Rn?le(i.CULL_FACE):fe(i.CULL_FACE);let U=T.side===Wt;k&&(U=!U),Ae(U),T.blending===Vi&&T.transparent===!1?O(Jn):O(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),s.setFunc(T.depthFunc),s.setTest(T.depthTest),s.setMask(T.depthWrite),a.setMask(T.colorWrite);const F=T.stencilWrite;o.setTest(F),F&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),Je(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?fe(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ae(T){M!==T&&(T?i.frontFace(i.CW):i.frontFace(i.CCW),M=T)}function ze(T){T!==kl?(fe(i.CULL_FACE),T!==I&&(T===go?i.cullFace(i.BACK):T===Hl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),I=T}function Ue(T){T!==L&&(Z&&i.lineWidth(T),L=T)}function Je(T,k,U){T?(fe(i.POLYGON_OFFSET_FILL),(P!==k||V!==U)&&(i.polygonOffset(k,U),P=k,V=U)):le(i.POLYGON_OFFSET_FILL)}function Te(T){T?fe(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function A(T){T===void 0&&(T=i.TEXTURE0+j-1),he!==T&&(i.activeTexture(T),he=T)}function S(T,k,U){U===void 0&&(he===null?U=i.TEXTURE0+j-1:U=he);let F=ue[U];F===void 0&&(F={type:void 0,texture:void 0},ue[U]=F),(F.type!==T||F.texture!==k)&&(he!==U&&(i.activeTexture(U),he=U),i.bindTexture(T,k||Ee[T]),F.type=T,F.texture=k)}function W(){const T=ue[he];T!==void 0&&T.type!==void 0&&(i.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ie(){try{i.compressedTexImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ke(){try{i.texStorage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ae(){try{i.texStorage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Me(){try{i.texImage2D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Ne(){try{i.texImage3D.apply(i,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function De(T){rt.equals(T)===!1&&(i.scissor(T.x,T.y,T.z,T.w),rt.copy(T))}function Se(T){Q.equals(T)===!1&&(i.viewport(T.x,T.y,T.z,T.w),Q.copy(T))}function Ye(T,k){let U=u.get(k);U===void 0&&(U=new WeakMap,u.set(k,U));let F=U.get(T);F===void 0&&(F=i.getUniformBlockIndex(k,T.name),U.set(T,F))}function ke(T,k){const F=u.get(k).get(T);c.get(k)!==F&&(i.uniformBlockBinding(k,F,T.__bindingPointIndex),c.set(k,F))}function N(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),s.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},he=null,ue={},h={},p=new WeakMap,m=[],v=null,_=!1,f=null,l=null,E=null,x=null,g=null,H=null,w=null,R=new Qe(0,0,0),C=0,y=!1,M=null,I=null,L=null,P=null,V=null,rt.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:fe,disable:le,bindFramebuffer:Fe,drawBuffers:Oe,useProgram:at,setBlending:O,setMaterial:It,setFlipSided:Ae,setCullFace:ze,setLineWidth:Ue,setPolygonOffset:Je,setScissorTest:Te,activeTexture:A,bindTexture:S,unbindTexture:W,compressedTexImage2D:ee,compressedTexImage3D:ie,texImage2D:Me,texImage3D:Ne,updateUBOMapping:Ye,uniformBlockBinding:ke,texStorage2D:Ke,texStorage3D:ae,texSubImage2D:J,texSubImage3D:we,compressedTexSubImage2D:pe,compressedTexSubImage3D:me,scissor:De,viewport:Se,reset:N}}function fc(i,e,t,n){const r=Rm(n);switch(t){case Bc:return i*e;case Hc:return i*e;case Vc:return i*e*2;case Gc:return i*e/r.components*r.byteLength;case Zs:return i*e/r.components*r.byteLength;case Wc:return i*e*2/r.components*r.byteLength;case Js:return i*e*2/r.components*r.byteLength;case kc:return i*e*3/r.components*r.byteLength;case cn:return i*e*4/r.components*r.byteLength;case Qs:return i*e*4/r.components*r.byteLength;case Qr:case ea:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ta:case na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _s:case xs:return Math.max(i,16)*Math.max(e,8)/4;case gs:case vs:return Math.max(i,8)*Math.max(e,8)/2;case Ms:case Ss:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case bs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Es:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ts:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case As:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ws:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Rs:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Cs:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ps:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ls:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ds:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Us:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Is:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ns:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Fs:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ia:case Os:case zs:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $c:case Bs:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ks:case Hs:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(i){switch(i){case Fn:case Fc:return{byteLength:1,components:1};case Mr:case Oc:case Sr:return{byteLength:2,components:1};case js:case Ks:return{byteLength:2,components:4};case xi:case Ys:case Ln:return{byteLength:4,components:1};case zc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Cm(i,e,t,n,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new je,d=new WeakMap;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(A,S){return m?new OffscreenCanvas(A,S):da("canvas")}function _(A,S,W){let ee=1;const ie=Te(A);if((ie.width>W||ie.height>W)&&(ee=W/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const J=Math.floor(ee*ie.width),we=Math.floor(ee*ie.height);h===void 0&&(h=v(J,we));const pe=S?v(J,we):h;return pe.width=J,pe.height=we,pe.getContext("2d").drawImage(A,0,0,J,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+J+"x"+we+")."),pe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function f(A){return A.generateMipmaps}function l(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function x(A,S,W,ee,ie=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let J=S;if(S===i.RED&&(W===i.FLOAT&&(J=i.R32F),W===i.HALF_FLOAT&&(J=i.R16F),W===i.UNSIGNED_BYTE&&(J=i.R8)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.R8UI),W===i.UNSIGNED_SHORT&&(J=i.R16UI),W===i.UNSIGNED_INT&&(J=i.R32UI),W===i.BYTE&&(J=i.R8I),W===i.SHORT&&(J=i.R16I),W===i.INT&&(J=i.R32I)),S===i.RG&&(W===i.FLOAT&&(J=i.RG32F),W===i.HALF_FLOAT&&(J=i.RG16F),W===i.UNSIGNED_BYTE&&(J=i.RG8)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RG8UI),W===i.UNSIGNED_SHORT&&(J=i.RG16UI),W===i.UNSIGNED_INT&&(J=i.RG32UI),W===i.BYTE&&(J=i.RG8I),W===i.SHORT&&(J=i.RG16I),W===i.INT&&(J=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGB8UI),W===i.UNSIGNED_SHORT&&(J=i.RGB16UI),W===i.UNSIGNED_INT&&(J=i.RGB32UI),W===i.BYTE&&(J=i.RGB8I),W===i.SHORT&&(J=i.RGB16I),W===i.INT&&(J=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),W===i.UNSIGNED_INT&&(J=i.RGBA32UI),W===i.BYTE&&(J=i.RGBA8I),W===i.SHORT&&(J=i.RGBA16I),W===i.INT&&(J=i.RGBA32I)),S===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),S===i.RGBA){const we=ie?_a:et.getTransfer(ee);W===i.FLOAT&&(J=i.RGBA32F),W===i.HALF_FLOAT&&(J=i.RGBA16F),W===i.UNSIGNED_BYTE&&(J=we===lt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function g(A,S){let W;return A?S===null||S===xi||S===ji?W=i.DEPTH24_STENCIL8:S===Ln?W=i.DEPTH32F_STENCIL8:S===Mr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===xi||S===ji?W=i.DEPTH_COMPONENT24:S===Ln?W=i.DEPTH_COMPONENT32F:S===Mr&&(W=i.DEPTH_COMPONENT16),W}function H(A,S){return f(A)===!0||A.isFramebufferTexture&&A.minFilter!==ln&&A.minFilter!==gn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function w(A){const S=A.target;S.removeEventListener("dispose",w),C(S),S.isVideoTexture&&d.delete(S)}function R(A){const S=A.target;S.removeEventListener("dispose",R),M(S)}function C(A){const S=n.get(A);if(S.__webglInit===void 0)return;const W=A.source,ee=p.get(W);if(ee){const ie=ee[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&y(A),Object.keys(ee).length===0&&p.delete(W)}n.remove(A)}function y(A){const S=n.get(A);i.deleteTexture(S.__webglTexture);const W=A.source,ee=p.get(W);delete ee[S.__cacheKey],s.memory.textures--}function M(A){const S=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let ie=0;ie<S.__webglFramebuffer[ee].length;ie++)i.deleteFramebuffer(S.__webglFramebuffer[ee][ie]);else i.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)i.deleteFramebuffer(S.__webglFramebuffer[ee]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const W=A.textures;for(let ee=0,ie=W.length;ee<ie;ee++){const J=n.get(W[ee]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),s.memory.textures--),n.remove(W[ee])}n.remove(A)}let I=0;function L(){I=0}function P(){const A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function V(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function j(A,S){const W=n.get(A);if(A.isVideoTexture&&Ue(A),A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){const ee=A.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(W,A,S);return}}t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function Z(A,S){const W=n.get(A);if(A.version>0&&W.__version!==A.version){Q(W,A,S);return}t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function ne(A,S){const W=n.get(A);if(A.version>0&&W.__version!==A.version){Q(W,A,S);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function Y(A,S){const W=n.get(A);if(A.version>0&&W.__version!==A.version){se(W,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}const he={[la]:i.REPEAT,[pi]:i.CLAMP_TO_EDGE,[ms]:i.MIRRORED_REPEAT},ue={[ln]:i.NEAREST,[mu]:i.NEAREST_MIPMAP_NEAREST,[Cr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ea]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},ge={[xu]:i.NEVER,[Tu]:i.ALWAYS,[Mu]:i.LESS,[qc]:i.LEQUAL,[Su]:i.EQUAL,[Eu]:i.GEQUAL,[bu]:i.GREATER,[yu]:i.NOTEQUAL};function He(A,S){if(S.type===Ln&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===gn||S.magFilter===Ea||S.magFilter===Cr||S.magFilter===mi||S.minFilter===gn||S.minFilter===Ea||S.minFilter===Cr||S.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,he[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,he[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,he[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ue[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ue[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ge[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==Cr&&S.minFilter!==mi||S.type===Ln&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function rt(A,S){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",w));const ee=S.source;let ie=p.get(ee);ie===void 0&&(ie={},p.set(ee,ie));const J=V(S);if(J!==A.__cacheKey){ie[J]===void 0&&(ie[J]={texture:i.createTexture(),usedTimes:0},s.memory.textures++,W=!0),ie[J].usedTimes++;const we=ie[A.__cacheKey];we!==void 0&&(ie[A.__cacheKey].usedTimes--,we.usedTimes===0&&y(S)),A.__cacheKey=J,A.__webglTexture=ie[J].texture}return W}function Q(A,S,W){let ee=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=i.TEXTURE_3D);const ie=rt(A,S),J=S.source;t.bindTexture(ee,A.__webglTexture,i.TEXTURE0+W);const we=n.get(J);if(J.version!==we.__version||ie===!0){t.activeTexture(i.TEXTURE0+W);const pe=et.getPrimaries(et.workingColorSpace),me=S.colorSpace===jn?null:et.getPrimaries(S.colorSpace),Ke=S.colorSpace===jn||pe===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke);let ae=_(S.image,!1,r.maxTextureSize);ae=Je(S,ae);const Me=a.convert(S.format,S.colorSpace),Ne=a.convert(S.type);let De=x(S.internalFormat,Me,Ne,S.colorSpace,S.isVideoTexture);He(ee,S);let Se;const Ye=S.mipmaps,ke=S.isVideoTexture!==!0,N=we.__version===void 0||ie===!0,T=J.dataReady,k=H(S,ae);if(S.isDepthTexture)De=g(S.format===Ki,S.type),N&&(ke?t.texStorage2D(i.TEXTURE_2D,1,De,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,De,ae.width,ae.height,0,Me,Ne,null));else if(S.isDataTexture)if(Ye.length>0){ke&&N&&t.texStorage2D(i.TEXTURE_2D,k,De,Ye[0].width,Ye[0].height);for(let U=0,F=Ye.length;U<F;U++)Se=Ye[U],ke?T&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Se.width,Se.height,Me,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,U,De,Se.width,Se.height,0,Me,Ne,Se.data);S.generateMipmaps=!1}else ke?(N&&t.texStorage2D(i.TEXTURE_2D,k,De,ae.width,ae.height),T&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae.width,ae.height,Me,Ne,ae.data)):t.texImage2D(i.TEXTURE_2D,0,De,ae.width,ae.height,0,Me,Ne,ae.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){ke&&N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,De,Ye[0].width,Ye[0].height,ae.depth);for(let U=0,F=Ye.length;U<F;U++)if(Se=Ye[U],S.format!==cn)if(Me!==null)if(ke){if(T)if(S.layerUpdates.size>0){const K=fc(Se.width,Se.height,S.format,S.type);for(const q of S.layerUpdates){const te=Se.data.subarray(q*K/Se.data.BYTES_PER_ELEMENT,(q+1)*K/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,q,Se.width,Se.height,1,Me,te)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Se.width,Se.height,ae.depth,Me,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,U,De,Se.width,Se.height,ae.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ke?T&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,U,0,0,0,Se.width,Se.height,ae.depth,Me,Ne,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,U,De,Se.width,Se.height,ae.depth,0,Me,Ne,Se.data)}else{ke&&N&&t.texStorage2D(i.TEXTURE_2D,k,De,Ye[0].width,Ye[0].height);for(let U=0,F=Ye.length;U<F;U++)Se=Ye[U],S.format!==cn?Me!==null?ke?T&&t.compressedTexSubImage2D(i.TEXTURE_2D,U,0,0,Se.width,Se.height,Me,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,U,De,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ke?T&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Se.width,Se.height,Me,Ne,Se.data):t.texImage2D(i.TEXTURE_2D,U,De,Se.width,Se.height,0,Me,Ne,Se.data)}else if(S.isDataArrayTexture)if(ke){if(N&&t.texStorage3D(i.TEXTURE_2D_ARRAY,k,De,ae.width,ae.height,ae.depth),T)if(S.layerUpdates.size>0){const U=fc(ae.width,ae.height,S.format,S.type);for(const F of S.layerUpdates){const K=ae.data.subarray(F*U/ae.data.BYTES_PER_ELEMENT,(F+1)*U/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,F,ae.width,ae.height,1,Me,Ne,K)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Me,Ne,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,ae.width,ae.height,ae.depth,0,Me,Ne,ae.data);else if(S.isData3DTexture)ke?(N&&t.texStorage3D(i.TEXTURE_3D,k,De,ae.width,ae.height,ae.depth),T&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Me,Ne,ae.data)):t.texImage3D(i.TEXTURE_3D,0,De,ae.width,ae.height,ae.depth,0,Me,Ne,ae.data);else if(S.isFramebufferTexture){if(N)if(ke)t.texStorage2D(i.TEXTURE_2D,k,De,ae.width,ae.height);else{let U=ae.width,F=ae.height;for(let K=0;K<k;K++)t.texImage2D(i.TEXTURE_2D,K,De,U,F,0,Me,Ne,null),U>>=1,F>>=1}}else if(Ye.length>0){if(ke&&N){const U=Te(Ye[0]);t.texStorage2D(i.TEXTURE_2D,k,De,U.width,U.height)}for(let U=0,F=Ye.length;U<F;U++)Se=Ye[U],ke?T&&t.texSubImage2D(i.TEXTURE_2D,U,0,0,Me,Ne,Se):t.texImage2D(i.TEXTURE_2D,U,De,Me,Ne,Se);S.generateMipmaps=!1}else if(ke){if(N){const U=Te(ae);t.texStorage2D(i.TEXTURE_2D,k,De,U.width,U.height)}T&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,Ne,ae)}else t.texImage2D(i.TEXTURE_2D,0,De,Me,Ne,ae);f(S)&&l(ee),we.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function se(A,S,W){if(S.image.length!==6)return;const ee=rt(A,S),ie=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);const J=n.get(ie);if(ie.version!==J.__version||ee===!0){t.activeTexture(i.TEXTURE0+W);const we=et.getPrimaries(et.workingColorSpace),pe=S.colorSpace===jn?null:et.getPrimaries(S.colorSpace),me=S.colorSpace===jn||we===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ke=S.isCompressedTexture||S.image[0].isCompressedTexture,ae=S.image[0]&&S.image[0].isDataTexture,Me=[];for(let F=0;F<6;F++)!Ke&&!ae?Me[F]=_(S.image[F],!0,r.maxCubemapSize):Me[F]=ae?S.image[F].image:S.image[F],Me[F]=Je(S,Me[F]);const Ne=Me[0],De=a.convert(S.format,S.colorSpace),Se=a.convert(S.type),Ye=x(S.internalFormat,De,Se,S.colorSpace),ke=S.isVideoTexture!==!0,N=J.__version===void 0||ee===!0,T=ie.dataReady;let k=H(S,Ne);He(i.TEXTURE_CUBE_MAP,S);let U;if(Ke){ke&&N&&t.texStorage2D(i.TEXTURE_CUBE_MAP,k,Ye,Ne.width,Ne.height);for(let F=0;F<6;F++){U=Me[F].mipmaps;for(let K=0;K<U.length;K++){const q=U[K];S.format!==cn?De!==null?ke?T&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K,0,0,q.width,q.height,De,q.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K,Ye,q.width,q.height,0,q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ke?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K,0,0,q.width,q.height,De,Se,q.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K,Ye,q.width,q.height,0,De,Se,q.data)}}}else{if(U=S.mipmaps,ke&&N){U.length>0&&k++;const F=Te(Me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,k,Ye,F.width,F.height)}for(let F=0;F<6;F++)if(ae){ke?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,Me[F].width,Me[F].height,De,Se,Me[F].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,Ye,Me[F].width,Me[F].height,0,De,Se,Me[F].data);for(let K=0;K<U.length;K++){const te=U[K].image[F].image;ke?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K+1,0,0,te.width,te.height,De,Se,te.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K+1,Ye,te.width,te.height,0,De,Se,te.data)}}else{ke?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,0,0,De,Se,Me[F]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0,Ye,De,Se,Me[F]);for(let K=0;K<U.length;K++){const q=U[K];ke?T&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K+1,0,0,De,Se,q.image[F]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+F,K+1,Ye,De,Se,q.image[F])}}}f(S)&&l(i.TEXTURE_CUBE_MAP),J.__version=ie.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ee(A,S,W,ee,ie,J){const we=a.convert(W.format,W.colorSpace),pe=a.convert(W.type),me=x(W.internalFormat,we,pe,W.colorSpace),Ke=n.get(S),ae=n.get(W);if(ae.__renderTarget=S,!Ke.__hasExternalTextures){const Me=Math.max(1,S.width>>J),Ne=Math.max(1,S.height>>J);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,J,me,Me,Ne,S.depth,0,we,pe,null):t.texImage2D(ie,J,me,Me,Ne,0,we,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ze(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,ie,ae.__webglTexture,0,Ae(S)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,ie,ae.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(A,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){const ee=S.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,J=g(S.stencilBuffer,ie),we=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=Ae(S);ze(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,J,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,J,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,J,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,A)}else{const ee=S.textures;for(let ie=0;ie<ee.length;ie++){const J=ee[ie],we=a.convert(J.format,J.colorSpace),pe=a.convert(J.type),me=x(J.internalFormat,we,pe,J.colorSpace),Ke=Ae(S);W&&ze(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ke,me,S.width,S.height):ze(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ke,me,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,me,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);const ie=ee.__webglTexture,J=Ae(S);if(S.depthTexture.format===Gi)ze(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ie,0);else if(S.depthTexture.format===Ki)ze(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Fe(A){const S=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const ee=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=ee}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");le(S.__webglFramebuffer,A)}else if(W){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=i.createRenderbuffer(),fe(S.__webglDepthbuffer[ee],A,!1);else{const ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),fe(S.__webglDepthbuffer,A,!1);else{const ee=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(A,S,W){const ee=n.get(A);S!==void 0&&Ee(ee.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Fe(A)}function at(A){const S=A.texture,W=n.get(A),ee=n.get(S);A.addEventListener("dispose",R);const ie=A.textures,J=A.isWebGLCubeRenderTarget===!0,we=ie.length>1;if(we||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=S.version,s.memory.textures++),J){W.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer[pe]=[];for(let me=0;me<S.mipmaps.length;me++)W.__webglFramebuffer[pe][me]=i.createFramebuffer()}else W.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){W.__webglFramebuffer=[];for(let pe=0;pe<S.mipmaps.length;pe++)W.__webglFramebuffer[pe]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(we)for(let pe=0,me=ie.length;pe<me;pe++){const Ke=n.get(ie[pe]);Ke.__webglTexture===void 0&&(Ke.__webglTexture=i.createTexture(),s.memory.textures++)}if(A.samples>0&&ze(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){const me=ie[pe];W.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[pe]);const Ke=a.convert(me.format,me.colorSpace),ae=a.convert(me.type),Me=x(me.internalFormat,Ke,ae,me.colorSpace,A.isXRRenderTarget===!0),Ne=Ae(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ne,Me,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,W.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(W.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),He(i.TEXTURE_CUBE_MAP,S);for(let pe=0;pe<6;pe++)if(S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)Ee(W.__webglFramebuffer[pe][me],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else Ee(W.__webglFramebuffer[pe],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);f(S)&&l(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let pe=0,me=ie.length;pe<me;pe++){const Ke=ie[pe],ae=n.get(Ke);t.bindTexture(i.TEXTURE_2D,ae.__webglTexture),He(i.TEXTURE_2D,Ke),Ee(W.__webglFramebuffer,A,Ke,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),f(Ke)&&l(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(pe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,ee.__webglTexture),He(pe,S),S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)Ee(W.__webglFramebuffer[me],A,S,i.COLOR_ATTACHMENT0,pe,me);else Ee(W.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,pe,0);f(S)&&l(pe),t.unbindTexture()}A.depthBuffer&&Fe(A)}function We(A){const S=A.textures;for(let W=0,ee=S.length;W<ee;W++){const ie=S[W];if(f(ie)){const J=E(A),we=n.get(ie).__webglTexture;t.bindTexture(J,we),l(J),t.unbindTexture()}}}const ut=[],O=[];function It(A){if(A.samples>0){if(ze(A)===!1){const S=A.textures,W=A.width,ee=A.height;let ie=i.COLOR_BUFFER_BIT;const J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(A),pe=S.length>1;if(pe)for(let me=0;me<S.length;me++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let me=0;me<S.length;me++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[me]);const Ke=n.get(S[me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ke,0)}i.blitFramebuffer(0,0,W,ee,0,0,W,ee,ie,i.NEAREST),c===!0&&(ut.length=0,O.length=0,ut.push(i.COLOR_ATTACHMENT0+me),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ut.push(J),O.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,O)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let me=0;me<S.length;me++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,we.__webglColorRenderbuffer[me]);const Ke=n.get(S[me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.TEXTURE_2D,Ke,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ae(A){return Math.min(r.maxSamples,A.samples)}function ze(A){const S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ue(A){const S=s.render.frame;d.get(A)!==S&&(d.set(A,S),A.update())}function Je(A,S){const W=A.colorSpace,ee=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==bi&&W!==jn&&(et.getTransfer(W)===lt?(ee!==cn||ie!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),S}function Te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(u.width=A.naturalWidth||A.width,u.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(u.width=A.displayWidth,u.height=A.displayHeight):(u.width=A.width,u.height=A.height),u}this.allocateTextureUnit=P,this.resetTextureUnits=L,this.setTexture2D=j,this.setTexture2DArray=Z,this.setTexture3D=ne,this.setTextureCube=Y,this.rebindTextures=Oe,this.setupRenderTarget=at,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ze}function Pm(i,e){function t(n,r=jn){let a;const s=et.getTransfer(r);if(n===Fn)return i.UNSIGNED_BYTE;if(n===js)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ks)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.BYTE;if(n===Oc)return i.SHORT;if(n===Mr)return i.UNSIGNED_SHORT;if(n===Ys)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===Ln)return i.FLOAT;if(n===Sr)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===kc)return i.RGB;if(n===cn)return i.RGBA;if(n===Hc)return i.LUMINANCE;if(n===Vc)return i.LUMINANCE_ALPHA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Gc)return i.RED;if(n===Zs)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===Js)return i.RG_INTEGER;if(n===Qs)return i.RGBA_INTEGER;if(n===Qr||n===ea||n===ta||n===na)if(s===lt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===Qr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ta)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===na)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===Qr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ta)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===na)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===gs||n===_s||n===vs||n===xs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===gs)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_s)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ms||n===Ss||n===bs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Ms||n===Ss)return s===lt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===bs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ys||n===Es||n===Ts||n===As||n===ws||n===Rs||n===Cs||n===Ps||n===Ls||n===Ds||n===Us||n===Is||n===Ns||n===Fs)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===ys)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Es)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ts)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===As)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ws)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Cs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ps)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ls)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ds)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Us)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Is)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ns)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fs)return s===lt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ia||n===Os||n===zs)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===ia)return s===lt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Os)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zs)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===Bs||n===ks||n===Hs)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===ia)return a.COMPRESSED_RED_RGTC1_EXT;if(n===Bs)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ks)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Hs)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class Lm extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class vr extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dm={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,a=null,s=null;const o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(const _ of e.hand.values()){const f=t.getJointPose(_,n),l=this._getHandJoint(u,_);f!==null&&(l.matrix.fromArray(f.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,l.jointRadius=f.radius),l.visible=f!==null}const d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],p=d.position.distanceTo(h.position),m=.02,v=.005;u.inputState.pinching&&p>m+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=m-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dm)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Um=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Im=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Nm{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const r=new kt,a=e.properties.get(r);a.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ni({vertexShader:Um,fragmentShader:Im,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new Ji(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Fm extends tr{constructor(e,t){super();const n=this;let r=null,a=1,s=null,o="local-floor",c=1,u=null,d=null,h=null,p=null,m=null,v=null;const _=new Nm,f=t.getContextAttributes();let l=null,E=null;const x=[],g=[],H=new je;let w=null;const R=new Jt;R.viewport=new xt;const C=new Jt;C.viewport=new xt;const y=[R,C],M=new Lm;let I=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let se=x[Q];return se===void 0&&(se=new Qa,x[Q]=se),se.getTargetRaySpace()},this.getControllerGrip=function(Q){let se=x[Q];return se===void 0&&(se=new Qa,x[Q]=se),se.getGripSpace()},this.getHand=function(Q){let se=x[Q];return se===void 0&&(se=new Qa,x[Q]=se),se.getHandSpace()};function P(Q){const se=g.indexOf(Q.inputSource);if(se===-1)return;const Ee=x[se];Ee!==void 0&&(Ee.update(Q.inputSource,Q.frame,u||s),Ee.dispatchEvent({type:Q.type,data:Q.inputSource}))}function V(){r.removeEventListener("select",P),r.removeEventListener("selectstart",P),r.removeEventListener("selectend",P),r.removeEventListener("squeeze",P),r.removeEventListener("squeezestart",P),r.removeEventListener("squeezeend",P),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",j);for(let Q=0;Q<x.length;Q++){const se=g[Q];se!==null&&(g[Q]=null,x[Q].disconnect(se))}I=null,L=null,_.reset(),e.setRenderTarget(l),m=null,p=null,h=null,r=null,E=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(H.width,H.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(l=e.getRenderTarget(),r.addEventListener("select",P),r.addEventListener("selectstart",P),r.addEventListener("selectend",P),r.addEventListener("squeeze",P),r.addEventListener("squeezestart",P),r.addEventListener("squeezeend",P),r.addEventListener("end",V),r.addEventListener("inputsourceschange",j),f.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(H),r.renderState.layers===void 0){const se={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),E=new Mi(m.framebufferWidth,m.framebufferHeight,{format:cn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:f.stencil})}else{let se=null,Ee=null,fe=null;f.depth&&(fe=f.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=f.stencil?Ki:Gi,Ee=f.stencil?ji:xi);const le={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:a};h=new XRWebGLBinding(r,t),p=h.createProjectionLayer(le),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),E=new Mi(p.textureWidth,p.textureHeight,{format:cn,type:Fn,depthTexture:new cl(p.textureWidth,p.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:f.stencil,colorSpace:e.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),u=null,s=await r.requestReferenceSpace(o),rt.setContext(r),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Q){for(let se=0;se<Q.removed.length;se++){const Ee=Q.removed[se],fe=g.indexOf(Ee);fe>=0&&(g[fe]=null,x[fe].disconnect(Ee))}for(let se=0;se<Q.added.length;se++){const Ee=Q.added[se];let fe=g.indexOf(Ee);if(fe===-1){for(let Fe=0;Fe<x.length;Fe++)if(Fe>=g.length){g.push(Ee),fe=Fe;break}else if(g[Fe]===null){g[Fe]=Ee,fe=Fe;break}if(fe===-1)break}const le=x[fe];le&&le.connect(Ee)}}const Z=new G,ne=new G;function Y(Q,se,Ee){Z.setFromMatrixPosition(se.matrixWorld),ne.setFromMatrixPosition(Ee.matrixWorld);const fe=Z.distanceTo(ne),le=se.projectionMatrix.elements,Fe=Ee.projectionMatrix.elements,Oe=le[14]/(le[10]-1),at=le[14]/(le[10]+1),We=(le[9]+1)/le[5],ut=(le[9]-1)/le[5],O=(le[8]-1)/le[0],It=(Fe[8]+1)/Fe[0],Ae=Oe*O,ze=Oe*It,Ue=fe/(-O+It),Je=Ue*-O;if(se.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(Je),Q.translateZ(Ue),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),le[10]===-1)Q.projectionMatrix.copy(se.projectionMatrix),Q.projectionMatrixInverse.copy(se.projectionMatrixInverse);else{const Te=Oe+Ue,A=at+Ue,S=Ae-Je,W=ze+(fe-Je),ee=We*at/A*Te,ie=ut*at/A*Te;Q.projectionMatrix.makePerspective(S,W,ee,ie,Te,A),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function he(Q,se){se===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(se.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let se=Q.near,Ee=Q.far;_.texture!==null&&(_.depthNear>0&&(se=_.depthNear),_.depthFar>0&&(Ee=_.depthFar)),M.near=C.near=R.near=se,M.far=C.far=R.far=Ee,(I!==M.near||L!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,L=M.far),R.layers.mask=Q.layers.mask|2,C.layers.mask=Q.layers.mask|4,M.layers.mask=R.layers.mask|C.layers.mask;const fe=Q.parent,le=M.cameras;he(M,fe);for(let Fe=0;Fe<le.length;Fe++)he(le[Fe],fe);le.length===2?Y(M,R,C):M.projectionMatrix.copy(R.projectionMatrix),ue(Q,M,fe)};function ue(Q,se,Ee){Ee===null?Q.matrix.copy(se.matrixWorld):(Q.matrix.copy(Ee.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(se.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(se.projectionMatrix),Q.projectionMatrixInverse.copy(se.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Vs*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(p===null&&m===null))return c},this.setFoveation=function(Q){c=Q,p!==null&&(p.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let ge=null;function He(Q,se){if(d=se.getViewerPose(u||s),v=se,d!==null){const Ee=d.views;m!==null&&(e.setRenderTargetFramebuffer(E,m.framebuffer),e.setRenderTarget(E));let fe=!1;Ee.length!==M.cameras.length&&(M.cameras.length=0,fe=!0);for(let Fe=0;Fe<Ee.length;Fe++){const Oe=Ee[Fe];let at=null;if(m!==null)at=m.getViewport(Oe);else{const ut=h.getViewSubImage(p,Oe);at=ut.viewport,Fe===0&&(e.setRenderTargetTextures(E,ut.colorTexture,p.ignoreDepthValues?void 0:ut.depthStencilTexture),e.setRenderTarget(E))}let We=y[Fe];We===void 0&&(We=new Jt,We.layers.enable(Fe),We.viewport=new xt,y[Fe]=We),We.matrix.fromArray(Oe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Oe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(at.x,at.y,at.width,at.height),Fe===0&&(M.matrix.copy(We.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),fe===!0&&M.cameras.push(We)}const le=r.enabledFeatures;if(le&&le.includes("depth-sensing")){const Fe=h.getDepthInformation(Ee[0]);Fe&&Fe.isValid&&Fe.texture&&_.init(e,Fe,r.renderState)}}for(let Ee=0;Ee<x.length;Ee++){const fe=g[Ee],le=x[Ee];fe!==null&&le!==void 0&&le.update(fe,se,u||s)}ge&&ge(Q,se),se.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:se}),v=null}const rt=new sl;rt.setAnimationLoop(He),this.setAnimationLoop=function(Q){ge=Q},this.dispose=function(){}}}const ci=new vn,Om=new gt;function zm(i,e){function t(f,l){f.matrixAutoUpdate===!0&&f.updateMatrix(),l.value.copy(f.matrix)}function n(f,l){l.color.getRGB(f.fogColor.value,il(i)),l.isFog?(f.fogNear.value=l.near,f.fogFar.value=l.far):l.isFogExp2&&(f.fogDensity.value=l.density)}function r(f,l,E,x,g){l.isMeshBasicMaterial||l.isMeshLambertMaterial?a(f,l):l.isMeshToonMaterial?(a(f,l),h(f,l)):l.isMeshPhongMaterial?(a(f,l),d(f,l)):l.isMeshStandardMaterial?(a(f,l),p(f,l),l.isMeshPhysicalMaterial&&m(f,l,g)):l.isMeshMatcapMaterial?(a(f,l),v(f,l)):l.isMeshDepthMaterial?a(f,l):l.isMeshDistanceMaterial?(a(f,l),_(f,l)):l.isMeshNormalMaterial?a(f,l):l.isLineBasicMaterial?(s(f,l),l.isLineDashedMaterial&&o(f,l)):l.isPointsMaterial?c(f,l,E,x):l.isSpriteMaterial?u(f,l):l.isShadowMaterial?(f.color.value.copy(l.color),f.opacity.value=l.opacity):l.isShaderMaterial&&(l.uniformsNeedUpdate=!1)}function a(f,l){f.opacity.value=l.opacity,l.color&&f.diffuse.value.copy(l.color),l.emissive&&f.emissive.value.copy(l.emissive).multiplyScalar(l.emissiveIntensity),l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.bumpMap&&(f.bumpMap.value=l.bumpMap,t(l.bumpMap,f.bumpMapTransform),f.bumpScale.value=l.bumpScale,l.side===Wt&&(f.bumpScale.value*=-1)),l.normalMap&&(f.normalMap.value=l.normalMap,t(l.normalMap,f.normalMapTransform),f.normalScale.value.copy(l.normalScale),l.side===Wt&&f.normalScale.value.negate()),l.displacementMap&&(f.displacementMap.value=l.displacementMap,t(l.displacementMap,f.displacementMapTransform),f.displacementScale.value=l.displacementScale,f.displacementBias.value=l.displacementBias),l.emissiveMap&&(f.emissiveMap.value=l.emissiveMap,t(l.emissiveMap,f.emissiveMapTransform)),l.specularMap&&(f.specularMap.value=l.specularMap,t(l.specularMap,f.specularMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest);const E=e.get(l),x=E.envMap,g=E.envMapRotation;x&&(f.envMap.value=x,ci.copy(g),ci.x*=-1,ci.y*=-1,ci.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(ci.y*=-1,ci.z*=-1),f.envMapRotation.value.setFromMatrix4(Om.makeRotationFromEuler(ci)),f.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=l.reflectivity,f.ior.value=l.ior,f.refractionRatio.value=l.refractionRatio),l.lightMap&&(f.lightMap.value=l.lightMap,f.lightMapIntensity.value=l.lightMapIntensity,t(l.lightMap,f.lightMapTransform)),l.aoMap&&(f.aoMap.value=l.aoMap,f.aoMapIntensity.value=l.aoMapIntensity,t(l.aoMap,f.aoMapTransform))}function s(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform))}function o(f,l){f.dashSize.value=l.dashSize,f.totalSize.value=l.dashSize+l.gapSize,f.scale.value=l.scale}function c(f,l,E,x){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.size.value=l.size*E,f.scale.value=x*.5,l.map&&(f.map.value=l.map,t(l.map,f.uvTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function u(f,l){f.diffuse.value.copy(l.color),f.opacity.value=l.opacity,f.rotation.value=l.rotation,l.map&&(f.map.value=l.map,t(l.map,f.mapTransform)),l.alphaMap&&(f.alphaMap.value=l.alphaMap,t(l.alphaMap,f.alphaMapTransform)),l.alphaTest>0&&(f.alphaTest.value=l.alphaTest)}function d(f,l){f.specular.value.copy(l.specular),f.shininess.value=Math.max(l.shininess,1e-4)}function h(f,l){l.gradientMap&&(f.gradientMap.value=l.gradientMap)}function p(f,l){f.metalness.value=l.metalness,l.metalnessMap&&(f.metalnessMap.value=l.metalnessMap,t(l.metalnessMap,f.metalnessMapTransform)),f.roughness.value=l.roughness,l.roughnessMap&&(f.roughnessMap.value=l.roughnessMap,t(l.roughnessMap,f.roughnessMapTransform)),l.envMap&&(f.envMapIntensity.value=l.envMapIntensity)}function m(f,l,E){f.ior.value=l.ior,l.sheen>0&&(f.sheenColor.value.copy(l.sheenColor).multiplyScalar(l.sheen),f.sheenRoughness.value=l.sheenRoughness,l.sheenColorMap&&(f.sheenColorMap.value=l.sheenColorMap,t(l.sheenColorMap,f.sheenColorMapTransform)),l.sheenRoughnessMap&&(f.sheenRoughnessMap.value=l.sheenRoughnessMap,t(l.sheenRoughnessMap,f.sheenRoughnessMapTransform))),l.clearcoat>0&&(f.clearcoat.value=l.clearcoat,f.clearcoatRoughness.value=l.clearcoatRoughness,l.clearcoatMap&&(f.clearcoatMap.value=l.clearcoatMap,t(l.clearcoatMap,f.clearcoatMapTransform)),l.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=l.clearcoatRoughnessMap,t(l.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),l.clearcoatNormalMap&&(f.clearcoatNormalMap.value=l.clearcoatNormalMap,t(l.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(l.clearcoatNormalScale),l.side===Wt&&f.clearcoatNormalScale.value.negate())),l.dispersion>0&&(f.dispersion.value=l.dispersion),l.iridescence>0&&(f.iridescence.value=l.iridescence,f.iridescenceIOR.value=l.iridescenceIOR,f.iridescenceThicknessMinimum.value=l.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=l.iridescenceThicknessRange[1],l.iridescenceMap&&(f.iridescenceMap.value=l.iridescenceMap,t(l.iridescenceMap,f.iridescenceMapTransform)),l.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=l.iridescenceThicknessMap,t(l.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),l.transmission>0&&(f.transmission.value=l.transmission,f.transmissionSamplerMap.value=E.texture,f.transmissionSamplerSize.value.set(E.width,E.height),l.transmissionMap&&(f.transmissionMap.value=l.transmissionMap,t(l.transmissionMap,f.transmissionMapTransform)),f.thickness.value=l.thickness,l.thicknessMap&&(f.thicknessMap.value=l.thicknessMap,t(l.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=l.attenuationDistance,f.attenuationColor.value.copy(l.attenuationColor)),l.anisotropy>0&&(f.anisotropyVector.value.set(l.anisotropy*Math.cos(l.anisotropyRotation),l.anisotropy*Math.sin(l.anisotropyRotation)),l.anisotropyMap&&(f.anisotropyMap.value=l.anisotropyMap,t(l.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=l.specularIntensity,f.specularColor.value.copy(l.specularColor),l.specularColorMap&&(f.specularColorMap.value=l.specularColorMap,t(l.specularColorMap,f.specularColorMapTransform)),l.specularIntensityMap&&(f.specularIntensityMap.value=l.specularIntensityMap,t(l.specularIntensityMap,f.specularIntensityMapTransform))}function v(f,l){l.matcap&&(f.matcap.value=l.matcap)}function _(f,l){const E=e.get(l).light;f.referencePosition.value.setFromMatrixPosition(E.matrixWorld),f.nearDistance.value=E.shadow.camera.near,f.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function Bm(i,e,t,n){let r={},a={},s=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,x){const g=x.program;n.uniformBlockBinding(E,g)}function u(E,x){let g=r[E.id];g===void 0&&(v(E),g=d(E),r[E.id]=g,E.addEventListener("dispose",f));const H=x.program;n.updateUBOMapping(E,H);const w=e.render.frame;a[E.id]!==w&&(p(E),a[E.id]=w)}function d(E){const x=h();E.__bindingPointIndex=x;const g=i.createBuffer(),H=E.__size,w=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,H,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,g),g}function h(){for(let E=0;E<o;E++)if(s.indexOf(E)===-1)return s.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(E){const x=r[E.id],g=E.uniforms,H=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let w=0,R=g.length;w<R;w++){const C=Array.isArray(g[w])?g[w]:[g[w]];for(let y=0,M=C.length;y<M;y++){const I=C[y];if(m(I,w,y,H)===!0){const L=I.__offset,P=Array.isArray(I.value)?I.value:[I.value];let V=0;for(let j=0;j<P.length;j++){const Z=P[j],ne=_(Z);typeof Z=="number"||typeof Z=="boolean"?(I.__data[0]=Z,i.bufferSubData(i.UNIFORM_BUFFER,L+V,I.__data)):Z.isMatrix3?(I.__data[0]=Z.elements[0],I.__data[1]=Z.elements[1],I.__data[2]=Z.elements[2],I.__data[3]=0,I.__data[4]=Z.elements[3],I.__data[5]=Z.elements[4],I.__data[6]=Z.elements[5],I.__data[7]=0,I.__data[8]=Z.elements[6],I.__data[9]=Z.elements[7],I.__data[10]=Z.elements[8],I.__data[11]=0):(Z.toArray(I.__data,V),V+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(E,x,g,H){const w=E.value,R=x+"_"+g;if(H[R]===void 0)return typeof w=="number"||typeof w=="boolean"?H[R]=w:H[R]=w.clone(),!0;{const C=H[R];if(typeof w=="number"||typeof w=="boolean"){if(C!==w)return H[R]=w,!0}else if(C.equals(w)===!1)return C.copy(w),!0}return!1}function v(E){const x=E.uniforms;let g=0;const H=16;for(let R=0,C=x.length;R<C;R++){const y=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,I=y.length;M<I;M++){const L=y[M],P=Array.isArray(L.value)?L.value:[L.value];for(let V=0,j=P.length;V<j;V++){const Z=P[V],ne=_(Z),Y=g%H,he=Y%ne.boundary,ue=Y+he;g+=he,ue!==0&&H-ue<ne.storage&&(g+=H-ue),L.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=g,g+=ne.storage}}}const w=g%H;return w>0&&(g+=H-w),E.__size=g,E.__cache={},this}function _(E){const x={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(x.boundary=4,x.storage=4):E.isVector2?(x.boundary=8,x.storage=8):E.isVector3||E.isColor?(x.boundary=16,x.storage=12):E.isVector4?(x.boundary=16,x.storage=16):E.isMatrix3?(x.boundary=48,x.storage=48):E.isMatrix4?(x.boundary=64,x.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),x}function f(E){const x=E.target;x.removeEventListener("dispose",f);const g=s.indexOf(x.__bindingPointIndex);s.splice(g,1),i.deleteBuffer(r[x.id]),delete r[x.id],delete a[x.id]}function l(){for(const E in r)i.deleteBuffer(r[E]);s=[],r={},a={}}return{bind:c,update:u,dispose:l}}class km{constructor(e={}){const{canvas:t=wu(),context:n=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=s;const v=new Uint32Array(4),_=new Int32Array(4);let f=null,l=null;const E=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Zt,this.toneMapping=Qn,this.toneMappingExposure=1;const g=this;let H=!1,w=0,R=0,C=null,y=-1,M=null;const I=new xt,L=new xt;let P=null;const V=new Qe(0);let j=0,Z=t.width,ne=t.height,Y=1,he=null,ue=null;const ge=new xt(0,0,Z,ne),He=new xt(0,0,Z,ne);let rt=!1;const Q=new eo;let se=!1,Ee=!1;const fe=new gt,le=new gt,Fe=new G,Oe=new xt,at={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function ut(){return C===null?Y:1}let O=n;function It(b,z){return t.getContext(b,z)}try{const b={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qs}`),t.addEventListener("webglcontextlost",F,!1),t.addEventListener("webglcontextrestored",K,!1),t.addEventListener("webglcontextcreationerror",q,!1),O===null){const z="webgl2";if(O=It(z,b),O===null)throw It(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ae,ze,Ue,Je,Te,A,S,W,ee,ie,J,we,pe,me,Ke,ae,Me,Ne,De,Se,Ye,ke,N,T;function k(){Ae=new $f(O),Ae.init(),ke=new Pm(O,Ae),ze=new Bf(O,Ae,e,ke),Ue=new wm(O,Ae),ze.reverseDepthBuffer&&p&&Ue.buffers.depth.setReversed(!0),Je=new Yf(O),Te=new hm,A=new Cm(O,Ae,Ue,Te,ze,ke,Je),S=new Hf(g),W=new Wf(g),ee=new ed(O),N=new Of(O,ee),ie=new Xf(O,ee,Je,N),J=new Kf(O,ie,ee,Je),De=new jf(O,ze,A),ae=new kf(Te),we=new dm(g,S,W,Ae,ze,N,ae),pe=new zm(g,Te),me=new pm,Ke=new Mm(Ae),Ne=new Ff(g,S,W,Ue,J,m,c),Me=new Tm(g,J,ze),T=new Bm(O,Je,ze,Ue),Se=new zf(O,Ae,Je),Ye=new qf(O,Ae,Je),Je.programs=we.programs,g.capabilities=ze,g.extensions=Ae,g.properties=Te,g.renderLists=me,g.shadowMap=Me,g.state=Ue,g.info=Je}k();const U=new Fm(g,O);this.xr=U,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const b=Ae.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ae.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(b){b!==void 0&&(Y=b,this.setSize(Z,ne,!1))},this.getSize=function(b){return b.set(Z,ne)},this.setSize=function(b,z,$=!0){if(U.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=b,ne=z,t.width=Math.floor(b*Y),t.height=Math.floor(z*Y),$===!0&&(t.style.width=b+"px",t.style.height=z+"px"),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Z*Y,ne*Y).floor()},this.setDrawingBufferSize=function(b,z,$){Z=b,ne=z,Y=$,t.width=Math.floor(b*$),t.height=Math.floor(z*$),this.setViewport(0,0,b,z)},this.getCurrentViewport=function(b){return b.copy(I)},this.getViewport=function(b){return b.copy(ge)},this.setViewport=function(b,z,$,X){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,z,$,X),Ue.viewport(I.copy(ge).multiplyScalar(Y).round())},this.getScissor=function(b){return b.copy(He)},this.setScissor=function(b,z,$,X){b.isVector4?He.set(b.x,b.y,b.z,b.w):He.set(b,z,$,X),Ue.scissor(L.copy(He).multiplyScalar(Y).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(b){Ue.setScissorTest(rt=b)},this.setOpaqueSort=function(b){he=b},this.setTransparentSort=function(b){ue=b},this.getClearColor=function(b){return b.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor.apply(Ne,arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha.apply(Ne,arguments)},this.clear=function(b=!0,z=!0,$=!0){let X=0;if(b){let B=!1;if(C!==null){const oe=C.texture.format;B=oe===Qs||oe===Js||oe===Zs}if(B){const oe=C.texture.type,_e=oe===Fn||oe===xi||oe===Mr||oe===ji||oe===js||oe===Ks,Re=Ne.getClearColor(),Ce=Ne.getClearAlpha(),Be=Re.r,Ve=Re.g,Pe=Re.b;_e?(v[0]=Be,v[1]=Ve,v[2]=Pe,v[3]=Ce,O.clearBufferuiv(O.COLOR,0,v)):(_[0]=Be,_[1]=Ve,_[2]=Pe,_[3]=Ce,O.clearBufferiv(O.COLOR,0,_))}else X|=O.COLOR_BUFFER_BIT}z&&(X|=O.DEPTH_BUFFER_BIT),$&&(X|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",F,!1),t.removeEventListener("webglcontextrestored",K,!1),t.removeEventListener("webglcontextcreationerror",q,!1),me.dispose(),Ke.dispose(),Te.dispose(),S.dispose(),W.dispose(),J.dispose(),N.dispose(),T.dispose(),we.dispose(),U.dispose(),U.removeEventListener("sessionstart",Yt),U.removeEventListener("sessionend",zn),xn.stop()};function F(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),H=!0}function K(){console.log("THREE.WebGLRenderer: Context Restored."),H=!1;const b=Je.autoReset,z=Me.enabled,$=Me.autoUpdate,X=Me.needsUpdate,B=Me.type;k(),Je.autoReset=b,Me.enabled=z,Me.autoUpdate=$,Me.needsUpdate=X,Me.type=B}function q(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function te(b){const z=b.target;z.removeEventListener("dispose",te),ce(z)}function ce(b){ye(b),Te.remove(b)}function ye(b){const z=Te.get(b).programs;z!==void 0&&(z.forEach(function($){we.releaseProgram($)}),b.isShaderMaterial&&we.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,$,X,B,oe){z===null&&(z=at);const _e=B.isMesh&&B.matrixWorld.determinant()<0,Re=Cl(b,z,$,X,B);Ue.setMaterial(X,_e);let Ce=$.index,Be=1;if(X.wireframe===!0){if(Ce=ie.getWireframeAttribute($),Ce===void 0)return;Be=2}const Ve=$.drawRange,Pe=$.attributes.position;let it=Ve.start*Be,ht=(Ve.start+Ve.count)*Be;oe!==null&&(it=Math.max(it,oe.start*Be),ht=Math.min(ht,(oe.start+oe.count)*Be)),Ce!==null?(it=Math.max(it,0),ht=Math.min(ht,Ce.count)):Pe!=null&&(it=Math.max(it,0),ht=Math.min(ht,Pe.count));const ft=ht-it;if(ft<0||ft===1/0)return;N.setup(B,X,Re,$,Ce);let Vt,st=Se;if(Ce!==null&&(Vt=ee.get(Ce),st=Ye,st.setIndex(Vt)),B.isMesh)X.wireframe===!0?(Ue.setLineWidth(X.wireframeLinewidth*ut()),st.setMode(O.LINES)):st.setMode(O.TRIANGLES);else if(B.isLine){let Le=X.linewidth;Le===void 0&&(Le=1),Ue.setLineWidth(Le*ut()),B.isLineSegments?st.setMode(O.LINES):B.isLineLoop?st.setMode(O.LINE_LOOP):st.setMode(O.LINE_STRIP)}else B.isPoints?st.setMode(O.POINTS):B.isSprite&&st.setMode(O.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)st.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ae.get("WEBGL_multi_draw"))st.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Le=B._multiDrawStarts,Mn=B._multiDrawCounts,ot=B._multiDrawCount,en=Ce?ee.get(Ce).bytesPerElement:1,Ei=Te.get(X).currentProgram.getUniforms();for(let $t=0;$t<ot;$t++)Ei.setValue(O,"_gl_DrawID",$t),st.render(Le[$t]/en,Mn[$t])}else if(B.isInstancedMesh)st.renderInstances(it,ft,B.count);else if($.isInstancedBufferGeometry){const Le=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Mn=Math.min($.instanceCount,Le);st.renderInstances(it,ft,Mn)}else st.render(it,ft)};function ve(b,z,$){b.transparent===!0&&b.side===Rn&&b.forceSinglePass===!1?(b.side=Wt,b.needsUpdate=!0,Rr(b,z,$),b.side=ti,b.needsUpdate=!0,Rr(b,z,$),b.side=Rn):Rr(b,z,$)}this.compile=function(b,z,$=null){$===null&&($=b),l=Ke.get($),l.init(z),x.push(l),$.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(l.pushLight(B),B.castShadow&&l.pushShadow(B))}),b!==$&&b.traverseVisible(function(B){B.isLight&&B.layers.test(z.layers)&&(l.pushLight(B),B.castShadow&&l.pushShadow(B))}),l.setupLights();const X=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const oe=B.material;if(oe)if(Array.isArray(oe))for(let _e=0;_e<oe.length;_e++){const Re=oe[_e];ve(Re,$,B),X.add(Re)}else ve(oe,$,B),X.add(oe)}),x.pop(),l=null,X},this.compileAsync=function(b,z,$=null){const X=this.compile(b,z,$);return new Promise(B=>{function oe(){if(X.forEach(function(_e){Te.get(_e).currentProgram.isReady()&&X.delete(_e)}),X.size===0){B(b);return}setTimeout(oe,10)}Ae.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Xe=null;function dt(b){Xe&&Xe(b)}function Yt(){xn.stop()}function zn(){xn.start()}const xn=new sl;xn.setAnimationLoop(dt),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(b){Xe=b,U.setAnimationLoop(b),b===null?xn.stop():xn.start()},U.addEventListener("sessionstart",Yt),U.addEventListener("sessionend",zn),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),U.enabled===!0&&U.isPresenting===!0&&(U.cameraAutoUpdate===!0&&U.updateCamera(z),z=U.getCamera()),b.isScene===!0&&b.onBeforeRender(g,b,z,C),l=Ke.get(b,x.length),l.init(z),x.push(l),le.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Q.setFromProjectionMatrix(le),Ee=this.localClippingEnabled,se=ae.init(this.clippingPlanes,Ee),f=me.get(b,E.length),f.init(),E.push(f),U.enabled===!0&&U.isPresenting===!0){const oe=g.xr.getDepthSensingMesh();oe!==null&&yi(oe,z,-1/0,g.sortObjects)}yi(b,z,0,g.sortObjects),f.finish(),g.sortObjects===!0&&f.sort(he,ue),We=U.enabled===!1||U.isPresenting===!1||U.hasDepthSensing()===!1,We&&Ne.addToRenderList(f,b),this.info.render.frame++,se===!0&&ae.beginShadows();const $=l.state.shadowsArray;Me.render($,b,z),se===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=f.opaque,B=f.transmissive;if(l.setupLights(),z.isArrayCamera){const oe=z.cameras;if(B.length>0)for(let _e=0,Re=oe.length;_e<Re;_e++){const Ce=oe[_e];uo(X,B,b,Ce)}We&&Ne.render(b);for(let _e=0,Re=oe.length;_e<Re;_e++){const Ce=oe[_e];lo(f,b,Ce,Ce.viewport)}}else B.length>0&&uo(X,B,b,z),We&&Ne.render(b),lo(f,b,z);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(g,b,z),N.resetDefaultState(),y=-1,M=null,x.pop(),x.length>0?(l=x[x.length-1],se===!0&&ae.setGlobalState(g.clippingPlanes,l.state.camera)):l=null,E.pop(),E.length>0?f=E[E.length-1]:f=null};function yi(b,z,$,X){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)l.pushLight(b),b.castShadow&&l.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Q.intersectsSprite(b)){X&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(le);const _e=J.update(b),Re=b.material;Re.visible&&f.push(b,_e,Re,$,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Q.intersectsObject(b))){const _e=J.update(b),Re=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Oe.copy(_e.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(le)),Array.isArray(Re)){const Ce=_e.groups;for(let Be=0,Ve=Ce.length;Be<Ve;Be++){const Pe=Ce[Be],it=Re[Pe.materialIndex];it&&it.visible&&f.push(b,_e,it,$,Oe.z,Pe)}}else Re.visible&&f.push(b,_e,Re,$,Oe.z,null)}}const oe=b.children;for(let _e=0,Re=oe.length;_e<Re;_e++)yi(oe[_e],z,$,X)}function lo(b,z,$,X){const B=b.opaque,oe=b.transmissive,_e=b.transparent;l.setupLightsView($),se===!0&&ae.setGlobalState(g.clippingPlanes,$),X&&Ue.viewport(I.copy(X)),B.length>0&&wr(B,z,$),oe.length>0&&wr(oe,z,$),_e.length>0&&wr(_e,z,$),Ue.buffers.depth.setTest(!0),Ue.buffers.depth.setMask(!0),Ue.buffers.color.setMask(!0),Ue.setPolygonOffset(!1)}function uo(b,z,$,X){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;l.state.transmissionRenderTarget[X.id]===void 0&&(l.state.transmissionRenderTarget[X.id]=new Mi(1,1,{generateMipmaps:!0,type:Ae.has("EXT_color_buffer_half_float")||Ae.has("EXT_color_buffer_float")?Sr:Fn,minFilter:mi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const oe=l.state.transmissionRenderTarget[X.id],_e=X.viewport||I;oe.setSize(_e.z,_e.w);const Re=g.getRenderTarget();g.setRenderTarget(oe),g.getClearColor(V),j=g.getClearAlpha(),j<1&&g.setClearColor(16777215,.5),g.clear(),We&&Ne.render($);const Ce=g.toneMapping;g.toneMapping=Qn;const Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),l.setupLightsView(X),se===!0&&ae.setGlobalState(g.clippingPlanes,X),wr(b,$,X),A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe),Ae.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Pe=0,it=z.length;Pe<it;Pe++){const ht=z[Pe],ft=ht.object,Vt=ht.geometry,st=ht.material,Le=ht.group;if(st.side===Rn&&ft.layers.test(X.layers)){const Mn=st.side;st.side=Wt,st.needsUpdate=!0,ho(ft,$,X,Vt,st,Le),st.side=Mn,st.needsUpdate=!0,Ve=!0}}Ve===!0&&(A.updateMultisampleRenderTarget(oe),A.updateRenderTargetMipmap(oe))}g.setRenderTarget(Re),g.setClearColor(V,j),Be!==void 0&&(X.viewport=Be),g.toneMapping=Ce}function wr(b,z,$){const X=z.isScene===!0?z.overrideMaterial:null;for(let B=0,oe=b.length;B<oe;B++){const _e=b[B],Re=_e.object,Ce=_e.geometry,Be=X===null?_e.material:X,Ve=_e.group;Re.layers.test($.layers)&&ho(Re,z,$,Ce,Be,Ve)}}function ho(b,z,$,X,B,oe){b.onBeforeRender(g,z,$,X,B,oe),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(g,z,$,X,b,oe),B.transparent===!0&&B.side===Rn&&B.forceSinglePass===!1?(B.side=Wt,B.needsUpdate=!0,g.renderBufferDirect($,z,X,B,b,oe),B.side=ti,B.needsUpdate=!0,g.renderBufferDirect($,z,X,B,b,oe),B.side=Rn):g.renderBufferDirect($,z,X,B,b,oe),b.onAfterRender(g,z,$,X,B,oe)}function Rr(b,z,$){z.isScene!==!0&&(z=at);const X=Te.get(b),B=l.state.lights,oe=l.state.shadowsArray,_e=B.state.version,Re=we.getParameters(b,B.state,oe,z,$),Ce=we.getProgramCacheKey(Re);let Be=X.programs;X.environment=b.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(b.isMeshStandardMaterial?W:S).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,Be===void 0&&(b.addEventListener("dispose",te),Be=new Map,X.programs=Be);let Ve=Be.get(Ce);if(Ve!==void 0){if(X.currentProgram===Ve&&X.lightsStateVersion===_e)return po(b,Re),Ve}else Re.uniforms=we.getUniforms(b),b.onBeforeCompile(Re,g),Ve=we.acquireProgram(Re,Ce),Be.set(Ce,Ve),X.uniforms=Re.uniforms;const Pe=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),po(b,Re),X.needsLights=Ll(b),X.lightsStateVersion=_e,X.needsLights&&(Pe.ambientLightColor.value=B.state.ambient,Pe.lightProbe.value=B.state.probe,Pe.directionalLights.value=B.state.directional,Pe.directionalLightShadows.value=B.state.directionalShadow,Pe.spotLights.value=B.state.spot,Pe.spotLightShadows.value=B.state.spotShadow,Pe.rectAreaLights.value=B.state.rectArea,Pe.ltc_1.value=B.state.rectAreaLTC1,Pe.ltc_2.value=B.state.rectAreaLTC2,Pe.pointLights.value=B.state.point,Pe.pointLightShadows.value=B.state.pointShadow,Pe.hemisphereLights.value=B.state.hemi,Pe.directionalShadowMap.value=B.state.directionalShadowMap,Pe.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Pe.spotShadowMap.value=B.state.spotShadowMap,Pe.spotLightMatrix.value=B.state.spotLightMatrix,Pe.spotLightMap.value=B.state.spotLightMap,Pe.pointShadowMap.value=B.state.pointShadowMap,Pe.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ve,X.uniformsList=null,Ve}function fo(b){if(b.uniformsList===null){const z=b.currentProgram.getUniforms();b.uniformsList=ra.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function po(b,z){const $=Te.get(b);$.outputColorSpace=z.outputColorSpace,$.batching=z.batching,$.batchingColor=z.batchingColor,$.instancing=z.instancing,$.instancingColor=z.instancingColor,$.instancingMorph=z.instancingMorph,$.skinning=z.skinning,$.morphTargets=z.morphTargets,$.morphNormals=z.morphNormals,$.morphColors=z.morphColors,$.morphTargetsCount=z.morphTargetsCount,$.numClippingPlanes=z.numClippingPlanes,$.numIntersection=z.numClipIntersection,$.vertexAlphas=z.vertexAlphas,$.vertexTangents=z.vertexTangents,$.toneMapping=z.toneMapping}function Cl(b,z,$,X,B){z.isScene!==!0&&(z=at),A.resetTextureUnits();const oe=z.fog,_e=X.isMeshStandardMaterial?z.environment:null,Re=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:bi,Ce=(X.isMeshStandardMaterial?W:S).get(X.envMap||_e),Be=X.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Pe=!!$.morphAttributes.position,it=!!$.morphAttributes.normal,ht=!!$.morphAttributes.color;let ft=Qn;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ft=g.toneMapping);const Vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,st=Vt!==void 0?Vt.length:0,Le=Te.get(X),Mn=l.state.lights;if(se===!0&&(Ee===!0||b!==M)){const jt=b===M&&X.id===y;ae.setState(X,b,jt)}let ot=!1;X.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Mn.state.version||Le.outputColorSpace!==Re||B.isBatchedMesh&&Le.batching===!1||!B.isBatchedMesh&&Le.batching===!0||B.isBatchedMesh&&Le.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Le.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Le.instancing===!1||!B.isInstancedMesh&&Le.instancing===!0||B.isSkinnedMesh&&Le.skinning===!1||!B.isSkinnedMesh&&Le.skinning===!0||B.isInstancedMesh&&Le.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Le.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Le.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Le.instancingMorph===!1&&B.morphTexture!==null||Le.envMap!==Ce||X.fog===!0&&Le.fog!==oe||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==Ve||Le.morphTargets!==Pe||Le.morphNormals!==it||Le.morphColors!==ht||Le.toneMapping!==ft||Le.morphTargetsCount!==st)&&(ot=!0):(ot=!0,Le.__version=X.version);let en=Le.currentProgram;ot===!0&&(en=Rr(X,z,B));let Ei=!1,$t=!1,cr=!1;const pt=en.getUniforms(),pn=Le.uniforms;if(Ue.useProgram(en.program)&&(Ei=!0,$t=!0,cr=!0),X.id!==y&&(y=X.id,$t=!0),Ei||M!==b){Ue.buffers.depth.getReversed()?(fe.copy(b.projectionMatrix),Cu(fe),Pu(fe),pt.setValue(O,"projectionMatrix",fe)):pt.setValue(O,"projectionMatrix",b.projectionMatrix),pt.setValue(O,"viewMatrix",b.matrixWorldInverse);const Bn=pt.map.cameraPosition;Bn!==void 0&&Bn.setValue(O,Fe.setFromMatrixPosition(b.matrixWorld)),ze.logarithmicDepthBuffer&&pt.setValue(O,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pt.setValue(O,"isOrthographic",b.isOrthographicCamera===!0),M!==b&&(M=b,$t=!0,cr=!0)}if(B.isSkinnedMesh){pt.setOptional(O,B,"bindMatrix"),pt.setOptional(O,B,"bindMatrixInverse");const jt=B.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),pt.setValue(O,"boneTexture",jt.boneTexture,A))}B.isBatchedMesh&&(pt.setOptional(O,B,"batchingTexture"),pt.setValue(O,"batchingTexture",B._matricesTexture,A),pt.setOptional(O,B,"batchingIdTexture"),pt.setValue(O,"batchingIdTexture",B._indirectTexture,A),pt.setOptional(O,B,"batchingColorTexture"),B._colorsTexture!==null&&pt.setValue(O,"batchingColorTexture",B._colorsTexture,A));const lr=$.morphAttributes;if((lr.position!==void 0||lr.normal!==void 0||lr.color!==void 0)&&De.update(B,$,en),($t||Le.receiveShadow!==B.receiveShadow)&&(Le.receiveShadow=B.receiveShadow,pt.setValue(O,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(pn.envMap.value=Ce,pn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),$t&&(pt.setValue(O,"toneMappingExposure",g.toneMappingExposure),Le.needsLights&&Pl(pn,cr),oe&&X.fog===!0&&pe.refreshFogUniforms(pn,oe),pe.refreshMaterialUniforms(pn,X,Y,ne,l.state.transmissionRenderTarget[b.id]),ra.upload(O,fo(Le),pn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ra.upload(O,fo(Le),pn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pt.setValue(O,"center",B.center),pt.setValue(O,"modelViewMatrix",B.modelViewMatrix),pt.setValue(O,"normalMatrix",B.normalMatrix),pt.setValue(O,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const jt=X.uniformsGroups;for(let Bn=0,kn=jt.length;Bn<kn;Bn++){const mo=jt[Bn];T.update(mo,en),T.bind(mo,en)}}return en}function Pl(b,z){b.ambientLightColor.needsUpdate=z,b.lightProbe.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function Ll(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,z,$){Te.get(b.texture).__webglTexture=z,Te.get(b.depthTexture).__webglTexture=$;const X=Te.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=$===void 0,X.__autoAllocateDepthBuffer||Ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,z){const $=Te.get(b);$.__webglFramebuffer=z,$.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,$=0){C=b,w=z,R=$;let X=!0,B=null,oe=!1,_e=!1;if(b){const Ce=Te.get(b);if(Ce.__useDefaultFramebuffer!==void 0)Ue.bindFramebuffer(O.FRAMEBUFFER,null),X=!1;else if(Ce.__webglFramebuffer===void 0)A.setupRenderTarget(b);else if(Ce.__hasExternalTextures)A.rebindTextures(b,Te.get(b.texture).__webglTexture,Te.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Pe=b.depthTexture;if(Ce.__boundDepthTexture!==Pe){if(Pe!==null&&Te.has(Pe)&&(b.width!==Pe.image.width||b.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(b)}}const Be=b.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(_e=!0);const Ve=Te.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ve[z])?B=Ve[z][$]:B=Ve[z],oe=!0):b.samples>0&&A.useMultisampledRTT(b)===!1?B=Te.get(b).__webglMultisampledFramebuffer:Array.isArray(Ve)?B=Ve[$]:B=Ve,I.copy(b.viewport),L.copy(b.scissor),P=b.scissorTest}else I.copy(ge).multiplyScalar(Y).floor(),L.copy(He).multiplyScalar(Y).floor(),P=rt;if(Ue.bindFramebuffer(O.FRAMEBUFFER,B)&&X&&Ue.drawBuffers(b,B),Ue.viewport(I),Ue.scissor(L),Ue.setScissorTest(P),oe){const Ce=Te.get(b.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ce.__webglTexture,$)}else if(_e){const Ce=Te.get(b.texture),Be=z||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,Ce.__webglTexture,$||0,Be)}y=-1},this.readRenderTargetPixels=function(b,z,$,X,B,oe,_e){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){Ue.bindFramebuffer(O.FRAMEBUFFER,Re);try{const Ce=b.texture,Be=Ce.format,Ve=Ce.type;if(!ze.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ze.textureTypeReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-X&&$>=0&&$<=b.height-B&&O.readPixels(z,$,X,B,ke.convert(Be),ke.convert(Ve),oe)}finally{const Ce=C!==null?Te.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(O.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(b,z,$,X,B,oe,_e){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Te.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_e!==void 0&&(Re=Re[_e]),Re){const Ce=b.texture,Be=Ce.format,Ve=Ce.type;if(!ze.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ze.textureTypeReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=b.width-X&&$>=0&&$<=b.height-B){Ue.bindFramebuffer(O.FRAMEBUFFER,Re);const Pe=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.bufferData(O.PIXEL_PACK_BUFFER,oe.byteLength,O.STREAM_READ),O.readPixels(z,$,X,B,ke.convert(Be),ke.convert(Ve),0);const it=C!==null?Te.get(C).__webglFramebuffer:null;Ue.bindFramebuffer(O.FRAMEBUFFER,it);const ht=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Ru(O,ht,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Pe),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,oe),O.deleteBuffer(Pe),O.deleteSync(ht),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,z=null,$=0){b.isTexture!==!0&&(gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-$),B=Math.floor(b.image.width*X),oe=Math.floor(b.image.height*X),_e=z!==null?z.x:0,Re=z!==null?z.y:0;A.setTexture2D(b,0),O.copyTexSubImage2D(O.TEXTURE_2D,$,0,0,_e,Re,B,oe),Ue.unbindTexture()},this.copyTextureToTexture=function(b,z,$=null,X=null,B=0){b.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],z=arguments[2],B=arguments[3]||0,$=null);let oe,_e,Re,Ce,Be,Ve,Pe,it,ht;const ft=b.isCompressedTexture?b.mipmaps[B]:b.image;$!==null?(oe=$.max.x-$.min.x,_e=$.max.y-$.min.y,Re=$.isBox3?$.max.z-$.min.z:1,Ce=$.min.x,Be=$.min.y,Ve=$.isBox3?$.min.z:0):(oe=ft.width,_e=ft.height,Re=ft.depth||1,Ce=0,Be=0,Ve=0),X!==null?(Pe=X.x,it=X.y,ht=X.z):(Pe=0,it=0,ht=0);const Vt=ke.convert(z.format),st=ke.convert(z.type);let Le;z.isData3DTexture?(A.setTexture3D(z,0),Le=O.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Le=O.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Le=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,z.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,z.unpackAlignment);const Mn=O.getParameter(O.UNPACK_ROW_LENGTH),ot=O.getParameter(O.UNPACK_IMAGE_HEIGHT),en=O.getParameter(O.UNPACK_SKIP_PIXELS),Ei=O.getParameter(O.UNPACK_SKIP_ROWS),$t=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,ft.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ft.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Ce),O.pixelStorei(O.UNPACK_SKIP_ROWS,Be),O.pixelStorei(O.UNPACK_SKIP_IMAGES,Ve);const cr=b.isDataArrayTexture||b.isData3DTexture,pt=z.isDataArrayTexture||z.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const pn=Te.get(b),lr=Te.get(z),jt=Te.get(pn.__renderTarget),Bn=Te.get(lr.__renderTarget);Ue.bindFramebuffer(O.READ_FRAMEBUFFER,jt.__webglFramebuffer),Ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,Bn.__webglFramebuffer);for(let kn=0;kn<Re;kn++)cr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(b).__webglTexture,B,Ve+kn),b.isDepthTexture?(pt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Te.get(z).__webglTexture,B,ht+kn),O.blitFramebuffer(Ce,Be,oe,_e,Pe,it,oe,_e,O.DEPTH_BUFFER_BIT,O.NEAREST)):pt?O.copyTexSubImage3D(Le,B,Pe,it,ht+kn,Ce,Be,oe,_e):O.copyTexSubImage2D(Le,B,Pe,it,ht+kn,Ce,Be,oe,_e);Ue.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ue.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else pt?b.isDataTexture||b.isData3DTexture?O.texSubImage3D(Le,B,Pe,it,ht,oe,_e,Re,Vt,st,ft.data):z.isCompressedArrayTexture?O.compressedTexSubImage3D(Le,B,Pe,it,ht,oe,_e,Re,Vt,ft.data):O.texSubImage3D(Le,B,Pe,it,ht,oe,_e,Re,Vt,st,ft):b.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,B,Pe,it,oe,_e,Vt,st,ft.data):b.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,B,Pe,it,ft.width,ft.height,Vt,ft.data):O.texSubImage2D(O.TEXTURE_2D,B,Pe,it,oe,_e,Vt,st,ft);O.pixelStorei(O.UNPACK_ROW_LENGTH,Mn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,ot),O.pixelStorei(O.UNPACK_SKIP_PIXELS,en),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ei),O.pixelStorei(O.UNPACK_SKIP_IMAGES,$t),B===0&&z.generateMipmaps&&O.generateMipmap(Le),Ue.unbindTexture()},this.copyTextureToTexture3D=function(b,z,$=null,X=null,B=0){return b.isTexture!==!0&&(gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,X=arguments[1]||null,b=arguments[2],z=arguments[3],B=arguments[4]||0),gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,z,$,X,B)},this.initRenderTarget=function(b){Te.get(b).__webglFramebuffer===void 0&&A.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?A.setTextureCube(b,0):b.isData3DTexture?A.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?A.setTexture2DArray(b,0):A.setTexture2D(b,0),Ue.unbindTexture()},this.resetState=function(){w=0,R=0,C=null,Ue.reset(),N.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Hm extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class no extends nr{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ha=new G,fa=new G,pc=new gt,mr=new Zc,Kr=new va,es=new G,mc=new G;class fl extends Lt{constructor(e=new Ht,t=new no){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let r=1,a=t.count;r<a;r++)ha.fromBufferAttribute(t,r-1),fa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ha.distanceTo(fa);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere),Kr.applyMatrix4(r),Kr.radius+=a,e.ray.intersectsSphere(Kr)===!1)return;pc.copy(r).invert(),mr.copy(e.ray).applyMatrix4(pc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=this.isLineSegments?2:1,d=n.index,p=n.attributes.position;if(d!==null){const m=Math.max(0,s.start),v=Math.min(d.count,s.start+s.count);for(let _=m,f=v-1;_<f;_+=u){const l=d.getX(_),E=d.getX(_+1),x=Zr(this,e,mr,c,l,E);x&&t.push(x)}if(this.isLineLoop){const _=d.getX(v-1),f=d.getX(m),l=Zr(this,e,mr,c,_,f);l&&t.push(l)}}else{const m=Math.max(0,s.start),v=Math.min(p.count,s.start+s.count);for(let _=m,f=v-1;_<f;_+=u){const l=Zr(this,e,mr,c,_,_+1);l&&t.push(l)}if(this.isLineLoop){const _=Zr(this,e,mr,c,v-1,m);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Zr(i,e,t,n,r,a){const s=i.geometry.attributes.position;if(ha.fromBufferAttribute(s,r),fa.fromBufferAttribute(s,a),t.distanceSqToSegment(ha,fa,es,mc)>n)return;es.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(es);if(!(c<e.near||c>e.far))return{distance:c,point:mc.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}const gc=new G,_c=new G;class Vm extends fl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let r=0,a=t.count;r<a;r+=2)gc.fromBufferAttribute(t,r),_c.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+gc.distanceTo(_c);e.setAttribute("lineDistance",new _t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Gm extends kt{constructor(e,t,n,r,a,s,o,c,u){super(e,t,n,r,a,s,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class io extends Ht{constructor(e=[new je(0,-.5),new je(.5,0),new je(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=zt(r,0,Math.PI*2);const a=[],s=[],o=[],c=[],u=[],d=1/t,h=new G,p=new je,m=new G,v=new G,_=new G;let f=0,l=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:f=e[E+1].x-e[E].x,l=e[E+1].y-e[E].y,m.x=l*1,m.y=-f,m.z=l*0,_.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(_.x,_.y,_.z);break;default:f=e[E+1].x-e[E].x,l=e[E+1].y-e[E].y,m.x=l*1,m.y=-f,m.z=l*0,v.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),c.push(m.x,m.y,m.z),_.copy(v)}for(let E=0;E<=t;E++){const x=n+E*d*r,g=Math.sin(x),H=Math.cos(x);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*g,h.y=e[w].y,h.z=e[w].x*H,s.push(h.x,h.y,h.z),p.x=E/t,p.y=w/(e.length-1),o.push(p.x,p.y);const R=c[3*w+0]*g,C=c[3*w+1],y=c[3*w+0]*H;u.push(R,C,y)}}for(let E=0;E<t;E++)for(let x=0;x<e.length-1;x++){const g=x+E*e.length,H=g,w=g+e.length,R=g+e.length+1,C=g+1;a.push(H,w,C),a.push(R,C,w)}this.setIndex(a),this.setAttribute("position",new _t(s,3)),this.setAttribute("uv",new _t(o,2)),this.setAttribute("normal",new _t(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new io(e.points,e.segments,e.phiStart,e.phiLength)}}class ro extends Ht{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);const a=[],s=[],o=[],c=[],u=new G,d=new je;s.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,p=3;h<=t;h++,p+=3){const m=n+h/t*r;u.x=e*Math.cos(m),u.y=e*Math.sin(m),s.push(u.x,u.y,u.z),o.push(0,0,1),d.x=(s[p]/e+1)/2,d.y=(s[p+1]/e+1)/2,c.push(d.x,d.y)}for(let h=1;h<=t;h++)a.push(h,h+1,0);this.setIndex(a),this.setAttribute("position",new _t(s,3)),this.setAttribute("normal",new _t(o,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ro(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ma extends Ht{constructor(e=1,t=1,n=1,r=32,a=1,s=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:c};const u=this;r=Math.floor(r),a=Math.floor(a);const d=[],h=[],p=[],m=[];let v=0;const _=[],f=n/2;let l=0;E(),s===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new _t(h,3)),this.setAttribute("normal",new _t(p,3)),this.setAttribute("uv",new _t(m,2));function E(){const g=new G,H=new G;let w=0;const R=(t-e)/n;for(let C=0;C<=a;C++){const y=[],M=C/a,I=M*(t-e)+e;for(let L=0;L<=r;L++){const P=L/r,V=P*c+o,j=Math.sin(V),Z=Math.cos(V);H.x=I*j,H.y=-M*n+f,H.z=I*Z,h.push(H.x,H.y,H.z),g.set(j,R,Z).normalize(),p.push(g.x,g.y,g.z),m.push(P,1-M),y.push(v++)}_.push(y)}for(let C=0;C<r;C++)for(let y=0;y<a;y++){const M=_[y][C],I=_[y+1][C],L=_[y+1][C+1],P=_[y][C+1];(e>0||y!==0)&&(d.push(M,I,P),w+=3),(t>0||y!==a-1)&&(d.push(I,L,P),w+=3)}u.addGroup(l,w,0),l+=w}function x(g){const H=v,w=new je,R=new G;let C=0;const y=g===!0?e:t,M=g===!0?1:-1;for(let L=1;L<=r;L++)h.push(0,f*M,0),p.push(0,M,0),m.push(.5,.5),v++;const I=v;for(let L=0;L<=r;L++){const V=L/r*c+o,j=Math.cos(V),Z=Math.sin(V);R.x=y*Z,R.y=f*M,R.z=y*j,h.push(R.x,R.y,R.z),p.push(0,M,0),w.x=j*.5+.5,w.y=Z*.5*M+.5,m.push(w.x,w.y),v++}for(let L=0;L<r;L++){const P=H+L,V=I+L;g===!0?d.push(V,V+1,P):d.push(V+1,V,P),C+=3}u.addGroup(l,C,g===!0?1:2),l+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ma(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Sa extends Ht{constructor(e=1,t=32,n=16,r=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:a,thetaStart:s,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(s+o,Math.PI);let u=0;const d=[],h=new G,p=new G,m=[],v=[],_=[],f=[];for(let l=0;l<=n;l++){const E=[],x=l/n;let g=0;l===0&&s===0?g=.5/t:l===n&&c===Math.PI&&(g=-.5/t);for(let H=0;H<=t;H++){const w=H/t;h.x=-e*Math.cos(r+w*a)*Math.sin(s+x*o),h.y=e*Math.cos(s+x*o),h.z=e*Math.sin(r+w*a)*Math.sin(s+x*o),v.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),f.push(w+g,1-x),E.push(u++)}d.push(E)}for(let l=0;l<n;l++)for(let E=0;E<t;E++){const x=d[l][E+1],g=d[l][E],H=d[l+1][E],w=d[l+1][E+1];(l!==0||s>0)&&m.push(x,g,w),(l!==n-1||c<Math.PI)&&m.push(g,H,w)}this.setIndex(m),this.setAttribute("position",new _t(v,3)),this.setAttribute("normal",new _t(_,3)),this.setAttribute("uv",new _t(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sa(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ao extends Ht{constructor(e=1,t=.4,n=12,r=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:a},n=Math.floor(n),r=Math.floor(r);const s=[],o=[],c=[],u=[],d=new G,h=new G,p=new G;for(let m=0;m<=n;m++)for(let v=0;v<=r;v++){const _=v/r*a,f=m/n*Math.PI*2;h.x=(e+t*Math.cos(f))*Math.cos(_),h.y=(e+t*Math.cos(f))*Math.sin(_),h.z=t*Math.sin(f),o.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(h,d).normalize(),c.push(p.x,p.y,p.z),u.push(v/r),u.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=r;v++){const _=(r+1)*m+v-1,f=(r+1)*(m-1)+v-1,l=(r+1)*(m-1)+v,E=(r+1)*m+v;s.push(_,f,E),s.push(f,l,E)}this.setIndex(s),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ao(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class xr extends nr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Wm extends no{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class pl extends Lt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $m extends pl{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ts=new gt,vc=new G,xc=new G;class Xm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new je(512,512),this.map=null,this.mapPass=null,this.matrix=new gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new je(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;vc.setFromMatrixPosition(e.matrixWorld),t.position.copy(vc),xc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(xc),t.updateMatrixWorld(),ts.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ts),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ts)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class qm extends Xm{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Mc extends pl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new qm}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qs}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qs);const Dt=Math.PI/180,Jr=.29,dn=.33,aa=.44,sa=.43,Yn=.18,ml=.09,Ws={heel:-.055,mid:.05,ball:.135,toe:.195},D=(i=0,e=0,t=0)=>new G(i,e,t),be=(i,e,t)=>i+(e-i)*t,Kn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),$i=i=>i*i*(3-2*i),Pt=(i,e,t)=>i.clone().lerp(e,t),Ct=(i,e)=>i.clone().add(e).multiplyScalar(.5),yt=i=>Math.sin(i*Dt),Qt=i=>Math.cos(i*Dt),Bt=(i,e)=>{const t=Qt(e),n=yt(e);return D(i.x,i.y*t-i.z*n,i.y*n+i.z*t)},_i=(i,e=0)=>D(e,-Qt(i),yt(i)),on=(i,e)=>{if(i<=e[0][0])return e[0][1];for(let t=1;t<e.length;t++)if(i<=e[t][0]){const[n,r]=e[t-1],[a,s]=e[t];return be(r,s,$i((i-n)/(a-n)))}return e[e.length-1][1]},Er=i=>Bt(D(0,1,0),i),Tr=i=>Bt(D(0,0,1),i),Ym=i=>Bt(D(0,-1,0),i);function gl(i,e,t,n=[0,0]){const r=i.clone().add(Bt(D(0,.06,0),e)).add(Bt(D(0,.44,0),t));return{top:r,L:r.clone().add(Bt(D(Yn,n[0],n[1]),t)),R:r.clone().add(Bt(D(-Yn,n[0],n[1]),t))}}const ar=(i,e,t)=>i.clone().sub(Bt(D(0,.44,0),t)).sub(Bt(D(0,.06,0),e)),pa=(i,e)=>Bt(D(0,.06,0),i).z+Bt(D(0,.44,0),e).z,Sc=new On,bc=new On,jm=D(1,0,0),Km=D(0,1,0);function _l(i,e){return Sc.setFromAxisAngle(Km,i*Dt),bc.setFromAxisAngle(jm,e*Dt),Sc.clone().multiply(bc)}function nt(i,e,t,n={}){const r=Math.sign(i)||1,a=(n.yaw||0)*r,s=n.pitch||0,o=_l(a,s),c=D(0,-.075,Ws[n.at||"mid"]).applyQuaternion(o);return{a:D(i,e,t).sub(c),yaw:a,pitch:s,pole:n.pole||D(yt(a),.1,Qt(a))}}function Ut(i,e,t,n,r={}){const s=i.clone().add(D(ml*e,0,0)).clone().addScaledVector(_i(t,yt(r.abd||0)*e).normalize(),aa),o=t-n;return{a:s.clone().addScaledVector(_i(o,yt(r.abd||0)*e*.3).normalize(),sa),yaw:0,pitch:-o+(r.pl||0),pole:_i(t+90)}}const qe=i=>({L:i("L",1),R:i("R",-1)}),hn=(i=.12,e=8,t=0)=>({L:nt(i,0,t,{yaw:e}),R:nt(-i,0,t,{yaw:e})}),ba=(i=.5,e=.2)=>({L:nt(e,0,i,{yaw:6,pole:D(0,.6,1)}),R:nt(-e,0,i,{yaw:6,pole:D(0,.6,1)})}),vl=(i,e,t,n=0,r=.04)=>({h:i[e].clone().add(D(r*t,-.6,n)),pole:D(.2*t,0,-1)}),$s=(i,e,t)=>Math.exp(-(((i-e)/t)**2)),sr=(i,e,t=0)=>new xr({color:i,roughness:e,metalness:t}),an=sr(14275529,.55),Zm=sr(12761774,.6),xe=sr(3422012,.55,.2),St=sr(2303272,.8),vt=sr(11186360,.3,.8),Qi=sr(2764082,.75),Zn=i=>(i.castShadow=!0,i.receiveShadow=!0,i),Et=()=>new vr,wn=(i,e=Zm)=>Zn(new Tt(new Sa(i,18,14),e)),re=(i,e,t,n=xe,r=0,a=0,s=0)=>{const o=Zn(new Tt(new ir(i,e,t),n));return o.position.set(r,a,s),o},Mt=(i,e,t=xe,n)=>{const r=Zn(new Tt(new Ma(i,i,e,24),t));return n==="x"&&(r.rotation.z=Math.PI/2),n==="z"&&(r.rotation.x=Math.PI/2),r};function Si(i,e,t,n=.34,r=.06,a=St){const s=re(n,t,r,a);return s.position.copy(i),s.rotation.x=e*Math.PI/180,s}function yc(i=2,e=.225,t=!0){const n=Et();if(n.add(Mt(.015,i,vt,"x")),t)for(const r of[1,-1]){const a=Mt(e,.07,Qi,"x");a.position.x=r*(i/2-.22),n.add(a);const s=Mt(e*.8,.05,Qi,"x");s.position.x=r*(i/2-.29),n.add(s);const o=Mt(.03,.05,vt,"x");o.position.x=r*(i/2-.34),n.add(o)}return n}function Jm(){const i=Et();i.add(Mt(.016,.14,vt,"x"));for(const e of[1,-1]){const t=Mt(.055,.075,Qi,"x");t.position.x=e*.105,i.add(t)}return i}function Qm(){const i=Et(),e=wn(.1,Qi);e.position.y=-.13,i.add(e);const t=Zn(new Tt(new ao(.055,.012,8,20),vt));return t.position.y=-.03,i.add(t),i}function xl(i,e,t=.12){i(re(.14,e.y+.15,.14,xe,e.x,(e.y+.15)/2,e.z+t));const n=Mt(.05,.04,vt,"x");n.position.copy(e),i(n),i(re(.5,.03,.4,xe,e.x,.015,e.z+t))}function Ar(i,e,t,n=.44,r=0,a=.3){i(re(a,.07,t-e,St,r,n-.035,(e+t)/2));for(const s of[e+.15,t-.15])i(re(.06,n-.07,.06,xe,r,(n-.07)/2,s)),i(re(.45,.03,.08,xe,r,.015,s))}function e0(i,e=.45,t=.08,n){i(re(.36,.06,.42,St,0,e-.03,t)),i(re(.06,e-.06,.06,xe,0,(e-.06)/2,t)),i(re(.5,.03,.5,xe,0,.015,t)),n&&(i(Si(n.at,n.pitch,.78)),i(re(.06,n.at.y,.06,xe,0,n.at.y/2,n.at.z-.08)))}function Ml(i,e=2.15){const t=Mt(.02,1.3,vt,"x");t.position.set(0,e,0),i(t);for(const n of[1,-1])i(re(.07,e+.05,.07,xe,.65*n,(e+.05)/2,0)),i(re(.08,.03,.6,xe,.65*n,.015,0))}function Ec(i,e){const t=new Ht;t.setAttribute("position",new un(new Float32Array(e*6),3));const n=new Vm(t,new no({color:9080726}));return n.frustumCulled=!1,i(n),r=>{const a=t.attributes.position.array;r.forEach((s,o)=>{a[o*3]=s.x,a[o*3+1]=s.y,a[o*3+2]=s.z}),t.attributes.position.needsUpdate=!0}}function Tc(i){const e=document.createElement("canvas");e.width=64,e.height=256;const t=e.getContext("2d");if(t.fillStyle=i?"#8d8a84":"#1d1f22",t.fillRect(0,0,64,256),t.fillStyle=i?"#f2efe8":"#34373c",i)t.fillRect(28,0,8,128);else for(let r=0;r<256;r+=32)t.fillRect(0,r,64,6);const n=new Gm(e);return n.wrapS=n.wrapT=la,n}const tt=(i,e,t,n)=>({t:i,d:e,az:t,el:n}),Un=(i,e,t)=>[be(i[0],e[0],t),be(i[1],e[1],t)];function so(i){const e=i.angle||0,t=!e,n=t?-90:-88+e,r=n+6,a=i.tool==="db",s=t?D(0,.56,.12):D(0,.56,.04),o=Tr(n),c=Ym(n);return{cam:t?tt([0,.7,-.25],3.3,52,30):tt([0,.9,-.15],3.2,60,18),track:a?"L":"bar",bar:a?void 0:"bar",db:a?{axis:"x"}:void 0,ef:u=>.3+.7*u**1.4,con:-1,at:u=>({root:s,pp:r,th:n,th2:t?-6:0,head:t?6:8,scap:[-.01,-.035],hands:d=>{const h=_=>D(.6*_,0,0).addScaledVector(c,.65).addScaledVector(o,-.55);if(a)return qe((_,f)=>{const l=D(.11*f,d[_].y+.56,d[_].z+.03),E=d[_].clone().add(D(.14*f,0,0)).addScaledVector(o,t?.06:.05).addScaledVector(c,t?.11:.15);return{h:Pt(l,E,u),pole:h(f)}});const p=D(0,d.m.y+.555,d.m.z+.025),m=d.m.clone().addScaledVector(o,.135).addScaledVector(c,t?.11:.06),v=Pt(p,m,u);return{bar:v,...qe((_,f)=>({h:v.clone().setX(.41*f),pole:h(f)}))}},legs:t?{L:nt(.27,0,.66,{yaw:12,pole:D(.25,1,.2)}),R:nt(-.27,0,.66,{yaw:12,pole:D(-.25,1,.2)})}:ba(.52)}),setup(u,d){if(t){if(Ar(u,-.98,.32,.44),!a)for(const h of[1,-1])u(re(.06,1.15,.06,xe,.56*h,.575,-.5)),u(re(.08,.03,.12,vt,.56*h,1.05,-.46))}else{u(re(.34,.06,.42,St,0,.45,.08)),u(re(.06,.42,.06,xe,0,.21,.08));const h=d.root.clone().addScaledVector(Er(n),.42).addScaledVector(o,-.155);u(Si(h,n,.9)),u(re(.06,h.y,.06,xe,0,h.y/2,h.z-.1)),u(re(.5,.03,.6,xe,0,.015,-.15))}}}}function t0(){const i=so({tool:"db",angle:0}),e=i.at(0);return{...i,db:{axis:"z"},track:"L",ef:t=>.25+.75*t**1.2,at:t=>({...e,hands:n=>qe((r,a)=>{const s=be(4,78,t);return{h:D(n[r].x+a*.57*yt(s),n[r].y+.57*Qt(s),n[r].z+.03),pole:Pt(D(a,-.2,.1),D(.2*a,-1,.2),t)}})})}}function n0(){const i=D(0,.55,0),e=-10;return{cam:tt([0,1,.2],3.3,62,16),track:"L",ef:t=>.3+.7*t**1.3,con:-1,at:t=>({root:i,pp:-6,th:e,head:0,scap:Un([0,.03],[0,-.04],t),hands:n=>qe((r,a)=>({h:Pt(D(.2*a,n[r].y-.04,n[r].z+.55),D(.26*a,n[r].y-.04,n[r].z+.07),t),pole:D(.9*a,-.5,-.3)})),legs:ba(.48)}),setup(t,n){e0(t,.45,.08,{pitch:e,at:n.root.clone().addScaledVector(Er(e),.38).addScaledVector(Tr(e),-.15)});for(const r of[1,-1])t(re(.07,1.45,.07,xe,.48*r,.725,-.4));t(re(1.03,.07,.07,xe,0,1.45,-.4))},dyn(t){const n=[Mt(.018,.16,vt),Mt(.018,.16,vt)],r=[re(.05,.05,.05,xe),re(.05,.05,.05,xe)];return n.forEach(t),r.forEach(t),(a,s,o)=>["L","R"].forEach((c,u)=>{const d=o(c,"H");n[u].position.copy(d);const h=D(.48*(u?-1:1),1.3,-.4),p=d.clone().sub(h);r[u].position.copy(Ct(d,h)),r[u].scale.set(1,1,p.length()/.05),r[u].lookAt(d)})}}}function i0(){return{cam:tt([0,.35,0],3.1,72,18),track:"top",ef:i=>.3+.7*i**1.3,con:-1,at:i=>{const e=be(.6,.17,i),t=D(0,e,be(.34,.39,i)),n=Math.asin(Kn((e-.095)/1.37,-1,1))/Dt,r=90-n,a=ar(t,r,r);return{root:a,pp:r,th:r,head:-10,top:t,hands:s=>qe((o,c)=>({h:D(.27*c,.045,.34),pole:D(.6*c,.4,-1)})),legs:{L:Ut(a,1,-r,0,{abd:2}),R:Ut(a,-1,-r,0,{abd:2})}}},setup(i){i(re(.8,.012,1.9,St,0,.006,-.3))}}}function r0(){return{cam:tt([0,1.05,0],3.8,72,10),track:"top",ef:i=>.3+.7*i**1.3,con:-1,at:i=>{const e=be(10,26,i),t=Pt(D(0,1.13+.605,-.03),D(0,1.13+.34,.11),i),n=ar(t,e,e);return{root:n,pp:e,th:e,head:0,top:t,scap:Un([-.02,0],[.03,.02],i),hands:()=>qe((r,a)=>({h:D(.265*a,1.13,.02),pole:D(.25*a,0,-1)})),legs:{L:Ut(n,1,18,85,{pl:10}),R:Ut(n,-1,18,85,{pl:10})}}},setup(i){for(const e of[1,-1])i(re(.05,.05,.95,vt,.265*e,1.085,0)),i(re(.06,1.08,.06,xe,.265*e,.54,.44)),i(re(.06,1.08,.06,xe,.265*e,.54,-.44))}}}function a0(i){if(i.tool==="bar")return{cam:tt([0,1.15,0],3.4,40,10),track:"bar",bar:"bar",ef:t=>.35+.65*$s(t,.2,.35),con:1,at:t=>({root:D(0,.925,-.01),pp:2,th:3,head:be(-6,0,t),scap:[be(0,.03,t),0],hands:n=>{const r=D(0,be(n.m.y+.05,n.m.y+.58,t),n.m.z+be(.11,0,t)+.05*Math.sin(Math.PI*t));return{bar:r,...qe((a,s)=>({h:r.clone().setX(.27*s),pole:D(.5*s,-1,.45)}))}},legs:hn(.15,10)})};const e=i.tool==="machine";return{cam:tt([0,1.1,0],3.2,32,12),track:"L",db:e?void 0:{axis:"x"},ef:t=>.35+.65*$s(t,.2,.35),con:1,at:t=>({root:D(0,.55,0),pp:-4,th:-6,head:0,scap:[be(0,.03,t),0],hands:n=>qe((r,a)=>({h:Pt(D(.31*a,n[r].y+.07,n[r].z+.06),D(.13*a,n[r].y+.565,n[r].z+.03),t),pole:D(a,-1,.3)})),legs:ba(.5)}),setup(t){if(t(re(.36,.06,.42,St,0,.44,.08)),t(re(.06,.42,.06,xe,0,.21,.08)),t(Si(D(0,.86,-.16),-6,.72)),t(re(.06,.86,.06,xe,0,.43,-.24)),t(re(.5,.03,.5,xe,0,.015,-.05)),e){for(const n of[1,-1])t(re(.07,1.9,.07,xe,.55*n,.95,-.2));t(re(1.17,.07,.07,xe,0,1.9,-.2))}},dyn:e?t=>{const n=[Mt(.02,.17,vt,"x"),Mt(.02,.17,vt,"x")],r=[re(.05,.05,.05,xe),re(.05,.05,.05,xe)];return n.forEach(t),r.forEach(t),(a,s,o)=>["L","R"].forEach((c,u)=>{const d=o(c,"H");n[u].position.copy(d);const h=D(.55*(u?-1:1),1.2,-.2),p=d.clone().sub(h);r[u].position.copy(Ct(d,h)),r[u].scale.set(1,1,p.length()/.05),r[u].lookAt(d)})}:void 0}}function s0(i){return i.dir==="rear"?{cam:tt([0,.95,0],3.2,160,34),track:"L",db:{axis:"z"},ef:e=>.2+.8*yt(be(6,78,e)),con:1,at:e=>{const r=D(0,.87,.03-pa(62,66)),a=be(6,78,e);return{root:r,pp:62,th:66,head:-66*.4,scap:[0,be(.03,-.04,e)],hands:s=>qe((o,c)=>({h:s[o].clone().addScaledVector(D(c*yt(a),-Qt(a),0),.6),pole:D(.1*c,1,-.3)})),legs:hn(.13,8)}}}:i.dir==="front"?{cam:tt([0,1.1,0],3.2,70,10),track:"L",db:{axis:"x"},ef:e=>.2+.8*yt(be(8,90,e)),con:1,at:e=>{const t=be(8,90,e);return{root:D(0,.925,-.02),pp:4,th:3,hands:n=>qe((r,a)=>({h:n[r].clone().addScaledVector(D(-.06*a,-Qt(t),yt(t)).normalize(),.61),pole:D(a,-.3,0)})),legs:hn(.12)}}}:{cam:tt([0,1.1,0],3.2,18,10),track:"L",db:{axis:"z"},ef:e=>.2+.8*yt(be(12,86,e)),con:1,at:e=>{const t=be(12,86,e),n=Qt(25),r=yt(25);return{root:D(0,.925,-.02),pp:8,th:9,scap:[be(0,.015,e),0],hands:a=>qe((s,o)=>({h:a[s].clone().addScaledVector(D(o*yt(t)*n,-Qt(t),yt(t)*r),.61),pole:Pt(D(.4*o,.1,-1),D(.15*o,1,-.25),e)})),legs:hn(.12)}}}}function o0(){const i=D(0,1.58,1);return{cam:tt([0,1.3,.3],3.3,145,16),track:"L",anchor:i,handle:"rope",ef:e=>.3+.7*e,con:1,at:e=>({root:D(0,.93,-.02),pp:-3,th:-4,scap:Un([0,.03],[.01,-.05],e),hands:t=>qe((n,r)=>({h:Pt(D(.07*r,t[n].y+.02,t[n].z+.52),D(.21*r,t[n].y+.17,t[n].z+.02),e),pole:Pt(D(.6*r,-.6,-.4),D(r,-.15,-.4),e)})),legs:{L:nt(.15,0,.06,{yaw:8}),R:nt(-.15,0,-.06,{yaw:8})}}),setup(e){xl(e,i)}}}function c0(i){const e=i.grip==="close",t=D(0,2.45,.12);return{cam:tt([0,1.25,0],3.5,150,14),track:"bar",anchor:t,handle:e?"v":"bar",ef:n=>.35+.65*n,con:1,at:n=>({root:D(0,.55,0),pp:be(-4,-14,n),th:be(-8,-22,n),head:be(10,4,n),scap:Un([.045,.03],[-.03,-.04],n),hands:r=>{const a=D(0,r.m.y+(e?.58:.53),r.m.z+(e?.08:.05)),s=e?D(0,r.m.y-.06,r.m.z+.18):D(0,r.m.y+.03,r.m.z+.15),o=Pt(a,s,n);return{bar:o,...qe((c,u)=>({h:o.clone().setX((e?.065:.41)*u),pole:e?D(.35*u,-1,-.5):D(u,-1,-.35)}))}},legs:ba(.46,.16)}),setup(n){n(re(.36,.06,.42,St,0,.44,.06)),n(re(.06,.42,.06,xe,0,.21,.06)),n(re(.38,.08,.1,St,0,.75,.3)),n(re(.14,t.y+.1,.14,xe,0,(t.y+.1)/2,.78)),n(re(.1,.08,.72,xe,0,t.y+.06,.42)),n(re(.6,.03,.6,xe,0,.015,.78));const r=Mt(.05,.04,vt,"x");r.position.copy(t),n(r)}}}function l0(){return{cam:tt([0,1.5,0],3.8,150,10),track:"top",ef:i=>.5+.5*i,con:1,at:i=>{const e=be(-4,-14,i),t=D(0,be(2.15-.58,2.15-.1,i),be(-.02,-.05,i)),n=ar(t,e,e);return{root:n,pp:e,th:e,head:be(0,12,i),top:t,scap:Un([.05,.02],[-.03,-.03],i),hands:()=>qe((r,a)=>({h:D(.4*a,2.15,0),pole:D(a,-1,-.4)})),legs:{L:Ut(n,1,be(5,15,i),be(40,60,i),{pl:20}),R:Ut(n,-1,be(5,15,i),be(40,60,i),{pl:20})}}},setup(i){Ml(i)}}}function u0(i){if(i.style==="one")return{cam:tt([0,.8,.1],3.1,-120,30),track:"R",db:{axis:"z",side:"R"},ef:()=>.25,efR:e=>.3+.7*e,con:1,at:e=>{const t=D(.02,.9,0);return{root:t,pp:78,th:82,head:-30,scapR:Un([0,.04],[.01,-.05],e),hands:a=>({L:{h:D(a.L.x+.01,.455,a.L.z+.03),pole:D(.3,0,-1)},R:{h:Pt(a.R.clone().add(D(-.02,-.6,.03)),a.R.clone().add(D(-.04,-.17,-.27)),e),pole:Pt(D(-.3,0,-1),D(-.45,.6,-1),e)}}),legs:{L:Ut(t,1,-3,90,{abd:4,pl:20}),R:nt(-.25,0,.1,{yaw:12})}}},setup(e,t){const n=t.wp("L","K"),r=t.wp("L","H"),a=Math.min(n.y-.055,r.y-.045);Ar(e,Math.min(n.z,r.z)-.52,Math.max(n.z,r.z)+.16,a,(n.x+r.x)/2)}};if(i.style==="bent")return{cam:tt([0,.9,0],3.2,112,14),track:"bar",bar:"bar",ef:e=>.3+.7*e,con:1,at:e=>({root:D(0,.87,.04-pa(48,48)),pp:48,th:48,head:-48*.45,scap:Un([0,.04],[.01,-.05],e),hands:r=>{const a=qe((s,o)=>({h:Pt(D(.25*o,r[s].y-.6,r[s].z),D(.25*o,r[s].y-.27,r[s].z-.1),e),pole:D(.3*o,.3,-1)}));return a.bar=Ct(a.L.h,a.R.h),a},legs:hn(.13,8)})};if(i.style==="cable"){const e=D(0,.42,1.05);return{cam:tt([0,.7,.3],3.4,75,18),track:"bar",anchor:e,handle:"v",ef:t=>.3+.7*t,con:1,at:t=>{const n=be(14,-6,t);return{root:D(0,.47,0),pp:n-4,th:n,head:-n*.3,scap:Un([0,.05],[0,-.05],t),hands:r=>{const a=qe((s,o)=>({h:Pt(D(.07*o,r[s].y-.04,r[s].z+.52),D(.09*o,r[s].y-.24,r[s].z+.08),t),pole:D(.3*o,-.2,-1)}));return a.bar=Ct(a.L.h,a.R.h),a},legs:{L:nt(.13,.12,.68,{pitch:-38,pole:D(0,.8,1)}),R:nt(-.13,.12,.68,{pitch:-38,pole:D(0,.8,1)})}}},setup(t){t(re(.32,.06,1.25,St,0,.41,-.12)),t(re(.5,.38,.1,xe,0,.19,-.5)),t(re(.5,.38,.1,xe,0,.19,.4)),t(Si(D(0,.17,.76),52,.3,.5,.04,xe)),t(re(.18,.9,.18,xe,0,.45,1.2)),t(re(.6,.03,2.3,xe,0,.015,.3));const n=Mt(.05,.04,vt,"x");n.position.copy(e),t(n)}}}return{cam:tt([0,.9,.15],3.1,125,28),track:"R",db:{axis:"z"},ef:e=>.3+.7*e,con:1,at:e=>({root:D(0,.86,-.1),pp:38,th:46,head:-8,scap:Un([-.01,.045],[.01,-.045],e),hands:t=>qe((n,r)=>({h:Pt(t[n].clone().add(D(.02*r,-.6,.03)),t[n].clone().add(D(.07*r,-.2,-.24)),e),pole:Pt(D(.3*r,0,-1),D(.45*r,.5,-1),e)})),legs:hn(.14,6,-.13)}),setup(e,t){const r=t.top.clone().addScaledVector(Er(46),-.2).addScaledVector(Tr(46),.155);e(Si(r,46,.72,.34,.07)),e(re(.06,r.y,.06,xe,0,r.y/2,r.z+.08)),e(re(.5,.03,.55,xe,0,.015,r.z+.1))}}}function d0(i){const e=i.tool==="ez";return{cam:tt([0,1.05,0],3,62,10),track:e?"bar":"L",bar:e?"ez":void 0,db:e?void 0:{axis:i.tool==="hammer"?"fa":"x"},ef:t=>.2+.8*yt(be(12,138,t)),con:1,at:t=>{const n=be(12,138,t);return{root:D(0,.925,-.01),pp:2,th:2,hands:r=>{const a=qe((s,o)=>{const u=r[s].clone().add(D(-.02*o,-.285,be(.03,.06,t))).add(D(0,-dn*Qt(n),dn*yt(n)));return u.x=(e?.15:.19)*o,{h:u,pole:D(.1*o,-.2,-1)}});return a.bar=Ct(a.L.h,a.R.h),a},legs:hn(.13)}}}}function h0(i){const e=D(0,2.05,.4),t=!!i.rope;return{cam:tt([0,1.1,.15],3.2,72,12),track:"L",anchor:e,handle:t?"rope":"bar",ef:n=>.35+.6*n,con:1,at:n=>{const r=be(100,2,n),a=t?be(.02,.1,n):0;return{root:D(0,.915,-.04),pp:14,th:14,hands:s=>{const o=qe((c,u)=>{const h=s[c].clone().add(D(-.03*u,-.285,.06)).add(D(a*u,-dn*Qt(r),dn*yt(r)));return t||(h.x=.13*u),{h,pole:D(.1*u,-.3,-1)}});return o.bar=Ct(o.L.h,o.R.h),o},legs:hn(.13,6)}},setup(n){xl(n,e)}}}function f0(){return{cam:tt([0,1.3,0],3.2,70,10),track:"L",db:{axis:"y",side:"mid"},ef:i=>.35+.65*(1-i)**1.2,con:1,at:i=>{const e=be(150,8,i);return{root:D(0,.925,0),pp:2,th:2,head:6,scap:[.03,0],hands:t=>{const n=qe((r,a)=>{const o=t[r].clone().add(D(-.07*a,.275,.03)).add(D(0,dn*Qt(e),-dn*yt(e)));return o.x=.035*a,{h:o,pole:D(.2*a,1,.5)}});return n.bar=Ct(n.L.h,n.R.h),n},legs:hn(.14)}}}}function p0(){const i=so({tool:"bar",angle:0}),e=i.at(0);return{...i,bar:"ez",track:"bar",ef:t=>.3+.7*t,con:-1,setup:t=>Ar(t,-.98,.32,.44),at:t=>{const n=be(5,115,t);return{...e,hands:r=>{const a=qe((s,o)=>{const u=r[s].clone().add(D(-.04*o,.27,-.07)).add(D(0,dn*Qt(n),-dn*yt(n)));return u.x=.12*o,{h:u,pole:D(0,1,.6)}});return a.bar=Ct(a.L.h,a.R.h),a}}}}}function m0(i){const e=i.tool||"bar",t=e==="goblet",n=e==="smith",r=n?.1:0;return{cam:tt([0,.95,0],3.3,62,12),track:"bar",bar:t?void 0:"bar",db:t?{axis:"y",side:"mid"}:void 0,ef:a=>.25+.75*a**1.3,con:-1,at:a=>{const s=on(a,[[0,t?3:5],[1,t?24:n?30:42]]),o=s*.85,c=on(a,[[0,.925],[1,.47]]),u=Bt(t?D(0,-.16,.2):D(0,.03,-.075),s),d=D(0,c,-(Bt(D(0,.06,0),o).z+Bt(D(0,.44,0),s).z+u.z)+(t?.02:0)),h=gl(d,o,s).top.add(u);return{root:d,pp:o,th:s,head:-s*.5,scap:[-.01,t?.02:-.02],hands:()=>({bar:h,...qe((p,m)=>t?{h:h.clone().add(D(.05*m,.06,-.03)),pole:D(.6*m,-1,.2)}:{h:h.clone().setX(.44*m),pole:D(.3*m,-1,-.45)})}),legs:{L:nt(t?.19:.17,0,r,{yaw:t?25:22}),R:nt(t?-.19:-.17,0,r,{yaw:t?25:22})}}},setup:n?a=>{for(const s of[1,-1])a(re(.08,2.2,.08,xe,.62*s,1.1,0)),a(re(.1,.03,.5,xe,.62*s,.015,0));a(re(1.32,.08,.08,xe,0,2.2,0))}:void 0}}function g0(){const i=D(0,.55,0),e=-58,t=D(0,.707,.707),n=r=>i.clone().add(D(0,.06,0)).addScaledVector(t,be(.76,.4,r));return{cam:tt([0,.75,.4],3.4,75,15),track:"ankle",ef:r=>.3+.7*r,con:-1,at:r=>{const a=n(r);return{root:i,pp:-40,th:e,head:20,hands:()=>qe((s,o)=>({h:D(.3*o,i.y+.02,i.z+.1),pole:D(o,0,-1)})),legs:{L:nt(.13,a.y,a.z,{pitch:-135,pole:D(0,1,-.4)}),R:nt(-.13,a.y,a.z,{pitch:-135,pole:D(0,1,-.4)})}}},setup(r,a){r(re(.4,.4,.5,xe,0,.25,0)),r(re(.38,.06,.44,St,0,.48,.02)),r(Si(a.root.clone().addScaledVector(Er(e),.38).addScaledVector(Tr(e),-.15),e,.8));for(const s of[1,-1]){const o=re(.06,.06,1.6,vt);o.position.set(.38*s,.55+.5,.62+.4),o.rotation.x=-45*Dt,r(o)}r(re(1,.03,2,xe,0,.015,.6))},dyn(r){const a=re(.6,.6,.04,xe);return a.rotation.x=-45*Dt,r(a),s=>{const o=s.legs.L.a;a.position.copy(D(0,o.y,o.z).addScaledVector(t,.1))}}}}function _0(i){const e=i.rear==="bench";return{cam:tt([0,.8,0],3.3,82,12),track:"root",db:{axis:"z"},ef:t=>.25+.75*t**1.2,con:-1,at:t=>({root:e?D(0,on(t,[[0,.82],[1,.5]]),-.08):D(0,on(t,[[0,.86],[1,.53]]),be(-.03,0,t)),pp:3,th:5,hands:r=>qe((a,s)=>vl(r,a,s,.01,.05)),legs:e?{L:nt(.11,0,.28,{yaw:4,pole:D(0,.1,1)}),R:nt(-.11,.44,-.66,{at:"toe",pitch:be(55,68,t),pole:D(0,-.3,1)})}:{L:nt(.11,0,.37,{yaw:4,pole:D(0,.1,1)}),R:nt(-.11,0,-.42,{at:"toe",pitch:be(42,62,t),pole:D(0,-.3,1)})}}),setup:e?t=>Ar(t,-.98,-.5,.44,-.08):void 0}}function oo(i,e){i(re(.4,.06,.48,St,0,.49,.12)),i(re(.08,.46,.08,xe,0,.23,.12)),i(Si(D(0,.92,-.2),-12,.7,.36)),i(re(.6,.03,.7,xe,0,.015,.15));for(const t of[1,-1]){const n=Mt(.018,.16,vt,"z");n.position.set(.27*t,.52,.12),i(n)}}function Sl(i,e){const t=Mt(.05,.36,St,"x");return i(t),(n,r,a)=>{const s=a("L","A"),o=a("L","K"),c=s.clone().sub(o).normalize();let u=D(0,-c.z,c.y);u.z<0&&u.negate(),e&&u.negate(),t.position.copy(s).addScaledVector(c,-.05).addScaledVector(u,.075),t.position.x=0}}function bl(){return{cam:tt([0,.75,.15],2.9,75,14),track:"ankle",ef:i=>.3+.7*i,con:1,at:i=>{const e=D(0,.58,0),t=on(i,[[0,88],[1,4]]);return{root:e,pp:-12,th:-12,head:0,hands:()=>qe((n,r)=>({h:D(.27*r,.52,.12),pole:D(.6*r,0,-1)})),legs:{L:Ut(e,1,90,t,{abd:3}),R:Ut(e,-1,90,t,{abd:3})}}},setup(i,e){oo(i);const t=Mt(.04,.06,vt,"x");t.position.set(.26,.58,.44),i(t),i(re(.08,.58,.08,xe,.3,.29,.44))},dyn:i=>Sl(i,!1)}}function v0(){return{...bl(),ef:i=>.3+.7*i,con:1,at:i=>{const e=D(0,.58,0),t=on(i,[[0,6],[1,96]]);return{root:e,pp:-12,th:-12,head:0,hands:()=>qe((n,r)=>({h:D(.27*r,.52,.12),pole:D(.6*r,0,-1)})),legs:{L:Ut(e,1,90,t,{abd:3}),R:Ut(e,-1,90,t,{abd:3})}}},setup(i,e){oo(i),i(re(.38,.07,.12,St,0,.66,.34));const t=Mt(.04,.06,vt,"x");t.position.set(.26,.58,.44),i(t),i(re(.08,.58,.08,xe,.3,.29,.44))},dyn:i=>Sl(i,!0)}}function x0(){return{cam:tt([0,.7,.1],3,40,24),track:"ankle",ef:i=>.3+.7*i,con:1,at:i=>{const e=D(0,.55,0),t=be(6,36,i);return{root:e,pp:-12,th:-12,head:0,hands:()=>qe((n,r)=>({h:D(.27*r,.5,.12),pole:D(.6*r,0,-1)})),legs:{L:Ut(e,1,88,90,{abd:t}),R:Ut(e,-1,88,90,{abd:t})}}},setup:oo,dyn(i){const e=[re(.06,.2,.3,St),re(.06,.2,.3,St)];return e.forEach(i),(t,n,r)=>["L","R"].forEach((a,s)=>{const o=r(a,"K");e[s].position.copy(o).add(D((s?-1:1)*.09,0,-.08))})}}}function M0(i){if(i.style==="deadlift")return{cam:tt([0,.75,0],3.3,112,14),track:"bar",bar:"floor",ef:t=>.35+.65*(1-t)**.8,con:1,at:t=>{const n=on(t,[[0,64],[.55,48],[1,1]]),r=on(t,[[0,.64],[.55,.79],[1,.93]]);return{root:D(0,r,.02-pa(n,n)),pp:n,th:n,head:-n*.45,scap:[0,on(t,[[0,.03],[.6,.02],[1,-.02]])],hands:s=>{const o=qe((c,u)=>({h:D(.25*u,Math.max(.225,s[c].y-.62),s[c].z),pole:D(.2*u,0,-1)}));return o.bar=Ct(o.L.h,o.R.h),o},legs:hn(.13,8)}}};const e=i.tool==="db";return{cam:tt([0,.85,0],3.2,115,14),track:e?"L":"bar",bar:e?void 0:"bar",db:e?{axis:"x"}:void 0,ef:(t,n)=>.2+.8*yt(n.th),con:-1,at:t=>{const n=on(t,[[0,3],[1,e?70:74]]),r=n*.95;return{root:D(0,on(t,[[0,.925],[1,.87]]),.03-pa(r,n)),pp:r,th:n,head:-n*.4,scap:[0,be(0,.025,t)],hands:s=>{const o=qe((c,u)=>({h:D((e?.19:.23)*u,s[c].y-.615,s[c].z+.005),pole:D(.2*u,0,-1)}));return o.bar=Ct(o.L.h,o.R.h),o},legs:hn(.12,6)}}}}function S0(){const i=D(0,.5,-.42);return{cam:tt([0,.45,0],3.2,78,18),track:"bar",bar:"bar",ef:e=>.3+.7*e,con:1,at:e=>{const t=be(.24,.53,e),n=-Math.acos(Kn((i.y-t)/.5,-1,1))/Dt,r=ar(i,n,n),a=r.clone().addScaledVector(Tr(n),.14).addScaledVector(Er(n),.02);return{root:r,pp:n,th:n,head:22,top:i,hands:()=>({bar:a,...qe((s,o)=>({h:a.clone().setX(.32*o),pole:D(o,.3,0)}))}),legs:{L:nt(.15,0,.56,{yaw:8,pole:D(.1,1,.3)}),R:nt(-.15,0,.56,{yaw:8,pole:D(-.1,1,.3)})}}},setup(e){Ar(e,-.98,-.32,.43)}}}function b0(){return{cam:tt([0,.9,0],3.2,108,12),track:"kb",kb:!0,ef:i=>.25+.75*$s(i,.3,.25),con:1,at:i=>{const e=$i(Kn(i/.62)),t=$i(Kn((i-.12)/.88)),n=be(58,-3,e),r=be(-30,88,t);return{root:D(0,be(.8,.932,e),be(-.2,0,e)),pp:n,th:n,head:-n*.35,al:r,hands:s=>qe((o,c)=>{const u=s[o].clone().addScaledVector(_i(r),.615);return u.x=.045*c,{h:u,pole:D(.3*c,0,-1)}}),legs:{L:nt(.2,0,0,{yaw:16}),R:nt(-.2,0,0,{yaw:16})}}}}}function y0(i){return i.mode==="seated"?{cam:tt([0,.45,.2],2.7,75,10),track:"heel",ef:e=>.3+.7*e,con:1,at:e=>{const t=be(-14,30,e);return{root:D(0,.5,0),pp:-4,th:-4,head:0,hands:()=>qe((n,r)=>({h:D(.13*r,.6,.38),pole:D(r,0,-1)})),legs:{L:nt(.11,.06,.46,{at:"ball",pitch:t,pole:D(0,1,.4)}),R:nt(-.11,.06,.46,{at:"ball",pitch:t,pole:D(0,1,.4)})}}},setup(e){e(re(.36,.06,.4,St,0,.42,0)),e(re(.06,.4,.06,xe,0,.2,0)),e(re(.5,.06,.22,xe,0,.03,.5)),e(re(.08,.7,.08,xe,.3,.35,.45))},dyn(e){const t=re(.42,.08,.14,St);return e(t),(n,r,a)=>{t.position.copy(Ct(a("L","K"),a("R","K"))).add(D(0,.085,-.04))}}}:{cam:tt([0,.6,0],2.6,70,6),track:"heel",db:{axis:"z"},ef:e=>.3+.7*e,con:1,at:e=>{const t=be(-16,32,e),n=nt(.11,.1,0,{at:"ball",pitch:t}),r=nt(-.11,.1,0,{at:"ball",pitch:t});return{root:D(0,n.a.y+.864,n.a.z-.01),pp:2,th:2,hands:a=>qe((s,o)=>vl(a,s,o,0,.05)),legs:{L:n,R:r}}},setup(e){e(re(.6,.1,.34,xe,0,.05,.13))}}}function E0(){return{cam:tt([0,.3,0],2.9,90,16),track:null,ef:()=>.72,con:1,at:i=>{const e=83+i*1.2,t=D(0,.355,.45),n=ar(t,e,e);return{root:n,pp:e,th:e,head:-8,hands:r=>qe((a,s)=>({h:D(.12*s,.045,r[a].z+.31),pole:D(.1*s,-1,-.1)})),legs:{L:Ut(n,1,-e,0,{abd:2}),R:Ut(n,-1,-e,0,{abd:2})}}},setup(i){i(re(.7,.012,1.8,St,0,.006,-.2))}}}function T0(){return{cam:tt([0,.25,0],2.8,75,20),track:null,ef:i=>.3+.7*i,con:1,at:i=>({root:D(0,.12,0),pp:-92,th:be(-91,-84,i),th2:be(0,32,i),head:be(0,26,i),hands:e=>({L:{h:e.R.clone().add(D(0,.1,.06)),pole:D(.6,-.2,.5)},R:{h:e.L.clone().add(D(0,.12,.08)),pole:D(-.6,-.2,.5)}}),legs:{L:nt(.12,0,.42,{yaw:6,pole:D(.1,1,.2)}),R:nt(-.12,0,.42,{yaw:6,pole:D(-.1,1,.2)})}}),setup(i){i(re(.7,.012,1.8,St,0,.006,-.3))}}}function A0(){return{cam:tt([0,1.3,0],3.7,125,8),track:"ankle",ef:i=>.3+.7*i,con:1,at:i=>{const e=be(-2,-10,i),t=D(0,2.15-.58,-.02),n=ar(t,e,e);return{root:n,pp:e,th:e,head:0,top:t,hands:()=>qe((r,a)=>({h:D(.3*a,2.15,0),pole:D(a,-1,-.3)})),legs:{L:Ut(n,1,be(4,100,i),be(8,95,i),{pl:10}),R:Ut(n,-1,be(4,100,i),be(8,95,i),{pl:10})}}},setup(i){Ml(i)}}}const w0={bench:so,fly:t0,chestMachine:n0,pushup:i0,dips:r0,ohp:a0,raise:s0,facepull:o0,pulldown:c0,pullup:l0,row:u0,curl:d0,pushdown:h0,overheadExt:f0,skull:p0,squat:m0,legpress:g0,lunge:_0,legExt:bl,legCurl:v0,abduction:x0,hinge:M0,hipThrust:S0,swing:b0,calf:y0,plank:E0,crunch:T0,kneeRaise:A0},R0=["dorsal","trapezio","lombar","gluteo","posterior","panturrilha","triceps","ombroP"];et.enabled=!1;function C0(i,e){var Ye,ke;const t=new Hm,n=new Jt(38,1,.05,60),r=new km({antialias:!0,alpha:!0});r.setPixelRatio(Math.min(devicePixelRatio,2)),r.shadowMap.enabled=!0,r.shadowMap.type=Uc,r.setClearColor(0,0),r.outputColorSpace=bi,i.prepend(r.domElement),t.add(new $m(16777215,7039851,.75*Math.PI));const a=new Mc(16777215,.85*Math.PI);a.position.set(2.2,5,3.2),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),Object.assign(a.shadow.camera,{left:-2.6,right:2.6,top:3,bottom:-2.2,near:1,far:14}),a.shadow.bias=-5e-4,t.add(a);const s=new Mc(16777215,.3*Math.PI);s.position.set(-3,2,-2),t.add(s);const o=new xr({color:10066329,roughness:1}),c=new Tt(new ro(3.4,56),o);c.rotation.x=-Math.PI/2,c.receiveShadow=!0,t.add(c);const u=()=>{o.color.set(getComputedStyle(i).color),O=!0};new MutationObserver(u).observe(document.documentElement,{attributes:!0,attributeFilter:["data-theme","style"]}),(ke=(Ye=matchMedia("(prefers-color-scheme: dark)")).addEventListener)==null||ke.call(Ye,"change",u);const d=new Sa(1,18,12),h={},p=(N,T,k,U,F,K,q,te,ce=0)=>{const ye=Zn(new Tt(d,an));ye.position.set(k,U,F),ye.scale.set(K,q,te),ye.rotation.z=ce,N.add(ye),(h[T]=h[T]||[]).push(ye)},m=(N,T,k,U=!1)=>{const F=new Ma(T,k,N,18);return F.translate(0,U?N/2:-N/2,0),Zn(new Tt(F,an))},v=(N,T)=>{const k=Zn(new Tt(new io(N.map(([U,F])=>new je(U,F)),28),an));return k.scale.z=T,k},_={};_.root=Et(),_.root.add(v([[0,-.09],[.12,-.07],[.15,-.01],[.14,.05],[.125,.09],[0,.1]],.7)),_.sp1=Et(),_.sp1.position.y=.06,_.root.add(_.sp1),_.sp1.add(v([[.125,0],[.12,.08],[.125,.16],[.135,.23]],.66)),_.sp2=Et(),_.sp2.position.y=.22,_.sp1.add(_.sp2),_.sp2.add(v([[.135,-.01],[.15,.06],[.165,.14],[.16,.2],[.13,.245],[.06,.27]],.62));const f=m(.09,.048,.052,!0);f.position.y=.24,_.sp2.add(f),_.head=Et(),_.head.position.y=.31,_.sp2.add(_.head);const l=wn(.102,an);l.scale.set(.88,1.1,1),l.position.set(0,.085,.005),_.head.add(l);const E=wn(.07,an);E.scale.set(.95,.8,1),E.position.set(0,.03,.03),_.head.add(E),_.head.add(re(.028,.038,.03,an,0,.075,.1));for(const[N,T]of[[1,"L"],[-1,"R"]]){const k=Et();k.position.set(Yn*N,.22,0),_.sp2.add(k),k.add(wn(.058));const U=Et();k.add(U),U.add(m(Jr,.052,.042));const F=Et();F.position.y=-Jr,U.add(F),F.add(wn(.043)),F.add(m(.26,.041,.032));const K=Et();K.position.y=-dn,F.add(K),K.add(re(.078,.1,.04,an,0,.01,0));const q=re(.024,.05,.024,an,.035*N,.035,.03);q.rotation.z=.4*N,K.add(q);const te=Et();te.position.set(ml*N,0,0),_.root.add(te),te.add(wn(.075)),te.add(m(aa,.078,.053));const ce=Et();ce.position.y=-aa,te.add(ce),ce.add(wn(.054)),ce.add(m(sa,.052,.037));const ye=Et();ye.position.y=-sa,ce.add(ye),ye.add(wn(.038)),ye.add(re(.092,.06,.2,an,0,-.045,.055));const ve=wn(.046,an);ve.scale.set(1,.65,1),ve.position.set(0,-.052,.15),ye.add(ve),_[T]={S:k,U,F,H:K,P:te,K:ce,A:ye},p(U,"biceps",0,-.15,.03,.037,.095,.032),p(U,"triceps",0,-.14,-.03,.039,.105,.034),p(F,"antebraco",0,-.09,.006,.043,.095,.04),p(te,"quadriceps",0,-.2,.038,.072,.18,.05),p(te,"posterior",0,-.22,-.038,.066,.17,.047),p(ce,"panturrilha",0,-.13,-.028,.05,.105,.044),p(_.sp2,"ombroF",Yn*N,.2,.05,.055,.07,.04),p(_.sp2,"ombroL",(Yn+.04)*N,.2,0,.04,.075,.055),p(_.sp2,"ombroP",Yn*N,.2,-.05,.055,.07,.04),p(_.sp2,"peito",.075*N,.16,.085,.08,.06,.036),p(_.sp2,"dorsal",.12*N,.09,-.04,.052,.125,.062,.25*N),p(_.sp1,"lombar",.045*N,.12,-.072,.038,.1,.03),p(_.root,"gluteo",.068*N,-.035,-.085,.078,.085,.058)}p(_.sp1,"abdomen",0,.12,.075,.082,.12,.034),p(_.sp2,"trapezio",0,.19,-.075,.125,.075,.038),p(_.sp2,"trapezio",0,.25,-.035,.08,.048,.042);const x=Et();t.add(x),x.add(_.root),_.root.updateMatrixWorld(!0);for(const N in h)for(const T of h[N]){const k=T.getWorldPosition(D()).x;T.userData.sd=k>.03?"L":k<-.03?"R":"C"}const g={};for(const N of["P","S"])for(const T of["L","R","C"])g[N+T]=new xr({color:3843658,roughness:.45});const H=new Qe,w=new Qe(14275529),R=N=>H.setHSL((1-Kn(N))*.33,.78,.5),C={L:.3,R:.3},y=()=>{for(const N of["L","R","C"]){const T=N==="C"?(C.L+C.R)/2:C[N];g["P"+N].color.copy(R(T)),g["P"+N].emissive.copy(H).multiplyScalar(.08+.22*T),g["S"+N].color.copy(R(T*.75)).lerp(w,.4),g["S"+N].emissive.copy(H).multiplyScalar(.05*T)}};let M={P:[],S:[],show:!0,solo:null};const I=()=>{for(const N in h){const T=M.show?M.solo?N===M.solo?"P":null:M.P.includes(N)?"P":M.S.includes(N)?"S":null:null;for(const k of h[N])k.material=T?g[T+k.userData.sd]:an}O=!0},L=new gt,P=new On,V=new On,j=N=>N.getWorldPosition(D());function Z(N,T,k){const U=T.clone().normalize().negate();let F=k.clone().sub(U.clone().multiplyScalar(k.dot(U)));F.lengthSq()<1e-6&&(F=Math.abs(U.z)<.9?D(0,0,1):D(0,1,0)),F.normalize();const K=D().crossVectors(U,F).normalize();F.crossVectors(K,U),L.makeBasis(K,U,F),P.setFromRotationMatrix(L),N.parent.getWorldQuaternion(V),N.quaternion.copy(V.invert().multiply(P)),N.updateMatrixWorld(!0)}function ne(N,T,k,U,F){const K=T.clone().sub(N);let q=K.length();const te=K.normalize();q=Kn(q,Math.abs(k-U)+.01,k+U-4e-4);const ce=(k*k-U*U+q*q)/(2*q),ye=Math.sqrt(Math.max(0,k*k-ce*ce));let ve=F.clone().sub(te.clone().multiplyScalar(F.dot(te)));return ve.lengthSq()<1e-8&&(ve=D(0,1,0)),ve.normalize(),[N.clone().addScaledVector(te,ce).addScaledVector(ve,ye),N.clone().addScaledVector(te,q)]}function Y(N,T){const k=_[N],U=j(k.S),[F,K]=ne(U,T.h,Jr,dn,T.pole),q=K.clone().sub(F),te=F.clone().sub(U),ce=T.pole.clone().normalize().multiplyScalar(-.08);Z(k.U,te,q.clone().normalize().add(ce)),Z(k.F,q,U.clone().sub(F).normalize().add(ce))}function he(N,T){const k=_[N],U=j(k.P),[F,K]=ne(U,T.a,aa,sa,T.pole);Z(k.P,F.clone().sub(U),T.pole),Z(k.K,K.clone().sub(F),T.pole),k.A.parent.getWorldQuaternion(V),k.A.quaternion.copy(V.invert().multiply(_l(T.yaw,T.pitch))),k.A.updateMatrixWorld(!0)}function ue(N){_.root.position.copy(N.root),_.root.rotation.set(N.pp*Dt,0,0),_.sp1.rotation.x=(N.th-N.pp)*Dt,_.sp2.rotation.x=(N.th2||0)*Dt;const T=N.scap||[0,0],k=N.scapR||T;_.L.S.position.set(Yn,.22+T[0],T[1]),_.R.S.position.set(-Yn,.22+k[0],k[1]),_.head.rotation.x=(N.head??Kn(-N.th*.4,-28,28))*Dt,_.root.updateMatrixWorld(!0);const U={L:j(_.L.S),R:j(_.R.S)};U.m=Ct(U.L,U.R);const F=N.hands(U);return Y("L",F.L),Y("R",F.R),he("L",N.legs.L),he("R",N.legs.R),_.root.updateMatrixWorld(!0),{S:U,H:F}}const ge=(N,T)=>j(_[N][T]);let He=0;function rt(N,T,k){const K=ve=>{const Xe=ve/.62;let dt,Yt;Xe<.12?(dt=be(-14,0,Xe/.12),Yt="heel"):Xe<.66?(dt=0,Yt="mid"):(dt=be(0,34,(Xe-.66)/.34),Yt="ball");const zn=.13+.7/2-.7*Xe+(Ws[Yt]-Ws.mid);return nt(T,k(zn),zn,{at:Yt,pitch:dt})};if(N<.62)return K(N);const q=(N-.62)/(1-.62),te=K(.62-1e-4),ce=K(0),ye=Pt(te.a,ce.a,$i(q));return ye.y+=.1*Math.sin(Math.PI*Math.min(1,q*1.15)),{a:ye,yaw:0,pitch:be(34,-14,$i(Math.min(1,q*1.3))),pole:D(0,.1,1)}}function Q(N,T){const k=Math.atan(T/100)*1.5,U=Math.tan(k),F=He+.005,K=ce=>F+U*ce,q=3+k/Dt*.7;return{root:D(0,K(.13)+.905+.02*Math.cos(4*Math.PI*N),.15),pp:q-2,th:q,head:-q*.5,hands:ce=>qe((ye,ve)=>{const Xe=-20*Math.cos(2*Math.PI*(ye==="L"?N:N+.5));return{h:ce[ye].clone().addScaledVector(_i(Xe,.06*ve),Jr).addScaledVector(_i(Xe+38,.03*ve),dn),pole:D(.1*ve,0,-1)}}),legs:{L:rt(N%1,.1,K),R:rt((N+.5)%1,-.1,K)}}}function se(N){const T=D(0,.33,.24),k=.17,U=(F,K)=>nt(F,T.y+k*Math.cos(K)+.012,T.z+k*Math.sin(K),{at:"ball",pitch:8+12*Math.cos(K)});return{root:D(0,.93,-.06),pp:26,th:36,head:-22,hands:()=>qe((F,K)=>({h:D(.21*K,1.02,.52),pole:D(.4*K,-.4,-1)})),legs:{L:U(.13,N),R:U(-.13,N+Math.PI)}}}const Ee=D(0,.45,1.05);function fe(N){const T=(te,ce)=>$i(Kn((N-te)/ce)),k=N<.35?T(0,.17):1-T(.55,.45),U=N<.35?T(.1,.17):1-T(.42,.18),F=N<.35?T(.2,.15):1-T(.35,.12),K=be(22,-22,U);return{root:D(0,.43,be(.02,-.5,k)),pp:K-6,th:K,head:-K*.3,arms:F,scap:[0,be(.04,-.04,F)],hands:te=>{const ce=te.m.clone().addScaledVector(Ee.clone().sub(te.m).normalize(),.58),ye=te.m.clone().add(D(0,-.3,.14)),ve=Pt(ce,ye,F);return{bar:ve,...qe((Xe,dt)=>({h:ve.clone().setX(.12*dt),pole:D(.4*dt,-.3,-1)}))}},legs:{L:nt(.13,.2,.66,{pitch:-40,pole:D(0,1,.3)}),R:nt(-.13,.2,.66,{pitch:-40,pole:D(0,1,.3)})}}}let le=null,Fe=0,Oe=0,at=0,We=!matchMedia("(prefers-reduced-motion: reduce)").matches,ut=1,O=!0,It="",Ae={az:60,el:14,d:3,t:D(0,1,0)},ze=[],Ue=[],Je=null,Te=null;const A=N=>{x.add(N)};function S(){for(const N of[...x.children])N!==_.root&&x.remove(N);for(const[N,T]of Ue)N.remove(T);Ue=[],ze=[],Je=null,Te=null}function W(N){if(N.bar){const T=N.bar==="ez",k=yc(T?1.25:N.bar==="short"?.5:2,T?.12:.225,N.bar!=="short");A(k),ze.push((U,F)=>{const K=F.bar||Ct(F.L.h,F.R.h);k.position.copy(K),N.bar==="floor"&&(k.position.y=Math.max(k.position.y,.225))})}if(N.db){const T=N.db.side||"both",k=N.db.axis,U=T==="both"?["L","R"]:T==="mid"?["M"]:[T];for(const F of U){const K=Et(),q=Jm();K.add(q),k==="z"&&(q.rotation.y=Math.PI/2),k==="y"&&(q.rotation.z=Math.PI/2),A(K),ze.push((te,ce)=>{if(F==="M"){K.position.copy(ce.bar||Ct(ge("L","H"),ge("R","H")));return}if(K.position.copy(ge(F,"H")),k==="fa"){const ye=ge(F,"H").sub(ge(F,"F")).normalize(),ve=D(0,-ye.z,ye.y);ve.z<0&&ve.negate(),K.quaternion.setFromUnitVectors(D(1,0,0),ve.normalize())}})}}if(N.kb){const T=Qm();A(T),ze.push(k=>{T.position.copy(Ct(ge("L","H"),ge("R","H"))),T.rotation.x=(k.al||0)*Dt})}if(N.anchor){const T=N.anchor,k=N.handle==="rope",U=Ec(A,k?3:1);let F=null;N.handle==="bar"&&(F=yc((N.bar,1.2),0,!1),N.handle==="bar"&&N.grip==="close"||A(F)),N.handle==="v"&&(F=Mt(.016,.2,vt,"x"),A(F)),ze.push((K,q)=>{const te=ge("L","H"),ce=ge("R","H"),ye=Ct(te,ce),ve=q.bar||ye;F&&F.position.copy(ve);const Xe=ye.clone().add(D(0,.06,0)).lerp(T,.06);U(k?[T,Xe,Xe,te,Xe,ce]:[T,ve])})}}function ee(N,T,k){switch(N.track){case"bar":return(T.bar||Ct(T.L.h,T.R.h)).clone();case"L":case"R":return ge(N.track,"H");case"kb":return Ct(ge("L","H"),ge("R","H")).addScaledVector(_i(k.al||0),.13);case"top":return k.top?k.top.clone():null;case"root":return k.root.clone();case"ankle":return ge("L","A");case"heel":return ge("L","A").add(D(0,-.075,-.055))}return null}function ie(N,T={}){var F,K;S(),Fe=0,Oe=0,at=0,He=0;const k=N.k||"lift";le={ex:N,k,p:{...N.p,...T}};let U;if(k==="lift"){const q=w0[N.pat](N.p||{});le.M=q,U=N.cam||q.cam;const te=q.at(0);ue(te);const ce={root:te.root,top:te.top||gl(te.root,te.pp,te.th).top,anchor:q.anchor,wp:ge,sp:te};(F=q.setup)==null||F.call(q,A,ce),W(q);const ye=(K=q.dyn)==null?void 0:K.call(q,A,ce);if(ye&&ze.push((ve,Xe)=>ye(ve,Xe,ge)),q.track){const ve=[];for(let Yt=0;Yt<=36;Yt++){const zn=q.at(Yt/36),xn=ue(zn),yi=ee(q,xn.H,zn);yi&&ve.push(yi)}const Xe=new Ht().setFromPoints(ve),dt=new fl(Xe,new Wm({color:3116878,dashSize:.03,gapSize:.02,transparent:!0,opacity:.9}));dt.computeLineDistances(),A(dt)}for(const ve of ze)ve(te,ue(te).H)}else if(k==="walk"){const q=le.p.incl||0,te=Math.atan(q/100)*1.5;if(le.p.tread){const ce=Et();ce.position.set(0,0,-.85),ce.rotation.x=-te,A(ce);const ye=Et();ye.position.z=.85,ce.add(ye),ye.add(re(.78,.12,1.8,xe,0,.07,0)),Je=Tc(!1),Je.repeat.set(1,6);const ve=Zn(new Tt(new Ji(.52,1.7),new xr({map:Je,roughness:.9})));ve.rotation.x=-Math.PI/2,ve.position.y=.132,ye.add(ve);for(const Xe of[1,-1])ye.add(re(.05,1.15,.05,xe,.37*Xe,.67,.82)),ye.add(re(.04,.04,.6,vt,.37*Xe,1.02,.55));ye.add(re(.8,.12,.28,xe,0,1.25,.86)),He=.132+Math.tan(te)*.85}else{Je=Tc(!0),Je.repeat.set(1,4);const ce=new Tt(new Ji(1.1,6),new xr({map:Je,roughness:1}));ce.rotation.x=-Math.PI/2,ce.position.y=.002,ce.receiveShadow=!0,A(ce)}U={t:[0,1,0],d:3.6,az:68,el:14},ue(Q(0,q))}else if(k==="bike"){A(re(.24,.06,.3,St,0,.83,-.08)),A(re(.05,.5,.05,xe,0,.57,-.06)),A(re(.08,.08,.8,xe,0,.36,.16));const q=Mt(.24,.06,Qi,"x");q.position.set(0,.42,.66),A(q),A(re(.06,.95,.06,xe,0,.6,.62)),A(re(.6,.04,.12,xe,0,.02,.66)),A(re(.6,.04,.12,xe,0,.02,-.2)),Te=Et(),Te.position.set(0,.33,.24),A(Te);for(const ce of[1,-1])Te.add(re(.03,.17,.03,vt,.09*ce,ce*.085,0)),Te.add(re(.1,.025,.09,xe,.13*ce,ce*.17,0));const te=Mt(.018,.5,vt,"x");te.position.set(0,1,.54),A(te),A(re(.05,.4,.05,xe,0,.8,.58)),U={t:[0,.85,.15],d:3,az:75,el:12},ue(se(0))}else if(k==="rower"){A(re(.14,.06,1.9,xe,0,.3,.05)),A(re(.3,.3,.3,Qi,0,.45,1.05)),A(re(.5,.03,.14,xe,0,.015,-.85)),A(re(.5,.03,.14,xe,0,.015,.95));for(const Xe of[1,-1]){const dt=re(.14,.26,.03,xe,.13*Xe,.25,.72);dt.rotation.x=-50*Dt,A(dt)}const q=re(.3,.05,.3,St);A(q);const te=Ec(A,1),ce=Mt(.016,.34,vt,"x");A(ce),ze.push((Xe,dt)=>{q.position.set(0,.37,Xe.root.z-.02),ce.position.copy(dt.bar),te([Ee,dt.bar])}),U={t:[0,.6,.1],d:3.6,az:75,el:14};const ye=fe(0),ve=ue(ye);for(const Xe of ze)Xe(ye,ve.H)}Ae={az:U.az,el:U.el,d:U.d*1.12,t:D(...U.t)},me(),O=!0,It="",e(""),I()}const J=N=>N<.5?2*N*N:1-(-2*N+2)**2/2;function we(){if(le.fu!=null)return[le.fu,"",0];const N=le.ex,[T,k]=N.tm||[1.5,1.5],[U,F]=N.h||[.35,.25],K=N.lab||["",""],q=U+T+F+k,te=Fe%q;return te<U?[0,K[1],0]:te<U+T?[J((te-U)/T),K[0],1]:te<U+T+F?[1,K[0],0]:[1-J((te-U-T-F)/k),K[1],-1]}function pe(N){let T="",k,U;if(le.k==="lift"){const[F,K,q]=we();T=K,k=le.M.at(F),U=ue(k);const te=le.M,ce=te.ef(F,k),ye=q===0?.92:q===te.con?1:.82;C.L=C.R=ce*ye,te.efR&&(C.R=te.efR(F)*ye)}else if(le.k==="walk"){const F=le.p.incl||0;Oe+=N*.95,k=Q(Oe,F),U=ue(k),Je&&(Je.offset.y-=N*(le.p.tread?.7/(.62/.95)/1.7*6:.7/(.62/.95)/6*4));const K=.55+Math.min(.45,F/27),q=ce=>(ce%=1,ce<.62?.25+.75*Math.sin(Math.PI*ce/.62)**.7:.15);C.L=q(Oe)*K,C.R=q(Oe+.5)*K;const te=le.p.alt?Fe%10<5?9:12:F;T=le.p.tread?`5,5 km/h · inclinação ${te}${le.p.alt?" (alterna a cada 5 min)":""}`:"Passo rápido"}else if(le.k==="bike"){let F=1.15;T="Giro solto · ~80 rpm",le.p.hiit&&(Fe%9<3?(F=1.8,T="Forte · 30 s"):(F=.9,T="Leve · 90 s")),at+=2*Math.PI*F*N,Te&&(Te.rotation.x=at),k=se(at),U=ue(k);const K=le.p.hiit?F>1.5?1:.5:.6,q=te=>.2+.8*Math.max(0,Math.sin(te));C.L=q(at)*K,C.R=q(at+Math.PI)*K}else{Oe+=N/2.3;const F=Oe%1;k=fe(F),U=ue(k),T=F<.35?"Puxada: pernas → tronco → braços":"Volta: braços → tronco → pernas",C.L=C.R=F<.35?.3+.7*Math.sin(Math.PI*F/.35):.2}for(const F of ze)F(k,U.H);return y(),T}function me(){const N=Ae.az*Dt,T=Ae.el*Dt;n.position.set(Ae.t.x+Ae.d*Math.sin(N)*Math.cos(T),Ae.t.y+Ae.d*Math.sin(T),Ae.t.z+Ae.d*Math.cos(N)*Math.cos(T)),n.lookAt(Ae.t),O=!0}function Ke(){const N=i.clientWidth,T=i.clientHeight;!N||!T||(r.setSize(N,T,!1),n.aspect=N/T,n.fov=N/T<1?48:38,n.updateProjectionMatrix(),O=!0)}new ResizeObserver(Ke).observe(i);let ae=performance.now(),Me=!0;function Ne(N){const T=Math.min(.05,(N-ae)/1e3)*ut;if(ae=N,Me&&le&&(We||O)){const k=We?T:0;Fe+=k;const U=pe(k);U!==It&&(e(U),It=U),r.render(t,n),O=!1}requestAnimationFrame(Ne)}requestAnimationFrame(Ne),u();let De=null;i.addEventListener("pointerdown",N=>{De={x:N.clientX,y:N.clientY,az:Ae.az,el:Ae.el},i.setPointerCapture(N.pointerId),i.style.cursor="grabbing"}),i.addEventListener("pointermove",N=>{De&&(Ae.az=De.az-(N.clientX-De.x)*.45,Ae.el=Math.max(2,Math.min(65,De.el+(N.clientY-De.y)*.3)),me())});const Se=()=>{De=null,i.style.cursor=""};return i.addEventListener("pointerup",Se),i.addEventListener("pointercancel",Se),i.addEventListener("wheel",N=>{N.preventDefault(),Ae.d=Math.max(1.6,Math.min(6,Ae.d*(1+Math.sign(N.deltaY)*.08))),me()},{passive:!1}),{show:ie,setMuscles(N,T,k,U){M={P:N,S:T,show:k,solo:U},I()},face(N){if(!(le!=null&&le.M))return;const T=R0.includes(N);if(["bench","fly","skull","crunch","legExt","legCurl","plank","pushup","legpress"].includes(le.ex.pat)&&T)return;const U=(le.ex.cam||le.M.cam).az<0?-1:1;Ae.az=(T?150:N==="ombroL"?60:N==="antebraco"||le.ex.pat==="pulldown"?62:22)*U,Ae.el=Math.max(Ae.el,14),me()},view(N){var U,F;const T=le&&((F=le.ex.cam||((U=le.M)==null?void 0:U.cam))==null?void 0:F.az)<0?-1:1,k={lado:90,frente:12,tres:50};Ae.az=k[N]*T,Ae.el=N==="frente"?8:14,me()},orbit(N,T){Ae.az=N,Ae.el=T,me()},toggle(){return We=!We,O=!0,We},get playing(){return We},slow(){return ut=ut===1?.5:1,ut!==1},setActive(N){Me=N,N&&(Ke(),O=!0)},setU(N){le.fu=N,O=!0,pe(0),r.render(t,n)},render(){r.render(t,n)}}}const P0={frango:[159,32,0,2.5],patinho:[219,35.9,0,7.3],tilapia:[128,26,0,2.7],sobrecoxa:[200,26,0,10],arroz:[128,2.5,28.1,.2],feijao:[76,4.8,13.6,.5],batata:[77,.6,18.4,.1],mandioca:[125,.6,30.1,.3],legumes:[30,1.5,5,.3],salada:[15,1,2.5,.2],azeite:[884,0,0,100],ovo:[144,12.6,.8,9.6],clara:[52,10.9,.6,.1],pao:[300,8,58,3.1],paoint:[248,10,42,3.4],mamao:[40,.5,10.4,.1],banana:[98,1.3,26,.1],aveia:[394,13.9,66.6,8.5],iogurte:[63,9.4,3.8,.2],tortilha:[300,8.7,50,7.5],maca:[56,.3,15,.2],atum:[110,25,0,1],goma:[358,0,88,0],mostarda:[60,4,5,3]},L0={A1:{n:"Bowl de frango, arroz, feijão e legumes",c:"pote",batch:1,yt:"frango grelhado em cubos marmita fit",ing:[["frango",150,"Peito de frango grelhado","≈ 200 g cru"],["arroz",130,"Arroz branco cozido","≈ 50 g cru"],["feijao",100,"Feijão carioca cozido","≈ 40 g cru"],["legumes",120,"Cenoura, abobrinha e vagem","no vapor"],["azeite",5,"Azeite","1 col. (chá)"]],ex:"Limão, alho, páprica e sal pro frango.",art:[["arroz",9,9,39,28],["feijao",9,40,39,26],["frango",51,9,40,30],["legumes",51,42,40,24]],st:[["Corte o frango em cubos de 2 cm e tempere com limão, alho amassado, páprica e sal. Deixe 15 min.",["frango"],15],["Frigideira antiaderente bem quente: grelhe em levas pequenas, 3–4 min de cada lado, sem mexer o tempo todo.",["frango"],8],["Arroz: 1 xícara de arroz pra 2 de água fervente, fogo baixo e tampado.",["arroz"],18],["Feijão de molho na véspera. Na pressão por 25 min depois de pegar pressão.",["feijao"],25],["Legumes no vapor por 5–7 min e depois direto na água gelada, pra não ficarem moles ao reaquecer.",["legumes"],6],["Monte na balança: arroz no fundo, feijão de um lado, frango e legumes por cima. Regue com o azeite.",["arroz","feijao","frango","legumes"]],["Esfrie 30 min destampado, tampe e etiquete. Seg a qua na geladeira, qui a dom no freezer.",["arroz","feijao","frango","legumes"]]],tip:"O feijão por baixo deixa o frango úmido quando esquenta."},A2:{n:"Mexidão de patinho com arroz e feijão",c:"pote",batch:1,yt:"carne moída patinho com legumes marmita fit",ing:[["patinho",130,"Patinho moído refogado","≈ 180 g cru"],["arroz",130,"Arroz branco cozido","≈ 50 g cru"],["feijao",100,"Feijão carioca cozido","≈ 40 g cru"],["legumes",120,"Legumes em cubinhos","cenoura e abobrinha"]],ex:"Cebola, alho, tomate picado e cheiro-verde. Sem azeite: a carne já tem gordura.",art:[["arroz",9,9,39,28],["feijao",9,40,39,26],["patinho",51,9,40,32],["legumes",51,44,40,22]],st:[["Refogue cebola e alho com um spray de óleo. Junte o patinho e deixe dourar 3 min sem mexer.",["patinho"],10],["Solte a carne, junte o tomate picado e os legumes em cubinhos. Tampe por 8 min.",["patinho","legumes"],8],["Finalize com cheiro-verde e acerte o sal.",["patinho","legumes"]],["Use o arroz e o feijão da mesma leva da semana.",["arroz","feijao"]],["Monte em camadas: arroz, feijão, carne e legumes. Na hora de comer, misture tudo.",["arroz","feijao","patinho","legumes"]],["Esfrie 30 min destampado, tampe e etiquete. Seg a qua na geladeira, qui a dom no freezer.",["arroz","feijao","patinho","legumes"]]],tip:"A carne moída é a proteína mais fácil de reaquecer: não resseca."},J1:{n:"Tilápia com limão, batata-doce e legumes",c:"pote",batch:1,yt:"tilápia assada com limão no forno",ing:[["tilapia",180,"Filé de tilápia assado","≈ 250 g cru"],["batata",200,"Batata-doce assada","≈ 210 g crua"],["legumes",200,"Brócolis e cenoura","no vapor"],["azeite",5,"Azeite","1 col. (chá)"]],ex:"Limão, alho, sal, pimenta e páprica.",art:[["batata",9,9,39,57],["tilapia",51,9,40,31],["legumes",51,43,40,23]],st:[["Forno a 200 °C. Batata-doce em cubos com sal e páprica na assadeira, por 35 min.",["batata"],35],["Tempere a tilápia com limão, alho, sal e pimenta. Deixe 10 min.",["tilapia"],10],["Asse a tilápia numa assadeira untada por 15–18 min, até lascar fácil com o garfo.",["tilapia"],16],["Brócolis e cenoura no vapor por 5–7 min, depois na água gelada.",["legumes"],6],["Monte: batata de um lado, peixe e legumes do outro. Azeite por cima.",["batata","tilapia","legumes"]],["Esfrie 30 min destampado, tampe e etiquete. Seg a qua na geladeira, qui a dom no freezer.",["batata","tilapia","legumes"]]],tip:"Esprema meio limão por cima na hora de comer: o peixe reaquecido fica bem melhor."},J2:{n:"Sobrecoxa com mostarda, mandioca e salada",c:"pote",batch:1,yt:"sobrecoxa sem pele assada com mostarda",ing:[["sobrecoxa",150,"Sobrecoxa sem pele assada","≈ 220 g crua"],["mandioca",150,"Mandioca cozida","≈ 150 g crua"],["salada",100,"Folhas e tomate","pote separado"],["azeite",3,"Azeite","fio na salada"]],ex:"1 col. (sopa) de mostarda, alho, limão, páprica e sal.",art:[["mandioca",9,9,39,57],["sobrecoxa",51,9,40,31],["salada",51,43,40,23]],st:[["Misture mostarda, alho, limão, páprica e sal. Espalhe na sobrecoxa sem pele.",["sobrecoxa"]],["Forno a 200 °C por 30–35 min, virando na metade.",["sobrecoxa"],32],["Mandioca descascada na pressão: 12–15 min depois de pegar pressão.",["mandioca"],13],["A salada vai num potinho separado: ela não reaquece.",["salada"]],["Monte: mandioca de um lado, sobrecoxa do outro.",["mandioca","sobrecoxa","salada"]],["Esfrie 30 min destampado, tampe e etiquete. Seg a qua na geladeira, qui a dom no freezer.",["mandioca","sobrecoxa","salada"]]],tip:"Tire a pele antes de temperar: é ali que está a maior parte da gordura."},J3:{n:"Omelete de legumes com arroz",c:"prato",yt:"omelete de legumes fofinha",ing:[["ovo",150,"Ovos","3 unidades"],["clara",66,"Claras","2 unidades"],["legumes",100,"Legumes picados","tomate, cebola, abobrinha"],["arroz",100,"Arroz branco cozido","da leva da semana"],["azeite",3,"Azeite","pra frigideira"]],ex:"Sal, pimenta e orégano.",art:[["omelete",14,16,46,40],["arroz",60,22,27,28]],st:[["Bata os ovos e as claras com sal, pimenta e orégano.",["omelete"]],["Refogue os legumes picados no azeite por 3 min.",["omelete"],3],["Despeje os ovos, fogo baixo e tampado por 4 min.",["omelete"],4],["Dobre ao meio e sirva com o arroz.",["omelete","arroz"]]],tip:"Fogo baixo e tampa: fica fofinho sem precisar virar."},C1:{n:"Ovos mexidos, pão francês e mamão",c:"prato",yt:"ovos mexidos cremosos frigideira",ing:[["ovo",150,"Ovos","3 unidades"],["pao",50,"Pão francês","1 unidade"],["mamao",150,"Mamão papaia","meio pequeno"]],ex:"Sal e cebolinha.",art:[["ovos",18,16,36,28],["pao",52,12,30,22],["mamao",34,44,40,22]],st:[["Bata os ovos com uma pitada de sal.",["ovos"]],["Frigideira antiaderente em fogo baixo. Mexa devagar por 2–3 min e tire ainda cremoso.",["ovos"],3],["Pão na chapa ou na torradeira, sem manteiga.",["pao"]],["Mamão cortado em fatias.",["ovos","pao","mamao"]]],tip:"Tirar do fogo ainda úmido: o ovo termina de cozinhar no prato."},C2:{n:"Panqueca de banana e aveia + iogurte",c:"prato",yt:"panqueca de banana e aveia 3 ingredientes",ing:[["banana",100,"Banana bem madura","1 unidade"],["ovo",100,"Ovos","2 unidades"],["aveia",30,"Aveia em flocos","3 col. (sopa)"],["iogurte",160,"Iogurte proteico","1 pote (~15 g de proteína)"]],ex:"Canela a gosto.",art:[["panqueca",14,14,44,46],["iogurte",62,20,26,30]],st:[["Amasse a banana e misture com os ovos, a aveia e a canela.",["panqueca"]],["Frigideira antiaderente em fogo baixo: 3 discos de uns 10 cm.",["panqueca"]],["2 min de cada lado, até dourar.",["panqueca"],4],["Sirva com o iogurte. Dá pra fazer 3 porções no domingo: duram 3 dias na geladeira.",["panqueca","iogurte"]]],tip:"Dobrada ao meio, cabe num saquinho pra comer no caminho do escritório."},C3:{n:"Tapioca de frango com ovo + banana",c:"prato",yt:"tapioca recheada com frango",ing:[["goma",40,"Goma de tapioca","2 col. (sopa) cheias"],["frango",60,"Frango desfiado","do pote da semana"],["ovo",50,"Ovo","1 unidade"],["banana",100,"Banana","1 unidade"]],ex:"Sal e orégano.",art:[["tapioca",12,18,50,38],["banana",62,24,28,26]],st:[["Peneire a goma na frigideira fria e espalhe por igual.",["tapioca"]],["Fogo médio por 1–2 min, até soltar inteira.",["tapioca"],2],["Recheie com o ovo mexido e o frango desfiado. Dobre.",["tapioca"]],["Sirva com a banana.",["tapioca","banana"]]],tip:"Se a goma estiver seca e não grudar, borrife um pouco de água antes de peneirar."},L1:{n:"Iogurte proteico com banana",c:"tabua",yt:"iogurte com banana e canela",ing:[["iogurte",160,"Iogurte proteico","1 pote"],["banana",100,"Banana","1 unidade"]],ex:"Canela opcional.",art:[["iogurte",22,14,36,40],["banana",58,28,30,24]],st:[["Pique a banana dentro do iogurte.",["iogurte","banana"]],["Canela por cima, se quiser.",["iogurte","banana"]]],tip:"Procure iogurte com pelo menos 12–15 g de proteína por pote."},L2:{n:"2 ovos cozidos + maçã",c:"tabua",yt:"ovo cozido ponto certo",ing:[["ovo",100,"Ovos cozidos","2 unidades"],["maca",150,"Maçã","1 média"]],ex:"Sal.",art:[["ovoscoz",14,18,40,34],["maca",58,22,28,30]],st:[["Ovos em água fervendo por 10 min.",["ovoscoz"],10],["Direto na água gelada e descasque.",["ovoscoz"]],["Leve com a maçã.",["ovoscoz","maca"]]],tip:"Cozinhe 6 no domingo: com casca, duram 4 dias na geladeira."},LT1:{n:"Wrap de frango com mostarda",c:"tabua",yt:"wrap de frango fit rap10",ing:[["tortilha",40,"Tortilha integral","1 unidade"],["frango",90,"Frango desfiado","do pote da semana"],["salada",40,"Alface, rúcula e tomate",""],["mostarda",5,"Mostarda","1 col. (chá)"]],ex:"Limão, sal e pimenta.",art:[["wrap",16,18,66,38]],st:[["Na noite anterior, misture o frango com a mostarda e o limão.",["wrap"]],["Espalhe na tortilha e cubra com as folhas e o tomate.",["wrap"]],["Enrole bem apertado e embrulhe em papel-alumínio.",["wrap"]]],tip:"O papel-alumínio vira guardanapo: dá pra comer sem sujar a mão."},LT2:{n:"Sanduíche de atum",c:"tabua",yt:"sanduíche natural de atum",ing:[["paoint",50,"Pão integral","2 fatias"],["atum",100,"Atum em água, escorrido","1 lata"],["salada",40,"Folhas e tomate",""],["mostarda",5,"Mostarda","1 col. (chá)"]],ex:"Limão e cebola roxa picada.",art:[["sanduiche",20,12,58,50]],st:[["Misture o atum com mostarda, limão e cebola roxa picada.",["sanduiche"]],["Monte no pão integral com as folhas e o tomate.",["sanduiche"]],["Corte na diagonal e embrulhe.",["sanduiche"]]],tip:"O tomate vai entre as folhas, pra não molhar o pão."},LIVRE:{n:"Refeição livre",c:"prato",free:1,est:[800,35,85,32],art:[["livre",20,14,60,46]],rules:["É uma refeição, não o dia inteiro.","Comece pela proteína e pela salada: você come menos do resto.","Álcool: no máximo 2 doses. Ele trava a queima de gordura e abre o apetite.","No dia seguinte, volte ao plano normal sem compensar."]}},D0=["Café da manhã","Lanche da manhã","Almoço","Lanche da tarde","Jantar"],U0=[["C2","L1","A1","LT1","J1"],["C2","L2","A2","LT2","J2"],["C1","L1","A1","LT1","J1"],["C1","L2","A2","LT1","J2"],["C1","L1","A1","LT2","J1"],["C3","L1","A2","LT1","LIVRE"],["C3","L2","A1","LT2","J3"]],I0={"2026-12-24":"Ceia de Natal: metade do prato de salada, 1 palma de proteína (peru, lombo) e 1 porção de carbo. Sobremesa pequena.","2026-12-25":"Natal: almoço livre no lugar da marmita. O jantar volta ao plano.","2026-12-31":"Réveillon: mesma regra da ceia. Álcool no máximo 2 doses.","2027-01-01":"Ano Novo: almoço livre. O jantar volta ao plano."},N0={FD:P0,DI:L0,MEALS:D0,MENU:U0,FNOTES:I0},{FD:F0,DI:qn,MEALS:O0,MENU:ns,FNOTES:z0}=N0,mt=i=>document.querySelector(i),Ac=i=>i.toLocaleString("pt-BR");let li;function B0(i){li=i;const e=f=>{const l=qn[f];if(l.free)return l.est;const E=[0,0,0,0];for(const[x,g]of l.ing){const H=F0[x];for(let w=0;w<4;w++)E[w]+=H[w]*g/100}return E.map(x=>Math.round(x))},t={};ns.flat().forEach(f=>t[f]=(t[f]||0)+1);function n(f){let l=f%2147483647||7;return()=>(l=l*16807%2147483647)/2147483647}const r=f=>[...f].reduce((l,E)=>l*31+E.charCodeAt(0)|0,7)>>>0;function a(f,l,E,x,g){const H=n(r(f)+l*7+E*13);let w="";const R=l+x/2,C=E+g/2,y=(L,P)=>L+(P-L)*H(),M=(L,P)=>{for(let V=0;V<L;V++)w+=P(y(l+2,l+x-2),y(E+2,E+g-2),V)},I=(L,P)=>`<rect x="${l}" y="${E}" width="${x}" height="${g}" rx="${Math.min(x,g)*.22}" fill="${L}" stroke="${P}" stroke-width=".5"/>`;switch(f){case"arroz":w+=I("#f6f2e8","#e4dccb"),M(x*g/14,(L,P)=>`<ellipse cx="${L}" cy="${P}" rx="1.1" ry=".5" transform="rotate(${y(0,180)} ${L} ${P})" fill="#fffdf7" stroke="#d9d1bf" stroke-width=".18"/>`);break;case"feijao":w+=I("#6e412b","#55301f"),M(x*g/22,(L,P)=>`<ellipse cx="${L}" cy="${P}" rx="1.7" ry="1.05" transform="rotate(${y(0,180)} ${L} ${P})" fill="#4a2618"/><ellipse cx="${L-.4}" cy="${P-.3}" rx=".5" ry=".25" fill="#8a5a40"/>`);break;case"frango":{const L=Math.floor(x/9),P=Math.floor(g/9);for(let V=0;V<L;V++)for(let j=0;j<P;j++){const Z=l+1+V*(x/L)+y(-.6,.6),ne=E+1+j*(g/P)+y(-.6,.6),Y=x/L-2;w+=`<rect x="${Z}" y="${ne}" width="${Y}" height="${Y*.9}" rx="1.6" fill="${H()<.5?"#e3b77a":"#ebc68f"}" stroke="#b9854a" stroke-width=".3"/><path d="M${Z+1.5} ${ne+Y*.3}h${Y-3}M${Z+1.5} ${ne+Y*.6}h${Y-3}" stroke="#a86f35" stroke-width=".7" stroke-linecap="round"/>`}}break;case"patinho":w+=I("#7b4b2e","#603820"),M(x*g/6,(L,P)=>`<circle cx="${L}" cy="${P}" r="${y(.7,1.6)}" fill="${H()<.5?"#5d341f":"#946140"}"/>`),M(x*g/40,(L,P)=>`<circle cx="${L}" cy="${P}" r=".6" fill="#5c9a3e"/>`),M(x*g/60,(L,P)=>`<circle cx="${L}" cy="${P}" r="1.1" fill="#c8412e"/>`);break;case"tilapia":for(let L=0;L<2;L++){const P=l+2+L*(x/2-1),V=E+3+L*3;w+=`<path d="M${P} ${V+g*.35}c${x*.1} ${-g*.35} ${x*.35} ${-g*.3} ${x*.44} ${-g*.05}c${-x*.02} ${g*.3} ${-x*.3} ${g*.45} ${-x*.44} ${g*.05}z" fill="#f4e7d1" stroke="#d6ac70" stroke-width="1"/>`}w+=`<circle cx="${l+x-7}" cy="${E+g-7}" r="5" fill="#f3d64a" stroke="#d9b62a" stroke-width=".6"/><path d="M${l+x-7} ${E+g-12}v10M${l+x-12} ${E+g-7}h10" stroke="#fff6bf" stroke-width=".6"/>`;break;case"sobrecoxa":for(let L=0;L<2;L++){const P=l+x*.27+L*x*.44,V=C+(L?3:-3);w+=`<ellipse cx="${P}" cy="${V}" rx="${x*.23}" ry="${g*.33}" fill="#c27f35" stroke="#8f5620" stroke-width=".8"/><ellipse cx="${P-1}" cy="${V-2}" rx="${x*.12}" ry="${g*.14}" fill="#d9a04f"/>`}M(14,(L,P)=>`<circle cx="${L}" cy="${P}" r=".7" fill="#e7b83a"/>`);break;case"batata":{const L=Math.floor(x*g/40);for(let P=0;P<L;P++){const V=y(l+1,l+x-7),j=y(E+1,E+g-7);w+=`<rect x="${V}" y="${j}" width="6" height="6" rx="1.2" fill="#e8812f" stroke="#c45f17" stroke-width=".4" transform="rotate(${y(-20,20)} ${V+3} ${j+3})"/><rect x="${V+1}" y="${j+1}" width="2.5" height="1.2" rx=".6" fill="#f6a865"/>`}}break;case"mandioca":{const L=Math.floor(x*g/55);for(let P=0;P<L;P++){const V=y(l+2,l+x-14),j=y(E+2,E+g-5);w+=`<rect x="${V}" y="${j}" width="13" height="4.4" rx="2" fill="#f1e2ae" stroke="#cdb672" stroke-width=".4" transform="rotate(${y(-30,30)} ${V+6} ${j+2})"/>`}}break;case"legumes":M(x*g/60,(L,P)=>`<g><rect x="${L-.6}" y="${P}" width="1.2" height="3" fill="#8bb36a"/><circle cx="${L-1.3}" cy="${P-.3}" r="1.6" fill="#3f8a3a"/><circle cx="${L+1.3}" cy="${P-.3}" r="1.6" fill="#357d31"/><circle cx="${L}" cy="${P-1.5}" r="1.7" fill="#4a983f"/></g>`),M(x*g/70,(L,P)=>`<circle cx="${L}" cy="${P}" r="2" fill="#f08a24" stroke="#d26c10" stroke-width=".4"/><circle cx="${L}" cy="${P}" r=".9" fill="#f7a957"/>`),M(x*g/90,(L,P)=>`<path d="M${L-2} ${P}a2 2 0 0 0 4 0z" fill="#a8d07a" stroke="#6f9a3f" stroke-width=".4"/>`);break;case"salada":M(x*g/30,(L,P)=>`<ellipse cx="${L}" cy="${P}" rx="3.2" ry="1.6" transform="rotate(${y(0,180)} ${L} ${P})" fill="${H()<.5?"#6fb24b":"#4e9a3a"}"/>`),M(x*g/110,(L,P)=>`<circle cx="${L}" cy="${P}" r="2.4" fill="#e2412f"/><circle cx="${L}" cy="${P}" r="1.3" fill="#f07a5e"/>`);break;case"ovos":M(x*g/18,(L,P)=>`<circle cx="${L}" cy="${P}" r="${y(2,3.6)}" fill="${H()<.5?"#f5cf4a":"#f8df7d"}" stroke="#e5b52a" stroke-width=".3"/>`),M(6,(L,P)=>`<circle cx="${L}" cy="${P}" r=".5" fill="#4f9a3a"/>`);break;case"pao":w+=`<ellipse cx="${R}" cy="${C}" rx="${x/2}" ry="${g/2.2}" fill="#d49449" stroke="#a96a2a" stroke-width=".7"/><ellipse cx="${R-2}" cy="${C-1.5}" rx="${x/3}" ry="${g/4.5}" fill="#e3ad66"/><path d="M${R-x*.3} ${C+1}q${x*.3} ${-g*.25} ${x*.6} 0" stroke="#f3d29b" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;break;case"mamao":for(let L=0;L<3;L++){const P=l+3+L*(x/3.2),V=E+2;w+=`<path d="M${P} ${V+g-4}q${x*.13} ${-g*1.05} ${x*.26} 0q${-x*.13} ${-g*.5} ${-x*.26} 0z" fill="#f08a3c" stroke="#d66a1e" stroke-width=".5"/>`;for(let j=0;j<3;j++)w+=`<circle cx="${P+x*.11+j*1.6}" cy="${V+g-8-j*.5}" r=".7" fill="#2b2620"/>`}break;case"panqueca":for(let L=2;L>=0;L--)w+=`<ellipse cx="${R}" cy="${C+L*2}" rx="${x/2.1}" ry="${g/2.5}" fill="${L?"#b97a38":"#d39a52"}" stroke="#94591f" stroke-width=".5"/>`;M(6,(L,P)=>`<circle cx="${(L+R)/2}" cy="${(P+C)/2-2}" r="3" fill="#f6e9b3" stroke="#e0cd82" stroke-width=".4"/><circle cx="${(L+R)/2}" cy="${(P+C)/2-2}" r=".6" fill="#c9b36a"/>`);break;case"iogurte":w+=`<circle cx="${R}" cy="${C}" r="${Math.min(x,g)/2}" fill="#ffffff" stroke="#d7d3ca" stroke-width="1"/><circle cx="${R}" cy="${C}" r="${Math.min(x,g)/2-2.5}" fill="#f4f0e6"/>`,M(5,(L,P)=>`<circle cx="${(L+R*2)/3}" cy="${(P+C*2)/3}" r="1.8" fill="#f6e9b3" stroke="#e0cd82" stroke-width=".3"/>`);break;case"banana":w+=`<path d="M${l+2} ${E+g*.3}q${x*.45} ${g*.9} ${x-4} ${-g*.05}q${-x*.45} ${g*.45} ${-(x-4)} ${g*.05}z" fill="#f2d14a" stroke="#c9a52c" stroke-width=".7"/><circle cx="${l+x-2.5}" cy="${E+g*.26}" r="1.1" fill="#5d4a22"/>`;break;case"maca":w+=`<circle cx="${R}" cy="${C+1}" r="${Math.min(x,g)/2.2}" fill="#d13b2d" stroke="#a5261a" stroke-width=".6"/><ellipse cx="${R-3}" cy="${C-2}" rx="2.4" ry="3.6" fill="#e8705e" opacity=".7"/><path d="M${R} ${C-g*.38}l1 -3" stroke="#6b4a2a" stroke-width="1"/><ellipse cx="${R+3}" cy="${C-g*.42}" rx="3" ry="1.3" fill="#5ea13f" transform="rotate(-25 ${R+3} ${C-g*.42})"/>`;break;case"ovoscoz":for(let L=0;L<3;L++){const P=l+x*(.2+L*.3),V=C+(L%2?3:-2);w+=`<ellipse cx="${P}" cy="${V}" rx="${x*.15}" ry="${g*.3}" fill="#fbfaf5" stroke="#ddd8cc" stroke-width=".5"/><circle cx="${P}" cy="${V+1}" r="${x*.075}" fill="#f2c23a"/>`}break;case"wrap":for(let L=0;L<2;L++){const P=E+L*(g/2)+2,V=x*.8,j=l+(L?x*.18:0);w+=`<rect x="${j}" y="${P}" width="${V}" height="${g/2-4}" rx="${g/4-2}" fill="#e7d0a1" stroke="#c7a466" stroke-width=".6"/><circle cx="${j+V-g/4+2}" cy="${P+g/4-2}" r="${g/4-3}" fill="#f0e0bd" stroke="#c7a466" stroke-width=".5"/><circle cx="${j+V-g/4+2}" cy="${P+g/4-2}" r="${g/4-6}" fill="#e3b77a"/><circle cx="${j+V-g/4+1}" cy="${P+g/4-3}" r="1.6" fill="#5ea13f"/><circle cx="${j+V-g/4+3.5}" cy="${P+g/4-1}" r="1.1" fill="#e2412f"/>`}break;case"sanduiche":for(let L=0;L<2;L++){const P=l+L*x*.45,V=E+L*g*.22;w+=`<path d="M${P+2} ${V+g*.7}L${P+x*.5} ${V+2}L${P+x*.55} ${V+g*.72}z" fill="#c8955a" stroke="#9c6a32" stroke-width=".7"/><path d="M${P+5} ${V+g*.66}L${P+x*.49} ${V+7}L${P+x*.52} ${V+g*.68}z" fill="#ead2a9"/><path d="M${P+3} ${V+g*.72}L${P+x*.55} ${V+g*.74}" stroke="#5ea13f" stroke-width="1.8"/><path d="M${P+4} ${V+g*.76}L${P+x*.54} ${V+g*.78}" stroke="#e2c89a" stroke-width="1.5"/>`}break;case"omelete":w+=`<path d="M${l} ${C}a${x/2} ${g/2} 0 0 0 ${x} 0z" fill="#f2c94c" stroke="#d9a62a" stroke-width=".8"/><path d="M${l} ${C}h${x}" stroke="#d9a62a" stroke-width="1"/>`;for(let L=0;L<12;L++){const P=y(l+6,l+x-6),V=y(C+2,C+g*.35);w+=`<circle cx="${P}" cy="${V}" r=".9" fill="${["#4f9a3a","#e2412f","#7fb04f"][L%3]}"/>`}break;case"tapioca":w+=`<path d="M${l} ${C}a${x/2} ${g/2} 0 0 1 ${x} 0z" fill="#fbf8ef" stroke="#e6dcc3" stroke-width=".8"/><path d="M${l+3} ${C}q${x/2-3} 4 ${x-6} 0" fill="#e8bf7e" stroke="#f5d55a" stroke-width="1.4"/>`,M(10,(L,P)=>`<circle cx="${L}" cy="${Math.min(P,C-1)}" r=".45" fill="#e6dcc3"/>`);break;case"livre":w+=`<text x="${R}" y="${C+2}" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="11" fill="#2f8f4e">LIVRE</text><path d="M${l+4} ${E+6}v${g-10}M${l+1.5} ${E+6}v8M${l+6.5} ${E+6}v8M${l+x-5} ${E+6}q3 6 0 14v${g-24}" stroke="#9aa0a8" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;break}return`<g class="cp" data-t="${f}">${w}</g>`}function s(f){const l=qn[f];let E="";return l.c==="pote"?E='<rect x="2" y="2" width="96" height="71" rx="10" fill="#e9edf0" stroke="#c4cbd1" stroke-width="1.2"/><rect x="5" y="5" width="90" height="65" rx="8" fill="#f8f9fa"/><path d="M49.5 7v61" stroke="#dfe3e7" stroke-width="1"/>':l.c==="prato"?E='<ellipse cx="50" cy="38" rx="45" ry="35" fill="#fdfcf9" stroke="#e3ded3" stroke-width="1"/><ellipse cx="50" cy="38" rx="36" ry="27" fill="none" stroke="#efeae0" stroke-width="1"/>':E='<rect x="3" y="6" width="94" height="63" rx="9" fill="#d8b688"/><path d="M8 20h84M8 36h84M8 52h84" stroke="#c9a473" stroke-width=".6" opacity=".7"/>',`<svg viewBox="0 0 100 75" role="img" aria-label="Ilustração: ${l.n}"><ellipse cx="51" cy="73" rx="44" ry="2.4" fill="#000" opacity=".08"/>${E}${l.art.map(x=>a(...x)).join("")}</svg>`}function o(){const f=li.day(),l=ns[f],E=[0,0,0,0];l.forEach(R=>e(R).forEach((C,y)=>E[y]+=C));const x=li.date(),g=z0[li.iso(x)],H=li.train(f),w=(R,C,y,M,I)=>`<div class="stat"><span>${R}</span><b>${Ac(C)}<small> ${M}</small></b>${y?`<i><em style="width:${Math.min(100,C/y*100)}%;background:${I}"></em></i><small>meta ${Ac(y)} ${M}</small>`:""}</div>`;mt("#fsum").innerHTML=`<div class="fh"><h2>${li.dayName(f)} ${li.dm(x)} · cardápio</h2><p>Dia de ${H.t.toLowerCase()}${l.includes("LIVRE")?" · inclui a refeição livre (estimada)":""}${g?"<br><b>"+g+"</b>":""}</p></div>
 <div class="stats">${w("Calorias",E[0],2e3,"kcal","#2f8f4e")}${w("Proteína",E[1],160,"g","#e0402a")}${w("Carbo",E[2],0,"g")}${w("Gordura",E[3],0,"g")}</div>`,mt("#meals").innerHTML=l.map((R,C)=>{const y=qn[R],M=e(R);return`<button class="meal" data-id="${R}"><span class="art">${s(R)}<small>ilustração</small></span><span class="mb"><span class="ml">${O0[C]}${y.c==="pote"?" · marmita":""}</span><span class="mn">${y.n}</span>
  <span class="mm"><span><b>${M[0]}</b> kcal</span><span><b>${M[1]}</b> g prot</span><span><b>${M[2]}</b> g carbo</span><span><b>${M[3]}</b> g gord</span></span><span class="go">${y.free?"Ver regras":"Como preparar"} →</span></span></button>`}).join("")}mt("#meals").addEventListener("click",f=>{const l=f.target.closest(".meal");l&&u(l.dataset.id)});let c=null;function u(f){const l=qn[f],E=e(f),x=t[f]||1,g=mt("#sheet");c={id:f,i:0,t:0,play:!0,mult:1,timer:null};const H=w=>l.ing.map(([R,C,y,M])=>`<li><b>${Math.round(C*w)} g</b><span>${y}${M?` <em>${w>1&&M.startsWith("≈")?"≈ "+Math.round(parseInt(M.replace(/\D/g,""))*w)+" g "+M.split(" ").pop():M}</em>`:""}</span></li>`).join("");mt("#shbody").innerHTML=l.free?`<h2>${l.n}</h2><p class="rx">Estimativa: ~${l.est[0]} kcal · ${l.est[1]} g proteína</p><div class="big">${s(f)}</div><ul class="rules">${l.rules.map(w=>`<li>${w}</li>`).join("")}</ul>`:`<h2>${l.n}</h2>
 <div class="mm big2"><span><b>${E[0]}</b> kcal</span><span><b>${E[1]}</b> g prot</span><span><b>${E[2]}</b> g carbo</span><span><b>${E[3]}</b> g gord</span></div>
 <div class="player"><div class="bars">${l.st.map(()=>"<i><em></em></i>").join("")}</div>
  <div class="big" id="pstage">${s(f)}<span class="pill2" id="pnum"></span></div>
  <p class="stxt" id="stxt"></p>
  <div class="pc"><button id="pprev" aria-label="Passo anterior">◀</button><button id="pplay">Pausar</button><button id="pnext" aria-label="Próximo passo">▶</button><button id="ptimer" hidden></button></div></div>
 <div class="ingw"><div class="ingh"><h3>Ingredientes</h3><div class="seg" role="group" aria-label="Quantidade"><button data-m="1" aria-pressed="true">1 porção</button>${x>1?`<button data-m="${x}" aria-pressed="false">${x} porções (semana)</button>`:""}</div></div>
  <ul class="ing" id="ing">${H(1)}</ul><p class="ex">${l.ex}</p>${l.tip?`<p class="tip"><b>Dica:</b> ${l.tip}</p>`:""}
  <a class="yt" href="https://www.youtube.com/results?search_query=${encodeURIComponent(l.yt)}" target="_blank" rel="noopener">Ver vídeos dessa receita no YouTube ↗</a></div>`,g.hidden=!1,document.body.style.overflow="hidden",mt("#shclose").focus(),!l.free&&(mt("#shbody .seg").addEventListener("click",w=>{const R=w.target.closest("button");if(!R)return;const C=+R.dataset.m;mt("#ing").innerHTML=H(C),mt("#shbody .seg").querySelectorAll("button").forEach(y=>y.setAttribute("aria-pressed",String(y===R)))}),mt("#pprev").onclick=()=>h(c.i-1),mt("#pnext").onclick=()=>h(c.i+1),mt("#pplay").onclick=()=>{c.play=!c.play,c.play&&c.i===l.st.length-1&&c.t>=d(c.i)&&h(0),mt("#pplay").textContent=c.play?"Pausar":"Continuar"},mt("#ptimer").onclick=()=>p(),h(0),m=performance.now(),requestAnimationFrame(v))}const d=f=>3.2+qn[c.id].st[f][0].length*.045;function h(f){const l=qn[c.id];c.i=Math.max(0,Math.min(l.st.length-1,f)),c.t=0;const[E,x,g]=l.st[c.i],H=new Set;for(let R=0;R<=c.i;R++)l.st[R][1].forEach(C=>H.add(C));document.querySelectorAll("#pstage .cp").forEach(R=>{const C=R.dataset.t;R.classList.toggle("off",!H.has(C)),R.classList.toggle("now",x.includes(C)&&c.i<l.st.length-1)}),mt("#stxt").textContent=E,mt("#pnum").textContent=`Passo ${c.i+1} de ${l.st.length}`;const w=mt("#ptimer");clearInterval(c.timer),c.timer=null,w.hidden=!g,g&&(w.textContent=`Timer de ${g} min`),document.querySelectorAll(".bars em").forEach((R,C)=>R.style.width=C<c.i?"100%":"0%")}function p(){let l=qn[c.id].st[c.i][2]*60;const E=mt("#ptimer");c.play=!1,mt("#pplay").textContent="Continuar",clearInterval(c.timer);const x=()=>E.textContent=l>0?`⏱ ${Math.floor(l/60)}:${String(l%60).padStart(2,"0")}`:"Pronto!";x(),c.timer=setInterval(()=>{l--,x(),l<=0&&clearInterval(c.timer)},1e3)}let m=0;function v(f){if(!c||mt("#sheet").hidden)return;const l=(f-m)/1e3;m=f;const E=qn[c.id];if(c.play){c.t+=l;const x=d(c.i),g=document.querySelectorAll(".bars em")[c.i];g&&(g.style.width=Math.min(100,c.t/x*100)+"%"),c.t>=x&&(c.i<E.st.length-1?h(c.i+1):(c.play=!1,mt("#pplay").textContent="Rever"))}requestAnimationFrame(v)}function _(){mt("#sheet").hidden=!0,document.body.style.overflow="",c&&clearInterval(c.timer),c=null}return mt("#shclose").addEventListener("click",_),mt("#sheet").addEventListener("click",f=>{f.target.id==="sheet"&&_()}),addEventListener("keydown",f=>{f.key==="Escape"&&!mt("#sheet").hidden&&_()}),{render:o,dayKcal:f=>ns[f].reduce((l,E)=>l+e(E)[0],0)}}const Ze=i=>document.querySelector(i),In=Ol,_n={};for(const[i,e]of Object.entries(Lc.list))_n[i]={id:i,...e};const k0=Lc.groups,wc={push:"#d6402f",pull:"#2d6cdf",legs:"#e0a61c",full:"#2f9e5b",cardio:"#ef7d22"},H0={legs:"#1b1b1b"},yl={peito:"Peitoral",ombroF:"Deltoide anterior",ombroL:"Deltoide lateral",ombroP:"Deltoide posterior",triceps:"Tríceps",biceps:"Bíceps",antebraco:"Antebraço",dorsal:"Dorsal",trapezio:"Trapézio e romboides",abdomen:"Abdômen",lombar:"Lombar",gluteo:"Glúteos",quadriceps:"Quadríceps",posterior:"Posterior de coxa",panturrilha:"Panturrilha"},oa=i=>i?i.split(" "):[],V0=864e5,ma=In.weeks.length,or={get(i,e){try{const t=localStorage.getItem("ts-"+i);return t?JSON.parse(t):e}catch{return e}},set(i,e){try{localStorage.setItem("ts-"+i,JSON.stringify(e))}catch{}}},El=i=>{const[e,t,n]=i.split("-").map(Number);return new Date(e,t-1,n)},er=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`,Bi=i=>`${String(i.getDate()).padStart(2,"0")}/${String(i.getMonth()+1).padStart(2,"0")}`,Tl=i=>new Date(i.getFullYear(),i.getMonth(),i.getDate()-(i.getDay()+6)%7);let vi=Tl(El(or.get("start",In.start)));const ki=(i,e,t)=>new Date(vi.getFullYear(),vi.getMonth(),vi.getDate()+(i*ma+e)*7+t);function co(){const i=new Date,e=new Date(i.getFullYear(),i.getMonth(),i.getDate()),t=Math.max(0,Math.floor(Math.round((e.getTime()-vi.getTime())/V0)/7));return{c:Math.floor(t/ma),w:t%ma,d:(e.getDay()+6)%7}}let Ie={...co(),i:0,tab:"treino"};const is=or.get("pos",null);is&&is.day===er(new Date)&&(Ie={...Ie,...is.st});Ie.tab=location.hash==="#alimentacao"?"comida":Ie.tab||"treino";let gi=or.get("swaps",{});const Rc=()=>or.set("pos",{day:er(new Date),st:Ie});function ca(i,e,t){const n=In.weeks[e],r=In.days[t],a=i===0&&e===0,s=(p,m,v)=>({id:"esteira",p:{incl:p,tread:1},rx:`${m} min · 5,5 km/h · inclinação ${p} · ~${v} kcal`});let o;switch(r.cardio){case"walk":o={id:"caminhada",p:{incl:0},rx:`${n.steps} mil passos no dia · ~${n.ks} kcal`};break;case"tread":o=s(n.incl,n.min,n.kq);break;case"bike":o={id:"bike",rx:`${n.bk} min leve · ~${n.kb} kcal`};break;case"sat":o=n.sat.t==="hiit"?{id:"hiit",rx:`30 s forte / 90 s leve × ${n.sat.x} (${n.sat.min} min) · ~${n.sat.k} kcal`}:s(n.sat.incl,n.sat.min,n.sat.k);break;default:{const p=n.dom;o=s(p.incl,p.min,p.k),p.alt&&(o.rx=`${p.min} min · 5,5 km/h · inclinação 9 e 12, alternando a cada 5 min · ~${p.k} kcal`,o.p={incl:12,alt:1,tread:1})}}const c=r.items.map((p,m)=>{const v=`${t}:${m}`;return{id:gi[v]||p,base:p,key:v}}),u=`${t}:c`,d={...o,base:o.id,key:u};gi[u]&&(d.id=gi[u],gi[u]!=="esteira"&&(d.p={}));const h=r.cardio==="sat"&&n.sat.t==="hiit";return{t:r.cardio==="sat"&&!h?r.tFirst:r.t,s:r.cardio==="sat"&&!h?r.sFirst:r.s,g:r.g,note:r.note,items:c,cardio:[d],weekNote:a?n.noteFirst:n.note,tag:a?n.tagFirst:n.tag,deload:!!n.deload}}let ct=null;try{ct=C0(Ze("#fig"),i=>{Ze("#phase").textContent=i})}catch{Ze("#phase").textContent="Não foi possível carregar o 3D"}let Cn=null,ei=!0,Pn=null;const Cc=B0({day:()=>Ie.d,date:()=>ki(Ie.c,Ie.w,Ie.d),iso:er,dm:Bi,dayName:i=>In.dayNames[i],train:i=>ca(Ie.c,Ie.w,i)});function fn(){const i=Ie.tab==="comida";if(document.querySelectorAll("#tabs button").forEach(c=>c.setAttribute("aria-selected",String(c.dataset.tab===Ie.tab))),Ze("#treino").hidden=i,Ze("#food").hidden=!i,ct==null||ct.setActive(!i),Ze("#h1").textContent=i?"Alimentação":"Guia de execução",Ze("#sub").textContent=i?"Cardápio de ~2.000 kcal e 160 g de proteína · toque num prato pra ver o preparo":"Ciclos de 4 semanas + 1 semana leve · toque num exercício pra ver a execução em 3D",Ze("#clabel").textContent=`Ciclo ${Ie.c+1} · ${Bi(ki(Ie.c,0,0))}–${Bi(ki(Ie.c,ma-1,6))}`,Ze("#cprev").disabled=Ie.c===0,Ze("#start").value=er(vi),Ze("#weeks").innerHTML=In.weeks.map((c,u)=>{const d=ca(Ie.c,u,0),h=c.deload?"Semana leve":`Semana ${u+1}${d.tag?" · "+d.tag:""}`;return`<button class="${c.deload?"dl":""}" aria-pressed="${u===Ie.w}" data-w="${u}">${h} <span style="font-weight:400;opacity:.75">${Bi(ki(Ie.c,u,0))}</span></button>`}).join(""),Ze("#days").innerHTML=In.dayNames.map((c,u)=>{const d=ca(Ie.c,Ie.w,u);return`<button style="--c:${wc[d.g]}" aria-pressed="${u===Ie.d}" data-d="${u}"><i></i><b>${c} ${Bi(ki(Ie.c,Ie.w,u))}</b><span>${i?Cc.dayKcal(u).toLocaleString("pt-BR")+" kcal":d.t}</span></button>`}).join(""),i){Cc.render(),Rc();return}const e=ca(Ie.c,Ie.w,Ie.d),t=[...e.items,...e.cardio];Ie.i>=t.length&&(Ie.i=0),document.documentElement.style.setProperty("--acc",wc[e.g]),document.documentElement.style.setProperty("--on",H0[e.g]||"#fff");const n=ki(Ie.c,Ie.w,Ie.d),r=[e.weekNote,e.note,In.notes[er(n)]].filter(Boolean);Ze("#dayhead").innerHTML=`<h3>${In.dayNames[Ie.d]} ${Bi(n)} · ${e.t}</h3><p>${e.s}</p>${r.map(c=>`<p>${c}</p>`).join("")}`;let a="";e.items.length&&(a+="<h4>Musculação</h4>"+e.items.map((c,u)=>Pc(c,u,String(u+1))).join("")),a+=`<h4>${e.items.length?"Cardio depois do treino":"Cardio"}</h4>`+e.cardio.map((c,u)=>Pc(c,e.items.length+u,"♥")).join(""),Ze("#list").innerHTML=a;const s=t[Ie.i],o=_n[s.id];Pn=s,Ze("#exn").textContent=o.n,Ze("#exrx").textContent=(s.rx||o.rx||"")+(e.deload&&!s.rx?" · semana leve: 2 séries a menos, ~60% da carga":""),Ze("#cues").innerHTML=o.c.map(c=>`<li>${c}</li>`).join(""),Ze("#exnote").textContent=(o.k||"lift")==="lift"&&o.lab?"Ritmo mostrado: "+o.lab.join(" / ")+".":"",Al(s,!1),Cn=null,ya(),ct==null||ct.show(o,s.p||{}),Rc()}function Pc(i,e,t){const n=_n[i.id],r=(i.rx||n.rx||"").split(" · ")[0],a=oa(n.m[0]).map(s=>yl[s]).join(", ");return`<button aria-pressed="${e===Ie.i}" data-i="${e}"><span class="n">${t}</span><span class="t">${n.n}${i.id!==i.base?"<i>trocado</i>":""}<em>${a}</em></span><span class="s">${r}</span></button>`}function Al(i,e){const t=_n[i.id],n=Object.values(_n).filter(a=>a.g===t.g&&a.id!==i.id);if(!n.length){Ze("#swap").innerHTML="";return}const r=_n[i.base];Ze("#swap").innerHTML=`<button id="swapbtn" aria-expanded="${e}">Trocar exercício (${n.length} opções) ${e?"▴":"▾"}</button>`+(e?`<div class="alts">${n.map(a=>`<button data-x="${a.id}">${a.n}${a.id===i.base?" · original":""}</button>`).join("")}</div>
    <small>${k0[t.g]}. A troca vale às ${["segundas","terças","quartas","quintas","sextas","sábados","domingos"][Ie.d]} em todas as semanas.${i.id!==i.base?` Original: ${r.n}.`:""}</small>`:"")}function ya(){const i=Pn?_n[Pn.id]:null;if(!i)return;const[e,t,n]=i.m,r=(a,s)=>oa(a).map(o=>`<button class="chip" style="--mc:${s}" data-m="${o}" aria-pressed="${Cn===o}">${yl[o]}</button>`).join("");Ze("#mus").innerHTML=`<dt>Principal</dt><dd>${r(e,"#e0402a")}</dd>${t?`<dt>Secundário</dt><dd>${r(t,"#e8904a")}</dd>`:""}<small>${n?n+" ":""}A cor vai do verde (leve) ao vermelho (esforço máximo) durante o movimento; o secundário aparece mais claro. Toque num músculo pra destacar só ele.</small>`,ct==null||ct.setMuscles(oa(e),oa(t),ei,Cn)}Ze("#weeks").addEventListener("click",i=>{const e=i.target.closest("button");e&&(Ie.w=+e.dataset.w,Ie.i=0,fn())});Ze("#days").addEventListener("click",i=>{const e=i.target.closest("button");e&&(Ie.d=+e.dataset.d,Ie.i=0,fn())});Ze("#list").addEventListener("click",i=>{const e=i.target.closest("button");e&&(Ie.i=+e.dataset.i,fn(),innerWidth<760&&Ze("#fig").scrollIntoView({behavior:"smooth",block:"start"}))});Ze("#cprev").addEventListener("click",()=>{Ie.c>0&&(Ie.c--,fn())});Ze("#cnext").addEventListener("click",()=>{Ie.c++,fn()});Ze("#today").addEventListener("click",()=>{Ie={...Ie,...co(),i:0},fn()});Ze("#start").addEventListener("change",i=>{const e=i.target.value;e&&(vi=Tl(El(e)),or.set("start",er(vi)),Ie={...Ie,...co(),i:0},fn())});Ze("#swap").addEventListener("click",i=>{const e=i.target.closest("button");if(!e||!Pn)return;if(e.id==="swapbtn"){Al(Pn,e.getAttribute("aria-expanded")!=="true");return}const t=e.dataset.x;t===Pn.base?delete gi[Pn.key]:gi[Pn.key]=t,or.set("swaps",gi),fn()});Ze("#mus").addEventListener("click",i=>{const e=i.target.closest(".chip");e&&(Cn=Cn===e.dataset.m?null:e.dataset.m,Cn&&!ei&&(ei=!0,wl()),ya(),Cn&&(ct==null||ct.face(Cn)))});const wl=()=>{Ze("#mtog").setAttribute("aria-pressed",String(ei)),Ze("#key").style.display=ei?"":"none"};Ze("#mtog").addEventListener("click",()=>{ei=!ei,ei||(Cn=null),wl(),ya()});const Xs=Ze("#play"),Rl=()=>{const i=ct==null?void 0:ct.playing;Xs.textContent=i?"Pausar":"Animar",Xs.setAttribute("aria-pressed",String(!i))};Xs.addEventListener("click",()=>{ct==null||ct.toggle(),Rl()});Ze("#slow").addEventListener("click",i=>{const e=ct==null?void 0:ct.slow();i.currentTarget.setAttribute("aria-pressed",String(!!e))});document.querySelectorAll("[data-v]").forEach(i=>i.addEventListener("click",()=>ct==null?void 0:ct.view(i.dataset.v)));document.querySelectorAll("#tabs button").forEach(i=>i.addEventListener("click",()=>{Ie.tab=i.dataset.tab,history.replaceState(null,"","#"+(Ie.tab==="comida"?"alimentacao":"treino")),fn()}));addEventListener("hashchange",()=>{Ie.tab=location.hash==="#alimentacao"?"comida":"treino",fn()});Rl();fn();window.__app={ids:Object.keys(_n),show(i){Pn={id:i,base:i,key:"test"},ct==null||ct.show(_n[i],_n[i].p||{}),ya()},viewer:ct};
