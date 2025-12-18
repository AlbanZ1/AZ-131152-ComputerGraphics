import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
camera.position.z = 15;

// Cube
const cubeGeometry = new THREE.BoxGeometry(2.6, 2.6, 2.6);
const cubeMaterial = new THREE.MeshStandardMaterial({ color: 0x004373 });
const cubeMesh = new THREE.Mesh(cubeGeometry, cubeMaterial);
scene.add(cubeMesh);


// Icosahedron (20-sided shape)
const icosaGeometry = new THREE.IcosahedronGeometry(2.2); // radius = 2.2
const icosaMaterial = new THREE.MeshStandardMaterial({ color: 0x00ffff });
const icosaMesh = new THREE.Mesh(icosaGeometry, icosaMaterial);
icosaMesh.position.x = 7; // put it where the cylinder was
icosaMesh.castShadow = true;
scene.add(icosaMesh);


// Triangle
const ConeGeometry = new THREE.ConeGeometry(2.2, 3.2, 3.2)
const coneMaterial = new THREE.MeshStandardMaterial({color: 0xffb3aa})
const coneMesh = new THREE.Mesh(ConeGeometry, coneMaterial)
coneMesh.position.x = -7
scene.add(coneMesh)


// Lights
const light = new THREE.DirectionalLight(0xffffff, 5);
light.position.set(5, 5, 5);
scene.add(light);

const ambientLight = new THREE.AmbientLight(0x404040, 1.5); // softer fill light
scene.add(ambientLight);

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Animate
function animate() {
  requestAnimationFrame(animate);

  // Rotate cube
  cubeMesh.rotation.x += 0.01;
  cubeMesh.rotation.y += 0.01;
  cubeMesh.rotation.z += 0.01;

  // Rotate cylinder
 icosaMesh.rotation.x += 0.01;
 icosaMesh.rotation.y += 0.01;
 icosaMesh.rotation.z += 0.01;

 // Cone ROTATION
  coneMesh.rotation.x += 0.01;
  coneMesh.rotation.y += 0.01;
  coneMesh.rotation.z += 0.01;

  renderer.render(scene, camera);
}
animate();
