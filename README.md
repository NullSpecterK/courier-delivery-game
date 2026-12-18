# Entregador em uma Cidade Caótica

**Categoria:** Desenvolvimento de jogos · JavaScript · Canvas
**Status:** MVP / protótipo

## Visão geral

Jogo experimental de entregas em uma cidade, executado no navegador. O MVP reúne sistemas de deslocamento, entregas e eventos de jogo, com a intenção de criar uma experiência de entregador em um cenário urbano dinâmico.

**Demonstração:** [jogo-entregador-3d.netlify.app](https://jogo-entregador-3d.netlify.app/)

## Sistemas descritos no projeto

- Cidade e deslocamento do personagem.
- Bicicleta e entregas.
- Turnos de dois minutos e recorde da sessão.

## Como testar

Execute python -m http.server 8000 --bind 127.0.0.1 e abra http://127.0.0.1:8000. Use as setas para pedalar e virar. Pegue o pacote amarelo e leve até o destino verde. Ao fim do turno, clique em Jogar Novamente.

Módulos recuperados da demonstração hospedada do projeto e adaptados à interface do repositório. Three.js r160 está em lib com licença MIT. Eventos, clima e NPCs ficam como ideias futuras.
