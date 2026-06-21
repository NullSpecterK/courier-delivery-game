# Entregador em uma Cidade Caótica — MVP Completo

## ⚠️ Leia antes de rodar

Este é um MVP gerado de uma vez só, sem testes intermediários, a seu pedido
explícito. Os sistemas (cidade, bike, entregas, tempo, eventos, clima, ruas
bloqueadas, NPCs, telas) foram escritos para se conectar entre si, mas **é
esperado que apareçam 1 ou 2 erros na primeira execução** — isso é normal
para um projeto desse tamanho gerado em lote. Quando isso acontecer, abra o
Console do navegador (F12 → aba "Console"), copie a mensagem em vermelho
(ela indica o arquivo e a linha exata) e me envie — eu corrijo o arquivo
específico, sem precisar mexer no resto.

## Passo 1 — Baixar o Three.js (obrigatório, não está incluso no zip)

1. Abra no navegador: https://unpkg.com/three@0.160.0/build/three.module.js
2. Selecione tudo (Ctrl+A) e copie (Ctrl+C).
3. Cole o conteúdo dentro do arquivo `lib/three.module.js` (crie esse arquivo
   vazio dentro da pasta `lib`, que já vem no zip, e cole o conteúdo nele).

## Estrutura de pastas

```
jogo-entregador/
├── index.html
├── js/
│   ├── main.js              (conecta todos os sistemas + loop do jogo)
│   ├── cidade.js             (gera a cidade: prédios + ruas)
│   ├── entregas.js           (coleta e entrega de pacotes)
│   ├── tempo.js              (cronômetro geral da partida)
│   ├── ruasBloqueadas.js     (bloqueio dinâmico de ruas)
│   ├── eventos.js            (obras, acidentes, manifestações)
│   ├── clima.js              (sol, chuva, tempestade)
│   └── npcs.js                (carros NPC / obstáculos móveis)
└── lib/
    └── three.module.js       (VOCÊ precisa baixar e colar aqui — passo 1)
```

## Passo 2 — Rodar o jogo

1. Abra a pasta `jogo-entregador` no VS Code (File → Open Folder).
2. Clique com o botão direito em `index.html` → "Open with Live Server"
   (extensão Live Server precisa estar instalada).
3. O jogo deve abrir no navegador com a tela inicial.

## Controles

- Setas do teclado ou WASD para mover e virar a bicicleta.
- Objetivo: coletar (marcador amarelo) e entregar (marcador verde) o máximo
  de pacotes possível antes do tempo acabar (3 minutos por partida).

## Sistemas incluídos neste MVP

- ✅ Bicicleta com movimento suave e rotação
- ✅ Cidade gerada em grade, com cores variadas
- ✅ Sistema de entregas (coleta → entrega → pontuação)
- ✅ Cronômetro geral de partida (3 minutos)
- ✅ Ruas bloqueadas dinamicamente (barreiras laranja, mudam periodicamente)
- ✅ Eventos aleatórios (obras, acidentes, manifestações — reduzem velocidade)
- ✅ Clima dinâmico (sol, chuva, tempestade — afeta velocidade e visual)
- ✅ NPCs (carros que circulam e bloqueiam a passagem)
- ✅ Tela inicial, tela de fim de jogo, sistema de reinício
- ✅ Recorde salvo no navegador (localStorage)

## Erros prováveis e o que fazer

Se a tela ficar preta ou algo não aparecer:
1. F12 → Console.
2. Copie a mensagem vermelha (ela diz o arquivo e a linha).
3. Me envie essa mensagem — eu te devolvo o arquivo específico corrigido.

Isso é mais rápido do que parece: como cada sistema está em seu próprio
arquivo, mesmo um erro de geração em lote tende a ficar isolado em 1 arquivo
só, fácil de trocar sem afetar o resto.
