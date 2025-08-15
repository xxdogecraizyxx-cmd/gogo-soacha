const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.getElementById('container').appendChild(renderer.domElement);

const controls = new THREE.OrbitControls(camera, renderer.domElement);

const light = new THREE.PointLight(0xffffff, 1);
light.position.set(10, 10, 10);
scene.add(light);

const ambient = new THREE.AmbientLight(0x404040);
scene.add(ambient);

// Datos de lugares
const lugares = [
    { nombre: "Estación San Mateo", url: "https://example.com/sanmateo" },
    { nombre: "Plaza Principal de Soacha", url: "https://example.com/plaza" },
    { nombre: "Centro Comercial Unisur", url: "https://example.com/unisur" },
];

const geometry = new THREE.SphereGeometry(0.5, 32, 32);
const materialBase = new THREE.MeshStandardMaterial({ color: 0x00aaff });

lugares.forEach((lugar, i) => {
    const sphere = new THREE.Mesh(geometry, materialBase.clone());
    sphere.position.x = (i - 1) * 3;
    sphere.userData = { url: lugar.url, nombre: lugar.nombre };
    scene.add(sphere);
});

camera.position.z = 5;

// Raycaster para clics
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

function onClick(event) {
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(mouse, camera);
    const intersects = raycaster.intersectObjects(scene.children);
    if (intersects.length > 0) {
        const obj = intersects[0].object;
        if (obj.userData.url) {
            window.open(obj.userData.url, '_blank');
        }
    }
}
window.addEventListener('click', onClick);

function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();
