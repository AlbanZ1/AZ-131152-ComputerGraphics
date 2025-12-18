import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(     
    75, 
    window.innerWidth / window.innerHeight, 
    0.1, 
    1000
);
camera.position.z = 10;
//cube
const geometry = new THREE.BoxGeometry(2, 2, 2);
const material = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const cubeMesh = new THREE.Mesh(geometry, material);
scene.add(cubeMesh);

//Sphere
const sphereGeometry = new THREE.SphereGeometry(1, 31, 32);
const sphereMaterial = new THREE.MeshStandardMaterial({
  color: 0xffff00,
  wireframe: true
});
const sphereMesh = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphereMesh.position.x = -3; // start from the left
scene.add(sphereMesh);

//Cone
const coneGeometry = new THREE.ConeGeometry(1, 3, 32); // radius, height, segments
const coneMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const coneMesh = new THREE.Mesh(coneGeometry, coneMaterial);
coneMesh.position.x = 3; 
scene.add(coneMesh);

const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(2, 2, 3);
scene.add(light);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Animation variables for sphere left-right movement
let direction = 1; // 1 = right, -1 = left

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);

    // Cube rotation & movement
    cubeMesh.rotation.x += 0.01;
    cubeMesh.translateY(0.01);

    //sphera leviz 
    sphereMesh.position.x += 0.05 * direction;
    if (sphereMesh.position.x > 3 || sphereMesh.position.x < -3) {
        direction *= -1; // reverse direction
    }
}

animate();
