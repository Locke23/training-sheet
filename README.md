# training-sheet

PWA pessoal de treino e alimentação: calendário em ciclos (4 semanas + 1 semana leve), ~50 exercícios com animação 3D (trajetória e cor de esforço dos músculos), troca de exercícios por alternativas do mesmo grupo e aba de cardápio com modo preparo.

Site: https://locke23.github.io/training-sheet/

## Rodar
```
npm install
npm run dev            # desenvolvimento
npm run build          # PWA em dist/
npm run build:artifact # HTML único em dist-artifact/ (versão do Claude)
npm test               # Playwright: todos os exercícios em 3 posições + calendário + alimentação
```

## Estrutura
```
src/
  data/exercises.json   biblioteca: nome, grupo de troca, padrão + parâmetros, séries, dicas, músculos
  data/program.json     modelo do ciclo: 5 semanas (a última é a leve), dias e cardio por semana, data de início
  data/meals.json       alimentos, pratos (ingredientes, passos, ilustração) e cardápio da semana
  engine/kin.ts         medidas do boneco e helpers de pose (pé apoiado, perna livre, tronco)
  engine/patterns.ts    padrões de movimento (supino, agachamento, remada, ...) com parâmetros
  engine/props.ts       equipamentos (barra, halter, bancos, polia)
  engine/viewer.ts      cena three.js, IK de braços e pernas, cardio, cor de esforço
  ui/food.ts            aba de alimentação
  main.ts               calendário, lista do dia, trocas e controles
```

## Adicionar um exercício
1. Em `src/data/exercises.json`, crie a entrada com `pat` (um padrão de `engine/patterns.ts`) e `p` (parâmetros).
   Ex.: `{"n":"Supino declinado","g":"peito","pat":"bench","p":{"tool":"bar","angle":-15}, ...}`
2. Se nenhum padrão serve, crie um em `patterns.ts`: `at(u)` devolve a pose (quadril, inclinação do tronco, alvos de mãos e pés); o IK resolve cotovelos e joelhos.
3. `npm test` garante que ele anima sem erro.

## Deploy
Cada push na `main` roda build + testes e publica `dist/` na branch `gh-pages` (GitHub Pages).
