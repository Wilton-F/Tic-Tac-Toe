# 🎮 Tic-Tac-Toe em React

## Descrição

Jogo da velha (Tic-Tac-Toe) desenvolvido em React como parte da AV2 da disciplina de Desenvolvimento Web. O jogo permite que dois jogadores disputem turnos alternados marcando **X** e **O** em um tabuleiro 3x3, com detecção automática de vitória, empate e opção de reinício.

## 🛠 Tecnologias Utilizadas

| Tecnologia | Versão | Uso |
|---|---|---|
| React | 18.3.1 | Biblioteca de UI |
| Vite | 6.3.5 | Bundler / Dev server |
| JavaScript (ES6+) | — | Linguagem principal |
| CSS3 | — | Estilização |
| Git | — | Versionamento |
| GitHub | — | Hospedagem do repositório |

## ⚙️ Como Executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 18 ou superior
- npm (incluído no Node.js)

### Instalação e execução

```bash
# 1. Clone o repositório
git clone https://github.com/USUARIO/Tic-Tac-Toe.git

# 2. Acesse a pasta do projeto
cd Tic-Tac-Toe

# 3. Instale as dependências
npm install

# 4. Inicie o servidor de desenvolvimento
npm run dev
```

Acesse **http://localhost:5173** no navegador.

## 🕹️ Como Jogar

1. O jogador **X** sempre começa a partida.
2. Clique em qualquer quadrado vazio para marcar sua posição.
3. Os jogadores se alternam entre **X** e **O** a cada turno.
4. Vence quem completar **3 marcações seguidas** — em linha, coluna ou diagonal.
5. Se todas as 9 casas forem preenchidas sem vencedor, o resultado é **empate**.
6. Clique em **🔄 Reiniciar Jogo** para começar uma nova partida.

## 👥 Equipe

| Nome | Matricula | Papel | Contribuições |
|---|---|---|---|
| Wilton Ferreira | 01904543 | Scrum Master | Organização de tarefas, acompanhamento, PRs |
| Gilberto José de Oliveira Neto | 01887182 | Desenvolvedor | Implementação do componente Board e lógica de vitória |
| Emmanuel Matheus Dias da Silva Freitas | 01893101 | Desenvolvedor | Implementação do componente Square e estilização |
| Guilherme Marques Pereira da Silva | 01893731 | Testador | Plano de testes, execução dos cenários T01–T05 |
| Higor da silva dantas | 01909267 | Testador | Execução dos cenários T06–T09, relato de bugs |
| Eduardo Lucas Dias da Silva | 01530885 | Documentador | Documentação e relatorios |


## 🌿 Processo Git

### Estratégia de Branches

- `main` — código estável, recebe apenas via Pull Request revisado
- `feature/componente-square` — componente Square
- `feature/componente-board` — componente Board e lógica do jogo
- `feature/game-principal` — componente Game e ponto de entrada
- `feature/estilizacao` — CSS e identidade visual
- `docs/readme` — documentação do projeto

### Fluxo de trabalho

```
main
 └── feature/componente-square  →  PR → merge em main
 └── feature/componente-board   →  PR → merge em main
 └── feature/game-principal     →  PR → merge em main
 └── feature/estilizacao        →  PR → merge em main
 └── docs/readme                →  PR → merge em main
```

### Boas práticas adotadas
- Commits pequenos e descritivos
- Nunca commit direto na `main`
- Todo merge via Pull Request com revisão de outro membro
- `node_modules` ignorado via `.gitignore`

## 🧪 Testes Realizados

| ID | Cenário | Procedimento | Resultado Esperado | Resultado Obtido | Status |
|---|---|---|---|---|---|
| T01 | Abrir o jogo | Executar `npm run dev` e acessar localhost:5173 | Tabuleiro 3x3 renderizado corretamente | Conforme esperado | ✅ Passou |
| T02 | Realizar uma jogada | Clicar em qualquer quadrado vazio | Marcação X aparece na posição | Conforme esperado | ✅ Passou |
| T03 | Jogadas alternadas | Clicar em dois quadrados seguidos | Primeira jogada = X, segunda = O | Conforme esperado | ✅ Passou |
| T04 | Posição já ocupada | Clicar em um quadrado já marcado | Nenhuma ação, posição não sobrescrita | Conforme esperado | ✅ Passou |
| T05 | Sequência vencedora | Completar 3 em linha com X | Mensagem "Vencedor: X 🎉", quadrados piscam | Conforme esperado | ✅ Passou |
| T06 | Continuar após vitória | Tentar clicar após alguém vencer | Nenhuma jogada aceita após vitória | Conforme esperado | ✅ Passou |
| T07 | Reiniciar o jogo | Clicar em "🔄 Reiniciar Jogo" | Tabuleiro volta ao estado inicial | Conforme esperado | ✅ Passou |
| T08 | Verificar empate | Preencher todas as casas sem vencedor | Mensagem "Empate! 🤝" exibida | Conforme esperado | ✅ Passou |
| T09 | Atualizar a página | Pressionar F5 durante partida em andamento | Jogo reinicia sem erros | Conforme esperado | ✅ Passou |

### Defeitos encontrados

| ID do Defeito | Descrição | Como Reproduzir | Corrigido? |
|---|---|---|---|
| — | Nenhum defeito encontrado | — | — |

## 📸 Screenshots

> Adicione capturas de tela do jogo aqui após rodar o projeto localmente.

---

_Projeto desenvolvido para AV2 — Disciplina de Desenvolvimento Web_
