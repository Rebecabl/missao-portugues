'use strict';

const TOPICS = { n: 'Numerais', v: 'Verbos', i: 'Interjeições' };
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
question('i', 2, 'Associação', 'match', 'Ligue cada fala à reação que ela indica.', [['Ai! Pisei num espinho.', 'Dor'], ['Ufa! Consegui recuperar a foto.', 'Alívio'], ['Oba! Amanhã tem festa.', 'Alegria']], ['Dor', 'Alívio', 'Alegria'], 'O espinho dói, a recuperação traz alívio e a festa anima a personagem.', 'Use a segunda parte de cada fala para entender a reação.');
question('i', 2, 'Construção de falas', 'order', 'Organize as palavras. Comece pela interjeição que comemora a vitória.', ['Viva!', 'Nossa', 'equipe', 'venceu.'], ['Viva!', 'Nossa', 'equipe', 'venceu.'], '“Viva!” expressa a alegria de vencer.', 'A primeira parte pode ser lida sozinha como uma comemoração.');