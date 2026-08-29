/**
 * historia.ts — "As Gemas de Lógica", a história do Logic Bugs.
 *
 * Uma narrativa contínua que atravessa as 126 fases: cada fase mostra o
 * próximo trecho na coluna lateral (Renderer lê via historiaDaFase).
 * A mesma lore vive resumida no hub (games.ensinosocial.com.br) — mudou
 * a essência lá, muda aqui.
 *
 * Elenco: Lume (vaga-lume aprendiz), Capitão Terra (besouro capataz),
 * Pippa (joaninha batedora), Broca (lagarta da picareta), Flip (borboleta
 * mensageira), Rolinho (tatuzinho), Seu Gorgulho (guardião do armazém),
 * Dona Fio (aranha arquivista), Vovó Cigarra (guardiã das canções) e a
 * Raiz que Range, que não é vilã: é um problema de engenharia.
 *
 * Regra da casa: o adversário é o quebra-cabeça. A história nunca promete
 * combate, só resgate, plano e engenho.
 */

export interface HistoriaFase {
  capitulo: string;
  texto: string;
}

/** Capítulos por faixa de id de fase. */
const CAPITULOS: Array<{ de: number; ate: number; titulo: string }> = [
  { de: 1000, ate: 1016, titulo: 'Prólogo · A Noite do Tremor' },
  { de: 3,    ate: 12,   titulo: 'Capítulo 1 · O Jardim de Cima' },
  { de: 13,   ate: 37,   titulo: 'Capítulo 2 · Os Túneis Rasos' },
  { de: 38,   ate: 62,   titulo: 'Capítulo 3 · O Grande Armazém' },
  { de: 63,   ate: 97,   titulo: 'Capítulo 4 · As Galerias Profundas' },
  { de: 98,   ate: 117,  titulo: 'Capítulo 5 · O Coração da Colônia' },
  { de: 118,  ate: 122,  titulo: 'Epílogo · A Última Luz' },
];

/** Um trecho por fase, na ordem em que o jogo as apresenta. */
const TEXTOS: Record<number, string> = {
  // ---- Prólogo · A Noite do Tremor (Aprendizado) -------------------------
  1000: 'No fundo do jardim vive uma colônia de insetos engenheiros. Por gerações, as Gemas de Lógica iluminaram seus túneis. Esta noite, a terra tremeu, e as gemas rolaram para longe. Lume, o vaga-lume aprendiz, é chamado ao túnel de treino: antes de qualquer resgate, é preciso saber andar no escuro.',
  1002: 'O Capitão Terra bate a pata no chão: "Regra número um da brigada: nunca volte sem a gema". Lume aprende que não existe atalho que valha uma luz esquecida para trás.',
  1004: 'Pippa, a joaninha batedora, mostra as caixas caídas do tremor. "Elas não se empurram sozinhas", ri ela. Um empurrão no lugar certo abre caminho. No lugar errado, fecha para sempre.',
  1006: 'Broca, a lagarta de capacete, aponta a porta trancada no fim do corredor. "Toda porta tem sua chave. O truque é descobrir a ordem certa antes de dar o primeiro passo."',
  1011: 'No depósito de treino restou dinamite das obras antigas. O Capitão Terra ensina com voz grave: "TNT não é brinquedo. É ferramenta. Um empurrão, um estouro, e a pedra vira poeira. Pense antes de acender."',
  1016: 'Última lição: a porta clara, que fecha assim que alguém passa. "Atravesse só quando tiver certeza", diz o Capitão. Lume respira fundo. Lá fora, a colônia inteira espera pela brigada.',

  // ---- Capítulo 1 · O Jardim de Cima (Bônus 01-10, ids 3-12) -------------
  3:  'A brigada sobe para o Jardim de Cima, onde o tremor jogou as primeiras gemas. O sol atravessa as folhas e, por um instante, o resgate parece fácil. Ninguém imagina o tamanho da noite que vem.',
  4:  'Pippa encontra a primeira gema atrás de uma fileira de caixas tombadas. "Uma a menos", anota o Capitão no caderninho de casca de noz. Faltam muitas.',
  5:  'Entre as raízes rasas, Lume percebe marcas estranhas no chão: sulcos compridos, como se algo enorme tivesse se arrastado ali embaixo. Guarda o pensamento para si.',
  6:  'Flip, a borboleta mensageira, sobrevoa o jardim e volta com notícias: há gemas presas em todos os cantos da colônia. A brigada vai precisar descer. E descer fundo.',
  7:  'Uma caixa empurrada na direção errada quase custa o dia. "O caminho óbvio é uma armadilha educada", filosofa Broca, mastigando uma folha. Lume anota essa também.',
  8:  'No canteiro dos girassóis, a brigada resgata duas gemas de uma vez. À noite, na colônia, as poucas luzes recuperadas já aquecem o salão. As crianças dormem melhor.',
  9:  'Dona Fio, a aranha arquivista, aparece pendurada num fio de seda: "O tremor não foi um tremor qualquer. Venham ao arquivo quando terminarem aí em cima." O Capitão franze as antenas.',
  10: 'Sob um vaso rachado, Lume acha uma gema trincada. Sua luz pisca fraquinho, mas volta. "Até a luz cansada volta", diz o Capitão. "Por isso a gente não desiste de nenhuma."',
  11: 'O último recanto do jardim guarda um quebra-cabeça de pedras e caixas. A brigada resolve em silêncio, cada inseto no seu posto. Está virando um time de verdade.',
  12: 'Jardim limpo, gemas contadas. No arquivo, Dona Fio desenrola um mapa antigo: os Túneis Rasos, o Armazém, as Galerias, o Coração. E uma marca vermelha bem no fundo, sem legenda. "Comecem pelos túneis", diz ela.',

  // ---- Capítulo 2 · Os Túneis Rasos (Fácil 01-25, ids 13-37) -------------
  13: 'Os Túneis Rasos cheiram a terra molhada. Foi aqui que os primeiros engenheiros da colônia cavaram, muito antes do Capitão nascer. As paredes guardam desenhos de gemas e estrelas.',
  14: 'O tremor entortou as prateleiras dos túneis e as caixas rolaram como dados. "Devagar", orienta o Capitão. "Túnel apertado não perdoa empurrão apressado."',
  15: 'Pippa some por um buraco e volta com um filhote de tatuzinho enrolado feito bolinha. "Ele estava perdido!" O pequeno se apresenta: Rolinho. A brigada ganha um estagiário.',
  16: 'Rolinho conhece os túneis como ninguém: brincava de esconde-esconde aqui antes do tremor. "Cuidado com a curva do fundo", avisa. "Lá, a ordem das caixas importa."',
  17: 'Uma gema brilha do outro lado de uma porta trancada. A chave, claro, está do lado oposto do túnel. Broca suspira: "As chaves nunca nascem perto das portas. É a lei da vida."',
  18: 'No refeitório abandonado dos antigos cavadores, a brigada almoça migalhas de biscoito fóssil. Lume repara que os sulcos estranhos aparecem aqui também, mais fundos.',
  19: 'Flip não gosta de túnel. Bate as asas nervosa, mas segue junto. "Coragem não é não ter medo", diz o Capitão baixinho para Lume. "É voar com medo e tudo."',
  20: 'Duas gemas atrás de duas portas, e uma única passagem estreita. Lume resolve pensando três jogadas à frente, como Broca ensinou. A brigada comemora com um coro de cliques.',
  21: 'Nas paredes, os desenhos antigos mudam: agora mostram os engenheiros plantando algo. Uma semente enorme, cercada de gemas. Dona Fio vai querer saber disso.',
  22: 'Um trecho do túnel desabou e só a TNT esquecida das obras pode abrir caminho. O estouro ecoa longe. No silêncio que segue, algo range lá embaixo. Todos ouvem.',
  23: '"Foi só o túnel assentando", diz o Capitão, sem muita convicção. Rolinho se enrola bem apertado. A gema seguinte é resgatada sem ninguém soltar uma palavra.',
  24: 'Pippa inventa um jogo para animar a brigada: quem achar a gema com menos passos ganha a sobremesa do outro. Broca vence três vezes seguidas. Ninguém duvida da lagarta.',
  25: 'Uma sala redonda, cheia de pedras. Broca gira a picareta como quem rege uma orquestra. "Pedra não é obstáculo", ensina ao Rolinho. "É porta que ainda não sabe que é porta."',
  26: 'A brigada encontra o primeiro Poço de Eco: fale uma palavra e ele devolve dez. Rolinho grita "gema!" e o túnel inteiro responde. Pela primeira vez em dias, todos riem.',
  27: 'Atrás de uma parede fina, Lume escuta água correndo. Flip anota no mapa: "rio subterrâneo, margem leste". Toda informação vai servir. A brigada aprende a mapear enquanto resgata.',
  28: 'Uma gema encravada no teto exige uma escada de caixas empilhadas na ordem exata. Erra a base, perde a torre. O Capitão orgulhoso: "Isso é engenharia, meus caros."',
  29: 'Vovó Cigarra desce ao túnel trazendo chá de flor de laranjeira. Enquanto a brigada descansa, ela cantarola uma canção antiga sobre "a raiz que dorme e não deve acordar".',
  30: '"Que raiz, Vovó?", pergunta Lume. Ela sorri: "A que os primeiros engenheiros plantaram para segurar a colina. Dizem que as gemas nasceram para acalmar o sono dela." E volta a cantar.',
  31: 'Lume não consegue parar de pensar na canção. Os sulcos no chão, o rangido, o tremor. As peças se encaixam devagar, como um quebra-cabeça que ninguém pediu para montar.',
  32: 'Um corredor de portas de uma passagem só. Cada escolha fecha um caminho para sempre. "Igualzinho à vida", comenta Broca. O Capitão manda ela parar de filosofar e empurrar a caixa.',
  33: 'A brigada resgata um ninho inteiro de gemas pequenas, guardadas num cesto de raiz trançada. Trabalho dos antigos. "Eles sabiam que um dia alguém viria buscar", diz Pippa, quase emocionada.',
  34: 'Rolinho ganha sua primeira missão solo: uma gema num vão onde só ele cabe. Volta ofegante e brilhando de orgulho. O Capitão finge que não está sorrindo. Está.',
  35: 'No fim dos Túneis Rasos, uma inscrição: "Quem desce ao Armazém, conta os passos e guarda as chaves". Flip copia tudo. Dona Fio vai adorar. Ou vai se preocupar. Provavelmente os dois.',
  36: 'A penúltima gema dos túneis está cercada de dinamite por todos os lados. Um erro e o teto vem abaixo. A brigada executa o plano de Lume sem tirar nem pôr. Perfeito.',
  37: 'Túneis Rasos concluídos. No salão da colônia, metade das luzes já voltou. O Capitão reúne a brigada: "O Armazém é grande, velho e cheio de surpresas. Durmam bem. Amanhã a gente desce."',

  // ---- Capítulo 3 · O Grande Armazém (Fácil 26-50, ids 38-62) ------------
  38: 'O Grande Armazém é uma catedral de caixas: pilhas até o teto, corredores que se cruzam, etiquetas em escrita antiga. Seu Gorgulho, o guardião, recebe a brigada resmungando: "Não desarrumem nada!"',
  39: 'Desarrumar é inevitável. O tremor misturou tudo, e as gemas foram parar no meio das pilhas. "Empurrem com respeito", pede Seu Gorgulho, seguindo a brigada com uma prancheta.',
  40: 'Lume descobre que as etiquetas antigas são um código: cada símbolo diz o que a caixa guardava. Ferramentas, sementes, mel cristalizado. E algumas dizem apenas "para o dia da raiz".',
  41: '"Para o dia da raiz?", pergunta Lume. Seu Gorgulho coça a cabeça: "Ordem dos fundadores. Nunca abri. Manda quem pode, obedece quem tem juízo." O Capitão e Lume trocam um olhar.',
  42: 'Uma prateleira inteira despencou sobre a passagem sul. A brigada monta um desvio caixa por caixa, enquanto Pippa cronometra. Recorde novo da casa. Seu Gorgulho anota no mural, vaidoso.',
  43: 'No setor de ferramentas, Broca encontra picaretas dos primeiros engenheiros, gastas até o cabo. "Quanta pedra essa gente quebrou", murmura, escolhendo uma de estimação para a viagem.',
  44: 'Rolinho fica preso entre duas caixas e sai sozinho, do jeito tatuzinho de ser: virando bolinha. A gema que ele traz na pata vale uma tarde de festa no corredor sete.',
  45: 'As chaves coloridas aparecem pela primeira vez: vermelha, azul, verde. Cada porta do Armazém só aceita a sua. "Organização dos antigos", explica Seu Gorgulho. "Cor certa, lugar certo."',
  46: 'Flip descobre um mezanino escondido cheio de mapas de obra. Num deles, a marca vermelha do mapa de Dona Fio aparece com nome: Poço Doce. Fica no caminho das Galerias. Anotado.',
  47: 'Uma gema rolou para dentro do depósito de mel cristalizado. A brigada sai da missão grudenta e feliz. Seu Gorgulho finge bronca, mas guarda um pote para a viagem deles.',
  48: 'No corredor mais antigo, os sulcos aparecem de novo. Aqui são largos como uma avenida. Seu Gorgulho baixa a voz: "Isso já estava aí quando meu avô era guardião. Ninguém fala disso."',
  49: 'Lume junta coragem e conta a Seu Gorgulho sobre a canção da Vovó Cigarra. O velho guardião fecha os olhos: "Então chegou o dia da raiz. Abram as caixas dos fundadores."',
  50: 'Dentro das caixas: cordas de seda trançada, estacas de casca dura, sacos de semente de girassol e um caderno. Na capa, quatro palavras: "Plano para guiar raízes". A brigada se entreolha.',
  51: 'O caderno explica: a Raiz que Range sustenta a colina inteira. Ela dorme embalada pela luz das gemas. Sem as gemas no lugar, ela acorda com sede e procura água, arrastando tudo no caminho.',
  52: 'Foi isso, então. O tremor foi a Raiz se mexendo no sono. E cada gema fora do lugar deixa o sono dela mais leve. O resgate ganhou um motivo a mais, e um prazo.',
  53: '"Ninguém machuca a Raiz", avisa o caderno em letras grandes. "Ela é a colônia tanto quanto nós. Quem guiar, guia com engenho: luz de um lado, água do outro." O Capitão lê três vezes.',
  54: 'O plano dos fundadores: devolver as gemas às câmaras de luz e, se a Raiz já estiver acordada, guiá-la até o Poço Doce, onde ela pode beber sem derrubar nada. Simples de falar. Difícil de fazer.',
  55: 'A brigada acelera o resgate no Armazém. Cada corredor limpo é uma gema a caminho de casa. Seu Gorgulho agora ajuda a empurrar caixas, prancheta esquecida no mezanino.',
  56: 'Uma câmara trancada com três portas coloridas em sequência guarda cinco gemas de uma vez. A ordem das chaves vira um enigma de gente grande. Lume resolve desenhando no chão, como os antigos.',
  57: 'Pippa e Flip montam uma linha de comunicação: batidas na parede para "caixa", assobio para "gema", silêncio para "parou tudo que a Raiz rangeu". O código salva a tarde duas vezes.',
  58: 'No fundo do Armazém, a brigada encontra o retrato dos fundadores: cinco insetos de capacete, iguaizinhos a eles. "A gente não inventou nada", ri o Capitão. "Só continuou a obra."',
  59: 'Rolinho pergunta se vão dar conta. O Capitão aponta as luzes já acesas no teto do Armazém: "Olha para trás de vez em quando, pequeno. É assim que se mede o tamanho da gente."',
  60: 'As últimas gemas do Armazém estão numa sala onde tudo range: piso, teto, pilhas. A Raiz passa perto dali. A brigada trabalha na ponta das patas, e nem o mel comemora alto.',
  61: 'Seu Gorgulho entrega provisões e um mapa das Galerias com a letra tremida dele: "Cuidado com a água. E voltem para contar como acabou. Guardião também morre de curiosidade."',
  62: 'Armazém concluído. Na saída, a brigada olha uma última vez para a catedral de caixas, agora iluminada. Abaixo deles, as Galerias Profundas esperam, escuras e cheias de eco.',

  // ---- Capítulo 4 · As Galerias Profundas (Médio 51-85, ids 63-97) -------
  63: 'As Galerias Profundas engolem a luz. Aqui, o brilho de Lume vira lanterna da brigada, e cada gema resgatada clareia um pouco mais o caminho. O eco transforma sussurro em trovão.',
  64: 'A primeira ponte de raiz seca balança sob as patas. Flip atravessa voando e guia os outros com assobios curtos. "Um de cada vez", ordena o Capitão. A pressa mora na superfície.',
  65: 'O rio subterrâneo aparece de verdade: largo, escuro, correndo na direção do Poço Doce. Broca sorri aliviada: "Pelo menos a água já sabe o caminho que a Raiz precisa aprender."',
  66: 'Gemas nas Galerias não estão espalhadas: estão escondidas. Os antigos as guardaram em nichos com trava de pedra e porta de uma passagem. Cada resgate é um cofre para abrir com a cabeça.',
  67: 'Lume percebe que sua luz enfraquece quanto mais fundo descem. A gema do peito dele também sente falta das irmãs. "Aguenta, companheira", sussurra. "Estamos devolvendo todo mundo."',
  68: 'Uma galeria inteira alagou. As caixas boiam, os caminhos sumiram. A brigada aprende a empurrar com a correnteza, nunca contra. "A água ensina de graça", anota Broca no caderno.',
  69: 'No Salão dos Cristais, o teto brilha com mil pontinhos, imitando o céu que ninguém aqui embaixo conhece. Rolinho fica de boca aberta. "Fecha a boca e empurra", ri Pippa, de boca aberta também.',
  70: 'O rangido agora tem direção: vem do fundo e da esquerda, sempre. Flip marca no mapa a cada ocorrência. O desenho que aparece assusta: a Raiz está se movendo em direção ao rio. Rápido.',
  71: 'Um desmoronamento fecha o caminho de volta. Ninguém entra em pânico: brigada treinada não gasta medo à toa. "A saída agora é para frente", resume o Capitão. E é.',
  72: 'A brigada acha o acampamento dos fundadores: cinco caminhas de musgo, ferramentas em ordem, um bule fossilizado. E, na parede, o desenho do plano completo de guiar a Raiz. Flip copia cada traço.',
  73: 'O desenho revela o segredo: estacas de casca dura desviam a ponta da Raiz, cordas de seda seguram o rumo, e trilhas de gemas acesas fazem ela dormir de novo depois de beber. Tudo faz sentido.',
  74: 'Só tem um detalhe: o plano pede as gemas TODAS. Cada uma que falta é um pedaço de trilha apagada. O resgate e o plano são a mesma missão. Sempre foram.',
  75: 'Uma sequência de portas coloridas guarda o Depósito das Estacas. As chaves estão espalhadas por três galerias. A brigada se divide pela primeira vez, cada dupla com metade do mapa.',
  76: 'Pippa e Rolinho voltam com duas chaves e uma história de queda na lama que cresce a cada vez que é contada. Broca e Flip voltam com a terceira e não contam nada. Estilos.',
  77: 'Depósito aberto: estacas perfeitas, séculos esperando. O Capitão distribui a carga. "A partir daqui, cada gema no bolso e cada estaca nas costas valem o futuro da colônia."',
  78: 'O rio se estreita num desfiladeiro e a única travessia é uma fileira de pedras. Broca estuda cada uma antes de indicar onde pisar. Uma pedra errada e a carga se molha. Nenhuma erra.',
  79: 'No meio da noite, um rangido enorme acorda o acampamento. A poeira desce do teto. Ninguém fala. O Capitão apenas aponta as mochilas, e a brigada dobra o ritmo antes do sol, que aqui nem existe.',
  80: 'Lume calcula com Flip: no passo atual da Raiz, ela chega ao rio em poucos dias, pelo caminho errado. Pelo caminho dela, três vilas de formigas ficariam sem teto. O plano precisa estar pronto antes.',
  81: 'Uma câmara redonda cheia de TNT antiga bloqueia o atalho para o sul. Usar tudo de uma vez traria o teto abaixo. A brigada estoura uma por uma, em ordem, com pausas para o eco assentar.',
  82: 'Do outro lado do atalho, um ninho de gemas esquecido nem no mapa de Dona Fio. A luz delas, junta, quase parece dia. Lume sente a própria gema esquentar de alegria no peito.',
  83: 'Vovó Cigarra alcança a brigada, trazida por duas mariposas cargueiras. "Vim cantar para a Raiz", explica, como se fosse óbvio. "Ela dormiu a vida inteira com a minha família cantando."',
  84: 'A canção da Vovó ecoa pelas Galerias, e o rangido diminui pela primeira vez. Não para, mas diminui. "Música segura, gema acalma, engenho resolve", resume ela. Vira o lema da missão.',
  85: 'Com a Vovó cantando no acampamento, a brigada limpa as galerias do leste em tempo recorde. Cada nicho aberto, cada gema no bolso. O mapa de Flip vai ficando verde de "concluído".',
  86: 'Um poço vertical desce para o Coração da Colônia. As cordas de seda dos fundadores ainda aguentam. "Desce primeiro quem tem luz", decide o Capitão, e olha para Lume. Chegou a vez dele de guiar.',
  87: 'Na descida, Lume vê camadas e mais camadas de história: conchas, raízes finas, uma moeda perdida de gente. A colônia é mais antiga e maior do que qualquer aula ensinou.',
  88: 'O ar do fundo é quente e cheira a terra viva. A Raiz está perto. Cada gema daqui em diante pesa dobrado na mochila e no coração. Ninguém reclama. Era para isso que treinaram.',
  89: 'Uma antecâmara guarda o Cofre das Sementes, trancado com o enigma mais bonito que a brigada já viu: pedras, portas e caixas numa dança só. Os fundadores protegeram bem o que importava.',
  90: 'Cofre aberto: sementes de girassol dos antigos, ainda vivas. O caderno manda plantá-las ao longo da trilha nova da Raiz, "para que ela tenha sombra e a colina tenha flor". Engenharia com carinho.',
  91: 'A brigada monta a base final numa gruta seca. Estacas contadas, cordas enroladas, sementes no seguro. No centro da mesa, o mapa das trilhas de gema. Falta pouco. Falta o mais difícil.',
  92: 'Pippa encontra rachaduras novas no teto da gruta vizinha: a Raiz passou a poucos metros dali esta noite. Dá para ouvir a respiração dela, um vento lento e fundo. Impressiona até o Capitão.',
  93: 'Flip voa o reconhecimento final e volta pálida: a ponta da Raiz alcançou o desfiladeiro. Amanhã ela escolhe: rio pelo caminho das vilas, ou Poço Doce pelo caminho do plano. A noite é de vigília.',
  94: 'Ninguém dorme. A Vovó canta baixinho, Broca afia a picareta de estimação, Rolinho se enrola perto de Lume. "Medo?", pergunta o pequeno. "Muito", responde o vaga-lume. "Por isso vamos dar certo."',
  95: 'Antes do amanhecer, o Capitão reúne todos: "O plano tem cem passos e cada um de vocês sabe os seus. A Raiz não é inimiga. É a maior moradora da colônia voltando para a cama. Vamos acompanhá-la."',
  96: 'As últimas gemas das Galerias entram na mochila com cerimônia. São as que vão acender a trilha nova. Lume confere a lista duas vezes. Engenheiro que é engenheiro confere duas vezes.',
  97: 'A brigada desce a rampa final em silêncio, luzes apagadas para poupar as gemas. Atrás deles, as Galerias inteiras brilham de novo. À frente, o Coração da Colônia bate devagar. Rangendo.',

  // ---- Capítulo 5 · O Coração da Colônia (Difícil 86-105, ids 98-117) ----
  98: 'O Coração da Colônia é onde tudo começou: a primeira câmara, a primeira gema, a primeira raiz plantada para segurar a colina. Agora é um labirinto vivo, remexido pelo despertar da Raiz.',
  99: 'Primeira tarefa: reabrir as câmaras de luz originais, selatas pelos fundadores. Cada uma é um quebra-cabeça de mestre. "Eles não facilitaram", geme Pippa. "Eles confiaram", corrige o Capitão.',
  100: 'A primeira câmara de luz acende com sete gemas devolvidas. O chão vibra suave, como um suspiro de alívio. A Raiz sentiu. A brigada também: o plano funciona.',
  101: 'As estacas entram no jogo: fincadas nos pontos do desenho antigo, desviam a ponta da Raiz centímetro a centímetro. Errar a posição de uma é refazer o dia inteiro. Broca não erra.',
  102: 'Um braço da Raiz bloqueia o corredor das câmaras do sul. Machucar, jamais. A brigada constrói um desvio de caixas e pedras que convida o braço a escorregar para o lado. Ele aceita.',
  103: 'Rolinho descobre que consegue dormir encostado na Raiz e sonhar os sonhos dela: campos de flor, chuva boa, raízes de mãos dadas por baixo do mundo. Acorda chorando e sorrindo ao mesmo tempo.',
  104: 'Segunda câmara de luz acesa. O rangido já não assusta: virou conversa. A Vovó canta pergunta, a Raiz range resposta. "Estamos negociando", explica ela, servindo chá.',
  105: 'O trecho mais perigoso: guiar a ponta principal pela Ponte de Pedra, acima do vazio. Cordas de seda, estacas, trilha de gemas e o coração na boca. A travessia dura uma tarde inteira. Dá certo.',
  106: 'Do outro lado da ponte, a brigada planta a primeira fileira de girassóis dos fundadores. "Quando eles crescerem, isso aqui vai ser um corredor de sol", imagina Flip. Já é, um pouquinho.',
  107: 'Terceira câmara. As travas desta são de pedra maciça e a picareta de estimação de Broca quebra no meio do serviço. Ela pega uma nova sem cerimônia: "Ferramenta serve à obra, não o contrário."',
  108: 'A água do Poço Doce já se escuta ao longe, um barulhinho redondo e generoso. A Raiz estica na direção dele, mais rápida. Agora é guiar com precisão dobrada: a sede dela cresceu.',
  109: 'Um desabamento antigo esconde a entrada da quarta câmara. O mapa diz "porta", os olhos dizem "parede". A brigada acredita no mapa, e a TNT resolve a discussão. Os fundadores agradecem, de onde estiverem.',
  110: 'Quarta câmara acesa. Metade do Coração já brilha. Lume percebe que a própria luz voltou ao normal, forte como nunca. Devolver as irmãs da sua gema devolveu algo para ele também.',
  111: 'A ponta da Raiz chega à beira do Poço Doce e hesita, desconfiada. É a Vovó quem resolve: canta a canção de beber que a família dela guardou por gerações. A Raiz mergulha devagar. E bebe.',
  112: 'O gole da Raiz dura horas e enche a caverna de um som de chuva ao contrário. A brigada aproveita para acender a quinta câmara. Tudo em ordem, tudo no ritmo. Engenharia é isso: ritmo.',
  113: 'Saciada, a Raiz começa a se acomodar ao longo da trilha nova. Cada volta do corpo dela precisa de escoras e paciência. A brigada trabalha em turnos. Ninguém quer estar dormindo quando ela dormir.',
  114: 'Pippa e Flip fazem a última varredura das câmaras laterais e voltam com as gemas finais, empoeiradas e perfeitas. O caderno dos fundadores ganha um visto em cada página. Quase lá.',
  115: 'A sexta câmara guarda o enigma dos enigmas: cinco insetos, cinco posições, uma solução. A brigada inteira entra no tabuleiro, cada um sendo peça e jogador. É a fase mais difícil das suas vidas. É também a favorita.',
  116: 'Com a sexta câmara acesa, o Coração inteiro pulsa luz. A Raiz boceja um rangido comprido e enrosca a ponta na primeira fileira de girassóis, como quem abraça um travesseiro.',
  117: 'Resta selar a trilha: a última fileira de gemas, na ordem exata do desenho antigo. Lume posiciona uma por uma, mão firme, luz alta. Quando a última encaixa, o silêncio é total. A Raiz dorme.',

  // ---- Epílogo · A Última Luz (Bônus 11-15, ids 118-122) -----------------
  118: 'A colônia inteira desce para ver a Raiz dormindo na cama nova, cercada de luz e girassol. Mas o Capitão reúne a brigada num canto: "O caderno tem um capítulo final. Cinco câmaras secretas. Para os melhores."',
  119: 'São as Câmaras dos Fundadores: os cinco quebra-cabeças que eles usavam para escolher quem guardaria a colônia depois deles. Ninguém as abriu em cem gerações. A brigada entra na primeira sem hesitar.',
  120: 'Cada câmara vencida acende um nome no Salão dos Guardiões: Terra. Pippa. Broca. Flip. As paredes antigas parecem aprovar. Rolinho pula: "E o Lume? E o meu?" A vovó ri: "Calma, broto. Uma câmara de cada vez."',
  121: 'A penúltima câmara é pura maldade elegante: tudo que o jogo ensinou, junto, ao mesmo tempo. A brigada sai dela exausta e gargalhando. "Os fundadores tinham senso de humor", reconhece Broca.',
  122: 'Na última câmara não há gema nenhuma: há um espelho de cristal. Quem resolve o enigma vê o próprio reflexo brilhando no Salão dos Guardiões. A colônia está segura, a Raiz sonha, e toda luz que você devolveu continua acesa. Obrigado, guardião. Esta história agora também é sua.',
};

/**
 * Trecho da história da fase, com o título do capítulo a que pertence.
 * Retorna null pra fase sem texto (o Renderer mostra o fallback).
 */
export function historiaDaFase(id: number): HistoriaFase | null {
  const texto = TEXTOS[id];
  if (!texto) return null;
  const cap = CAPITULOS.find((c) => id >= c.de && id <= c.ate);
  return { capitulo: cap ? cap.titulo : 'As Gemas de Lógica', texto };
}
