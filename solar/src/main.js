import * as THREE from 'three';
import './style.css'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import earthtexture from "./components/earth-clouds-map-4k.jpg";
import stars from './components/8k_stars.jpg';
import sun from './components/8k_sun.jpg';
import mars from './components/8k_mars.jpg';
import jupiter from './components/8k_jupiter.jpg';
import saturn from './components/8k_saturn.jpg';
// import { texture } from 'three/src/nodes/accessors/TextureNode.js';

// ========================================================================== //

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

camera.position.z = 8;


// ========================================================================== //



const loader = new THREE.TextureLoader();

const geometry1 = new THREE.SphereGeometry(2, 32, 32);
const geometry2 = new THREE.SphereGeometry(2, 32, 32);
const geometry3 = new THREE.SphereGeometry(2, 32, 32);
const geometry4 = new THREE.SphereGeometry(2, 32, 32);
const geometry5 = new THREE.SphereGeometry(2, 32, 32);

const earthMap = loader.load(earthtexture);
const sunMap = loader.load(sun);
const starMap = loader.load(stars);
const marsMap = loader.load(mars);
const jupiterMap = loader.load(jupiter);
const saturnMap = loader.load(saturn)

const material1 = new THREE.MeshStandardMaterial({
    map: loader.load(earthtexture),
});
const material2 = new THREE.MeshStandardMaterial({
    map: loader.load(sun)
})
const material3 = new THREE.MeshStandardMaterial({
    map: loader.load(mars)
})

const material4 = new THREE.MeshStandardMaterial({
    map: loader.load(jupiter)
})

const material5 = new THREE.MeshStandardMaterial({
    map: loader.load(saturn)
})

const sphere1 = new THREE.Mesh(geometry1, material1);
const sphere2 = new THREE.Mesh(geometry2, material2);
const sphere3 = new THREE.Mesh(geometry3, material3);
const sphere4 = new THREE.Mesh(geometry4, material4);
const sphere5 = new THREE.Mesh(geometry5, material5);

sphere1.position.x = -5;
sphere2.position.x = 35;
sphere3.position.x = 100;
sphere4.position.x = 200;
sphere5.position.x = 300;

scene.add(sphere1);
scene.add(sphere2);
scene.add(sphere3);
scene.add(sphere4);
scene.add(sphere5);

sphere1.scale.set(4, 4, 4);
sphere2.scale.set(10, 10, 10);
sphere3.scale.set(2, 2, 2);
sphere4.scale.set(5, 5, 5);
sphere4.scale.set(3, 3, 3);

earthMap.wrapS = THREE.RepeatWrapping;
earthMap.wrapT = THREE.RepeatWrapping;
starMap.wrapS = THREE.RepeatWrapping;
starMap.wrapT = THREE.RepeatWrapping;
sunMap.wrapS = THREE.RepeatWrapping;
sunMap.wrapT = THREE.RepeatWrapping;
marsMap.wrapS = THREE.RepeatWrapping;
marsMap.wrapT = THREE.RepeatWrapping;
jupiterMap.wrapS = THREE.RepeatWrapping;
jupiterMap.wrapT = THREE.RepeatWrapping;
saturnMap.wrapS = THREE.RepeatWrapping;
saturnMap.wrapT = THREE.RepeatWrapping;



// ========================================================================== //







// ========================================================================== //

renderer.render(scene, camera);

const controls = new OrbitControls(camera, renderer.domElement);


function animate() {
    requestAnimationFrame(animate);

    sphere1.rotation.y += 0.0001;
    sphere2.rotation.y += 0.0001;
    sphere3.rotation.y += 0.0001;

    earthMap.offset.x += 0.005;
    sunMap.offset.x += 0.02;
    starMap.offset.x += 0.02;
    marsMap.offset.x += 0.02;
    jupiterMap.offset.x += 0.02;
    saturnMap.offset.x += 0.02;

    controls.update();

    renderer.render(scene, camera)
}

animate();


const light = new THREE.AmbientLight(0xffffff, 2);

// light.position.set(5, 5, 5);

scene.add(light);






// Saturn Rings 


const ringgeometry = new THREE.RingGeometry(2.5, 4.5, 64);

const ringmaterial = new THREE.MeshStandardMaterial({
    color: 0xc2a77d,
    side: THREE.DoubleSide
});

const saturnrings = new THREE.Mesh(ringgeometry, ringmaterial);

saturnrings.rotation.x = Math.PI / 2;

sphere5.add(saturnrings);


// ========================================================================== //


const textureLoader = new THREE.TextureLoader()
const starbackground = textureLoader.load(stars);

starbackground.mapping = THREE.EquirectangularReflectionMapping;
scene.background = starbackground;
