# Missão Português — 4º Ano

Plataforma para revisar Língua Portuguesa com 15 aulas e 180 questões de numerais, verbos e interjeições. Inclui prática, revisão de erros, desafios mistos, simulados e relatório de desempenho para impressão.

O site usa HTML, CSS e JavaScript, sem instalação de dependências. Para testar em um servidor local, execute `python -m http.server 8000` na raiz e abra `http://localhost:8000/`.

No GitHub Pages, a publicação usa a raiz da branch `main`. O service worker prepara o uso offline depois do primeiro carregamento com conexão. O visitante pode adicionar a plataforma à tela de início pelo menu do navegador quando o recurso estiver disponível.

O progresso e o ajuste de som ficam no armazenamento local do navegador. A síntese de voz depende dos recursos do aparelho. Em **Meu Progresso**, use **Imprimir ou salvar PDF** e selecione a opção de PDF no diálogo do navegador.

## Arquivos

- `js/questions.js` contém as questões por assunto, formato e dificuldade.
- `js/lessons.js` contém as aulas e as atividades de compreensão.
- `js/app.js` gerencia navegação, rodadas, desempenho e gamificação.
- `manifest.json` e `service-worker.js` dão suporte à instalação e ao uso offline.