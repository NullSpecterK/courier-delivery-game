// ===================================================
// ENTREGADOR EM UMA CIDADE CAÓTICA - main.js
// ===================================================

import * as THREE from '../lib/three.module.js';
import { criarCidade } from './cidade.js';
import { SistemaDeEntregas } from './entregas.js';

// ----- CENA, CÂMERA E RENDERER -----
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.set(0, 5, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// ----- LUZ -----
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(5, 10, 5);
scene.add(light);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
scene.add(ambientLight);

// ----- CHÃO -----
const chaoGeometry = new THREE.PlaneGeometry(200, 200);
const chaoMaterial = new THREE.MeshStandardMaterial({ color: 0x555555 });
const chao = new THREE.Mesh(chaoGeometry, chaoMaterial);
chao.rotation.x = -Math.PI / 2;
scene.add(chao);

// ----- CIDADE -----
const { cidadeGroup, quarteiroes } = criarCidade(scene);

// ----- SISTEMA DE ENTREGAS -----
const sistemaEntregas = new SistemaDeEntregas(scene, quarteiroes);

// ----- BICICLETA -----
const bike = new THREE.Group();

const baseGeometry = new THREE.BoxGeometry(0.5, 0.3, 1);
const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x2222ff });
const baseMesh = new THREE.Mesh(baseGeometry, baseMaterial);
baseMesh.position.y = 0.3;
bike.add(baseMesh);

const noseGeometry = new THREE.ConeGeometry(0.3, 0.6, 8);
const noseMaterial = new THREE.MeshStandardMaterial({ color: 0xffff00 });
const noseMesh = new THREE.Mesh(noseGeometry, noseMaterial);
noseMesh.rotation.x = Math.PI / 2;
noseMesh.position.set(0, 0.3, -0.6);
bike.add(noseMesh);

scene.add(bike);

// ----- CONTROLE DE TECLADO -----
const keysPressed = {};

window.addEventListener('keydown', (event) => {
  keysPressed[event.key] = true;
});

window.addEventListener('keyup', (event) => {
  keysPressed[event.key] = false;
});

const velocidadeMovimento = 0.08;
const velocidadeRotacao = 0.04;

function atualizarMovimentoBike(scale) {
  if (keysPressed['ArrowUp'] || keysPressed['w']) {
    bike.translateZ(-velocidadeMovimento*scale);
  }
  if (keysPressed['ArrowDown'] || keysPressed['s']) {
    bike.translateZ(velocidadeMovimento*scale);
  }
  if (keysPressed['ArrowLeft'] || keysPressed['a']) {
    bike.rotation.y += velocidadeRotacao*scale;
  }
  if (keysPressed['ArrowRight'] || keysPressed['d']) {
    bike.rotation.y -= velocidadeRotacao*scale;
  }
}

// ----- CÂMERA SEGUINDO A BIKE -----
function atualizarCamera() {
  const offset = new THREE.Vector3(0, 4, 7);
  offset.applyQuaternion(bike.quaternion);
  const posicaoDesejada = bike.position.clone().add(offset);

  camera.position.lerp(posicaoDesejada, 0.1);
  camera.lookAt(bike.position);
}

// ----- LOOP PRINCIPAL -----
const el=id=>document.getElementById(id);
let running=false, last, remaining, record=0;
function releaseKeys(){
  for (const key in keysPressed) delete keysPressed[key];
  last=undefined;
}
window.addEventListener('blur',releaseKeys);
document.addEventListener('visibilitychange',releaseKeys);
function start(){
  releaseKeys();
  remaining=120;
  running=true;
  bike.position.set(-2,0,-2);
  bike.rotation.y=0;
  sistemaEntregas.entregasFeitas=sistemaEntregas.pontosFeitos=0;
  sistemaEntregas.sortearNovaEntrega();
  el('telaInicio').classList.add('escondido');
  el('telaFim').classList.add('escondido');
  el('hud').style.display='block';
}
el('btnIniciar').onclick=el('btnReiniciar').onclick=start;
function animate(now) {
  requestAnimationFrame(animate);
  if (!running) return;
  const dt=last===undefined?0:(now-last)/1000;
  last=now;
  remaining=Math.max(0,remaining-dt);
  el('tempoRestante').textContent=Math.ceil(remaining);
  if(!remaining){
    running=false;
    record=Math.max(record,sistemaEntregas.pontosFeitos);
    el('statRecorde').textContent=record;
    el('statEntregas').textContent=sistemaEntregas.entregasFeitas;
    el('statPontos').textContent=sistemaEntregas.pontosFeitos;
    el('telaFim').classList.remove('escondido');
    el('hud').style.display='none';
    return;
  }
  atualizarMovimentoBike(Math.min(dt,.1)*60);
  for(const k of ['x','z']) bike.position[k]=THREE.MathUtils.clamp(bike.position[k],-40,40);
  atualizarCamera();
  sistemaEntregas.atualizar(bike.position);

  document.getElementById('pontos').textContent = sistemaEntregas.pontosFeitos;
  document.getElementById('entregas').textContent = sistemaEntregas.entregasFeitas;
  document.getElementById('status').textContent =
    sistemaEntregas.estado === 'INDO_COLETAR' ? 'Indo coletar 📦' : 'Indo entregar 🏠';

  const target=sistemaEntregas.marcadorColeta.visible?sistemaEntregas.marcadorColeta:sistemaEntregas.marcadorEntrega;
  const local=bike.worldToLocal(target.position.clone());
  const angle=Math.atan2(local.x,-local.z);
  el('status').textContent+=' · '+Math.round(Math.hypot(local.x,local.z))+' m '+(Math.abs(angle)<.12?'↑':angle>0?'→':'←');
  renderer.render(scene, camera);
}
animate();