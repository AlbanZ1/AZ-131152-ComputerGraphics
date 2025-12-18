import * as THREE from 'three';

// Scene, camera, renderer
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Sky blue

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 10, 20); // Better angle to see everything
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Grass
const grassMat = new THREE.MeshBasicMaterial({ color: 0x2e8b57 });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(120, 80), grassMat);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// Road 
const roadMat = new THREE.MeshBasicMaterial({ color: 0x4b4b4b });
const road = new THREE.Mesh(new THREE.PlaneGeometry(10, 80), roadMat);
road.rotation.x = -Math.PI / 2;
road.position.y = 0.01;
scene.add(road);

// House (simple, no door, no shadows)
function createHouse() {
  const house = new THREE.Group();

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(3, 2.5, 3),
    new THREE.MeshBasicMaterial({ color: 0x8b5a2b }) // brown
  );
  body.position.y = 1.25;
  house.add(body);

  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(2.5, 1.5, 4),
    new THREE.MeshBasicMaterial({ color: 0x5a2d0c })
  );
  roof.position.y = 3;
  roof.rotation.y = Math.PI / 4;
  house.add(roof);

  return house;
}

// Posicioni i shpijav
const house1 = createHouse();
house1.position.set(-10, 0, -8);
scene.add(house1);

const house2 = createHouse();
house2.position.set(-10, 0, 8);
scene.add(house2);

const house3 = createHouse();
house3.position.set(-10, 0, 0)
scene.add(house3)

// Tree (simple, bigger so it's visible)
function createTree() {
  const tree = new THREE.Group();

  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 3),
    new THREE.MeshBasicMaterial({ color: 0x8b4513 }) // brown
  );
  trunk.position.y = 1.5;
  tree.add(trunk);

  const foliage = new THREE.Mesh(
    new THREE.SphereGeometry(2, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0x1e7a1e }) // green
  );
  foliage.position.y = 3.5;
  tree.add(foliage);

  return tree;
}

// Place trees on the right
for (let z = -20; z <= 20; z += 10) {
  const tree = createTree();
  tree.position.set(9, 0, z);
  scene.add(tree);
}

// Animation loop
function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

// Resize handling
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
