// ===================================================
// cidade.js - Geração da cidade (ruas e quarteirões)
// ===================================================

import * as THREE from '../lib/three.module.js';

// Configurações da grade da cidade
const TAMANHO_QUARTEIRAO = 8;  // tamanho de cada quarteirão (largura/profundidade)
const LARGURA_RUA = 4;         // espaço da rua entre quarteirões
const QUANTIDADE_LINHAS = 6;   // quantas "fileiras" de quarteirões
const QUANTIDADE_COLUNAS = 6;  // quantas "colunas" de quarteirões

// Espaço total que cada "célula" da grade ocupa (quarteirão + rua)
const PASSO = TAMANHO_QUARTEIRAO + LARGURA_RUA;

// Essa função cria um prédio simples (cubo) com altura aleatória
function criarPredio(x, z) {
  const altura = 2 + Math.random() * 6; // entre 2 e 8 de altura
  const largura = TAMANHO_QUARTEIRAO * 0.7;
  const profundidade = TAMANHO_QUARTEIRAO * 0.7;

  const geometry = new THREE.BoxGeometry(largura, altura, profundidade);

  // Paleta de cores variadas para os prédios (mais vivo que só cinza)
  const cores = [0xc9a87c, 0xb5a8d4, 0x8fb89e, 0xd4a8a8, 0xa8c4d4, 0xe0c896];
  const corEscolhida = cores[Math.floor(Math.random() * cores.length)];
  const material = new THREE.MeshStandardMaterial({ color: corEscolhida });

  const predio = new THREE.Mesh(geometry, material);
  predio.position.set(x, altura / 2, z); // altura/2 pra "apoiar" o prédio no chão
  return predio;
}

// Essa função gera a cidade inteira e devolve um "Group" com tudo dentro
// Também devolve a lista de quarteirões (vamos precisar disso nas próximas fases)
export function criarCidade(scene) {
  const cidadeGroup = new THREE.Group();
  const quarteiroes = []; // vamos guardar a posição de cada quarteirão aqui

  // Centraliza a grade no meio do mapa (0,0)
  const offsetX = -(QUANTIDADE_COLUNAS * PASSO) / 2;
  const offsetZ = -(QUANTIDADE_LINHAS * PASSO) / 2;

  for (let linha = 0; linha < QUANTIDADE_LINHAS; linha++) {
    for (let coluna = 0; coluna < QUANTIDADE_COLUNAS; coluna++) {
      const x = offsetX + coluna * PASSO + TAMANHO_QUARTEIRAO / 2;
      const z = offsetZ + linha * PASSO + TAMANHO_QUARTEIRAO / 2;

      const predio = criarPredio(x, z);
      cidadeGroup.add(predio);

      quarteiroes.push({ linha, coluna, x: x + PASSO / 2, z: z + PASSO / 2 });
    }
  }

  scene.add(cidadeGroup);
  return { cidadeGroup, quarteiroes, offsetX, offsetZ, PASSO, TAMANHO_QUARTEIRAO };
}