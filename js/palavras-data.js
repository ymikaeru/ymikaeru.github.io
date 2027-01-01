// Palavra do mês — as palavras que podem aparecer na landing.
// Estar aqui não põe a palavra no ar: qual aparece, e a partir de que mês, se
// escolhe no admin (aba "Palavra do mês", landing_config.palavras_mes). Ela fica
// até o mês em que entra a próxima.
//
// O admin lê este mesmo arquivo: o texto de cada palavra fica só aqui.
//
// Critério: dicionário. As letras e o conceito da palavra; nunca doutrina.
//   id        não muda, mesmo que o texto mude: é o que o admin guarda
//   traducao  como costuma ser traduzida
//   letras    [letra, o que ela quer dizer]. Em 誠 e 曇, as partes com que a letra é
//             escrita; em 誠 o 成 também dá o som, então não dizer que é a origem
//             三昧 não tem: as letras só marcam o som da palavra indiana
//   sentido   o resumo do quadro: primeiro a ideia central, de preferência a que as
//             letras mostram (誠: a palavra que se concretiza), e depois só o necessário
//   sentidos  [nome curto, explicação] de cada sentido do dicionário, no "Leia mais"
//             (palavra de um sentido só não tem)
// Sentidos conferidos no Kotobank (Digital Daijisen e Nihon Kokugo Daijiten) e
// letras no Jitsū, em janeiro de 2027.
// Em sentido e sentidos, *asteriscos* viram itálico (palavra estrangeira ou obra).

const PALAVRAS_DO_MES = [
  { id: 'sunao', termo: '素直', leitura: 'sunao', traducao: 'dócil, obediente',
    letras: [['素', 'natural, sem tintura nem enfeite'], ['直', 'reto, direto']],
    sentido: 'O coração reto e sem tintura: não se enfeita, não teima, não esconde.',
    sentidos: [
      ['Natural', 'sem enfeite, tal como é'],
      ['Dócil', 'que não teima nem se opõe ao que ouve'],
      ['Honesto', 'sem mentira nem malícia no coração'],
      ['Reto', 'sem curva, na forma; sem tropeço, no andamento das coisas']
    ] },
  { id: 'makoto', termo: '誠', leitura: 'makoto', traducao: 'sinceridade',
    letras: [['言', 'palavra'], ['成', 'realizar-se']],
    sentido: 'A palavra que se concretiza: o que se diz, se faz, sem falsidade.',
    sentidos: [
      ['Verdade', 'o que é de fato, sem mentira'],
      ['Sinceridade', 'o coração em que sentir, dizer e fazer são uma coisa só'],
      ['Na poesia', 'o sentimento verdadeiro do autor, que aparece na obra'],
      ['Origem', 'de ma, “verdadeiro”, e koto, “coisa” ou “palavra”']
    ] },
  { id: 'sonen', termo: '想念', leitura: 'sōnen', traducao: 'pensamento',
    letras: [['想', 'trazer à mente, imaginar'], ['念', 'guardar no coração']],
    sentido: 'O que surge na mente e se guarda no coração: pensamento e sentimento juntos.' },
  { id: 'innen', termo: '因縁', leitura: 'innen', traducao: 'afinidade, causa',
    letras: [['因', 'causa'], ['縁', 'condição, laço']],
    sentido: 'A causa e o laço que a faz dar fruto: o que liga alguém, desde antes, a uma pessoa, um lugar, um destino.',
    sentidos: [
      ['Causa', 'no budismo, a causa direta de uma coisa e as condições que a ajudam a acontecer'],
      ['Destino', 'o que já vinha decidido de vidas anteriores'],
      ['Ligação', 'o laço antigo com uma pessoa, uma família ou um lugar'],
      ['Origem', 'a razão ou a história de uma coisa']
    ] },
  { id: 'okage', termo: 'お蔭', leitura: 'okage', traducao: 'graça',
    letras: [['蔭', 'sombra, lugar abrigado']],
    sentido: 'A sombra que abriga: a ajuda e a proteção que vêm de outra pessoa, dos deuses ou dos budas.',
    sentidos: [
      ['Amparo', 'a ajuda de uma pessoa ou a proteção de deuses e budas'],
      ['Resultado', 'o bem que uma coisa traz; com ironia, também o mal']
    ] },
  { id: 'mottainai', termo: '勿体ない', leitura: 'mottainai', traducao: 'desperdício, pena',
    letras: [['勿体', 'o peso, a dignidade de uma coisa'], ['ない', 'não há']],
    sentido: 'A pena de desperdiçar e o respeito pelo valor da coisa, numa palavra só.',
    sentidos: [
      ['Desperdício', 'a pena de não aproveitar todo o valor de uma coisa, do tempo ou de um talento'],
      ['Imerecido', 'a gratidão, meio sem jeito, de quem recebe mais do que merece'],
      ['Impróprio', 'no uso antigo, o que não se deve fazer, como faltar com o respeito aos deuses, aos budas ou a um superior']
    ] },
  { id: 'fuhei-fuman', termo: '不平不満', leitura: 'fuhei fuman', traducao: 'insatisfação, reclamação',
    letras: [['不', 'não'], ['平', 'plano, sereno'], ['満', 'cheio']],
    sentido: 'Nem sereno nem satisfeito: falta alguma coisa, e isso aparece no rosto e na fala.',
    sentidos: [
      ['Fuhei', 'o desagrado que aparece no rosto e nas palavras'],
      ['Fuman', 'a falta que se sente quando algo não chega ao que se queria']
    ] },
  { id: 'arigatai', termo: '有難い', leitura: 'arigatai', traducao: 'grato',
    letras: [['有', 'haver, existir'], ['難', 'difícil']],
    sentido: 'Difícil de existir: o que é raro e, por isso, se agradece.',
    sentidos: [
      ['Grato', 'que se agradece como coisa rara'],
      ['Oportuno', 'que acontece em boa hora e alegra'],
      ['Precioso', 'digno de reverência'],
      ['Raro', 'no sentido original, difícil de existir'],
      ['Obrigado', 'vem daqui a palavra *arigatō*']
    ] },
  { id: 'on', termo: '恩', leitura: 'on', traducao: 'favor, graça, gratidão',
    letras: [['恩', 'bondade, bem que se recebe']],
    sentido: 'O bem que se recebe de outra pessoa e que pede gratidão.' },
  { id: 'en', termo: '縁', leitura: 'en', traducao: 'afinidade, relação',
    letras: [['縁', 'laço; também “borda, beira”']],
    sentido: 'O laço que aproxima pessoas e coisas, mesmo por acaso.',
    sentidos: [
      ['Condição', 'no budismo, o que ajuda a causa a dar resultado'],
      ['Encontro', 'o acaso que aproxima e dá começo a uma relação'],
      ['Parentesco', 'o laço entre pais e filhos, marido e mulher, irmãos'],
      ['Relação', 'qualquer ligação com pessoas ou coisas']
    ] },
  { id: 'enryo', termo: '遠慮', leitura: 'enryo', traducao: 'reserva, hesitação',
    letras: [['遠', 'longe'], ['慮', 'pensar, considerar']],
    sentido: 'Pensar longe: medir antes o que se diz, se faz ou se aceita diante dos outros.',
    sentidos: [
      ['Reserva', 'medir as palavras e os atos diante de alguém'],
      ['Recusa', 'deixar de aceitar, ou retirar-se, com cortesia'],
      ['Previsão', 'no sentido original, pensar no futuro distante']
    ] },
  { id: 'toku', termo: '徳', leitura: 'toku', traducao: 'virtude, mérito',
    letras: [['徳', 'virtude; bondade que se recebe']],
    sentido: 'A virtude que a pessoa forma em si e que chega aos outros como um bem.',
    sentidos: [
      ['Virtude', 'o bom caráter, formado pelo esforço'],
      ['Graça', 'o bem que se recebe de alguém, dos deuses ou dos budas'],
      ['Dom', 'a capacidade com que se nasce'],
      ['Riqueza', 'no uso antigo, bens e fortuna']
    ] },
  { id: 'kokoro', termo: '心', leitura: 'kokoro', traducao: 'coração, mente',
    letras: [['心', 'vem do desenho de um coração']],
    sentido: 'Mente e coração numa palavra só: onde se pensa, se sente e se quer.',
    sentidos: [
      ['Mente', 'o que pensa e julga'],
      ['Coração', 'o que sente e se compadece'],
      ['Vontade', 'a intenção de fazer'],
      ['Essência', 'o sentido mais fundo de uma coisa ou de uma arte'],
      ['O órgão', 'o coração do corpo tem outro nome, *shinzō*']
    ] },
  { id: 'hara', termo: '腹', leitura: 'hara', traducao: 'barriga, ventre',
    letras: [['腹', 'barriga; o íntimo']],
    sentido: 'O íntimo da pessoa, que o japonês põe na barriga: a intenção, a coragem, a raiva.',
    sentidos: [
      ['Barriga', 'a parte do corpo, o estômago, o ventre da mãe'],
      ['Intenção', 'o que a pessoa pensa de verdade'],
      ['Coragem', 'a firmeza e a largueza de ânimo'],
      ['Sentimento', 'o que se sente por dentro, como a raiva']
    ] },
  { id: 'gaman', termo: '我慢', leitura: 'gaman', traducao: 'suportar, ter paciência',
    letras: [['我', 'eu'], ['慢', 'orgulho']],
    sentido: 'Aguentar calado a dor, o incômodo ou a vontade. Antes, no budismo, era o orgulho do eu.',
    sentidos: [
      ['Paciência', 'suportar a dor, o incômodo ou a vontade'],
      ['Teimosia', 'insistir na própria vontade'],
      ['Orgulho', 'no budismo, achar-se superior, por apego ao próprio eu']
    ] },
  { id: 'rei', termo: '礼', leitura: 'rei', traducao: 'gratidão, respeito, etiqueta',
    letras: [['礼', 'cortesia, respeito']],
    sentido: 'O respeito que ganha forma: nas maneiras, na reverência, no agradecimento.',
    sentidos: [
      ['Regra', 'as maneiras que mantêm a ordem e a boa relação entre as pessoas'],
      ['Reverência', 'inclinar a cabeça em sinal de respeito'],
      ['Agradecimento', 'as palavras ou o presente com que se agradece'],
      ['Cerimônia', 'o rito solene']
    ] },
  { id: 'sewa', termo: '世話', leitura: 'sewa', traducao: 'cuidado, ajuda',
    letras: [['世', 'mundo, sociedade'], ['話', 'fala, conversa']],
    sentido: 'Dar-se ao trabalho por alguém: cuidar, apresentar, arranjar um emprego.',
    sentidos: [
      ['Cuidado', 'atender alguém e fazer o que for preciso'],
      ['Intermediação', 'apresentar pessoas ou arranjar algo, como um emprego'],
      ['Trabalho', 'o incômodo que uma coisa dá'],
      ['Conversa', 'a fala de todo dia, do povo']
    ] },
  { id: 'giri', termo: '義理', leitura: 'giri', traducao: 'obrigação, dever',
    letras: [['義', 'o que é justo'], ['理', 'razão']],
    sentido: 'O dever que nasce da relação: o que se faz para não faltar com alguém, mesmo sem vontade.',
    sentidos: [
      ['Razão', 'o caminho certo das coisas e da conduta'],
      ['Dever', 'o que a posição e a moral pedem que se faça ou retribua'],
      ['Formalidade', 'o que se faz só para manter a relação'],
      ['Parentesco', 'o que não vem do sangue, como o de sogros e cunhados']
    ] },
  { id: 'muri', termo: '無理', leitura: 'muri', traducao: 'impossível, forçado',
    letras: [['無', 'sem'], ['理', 'razão']],
    sentido: 'Contra a razão das coisas: querer à força o que a situação, ou o corpo, não permite.',
    sentidos: [
      ['Sem razão', 'que não faz sentido nem é justo'],
      ['Impossível', 'que é muito difícil ou não dá para fazer'],
      ['Forçado', 'que se faz à força']
    ] },
  { id: 'jama', termo: '邪魔', leitura: 'jama', traducao: 'obstáculo, atrapalhar',
    letras: [['邪', 'mau, torto'], ['魔', 'demônio']],
    sentido: 'O demônio no caminho: o que atrapalha. No budismo, era o que impede a prática.',
    sentidos: [
      ['Obstáculo', 'o que fica no caminho ou impede'],
      ['Visita', 'modo cortês de dizer que se vai à casa de alguém'],
      ['Demônio', 'no budismo, o sentido original: o que impede a prática']
    ] },
  { id: 'chie', termo: '智慧', leitura: 'chie', traducao: 'sabedoria, inteligência',
    letras: [['智', 'saber, discernir'], ['慧', 'perceber com clareza']],
    sentido: 'Perceber com clareza e saber o que fazer.',
    sentidos: [
      ['Juízo', 'compreender a razão das coisas e resolver o que aparece'],
      ['Sabedoria', 'no budismo, ver as coisas como são e reconhecer a verdade']
    ] },
  { id: 'shugyo', termo: '修行', leitura: 'shugyō', traducao: 'treinamento, aprimoramento',
    letras: [['修', 'cultivar, corrigir'], ['行', 'praticar; também “ir”']],
    sentido: 'O treino longo e disciplinado com que a pessoa se cultiva, num caminho religioso ou numa arte.',
    sentidos: [
      ['Prática', 'no budismo, purificar o corpo e a mente em busca do despertar'],
      ['Peregrinação', 'andar de lugar em lugar, pedindo esmolas ou visitando templos'],
      ['Treino', 'esforçar-se para dominar um saber ou uma arte']
    ] },
  { id: 'jihi', termo: '慈悲', leitura: 'jihi', traducao: 'misericórdia, compaixão',
    letras: [['慈', 'afeto, benevolência'], ['悲', 'tristeza; também “compaixão”']],
    sentido: 'O amor que quer dar alegria e a compaixão que quer tirar o sofrimento.',
    sentidos: [
      ['No budismo', 'a compaixão dos budas, que dá alegria às pessoas e tira seu sofrimento'],
      ['Na fala comum', 'o carinho e a pena que se têm por alguém']
    ] },
  { id: 'akirame', termo: '諦め', leitura: 'akirame', traducao: 'desistência, resignação',
    letras: [['諦', 'tornar claro; no budismo, “verdade”']],
    sentido: 'Ver com clareza que não é possível, e deixar de querer.' },
  { id: 'ga', termo: '我', leitura: 'ga', traducao: 'ego',
    letras: [['我', 'eu']],
    sentido: 'O eu que se põe à frente: insiste na própria vontade e não ouve os outros.',
    sentidos: [
      ['Consciência', 'a noção que cada um tem de si'],
      ['Teimosia', 'insistir na própria vontade e não ouvir os outros'],
      ['No budismo', 'a pessoa em si e o centro da sua vida']
    ] },
  { id: 'ki', termo: '気', leitura: 'ki', traducao: 'energia, espírito',
    letras: [['気', 'ar, sopro; força, ânimo']],
    sentido: 'O que move a vida e não se vê: o sopro, o ar, o ânimo, a atenção.',
    sentidos: [
      ['Respiração', 'o sopro'],
      ['Mente', 'a consciência, o humor, a atenção, a vontade'],
      ['Ar', 'o ar, o vapor e os gases da natureza'],
      ['Clima', 'o que se sente num lugar']
    ] },
  { id: 'seken', termo: '世間', leitura: 'seken', traducao: 'mundo, sociedade',
    letras: [['世', 'mundo, geração'], ['間', 'espaço entre']],
    sentido: 'O mundo dos outros: parentes, vizinhos, colegas, todos os que podem ver e comentar.',
    sentidos: [
      ['Sociedade', 'o lugar da vida de todo dia e as pessoas que estão nele'],
      ['Convívio', 'as relações de uma pessoa e até onde elas vão'],
      ['Aparência', 'no uso antigo, a imagem diante dos outros'],
      ['Mundo', 'no budismo, os seres vivos e a terra que os abriga']
    ] },
  { id: 'satori', termo: '悟り', leitura: 'satori', traducao: 'iluminação',
    letras: [['悟', 'perceber, despertar']],
    sentido: 'Perceber a verdade de uma coisa, como quem desperta.',
    sentidos: [
      ['Compreensão', 'perceber o verdadeiro sentido de uma coisa'],
      ['Despertar', 'no budismo, vencer a ilusão e alcançar a verdade eterna']
    ] },
  { id: 'rikutsu', termo: '理屈', leitura: 'rikutsu', traducao: 'lógica, teoria',
    letras: [['理', 'razão'], ['屈', 'dobrar, curvar']],
    sentido: 'A razão que explica, ou a razão que se dobra para servir de desculpa.',
    sentidos: [
      ['Razão', 'a ordem lógica das coisas'],
      ['Argumento', 'a explicação torcida para parecer certa']
    ] },
  { id: 'joshiki', termo: '常識', leitura: 'jōshiki', traducao: 'bom senso, senso comum',
    letras: [['常', 'de sempre, comum'], ['識', 'saber']],
    sentido: 'O senso comum e o bom senso numa palavra só: o que todos sabem e o juízo de quem age conforme isso.',
    sentidos: [
      ['Bom senso', 'o conhecimento e o juízo que se esperam de qualquer pessoa'],
      ['Origem', 'espalhou-se na era Meiji (1868–1912), como tradução do inglês “common sense”']
    ] },
  { id: 'okuyukashii', termo: '奥床しい', leitura: 'okuyukashii', traducao: 'discreto, refinado',
    letras: [['奥', 'o fundo, a parte de dentro'], ['床しい', 'que dá vontade de ir ver']],
    sentido: 'Dá vontade de conhecer o fundo: a fineza que não se exibe e, por isso, atrai.',
    sentidos: [
      ['Refinado', 'que tem profundidade e dignidade, e por isso atrai'],
      ['Atraente', 'no sentido original, que dá vontade de conhecer o que está no fundo']
    ] },
  { id: 'kumori', termo: '曇り', leitura: 'kumori', traducao: 'nuvem, mácula',
    letras: [['日', 'sol'], ['雲', 'nuvem']],
    sentido: 'O que cobre e tira a claridade: do céu, de um espelho, do rosto, do coração.',
    sentidos: [
      ['Nuvens', 'o céu encoberto'],
      ['Embaçado', 'a falta de brilho ou de transparência, como num espelho'],
      ['Tristeza', 'a sombra no rosto ou no coração'],
      ['Culpa', 'o que a pessoa esconde e lhe pesa na consciência']
    ] },
  { id: 'sekkaku', termo: '折角', leitura: 'sekkaku', traducao: 'com tanto esforço, já que',
    letras: [['折', 'quebrar'], ['角', 'chifre']],
    sentido: 'Custou esforço, como quebrar um chifre, ou é raro: seria uma pena não aproveitar.',
    sentidos: [
      ['Com esforço', 'apesar da dificuldade, de propósito'],
      ['Raro', 'a boa ocasião, que não se quer perder'],
      ['Origem', 'de uma história chinesa em que vencer um debate foi “quebrar o chifre do cervo”']
    ] },
  { id: 'kotodama', termo: '言霊', leitura: 'kotodama', traducao: 'espírito da palavra',
    letras: [['言', 'palavra'], ['霊', 'espírito']],
    sentido: 'O espírito que mora na palavra: no Japão antigo, acreditava-se que o que se dizia acontecia.',
    sentidos: [
      ['Crença', 'a palavra dita faz acontecer o que ela diz'],
      ['Origem', 'já aparece no *Man’yōshū*, coletânea de poemas do século VIII']
    ] },
  { id: 'makaseru', termo: '任せる', leitura: 'makaseru', traducao: 'entregar, confiar',
    letras: [['任', 'encargo, responsabilidade']],
    sentido: 'Deixar nas mãos de alguém em quem se confia, sem dar palpite.',
    sentidos: [
      ['Confiar', 'entregar um trabalho a alguém e deixar que decida'],
      ['Permitir', 'deixar que a pessoa faça como quiser'],
      ['Deixar estar', 'não interferir, deixar correr']
    ] },
  { id: 'anjin-ritsumei', termo: '安心立命', leitura: 'anshin ritsumei', traducao: 'paz de espírito',
    letras: [['安心', 'coração em paz'], ['立命', 'firmar o destino']],
    sentido: 'O coração em paz de quem fez o que podia, deixou o resto com o Céu e não se abala com nada.',
    sentidos: [
      ['Confucionismo', 'dar tudo de si, entregar-se ao que o Céu determina e ficar sereno em qualquer situação'],
      ['Budismo', 'lida *anjin ryūmyō*: a verdadeira paz de quem chegou ao despertar']
    ] },
  { id: 'kuzen-zetsugo', termo: '空前絶後', leitura: 'kūzen zetsugo', traducao: 'inédito, sem precedentes',
    letras: [['空', 'vazio'], ['前', 'antes'], ['絶', 'cortar-se, cessar'], ['後', 'depois']],
    sentido: 'Vazio antes, cortado depois: nunca houve igual e não se espera que volte a haver.',
    sentidos: [
      ['Kūzen', 'vazio antes: até ali, nada que se compare'],
      ['Zetsugo', 'cortado depois: não volta a acontecer'],
      ['No uso', 'o que é raro ao extremo']
    ] },
  { id: 'shinra-bansho', termo: '森羅万象', leitura: 'shinra banshō', traducao: 'todas as coisas',
    letras: [['森', 'árvores cerradas'], ['羅', 'estender-se em fila'], ['万', 'dez mil, isto é, todas'], ['象', 'forma']],
    sentido: 'Tudo o que existe no universo, como árvores que crescem lado a lado, sem fim.',
    sentidos: [
      ['Shinra', 'a imagem de árvores que crescem cerradas, lado a lado, sem fim'],
      ['Banshō', 'todas as coisas e todo tipo de fenômeno'],
      ['Universo', 'aqui, a extensão infinita de espaço e tempo que abrange tudo o que existe'],
      ['Origem', 'expressão budista']
    ] },
  { id: 'kyoshin-tankai', termo: '虚心坦懐', leitura: 'kyoshin tankai', traducao: 'mente aberta',
    letras: [['虚', 'vazio'], ['心', 'coração'], ['坦', 'plano, aberto'], ['懐', 'o que se guarda no peito']],
    sentido: 'O coração vazio e o peito aberto: ver e ouvir sem ideia formada e sem reserva.',
    sentidos: [
      ['Kyoshin', 'coração vazio: sem ideia pronta nem preconceito'],
      ['Tankai', 'peito aberto: sem mágoa nem reserva']
    ] },
  { id: 'shogyo-mujo', termo: '諸行無常', leitura: 'shogyō mujō', traducao: 'impermanência',
    letras: [['諸', 'todos'], ['行', 'o que se forma'], ['無', 'não haver'], ['常', 'permanência']],
    sentido: 'Tudo o que existe muda e passa: nada permanece.',
    sentidos: [
      ['No budismo', 'um dos três princípios que resumem o ensinamento do Buda'],
      ['Na literatura', 'está na abertura do *Heike Monogatari*, a história da queda de um clã poderoso']
    ] },
  { id: 'senpen-banka', termo: '千変万化', leitura: 'senpen banka', traducao: 'mudanças infinitas',
    letras: [['千', 'mil'], ['変', 'mudar'], ['万', 'dez mil'], ['化', 'transformar-se']],
    sentido: 'Mil mudanças, dez mil transformações: o que muda sem parar e de todas as formas.',
    sentidos: [
      ['Variedade', 'tomar muitas formas diferentes'],
      ['Sucessão', 'mudar uma vez depois da outra, sem parar']
    ] },
  { id: 'rinki-ohen', termo: '臨機応変', leitura: 'rinki ōhen', traducao: 'conforme as circunstâncias',
    letras: [['臨', 'estar diante de'], ['機', 'momento, ocasião'], ['応', 'responder'], ['変', 'mudança']],
    sentido: 'Diante do momento, responder à mudança: fazer o que a hora pede, sem fórmula pronta.',
    sentidos: [
      ['Rinki', 'estar diante do momento'],
      ['Ōhen', 'responder à mudança'],
      ['No uso', 'agir do modo certo para cada situação, sem se prender ao modelo']
    ] },
  { id: 'yuzu-muge', termo: '融通無碍', leitura: 'yūzū muge', traducao: 'livre, flexível',
    letras: [['融', 'dissolver-se'], ['通', 'passar'], ['無', 'sem'], ['碍', 'obstáculo']],
    sentido: 'O que passa por tudo sem esbarrar: pensar e agir sem se prender a nada.',
    sentidos: [
      ['Yūzū', 'passar sem parar nem emperrar'],
      ['Muge', 'sem obstáculo'],
      ['No uso', 'o pensamento e a ação livres e à vontade']
    ] },
  { id: 'hatenko', termo: '破天荒', leitura: 'hatenkō', traducao: 'inédito, sem precedentes',
    letras: [['破', 'romper'], ['天荒', 'terra nunca cultivada']],
    sentido: 'Romper a terra nunca cultivada: fazer o que ninguém antes tinha conseguido.',
    sentidos: [
      ['Inédito', 'o que se faz pela primeira vez'],
      ['Origem', 'na China antiga, chamavam de “terra inculta” uma província onde ninguém passava no exame do governo; o primeiro que passou “rompeu” essa terra'],
      ['Hoje', 'muitos japoneses a usam como “ousado”, que não é o sentido original']
    ] },
  { id: 'uchoten', termo: '有頂天', leitura: 'uchōten', traducao: 'eufórico, em êxtase',
    letras: [['有', 'existência'], ['頂', 'topo'], ['天', 'céu']],
    sentido: 'No céu mais alto da existência: tão contente que se esquece de todo o resto.',
    sentidos: [
      ['No budismo', 'o céu que fica no topo do mundo da existência'],
      ['Triunfo', 'o auge da satisfação com o próprio sucesso'],
      ['Arrebatamento', 'perder-se numa coisa, sem ver mais nada']
    ] },
  { id: 'meikyo-shisui', termo: '明鏡止水', leitura: 'meikyō shisui', traducao: 'mente serena',
    letras: [['明', 'límpido'], ['鏡', 'espelho'], ['止', 'parar'], ['水', 'água']],
    sentido: 'Espelho sem mancha, água parada: o coração límpido, que nada turva.',
    sentidos: [
      ['Meikyō', 'espelho sem mancha'],
      ['Shisui', 'água que parou de correr'],
      ['Origem', 'imagem dos clássicos chineses, como o *Zhuangzi*']
    ] },
  { id: 'wako-dojin', termo: '和光同塵', leitura: 'wakō dōjin', traducao: 'esconder os próprios talentos',
    letras: [['和', 'suavizar'], ['光', 'luz'], ['同', 'tornar-se igual'], ['塵', 'poeira']],
    sentido: 'Suavizar a própria luz e juntar-se à poeira: ter valor e viver entre todos, sem mostrá-lo.',
    sentidos: [
      ['No uso', 'esconder o saber e o talento e viver como os outros'],
      ['No budismo', 'os budas que suavizam a sua luz e vêm a este mundo, em outra forma, para salvar as pessoas'],
      ['Origem', 'do *Tao Te Ching*, de Laozi']
    ] },
  { id: 'intoku', termo: '陰徳', leitura: 'intoku', traducao: 'virtude oculta',
    letras: [['陰', 'sombra, o que fica oculto'], ['徳', 'virtude']],
    sentido: 'O bem feito na sombra, sem que ninguém fique sabendo.',
    sentidos: [
      ['Boa ação', 'a que se faz em segredo'],
      ['O contrário', '*yōtoku* (陽徳), o bem feito à vista de todos']
    ] },
  { id: 'yugen', termo: '幽玄', leitura: 'yūgen', traducao: 'mistério, profundidade',
    letras: [['幽', 'tênue, oculto'], ['玄', 'escuro, profundo']],
    sentido: 'O que é profundo e velado: sente-se, mas não se vê até o fundo.',
    sentidos: [
      ['Profundidade', 'o que a inteligência humana não consegue medir'],
      ['Elegância', 'a graça fina e nobre'],
      ['Na arte', 'na poesia e no teatro nô, a beleza que não está dita, só se sente por trás das palavras']
    ] },
  { id: 'sanmai', termo: '三昧', leitura: 'sanmai', traducao: 'concentração',
    sentido: 'A mente posta numa coisa só, mergulhada nela por inteiro.',
    sentidos: [
      ['No budismo', 'a mente firme num só ponto, sem se dispersar'],
      ['No dia a dia', 'dita *zanmai* depois de outra palavra: viver mergulhado só naquilo'],
      ['Origem', 'do sânscrito *samādhi*; as letras só marcam o som']
    ] }
];

window.PALAVRAS_DO_MES = PALAVRAS_DO_MES;
