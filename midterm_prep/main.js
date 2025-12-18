import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, window.innerWidth/window.innerHeight, 1)
camera.position.set(0,0,3)
scene.add(camera)


//Sphere
const spheregeo = new THREE.SphereGeometry(2,26,26)
const spheremat = new THREE.MeshToonMaterial(0xff0000)
const sphere = new THREE.Mesh(spheregeo, spheremat)
scene.add(sphere)

const coneGeo = new THREE.ConeGeometry()

//Lights

const fillLight = new THREE.AmbientLight(0x00ff00)
scene.add(fillLight)

const directLight = new THREE.DirectionalLight(0Xff0000, 1)
position.directLight.set (2,2,3)
scene.add(directLight)

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);


