'use strict';

const TOPICS = { n: 'Numerais', v: 'Verbos', i: 'Interjeições', s: 'Sujeito e Predicado' };
const LEVELS = ['Fácil', 'Intermediário', 'Desafiador'];
const QUESTIONS = [];
function question(topic, level, sub, type, prompt, answer, choices, explanation, tip) {
  QUESTIONS.push({ id: topic + (QUESTIONS.filter(q => q.topic === topic).length + 1),
    topic, level, sub, type, prompt, answer, choices, explanation, tip });
}
const numeralKinds = ['Cardinal', 'Ordinal', 'Multiplicativo', 'Fracionário'];
const numeralBank = [
  ['Duas alunas desenharam o mapa.', 'Duas', 0], ['Caio trouxe sete lápis.', 'sete', 0],
  ['Li onze páginas de manhã.', 'onze', 0], ['Há quinze livros no cesto.', 'quinze', 0],
  ['Separei vinte figurinhas.', 'vinte', 0],
  ['Bia chegou em primeiro lugar.', 'primeiro', 1], ['A segunda equipe usou papel azul.', 'segunda', 1],
  ['Meu andar é o terceiro.', 'terceiro', 1], ['Lia abriu a quarta gaveta.', 'quarta', 1],
  ['O quinto capítulo é curto.', 'quinto', 1],
  ['A receita rendeu o dobro.', 'dobro', 2], ['Hoje a turma leu o triplo.', 'triplo', 2],
  ['A caixa maior guarda o quádruplo.', 'quádruplo', 2], ['O time fez o quíntuplo dos pontos de ontem.', 'quíntuplo', 2],
  ['O desenho ficou com o sêxtuplo da largura original.', 'sêxtuplo', 2],
  ['Comi meia maçã.', 'meia', 3], ['Davi tomou metade do suco.', 'metade', 3],
  ['Sobrou um terço da pizza.', 'um terço', 3], ['Pintei um quarto da folha.', 'um quarto', 3],
  ['Usei dois quintos da fita.', 'dois quintos', 3]
];
const meanings = ['indica uma quantidade', 'mostra uma posição em uma ordem',
  'indica uma quantidade multiplicada', 'representa uma parte de um todo'];
const hints = ['Pergunte: quantos?', 'Imagine uma fila. Em que posição?', 'Pense na pergunta: quantas vezes mais em relação ao valor inicial? Aqui, dobro significa duas vezes o valor.', 'Imagine repartir algo em partes iguais.'];
for (const [sentence, word, kind] of numeralBank) {
  const words = sentence.replace('.', '').replace(word, word.replaceAll(' ', '|')).split(' ').map(part => part.replaceAll('|', ' '));
  question('n', 0, 'Identificação', 'words', sentence + '\nToque no numeral.', word, [...new Set(words)],
    '“' + word + '” ' + meanings[kind] + '.', hints[kind]);
  question('n', 1, 'Classificação', 'choice', sentence + '\nComo se classifica “' + word + '”?', numeralKinds[kind], numeralKinds,
    'É ' + numeralKinds[kind].toLowerCase() + ' porque ' + meanings[kind] + '.', hints[kind]);
}
const numericProblems = [
  ['Luna tem 4 selos e ganha mais 2. Ela tem ___ selos.', 'seis', 'cinco|seis|sétimo', '4 + 2 = 6. Seis é uma quantidade.'],
  ['Uma cesta tem 10 peras. Tiramos 3 e restam ___.', 'sete', 'sete|sétimas|treze', '10 menos 3 dá 7.'],
  ['Há 3 caixas com 4 lápis em cada uma. São ___ lápis.', 'doze', 'sete|décimo segundo|doze', '3 grupos de 4 somam 12 lápis.'],
  ['O ônibus tinha 12 pessoas e entraram 5. Agora há ___ pessoas.', 'dezessete', 'dezessete|sete|décima sétima', '12 + 5 = 17.'],
  ['Na fila, Iara vem logo depois da sexta pessoa. Qual é a posição de Iara?', 'sétima', 'sete|quinta|sétima', 'A sétima posição vem logo após a sexta.'],
  ['Há 8 corredores. Leo termina por último. Em que lugar?', 'oitavo', 'oito|oitavo|sétimo', 'Em uma corrida com oito pessoas, a última é a oitava.'],
  ['Mila ficou em quarto e ganhou uma posição. Em que lugar ficou?', 'terceiro', 'quinto|três|terceiro', 'Ao avançar uma posição a partir do quarto lugar, ela chega ao terceiro.'],
  ['Em uma sequência de dez capítulos, qual vem antes do décimo?', 'nono', 'nove|nono|décimo primeiro', 'O nono capítulo ocupa a posição 9.'],
  ['Se o bolo menor rende 4 fatias, quantas fatias rende um bolo com o dobro desse rendimento?', '8', '2|6|8', 'Dobro significa 2 × 4 = 8.'],
  ['Nina pulou 5 vezes. Rui pulou o triplo. Quantos pulos Rui deu?', '15', '8|10|15', 'Triplo significa 3 × 5 = 15.'],
  ['No vaso pequeno cabem 2 litros. No grande cabe o quádruplo. Quantos litros cabem nele?', '8', '4|6|8', 'Quádruplo significa multiplicar por quatro.'],
  ['Uma volta na pista tem 100 metros. Joana percorreu o triplo dessa distância. Quanto ela andou?', '300 metros', '200 metros|300 metros|103 metros', 'Três vezes 100 metros são 300 metros.'],
  ['Uma cesta tem 8 pães. Só metade é integral. Quantos são integrais?', '4', '2|4|6', 'Divida 8 em dois grupos iguais. Cada grupo tem 4.'],
  ['Um jogo tem 12 peças. Lu usou um terço delas. Quantas usou?', '4', '3|4|6', 'Divida 12 em três grupos iguais e escolha um grupo.'],
  ['Uma bandeja tem 16 brigadeiros. Beto comeu um quarto. Quantos comeu?', '4', '4|8|12', 'Um quarto de 16 é 16 dividido por 4.'],
  ['Um chocolate tem 15 quadradinhos. Sara comeu dois quintos. Quantos comeu?', '6', '3|5|6', 'Divida 15 em cinco grupos de três. Dois grupos somam seis.']
];
for (const [index, [prompt, answer, options, explanation]] of numericProblems.entries()) {
  question('n', 2, 'Numerais no cotidiano', index < 4 ? 'blank' : 'choice', prompt, answer, options.split('|'), explanation, hints[Math.floor(index / 4)]);
}
for (const [prompt, pairs, explanation] of [
  ['Ligue cada expressão ao tipo de numeral.', [['quarenta', 'Cardinal'], ['décima', 'Ordinal'], ['metade', 'Fracionário']], 'Quarenta conta, décima ordena e metade divide em duas partes iguais.'],
  ['Ligue cada numeral à sua ideia.', [['quádruplo', 'quatro vezes'], ['quarta', 'posição 4'], ['um quarto', 'uma de quatro partes']], 'O contexto mostra se o quatro multiplica, ordena ou divide.']
]) question('n', 2, 'Associação', 'match', prompt, pairs, pairs.map(pair => pair[1]), explanation, 'Leia primeiro todas as opções e procure o par mais claro.');
question('n', 2, 'Comparação', 'bool', '“Em segundo lugar” informa quantas pessoas participaram.', 'Falso', ['Verdadeiro', 'Falso'], 'Segundo indica a posição de quem chegou, que é diferente da quantidade de participantes.', hints[1]);
question('n', 2, 'Comparação', 'bool', 'Em “o dobro de seis é doze”, dobro é um numeral multiplicativo.', 'Verdadeiro', ['Verdadeiro', 'Falso'], 'Dobro indica duas vezes o valor inicial.', hints[2]);

const verbs = [
  ['A capivara mergulhou no lago.', 'mergulhou', 'mergulhar', 'Ação', 'Passado'],
  ['A turma desenha no pátio.', 'desenha', 'desenhar', 'Ação', 'Presente'],
  ['Nina guardará os brinquedos.', 'guardará', 'guardar', 'Ação', 'Futuro'],
  ['O bebê dormiu cedo.', 'dormiu', 'dormir', 'Ação', 'Passado'],
  ['Pedro escreve cartas.', 'escreve', 'escrever', 'Ação', 'Presente'],
  ['A biblioteca estará aberta.', 'estará', 'estar', 'Estado', 'Futuro'],
  ['O corredor ficou vazio.', 'ficou', 'ficar', 'Estado', 'Passado'],
  ['A rua parece tranquila.', 'parece', 'parecer', 'Estado', 'Presente'],
  ['O museu permanecerá fechado.', 'permanecerá', 'permanecer', 'Estado', 'Futuro'],
  ['A sala estava silenciosa.', 'estava', 'estar', 'Estado', 'Passado'],
  ['Choveu durante a tarde.', 'Choveu', 'chover', 'Fenômeno da natureza', 'Passado'],
  ['Amanhã nevará na serra.', 'nevará', 'nevar', 'Fenômeno da natureza', 'Futuro'],
  ['Troveja aqui no verão.', 'Troveja', 'trovejar', 'Fenômeno da natureza', 'Presente'],
  ['Ventou muito na praia.', 'Ventou', 'ventar', 'Fenômeno da natureza', 'Passado'],
  ['Hoje garoa desde cedo.', 'garoa', 'garoar', 'Fenômeno da natureza', 'Presente'],
  ['Lia abrirá a janela.', 'abrirá', 'abrir', 'Ação', 'Futuro'],
  ['As árvores cresceram muito.', 'cresceram', 'crescer', 'Ação', 'Passado'],
  ['Eu reparto os biscoitos.', 'reparto', 'repartir', 'Ação', 'Presente'],
  ['Nós correremos no parque.', 'correremos', 'correr', 'Ação', 'Futuro'],
  ['O cachorro saltou sobre a poça.', 'saltou', 'saltar', 'Ação', 'Passado']
];
for (const [index, [sentence, word, infinitive, kind, tense]] of verbs.entries()) {
  question('v', 0, 'Identificação de verbos', 'words', sentence + '\nToque no verbo.', word, [...new Set(sentence.slice(0, -1).split(' '))],
    '“' + word + '” é uma forma do verbo ' + infinitive + '.', 'Procure a palavra que indica ação, estado ou fenômeno da natureza.');
  const ending = infinitive.slice(-2).toUpperCase();
  if (index < 9) question('v', 1, 'Infinitivo', 'choice', sentence + '\nQual é a terminação de “' + infinitive + '” no infinitivo?', ending, ['AR', 'ER', 'IR'], 'As duas últimas letras de “' + infinitive + '” são ' + ending + '.', 'O infinitivo é a forma que encontramos no dicionário.');
  else question('v', 1, 'Sentido do verbo', 'choice', sentence + '\nO verbo indica o quê?', kind, ['Ação', 'Estado', 'Fenômeno da natureza'],
    '“' + word + '” indica ' + kind.toLowerCase() + ' nessa frase.', 'Pergunte se alguém faz algo, se a frase descreve um estado ou se algo ocorre na natureza.');
  if (index < 12) question('v', 2, 'Tempos verbais', 'choice', sentence + '\nQual é o tempo do verbo “' + word + '”?', tense, ['Passado', 'Presente', 'Futuro'],
    '“' + word + '” está no ' + tense.toLowerCase() + '.', 'Imagine uma linha do tempo com ontem, hoje e amanhã.');
}
for (const [prompt, answer, choices, explanation] of [
  ['Ontem eu canto no coral.\nEscolha o verbo para corrigir essa frase.', 'cantei', 'cantarei|cantei|canto', '“Ontem” pede uma forma no passado.'],
  ['Amanhã nós pulamos corda.\nQual forma de futuro mantém “nós”?', 'pularemos', 'pularão|pulamos|pularemos', '“Pularemos” combina com “nós” e indica futuro.'],
  ['As meninas abriram o portão ontem.\nComo fica o verbo no presente?', 'abrem', 'abrirão|abrem|abre', '“Abrem” indica presente e combina com “as meninas”.'],
  ['Eu ___ um bilhete agora. (escrever)', 'escrevo', 'escrevem|escrevo|escreveremos', '“Escrevo” combina com “eu” e indica presente.'],
  ['Tu ___ bola todos os dias. (jogar)', 'jogas', 'jogo|jogam|jogas', 'Na concordância padrão, “tu” combina com “jogas”.'],
  ['Elas ___ a lição amanhã. (terminar)', 'terminarão', 'terminaremos|terminaram|terminarão', '“Terminarão” combina com “elas” e indica futuro.']
]) question('v', 2, 'Conjugação e tempos verbais', 'blank', prompt, answer, choices.split('|'), explanation, 'Encontre quem pratica a ação e a palavra que indica quando.');
question('v', 2, 'Construção de frases', 'order', 'Organize as palavras. Comece com “Amanhã” e escreva quem fará a visita antes do verbo.', ['Amanhã', 'nós', 'visitaremos', 'Recife.'], ['Amanhã', 'nós', 'visitaremos', 'Recife.'], '“Visitaremos” está no futuro e concorda com “nós”.', 'Comece com a ideia de tempo e depois diga quem fará a visita.');
question('v', 2, 'Pronomes', 'match', 'Ligue o pronome à forma correta do verbo escrever no presente.', [['eu', 'escrevo'], ['nós', 'escrevemos'], ['eles', 'escrevem']], ['escrevo', 'escrevemos', 'escrevem'], 'A terminação muda de acordo com a pessoa ou o grupo.', 'Leia cada par em voz alta.');

const interjections = [
  ['— Viva! Ganhamos o jogo.', 'Viva', 'Alegria', 'Uma vitória deixa a turma contente.'],
  ['— Oba! Hoje tem passeio.', 'Oba', 'Alegria', 'A criança comemora o passeio.'],
  ['— Que pena! A feira foi cancelada.', 'Que pena', 'Tristeza', 'O cancelamento causa tristeza.'],
  ['— Ai de mim! Meu desenho favorito se rasgou.', 'Ai de mim', 'Tristeza', 'A perda do desenho causa tristeza.'],
  ['— Ué! A chave estava aqui agora mesmo.', 'Ué', 'Surpresa', 'A chave sumiu de um lugar esperado.'],
  ['— Opa! Você chegou mais cedo do que eu esperava.', 'Opa', 'Surpresa', 'A chegada antecipada pegou a pessoa de surpresa.'],
  ['— Socorro! Tenho medo de ficar no escuro.', 'Socorro', 'Medo', 'A pessoa assustada pede ajuda.'],
  ['— Credo! Que susto com esse barulho!', 'Credo', 'Medo', 'A fala expressa susto diante do barulho.'],
  ['— Ai! Torci o tornozelo.', 'Ai', 'Dor', 'A torção dói.'],
  ['— Ui! Queimei a ponta do dedo.', 'Ui', 'Dor', 'A queimadura provoca dor.'],
  ['— Ufa! Encontrei meu caderno perdido.', 'Ufa', 'Alívio', 'A busca preocupante terminou bem.'],
  ['— Ainda bem! O cachorro voltou para casa.', 'Ainda bem', 'Alívio', 'Saber que o cachorro voltou encerra a preocupação.'],
  ['— Nossa! Que pintura maravilhosa!', 'Nossa', 'Admiração', 'A pessoa ficou impressionada com a pintura.'],
  ['— Uau! Que castelo de areia perfeito!', 'Uau', 'Admiração', 'O castelo ficou impressionante.'],
  ['— Olá! Que bom falar com você.', 'Olá', 'Saudação', 'A palavra serve para cumprimentar.'],
  ['— Oi! Sou a nova vizinha.', 'Oi', 'Saudação', 'A vizinha cumprimenta antes de se apresentar.'],
  ['— Psiu! O bebê finalmente dormiu. Falem baixinho.', 'Psiu', 'Silêncio', 'A pessoa quer evitar que o bebê acorde.'],
  ['— Shh! Estamos na biblioteca. Vamos ler em silêncio.', 'Shh', 'Silêncio', 'A pessoa pede silêncio para a leitura.'],
  ['— Eba! A nossa turma vai brincar no pátio.', 'Eba', 'Alegria', 'A notícia é motivo de comemoração.'],
  ['— Ah! Terminei a tarefa e posso descansar.', 'Ah', 'Alívio', 'A tarefa acabou e a pessoa enfim pode descansar.']
];
for (const [index, [sentence, word, sense, explanation]] of interjections.entries()) {
  const choices = [word, ...sentence.split('! ')[1].match(/[\p{L}]+/gu).filter(item => item.toLowerCase() !== word.toLowerCase()).slice(0, 3)];
  question('i', 0, 'Identificação', 'words', sentence + '\nToque na interjeição ou expressão interjetiva.', word, [...new Set(choices)],
    '“' + word + '!” expressa uma reação na fala.', 'Leia o trecho inicial em voz alta. Qual expressão transmite uma reação, dá um cumprimento ou faz um pedido?');
  const senses = ['Alegria', 'Tristeza', 'Surpresa', 'Medo', 'Dor', 'Alívio', 'Admiração', 'Saudação', 'Silêncio'];
  const near = senses.indexOf(sense);
  question('i', 1, 'Sentido no contexto', 'choice', sentence + '\nO que “' + word + '!” indica nessa fala?', sense, [sense, senses[(near + 3) % 9], senses[(near + 5) % 9]],
    explanation, 'Leia o que aconteceu logo depois da interjeição e imagine a voz da personagem.');
  if (index < 8) question('i', 2, 'Pontuação', 'blank', sentence.replace('!', '___') + '\nQual sinal marca a reação exclamativa?', '!', ['!', ',', '.'],
    'O ponto de exclamação destaca a reação expressa por “' + word + '”.', 'Imagine a fala com a reação bem marcada. Qual sinal você costuma ver em falas como “Oba!”?');
}
for (const [prompt, answer, options, explanation] of [
  ['Eva quase perdeu o ônibus, mas chegou a tempo. Que interjeição mostra seu alívio?', 'Ufa!', 'Ufa!|Ai!|Shh!', '“Ufa!” combina com o fim da preocupação.'],
  ['Na peça, a plateia viu um salto incrível e aplaudiu. Que fala expressa admiração?', 'Uau!', 'Uau!|Oi!|Socorro!', '“Uau!” combina com algo que impressionou a plateia.'],
  ['“Psiu, veja quem chegou!” e “Psiu, vamos fazer silêncio”. Na primeira fala, a palavra chama a atenção.', 'Verdadeiro', 'Verdadeiro|Falso', 'O convite para olhar mostra que “psiu” chama a atenção na primeira fala.'],
  ['“Nossa, que lindo!” e “Nossa, eu não esperava isso!” têm exatamente o mesmo sentido.', 'Falso', 'Verdadeiro|Falso', 'Na primeira fala predomina a admiração. Na segunda, a surpresa.'],
  ['— Ah! Eu entendi a brincadeira agora.\nO que a fala indica?', 'Que a pessoa compreendeu', 'Que a pessoa compreendeu|Que a pessoa se machucou|Que a pessoa cumprimentou alguém', '“Eu entendi” mostra que “Ah!” acompanha a descoberta.'],
  ['Na cozinha, Léo gritou “Ai!” ao encostar na panela quente. O que a fala sugere?', 'Ele sentiu dor', 'Ele sentiu dor|Ele pediu silêncio|Ele celebrou', 'Encostar em uma panela quente pode doer. “Ai!” expressa essa dor.'],
  ['No recreio, Ana diz “Olá!” para uma colega nova. Para que serve a fala?', 'Para cumprimentar', 'Para cumprimentar|Para pedir ajuda|Para celebrar', '“Olá!” inicia a conversa com um cumprimento.'],
  ['A lanterna apagou no acampamento. Rui, assustado, gritou “Socorro!”. O que ele queria?', 'Pedir ajuda', 'Pedir ajuda|Mostrar alívio|Fazer uma saudação', 'Rui estava com medo e chamou alguém para ajudá-lo.'],
  ['O bebê dormiu. Qual fala da avó pede que os irmãos fiquem quietos?', 'Shh!', 'Shh!|Viva!|Que pena!', '“Shh!” pede silêncio para deixar o bebê dormir.'],
  ['— Oba! Vamos fazer piquenique!\nComo a personagem provavelmente se sente?', 'Animada', 'Animada|Com dor|Triste', '“Oba!” mostra que ela recebeu o convite com alegria.']
]) question('i', 2, 'Diálogos e situações', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, 'Imagine a situação antes de escolher. A mesma interjeição pode mudar de sentido em outra conversa.');

const sentenceBank = [
  ['A menina brincou no parque.', 'A menina', 'brincou no parque', 'brincou'],
  ['O gato dormiu no sofá.', 'O gato', 'dormiu no sofá', 'dormiu'],
  ['Os alunos leram um livro.', 'Os alunos', 'leram um livro', 'leram'],
  ['A professora explicou a lição.', 'A professora', 'explicou a lição', 'explicou'],
  ['Meu amigo trouxe o lanche.', 'Meu amigo', 'trouxe o lanche', 'trouxe'],
  ['O ônibus chegou cedo hoje.', 'O ônibus', 'chegou cedo hoje', 'chegou'],
  ['A chuva molhou o jardim.', 'A chuva', 'molhou o jardim', 'molhou'],
  ['Os pássaros cantam pela manhã.', 'Os pássaros', 'cantam pela manhã', 'cantam'],
  ['O cachorro latiu no portão.', 'O cachorro', 'latiu no portão', 'latiu'],
  ['Minha irmã desenhou uma estrela.', 'Minha irmã', 'desenhou uma estrela', 'desenhou']
];
for (const [index, [sentence, subject, predicate, verb]] of sentenceBank.entries()) {
  const tokens = sentence.slice(0, -1).split(' ');
  question('s', 0, 'Identificação do sujeito', 'tapwords', sentence + '\nToque nas palavras que formam o sujeito.', subject, tokens,
    '“' + subject + '” é o sujeito porque indica de quem ou do que se fala antes do verbo “' + verb + '”.',
    'Encontre o verbo e pergunte: quem ou o quê pratica essa ação?');
  question('s', 0, 'Identificação do predicado', 'tapwords', sentence + '\nToque nas palavras que formam o predicado.', predicate, tokens,
    '“' + predicate + '” é o predicado porque mostra o que se declara sobre “' + subject + '”.',
    'O predicado inclui o verbo e tudo o que se diz sobre o sujeito.');
  if (index < 5) {
    question('s', 0, 'Verbo na oração', 'words', sentence + '\nToque no verbo da oração.', verb, [...new Set(tokens)],
      '“' + verb + '” é o verbo que organiza essa oração.',
      'Procure a palavra que indica a ação ou o acontecimento da frase.');
  }
}

for (const [prompt, answer, options, explanation, tip] of [
  ['Em “A bicicleta quebrou na rua.”, qual é o sujeito?', 'A bicicleta', 'A bicicleta|quebrou na rua|na rua', 'Perguntamos “o que quebrou?” e a resposta é “A bicicleta”.', 'Pergunte “o quê?” antes do verbo.'],
  ['Em “Sofia escreveu um bilhete.”, qual é o predicado?', 'escreveu um bilhete', 'Sofia|escreveu um bilhete|um bilhete', '“escreveu um bilhete” é o que se declara sobre Sofia.', 'O predicado começa no verbo e vai até o final dessa declaração.'],
  ['Em “O vento balançou as árvores.”, qual é o sujeito?', 'O vento', 'O vento|balançou as árvores|as árvores', '“O vento” é o elemento que pratica a ação de balançar.', 'Pergunte: quem ou o quê balançou as árvores?'],
  ['Toda oração precisa ter pelo menos um verbo.', 'Verdadeiro', 'Verdadeiro|Falso', 'É a presença do verbo que transforma uma frase em oração.', 'Lembre-se da Aula 1: o verbo é o centro da oração.'],
  ['O sujeito é sempre formado por uma única palavra.', 'Falso', 'Verdadeiro|Falso', 'O sujeito pode ter uma palavra (como “Pedro”) ou várias (como “A menina”).', 'Pense em “O cachorro pequeno latiu”. Quantas palavras formam o sujeito?']
]) {
  question('s', 0, 'Conceitos iniciais', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

for (const [sentence, splitAnswer, wrong1, wrong2] of [
  ['O menino correu na quadra.', 'O menino / correu na quadra.', 'O menino correu / na quadra.', 'O / menino correu na quadra.'],
  ['A turma visitou o museu.', 'A turma / visitou o museu.', 'A turma visitou / o museu.', 'A / turma visitou o museu.'],
  ['As flores abriram no vaso.', 'As flores / abriram no vaso.', 'As flores abriram / no vaso.', 'As / flores abriram no vaso.'],
  ['Meu tio preparou o almoço.', 'Meu tio / preparou o almoço.', 'Meu tio preparou / o almoço.', 'Meu / tio preparou o almoço.'],
  ['A biblioteca ficou silenciosa.', 'A biblioteca / ficou silenciosa.', 'A biblioteca ficou / silenciosa.', 'A / biblioteca ficou silenciosa.'],
  ['Os colegas organizaram a feira.', 'Os colegas / organizaram a feira.', 'Os colegas organizaram / a feira.', 'Os / colegas organizaram a feira.']
]) {
  question('s', 1, 'Separar sujeito e predicado', 'choice', sentence + '\nQual opção separa corretamente sujeito e predicado?', splitAnswer, [splitAnswer, wrong1, wrong2],
    'O corte fica entre o sujeito e o verbo que inicia o predicado: ' + splitAnswer,
    'Ache o verbo primeiro. O predicado começa nele.');
}

for (const [sentence, kind, nucleus, explanation] of [
  ['O cachorro latiu.', 'Sujeito simples', 'cachorro', 'Há apenas um núcleo no sujeito (“cachorro”).'],
  ['Pedro e Ana estudaram.', 'Sujeito composto', 'Pedro e Ana', 'Há dois núcleos ligados no sujeito (“Pedro” e “Ana”).'],
  ['A borboleta pousou na flor.', 'Sujeito simples', 'borboleta', 'O sujeito tem apenas um núcleo: “borboleta”.'],
  ['O lápis e a borracha caíram.', 'Sujeito composto', 'lápis e borracha', 'Há dois núcleos no sujeito: “lápis” e “borracha”.'],
  ['Minha avó fez bolo de milho.', 'Sujeito simples', 'avó', 'O sujeito “Minha avó” tem apenas um núcleo: “avó”.'],
  ['Lucas, Bia e Rui viajaram juntos.', 'Sujeito composto', 'Lucas, Bia e Rui', 'São três núcleos ligados no mesmo sujeito.'],
  ['O sol e a lua iluminam o céu.', 'Sujeito composto', 'sol e lua', 'Há dois núcleos no sujeito: “sol” e “lua”.'],
  ['Os estudantes pintaram o mural.', 'Sujeito simples', 'estudantes', 'Mesmo no plural, “Os estudantes” tem apenas um núcleo: “estudantes”.']
]) {
  question('s', 1, 'Sujeito simples e composto', 'choice', sentence + '\nComo se classifica o sujeito dessa oração?', kind, ['Sujeito simples', 'Sujeito composto'],
    explanation, 'Conte quantos núcleos principais formam o sujeito.');
}

for (const [prompt, answer, options, explanation] of [
  ['___ brincaram no recreio.', 'As crianças', 'As crianças|Correu rápido|Muito alegre', '“As crianças” funciona como sujeito e concorda com “brincaram”.'],
  ['O pintor ___.', 'coloriu a tela', 'coloriu a tela|os pincéis novos|a escola inteira', '“coloriu a tela” traz o verbo e completa a frase com um predicado.'],
  ['___ apagaram as luzes da sala.', 'Os monitores', 'Os monitores|Acendeu cedo|Na parede azul', '“Os monitores” é um sujeito no plural que concorda com “apagaram”.'],
  ['A cantora ___.', 'ensaia toda tarde', 'ensaia toda tarde|o microfone dourado|duas músicas', 'Um predicado precisa de verbo; “ensaia toda tarde” declara o que ela faz.']
]) {
  question('s', 1, 'Completar orações', 'blank', prompt, answer, options.split('|'), explanation, 'Verifique se falta quem faz a ação (sujeito) ou o que se declara com o verbo (predicado).');
}

for (const [prompt, pairs, explanation] of [
  ['Relacione cada sujeito ao predicado que combina com ele.', [['O padeiro', 'assou os pães.'], ['As nuvens', 'cobriram o céu.'], ['Nós', 'fizemos a tarefa.']], 'Observe a concordância e o sentido entre sujeito e predicado.'],
  ['Relacione cada sujeito ao predicado adequado.', [['A chuva', 'molhou a calçada.'], ['Os atletas', 'treinaram na pista.'], ['Eu', 'guardei o caderno.']], 'O verbo do predicado concorda com o sujeito.']
]) {
  question('s', 1, 'Relacionar sujeito e predicado', 'match', prompt, pairs, pairs.map(p => p[1]), explanation, 'Leia cada sujeito e procure o verbo que concorda com ele.');
}

for (const [sentence, subject, predicate, explanation] of [
  ['Chegou a encomenda.', 'a encomenda', 'Chegou', 'Mesmo no fim da frase, “a encomenda” é o sujeito (quem chegou?).'],
  ['Nasceu uma flor no canteiro.', 'uma flor', 'Nasceu no canteiro', 'Perguntando “o que nasceu?”, encontramos o sujeito “uma flor”.'],
  ['Passaram os carros antigos.', 'os carros antigos', 'Passaram', '“os carros antigos” é o sujeito que aparece depois do verbo “Passaram”.'],
  ['Caiu a folha seca.', 'a folha seca', 'Caiu', '“a folha seca” é de quem se fala; o sujeito está após o verbo.'],
  ['Apareceu um arco-íris no céu.', 'um arco-íris', 'Apareceu no céu', 'O sujeito “um arco-íris” veio depois do verbo “Apareceu”.']
]) {
  const tokens = sentence.slice(0, -1).split(' ');
  question('s', 2, 'Sujeito em diferentes posições', 'tapwords', sentence + '\nToque nas palavras que formam o sujeito.', subject, tokens,
    explanation, 'Não olhe só para o início da frase. Pergunte “quem?” ou “o quê?” ao verbo.');
  question('s', 2, 'Sujeito em diferentes posições', 'choice', sentence + '\nQual é o sujeito dessa oração?', subject, [subject, predicate, tokens[0]],
    explanation, 'Ache o verbo e descubra de quem ou do que ele fala.');
}

for (const [prompt, words, explanation] of [
  ['Organize as palavras para formar uma oração com sujeito e predicado.', ['A', 'turma', 'plantou', 'mudas.'], '“A turma” é o sujeito e “plantou mudas.” é o predicado.'],
  ['Organize as palavras começando pelo sujeito composto.', ['Nina', 'e', 'Leo', 'montaram', 'o', 'quebra-cabeça.'], '“Nina e Leo” formam o sujeito composto antes do predicado.'],
  ['Organize as palavras para construir a oração.', ['O', 'trem', 'atravessou', 'a', 'ponte.'], '“O trem” é o sujeito e “atravessou a ponte.” é o predicado.'],
  ['Organize as palavras começando pelo sujeito.', ['Os', 'gatos', 'bebem', 'leite', 'morno.'], '“Os gatos” é o sujeito e “bebem leite morno.” é o predicado.']
]) {
  question('s', 2, 'Construir orações', 'order', prompt, words, words, explanation, 'Coloque quem pratica a ação primeiro e depois o verbo com o restante da frase.');
}

for (const [prompt, answer, options, explanation, tip] of [
  ['Na frase “Os livros novos estão na estante.”, o sujeito é composto porque “livros” está no plural.', 'Falso', 'Verdadeiro|Falso', 'O plural não torna o sujeito composto. Como há só um núcleo (“livros”), o sujeito é simples.', 'Sujeito composto precisa de dois ou mais núcleos, não apenas uma palavra no plural.'],
  ['Em “Caio e Marina venceram o jogo.”, o sujeito é simples.', 'Falso', 'Verdadeiro|Falso', 'Está incorreto: há dois núcleos (“Caio” e “Marina”), então o sujeito é composto.', 'Conte os núcleos do sujeito antes do verbo.'],
  ['Um colega disse que em “Choveu muito ontem.” o sujeito é “muito”. Essa classificação está correta?', 'Não, pois “muito” apenas intensifica a ação', 'Sim, porque vem depois do verbo|Não, pois “muito” apenas intensifica a ação|Sim, porque é a última palavra', '“muito” indica intensidade, não é sujeito. O verbo “choveu” indica um fenômeno da natureza.', 'Nem toda palavra depois do verbo é sujeito.'],
  ['Em “Na praça, as crianças soltavam pipas.”, qual é o sujeito?', 'as crianças', 'Na praça|as crianças|soltavam pipas', 'Quem soltava pipas? “as crianças”. “Na praça” apenas indica o lugar.', 'Pergunte “quem soltava pipas?” para não confundir o lugar com o sujeito.'],
  ['Qual frase tem sujeito composto?', 'O caderno e a caneta sumiram.', 'Os cadernos azuis sumiram.|O caderno e a caneta sumiram.|O caderno novo sumiu.', '“O caderno e a caneta” possui dois núcleos (“caderno” e “caneta”).', 'Procure a frase com dois núcleos no sujeito.'],
  ['Em “Correm pela trilha os dois atletas.”, qual é o predicado?', 'Correm pela trilha', 'os dois atletas|Correm pela trilha|pela trilha', 'O sujeito é “os dois atletas”; tudo o que se declara sobre eles é “Correm pela trilha”.', 'Ache o sujeito primeiro e veja o que sobra com o verbo.']
]) {
  question('s', 2, 'Análise e correção', options.startsWith('Verdadeiro') ? 'bool' : 'choice', prompt, answer, options.split('|'), explanation, tip);
}

question('s', 2, 'Classificação de sujeitos', 'match', 'Relacione cada oração ao tipo de sujeito.', [
  ['A pipa voou alto.', 'Sujeito simples'],
  ['Sol e vento secaram a roupa.', 'Sujeito composto'],
  ['Os dois irmãos riram juntos.', 'Sujeito simples (no plural)']
], ['Sujeito simples', 'Sujeito composto', 'Sujeito simples (no plural)'],
'Um único núcleo no plural continua sendo sujeito simples; dois núcleos formam sujeito composto.',
'Observe quantos núcleos existem em cada sujeito.');
question('i', 2, 'Associação', 'match', 'Ligue cada fala à reação que ela indica.', [['Ai! Pisei num espinho.', 'Dor'], ['Ufa! Consegui recuperar a foto.', 'Alívio'], ['Oba! Amanhã tem festa.', 'Alegria']], ['Dor', 'Alívio', 'Alegria'], 'O espinho dói, a recuperação traz alívio e a festa anima a personagem.', 'Use a segunda parte de cada fala para entender a reação.');
question('i', 2, 'Construção de falas', 'order', 'Organize as palavras. Comece pela interjeição que comemora a vitória.', ['Viva!', 'Nossa', 'equipe', 'venceu.'], ['Viva!', 'Nossa', 'equipe', 'venceu.'], '“Viva!” expressa a alegria de vencer.', 'A primeira parte pode ser lida sozinha como uma comemoração.');