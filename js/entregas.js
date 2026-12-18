// ===================================================
// entregas.js - Sistema de coleta e entrega de pacotes
// ===================================================

import * as THREE from '../lib/three.module.js';

// Distância mínima para considerar que a bike "encostou" no ponto
const DISTANCIA_COLETA = 1.5;

// Cria um marcador cilíndrico colorido (usado tanto para coleta quanto entrega)
function criarMarcador(cor) {
  const geometry = new THREE.CylinderGeometry(0.6, 0.6, 2, 16);
  const material = new THREE.MeshStandardMaterial({
    color: cor,
    transparent: true,
    opacity: 0.8
  });
  const marcador = new THREE.Mesh(geometry, material);
  marcador.position.y = 1; // flutuando um pouco acima do chão
  return marcador;
}

// Classe que controla todo o sistema de entregas
export class SistemaDeEntregas {
  constructor(scene, quarteiroes) {
    this.scene = scene;
    this.quarteiroes = quarteiroes;

    this.pontosFeitos = 0;
    this.entregasFeitas = 0;
    this.estado = 'INDO_COLETAR'; // ou 'INDO_ENTREGAR'

    // Marcadores visuais
    this.marcadorColeta = criarMarcador(0xffdd00);  // amarelo
    this.marcadorEntrega = criarMarcador(0x22cc44); // verde
    this.marcadorEntrega.visible = false; // só aparece depois da coleta

    this.scene.add(this.marcadorColeta);
    this.scene.add(this.marcadorEntrega);

    this.sortearNovaEntrega();
  }

  // Escolhe um quarteirão aleatório da lista e devolve a posição dele
  posicaoAleatoria() {
    const indice = Math.floor(Math.random() * this.quarteiroes.length);
    const quarteirao = this.quarteiroes[indice];
    return { x: quarteirao.x, z: quarteirao.z };
  }

  // Sorteia novos pontos de coleta e entrega (sempre em lugares diferentes)
  sortearNovaEntrega() {
    const pontoColeta = this.posicaoAleatoria();
    let pontoEntrega = this.posicaoAleatoria();

    // Garante que coleta e entrega não caiam no mesmo lugar
    while (pontoEntrega.x === pontoColeta.x && pontoEntrega.z === pontoColeta.z) {
      pontoEntrega = this.posicaoAleatoria();
    }

    this.marcadorColeta.position.x = pontoColeta.x;
    this.marcadorColeta.position.z = pontoColeta.z;

    this.marcadorEntrega.position.x = pontoEntrega.x;
    this.marcadorEntrega.position.z = pontoEntrega.z;

    this.estado = 'INDO_COLETAR';
    this.marcadorColeta.visible = true;
    this.marcadorEntrega.visible = false;
  }

  // Calcula a distância entre dois pontos no plano (ignora altura Y)
  distancia(posA, posB) {
    const dx = posA.x - posB.x;
    const dz = posA.z - posB.z;
    return Math.sqrt(dx * dx + dz * dz);
  }

  // Chamado a cada frame - verifica se a bike encostou em algum marcador
  atualizar(posicaoBike) {
    // Faz os marcadores girarem lentamente (efeito visual, ajuda a vê-los de longe)
    this.marcadorColeta.rotation.y += 0.02;
    this.marcadorEntrega.rotation.y += 0.02;

    if (this.estado === 'INDO_COLETAR') {
      const dist = this.distancia(posicaoBike, this.marcadorColeta.position);
      if (dist < DISTANCIA_COLETA) {
        // Pacote coletado!
        this.estado = 'INDO_ENTREGAR';
        this.marcadorColeta.visible = false;
        this.marcadorEntrega.visible = true;
      }
    } else if (this.estado === 'INDO_ENTREGAR') {
      const dist = this.distancia(posicaoBike, this.marcadorEntrega.position);
      if (dist < DISTANCIA_COLETA) {
        // Entrega concluída!
        this.entregasFeitas++;
        this.pontosFeitos += 100;
       this.sortearNovaEntrega();
      }
    }
  }
}